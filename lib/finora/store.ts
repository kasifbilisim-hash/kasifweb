import "server-only";
import { randomUUID } from "node:crypto";
import { and, eq, sql } from "drizzle-orm";
import { writeAudit } from "@/lib/audit";
import { db, schema } from "@/lib/db";
import { newSerial, nextIssued, renewedEnd, signLicense, todayTR, yearEnd, type Terms } from "./license";

export type LicenseRow = typeof schema.finoraLicenses.$inferSelect;
type Values = Omit<typeof schema.finoraLicenses.$inferInsert, "id" | "document" | "issued" | "customerId" | "serial">;

const columns = (t: Terms) => ({
  plan: t.plan, devices: t.devices, userLimit: t.users, firmLimit: t.firms, deviceLimit: t.deviceLimit, aiLimit: t.ai, modules: t.modules,
});

function documentFor(serial: string, firm: string, v: Values, issued: number) {
  return signLicense(
    { serial, firm, plan: v.plan, issued, start: v.startsOn, end: v.endsOn, devices: v.devices, users: v.userLimit, firms: v.firmLimit, ai: v.aiLimit, modules: v.modules, stop: v.stop ?? "" },
    process.env.FINORA_LICENSE_SEED,
  );
}

export async function issueLicense(customer: { id: string; name: string }, terms: Terms, actorUserId: string): Promise<string> {
  const id = randomUUID(), serial = newSerial(), issued = nextIssued(0), start = todayTR();
  const values: Values = { ...columns(terms), startsOn: start, endsOn: yearEnd(start), stop: "" };
  const document = documentFor(serial, customer.name, values, issued);
  await db.batch([
    db.insert(schema.finoraLicenses).values({ id, customerId: customer.id, serial, issued, document, ...values }),
    db.insert(schema.finoraDocuments).values({ licenseId: id, reason: "verildi", issued, document, actorUserId }),
  ]);
  await writeAudit({ actorUserId, action: "finora.verildi", targetTable: "finora_licenses", targetId: id, details: { serial, plan: terms.plan, endsOn: values.endsOn } });
  return id;
}

export type Change = { kind: "renew" } | { kind: "stop"; stop: "aski" | "iptal" } | { kind: "resume" } | { kind: "terms"; terms: Terms };
const REASON = { renew: "yenilendi", resume: "açıldı", terms: "değişti", aski: "askıya alındı", iptal: "iptal edildi" } as const;

/** Yeni imzalı belge üretir. Sayfa açıkken başka biri değiştirdiyse (seen eski kaldıysa) uygulanmaz. */
export async function changeLicense(row: LicenseRow, firm: string, change: Change, actorUserId: string): Promise<boolean> {
  const values: Values = {
    plan: row.plan, devices: row.devices, userLimit: row.userLimit, firmLimit: row.firmLimit, deviceLimit: row.deviceLimit, aiLimit: row.aiLimit, modules: row.modules,
    startsOn: row.startsOn, endsOn: row.endsOn, stop: row.stop,
  };
  if (change.kind === "renew") Object.assign(values, { endsOn: renewedEnd(row.endsOn, todayTR()), stop: "" });
  if (change.kind === "stop") values.stop = change.stop;
  if (change.kind === "resume") values.stop = "";
  if (change.kind === "terms") Object.assign(values, columns(change.terms));
  const issued = nextIssued(row.issued), reason = change.kind === "stop" ? REASON[change.stop] : REASON[change.kind];
  const document = documentFor(row.serial, firm, values, issued);
  const updated = await db
    .update(schema.finoraLicenses)
    .set({ ...values, issued, document })
    .where(and(eq(schema.finoraLicenses.id, row.id), eq(schema.finoraLicenses.issued, row.issued)))
    .returning({ id: schema.finoraLicenses.id });
  if (updated.length === 0) return false;
  await db.insert(schema.finoraDocuments).values({ licenseId: row.id, reason, issued, document, actorUserId });
  await writeAudit({ actorUserId, action: `finora.${reason}`, targetTable: "finora_licenses", targetId: row.id, details: { serial: row.serial, plan: values.plan, endsOn: values.endsOn, stop: values.stop } });
  return true;
}

/** Programın denetim isteği: seri tanınıyorsa son belge döner ve denetim zamanı yazılır. */
export async function checkIn(input: { serial: string; device: string; version: string }): Promise<string | null> {
  const [row] = await db
    .select({ id: schema.finoraLicenses.id, document: schema.finoraLicenses.document, devices: schema.finoraLicenses.devices })
    .from(schema.finoraLicenses)
    .where(eq(schema.finoraLicenses.serial, input.serial));
  if (!row) return null;
  if (row.devices.includes(input.device)) {
    await db
      .insert(schema.finoraCheckins)
      .values({ licenseId: row.id, device: input.device, version: input.version })
      .onConflictDoUpdate({ target: [schema.finoraCheckins.licenseId, schema.finoraCheckins.device], set: { version: input.version, seenAt: sql`now()` } });
  }
  return row.document;
}
