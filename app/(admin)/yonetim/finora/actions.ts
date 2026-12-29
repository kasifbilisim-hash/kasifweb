"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ZodError } from "zod";
import { writeAudit } from "@/lib/audit";
import { db, schema } from "@/lib/db";
import { customerSchema, termsSchema } from "@/lib/finora/license";
import { changeLicense, issueLicense, type Change } from "@/lib/finora/store";
import { requireAdmin } from "@/lib/session";

export type FormState = { ok?: boolean; message?: string; errors?: Record<string, string>; values?: Record<string, string | string[]>; version?: number };

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const NO_KEY = "İmza anahtarı tanımlı değil (FINORA_LICENSE_SEED). Belge imzalanamadı, hiçbir şey değişmedi.";

function read(form: FormData) {
  const values: Record<string, string | string[]> = { modules: form.getAll("modules").map(String) };
  for (const [k, v] of form) if (k !== "modules" && typeof v === "string" && !k.startsWith("$")) values[k] = v;
  return values;
}

function fail(values: FormState["values"], ...errors: (ZodError | undefined)[]): FormState {
  const found: Record<string, string> = {};
  for (const i of errors.flatMap((e) => e?.issues ?? [])) found[String(i.path[0])] ??= i.message;
  return { errors: found, values, message: "Eksik ya da hatalı alanlar var.", version: Date.now() };
}

export async function createLicense(_prev: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const values = read(form), chosen = String(values.customerId ?? "");
  const terms = termsSchema.safeParse(values);
  const details = chosen ? undefined : customerSchema.safeParse(values);
  if (!terms.success || details?.success === false) return fail(values, terms.error, details?.error);
  if (!process.env.FINORA_LICENSE_SEED) return { message: NO_KEY, values, version: Date.now() };

  let customer: { id: string; name: string } | undefined;
  if (chosen) {
    if (UUID.test(chosen)) [customer] = await db.select({ id: schema.customers.id, name: schema.customers.name }).from(schema.customers).where(eq(schema.customers.id, chosen));
    if (!customer) return { message: "Müşteri bulunamadı.", values, version: Date.now() };
  } else if (details?.success) {
    [customer] = await db.insert(schema.customers).values(details.data).returning({ id: schema.customers.id, name: schema.customers.name });
    await writeAudit({ actorUserId: admin.id, action: "customer.created", targetTable: "customers", targetId: customer.id, details: { name: customer.name } });
  }
  const id = await issueLicense(customer!, terms.data, admin.id);
  revalidatePath("/yonetim/finora");
  redirect(`/yonetim/finora/${id}`);
}

async function find(id: string) {
  if (!UUID.test(id)) return undefined;
  const [row] = await db
    .select({ license: schema.finoraLicenses, customer: schema.customers })
    .from(schema.finoraLicenses)
    .innerJoin(schema.customers, eq(schema.customers.id, schema.finoraLicenses.customerId))
    .where(eq(schema.finoraLicenses.id, id));
  return row;
}

async function apply(id: string, change: Change, done: string): Promise<FormState> {
  const admin = await requireAdmin();
  if (!process.env.FINORA_LICENSE_SEED) return { message: NO_KEY, version: Date.now() };
  const row = await find(id);
  if (!row) return { message: "Lisans bulunamadı.", version: Date.now() };
  const ok = await changeLicense(row.license, row.customer.name, change, admin.id);
  revalidatePath("/yonetim/finora");
  revalidatePath(`/yonetim/finora/${id}`);
  return ok ? { ok, message: done, version: Date.now() } : { message: "Lisans bu sırada değişti. Sayfayı yenileyip yeniden deneyin.", version: Date.now() };
}

export async function changeStatus(id: string, _prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const action = form.get("action");
  if (action === "renew") return apply(id, { kind: "renew" }, "12 ay uzatıldı. Program internete bağlıyken bir gün içinde kendisi öğrenir.");
  if (action === "resume") return apply(id, { kind: "resume" }, "Lisans yeniden açıldı.");
  const stop = form.get("stop");
  if (stop !== "aski" && stop !== "iptal") return { message: "İşlemi seçin.", version: Date.now() };
  if (form.get("onay") !== "on") return { message: "Devam etmek için onay kutusunu işaretleyin.", version: Date.now() };
  return apply(id, { kind: "stop", stop }, stop === "aski" ? "Askıya alındı." : "İptal edildi.");
}

export async function updateTerms(id: string, _prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const values = read(form), terms = termsSchema.safeParse(values);
  if (!terms.success) return fail(values, terms.error);
  return { ...(await apply(id, { kind: "terms", terms: terms.data }, "Lisans güncellendi.")), values };
}

export async function updateCustomer(id: string, _prev: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const values = read(form), parsed = customerSchema.safeParse(values);
  if (!parsed.success) return fail(values, parsed.error);
  const row = await find(id);
  if (!row) return { message: "Lisans bulunamadı.", values, version: Date.now() };
  await db.update(schema.customers).set(parsed.data).where(eq(schema.customers.id, row.customer.id));
  await writeAudit({ actorUserId: admin.id, action: "customer.updated", targetTable: "customers", targetId: row.customer.id, details: { fields: Object.keys(parsed.data) } });
  revalidatePath(`/yonetim/finora/${id}`);
  return { ok: true, message: "Müşteri bilgisi kaydedildi.", values, version: Date.now() };
}

/** Müşterinin site hesabını bağlar ya da ayırır; bağlı hesap lisansı kendi panelinde görür. */
export async function changeAccount(id: string, _prev: FormState, form: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const row = await find(id);
  if (!row) return { message: "Lisans bulunamadı.", version: Date.now() };
  const customerId = row.customer.id, remove = form.get("remove");
  const log = (action: string, userId: string) => writeAudit({ actorUserId: admin.id, action, targetTable: "customer_users", targetId: customerId, details: { userId } });

  if (typeof remove === "string") {
    const removed = await db
      .delete(schema.customerUsers)
      .where(and(eq(schema.customerUsers.customerId, customerId), eq(schema.customerUsers.userId, remove)))
      .returning({ userId: schema.customerUsers.userId });
    if (removed.length) await log("customer.account_unlinked", remove);
    revalidatePath(`/yonetim/finora/${id}`);
    return { ok: true, message: "Hesabın bağlantısı kaldırıldı.", version: Date.now() };
  }

  const values = read(form), email = String(values.account ?? "").trim().toLowerCase();
  const [account] = email ? await db.select({ id: schema.user.id }).from(schema.user).where(eq(schema.user.email, email)) : [];
  if (!account) return { errors: { account: "Bu e-postayla açılmış hesap yok." }, values, version: Date.now() };
  const added = await db.insert(schema.customerUsers).values({ customerId, userId: account.id }).onConflictDoNothing().returning({ userId: schema.customerUsers.userId });
  if (!added.length) return { message: "Bu hesap zaten bağlı.", values, version: Date.now() };
  await log("customer.account_linked", account.id);
  revalidatePath(`/yonetim/finora/${id}`);
  return { ok: true, message: "Hesap bağlandı.", version: Date.now() };
}
