import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CopyLicenseKey } from "@/components/license-key";
import { db, schema } from "@/lib/db";
import { licenseStatus, todayTR } from "@/lib/finora/license";
import { formatDate, formatDateTime } from "@/lib/format";
import { requireAdmin } from "@/lib/session";
import { AccountForm, CustomerForm, LicenseActions, TermsForm } from "../forms";

export const metadata: Metadata = { title: "Finora lisansı", robots: { index: false } };

type Props = { params: Promise<{ id: string }> };

export default function LisansPage({ params }: Props) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-6xl px-5 py-16">Yükleniyor</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Props) {
  await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id)) notFound();
  const [row] = await db
    .select({ license: schema.finoraLicenses, customer: schema.customers })
    .from(schema.finoraLicenses)
    .innerJoin(schema.customers, eq(schema.customers.id, schema.finoraLicenses.customerId))
    .where(eq(schema.finoraLicenses.id, id));
  if (!row) notFound();
  const { license: l, customer: c } = row;
  const [documents, checkins, accounts] = await Promise.all([
    db
      .select({ id: schema.finoraDocuments.id, reason: schema.finoraDocuments.reason, at: schema.finoraDocuments.createdAt, email: schema.user.email })
      .from(schema.finoraDocuments)
      .leftJoin(schema.user, eq(schema.user.id, schema.finoraDocuments.actorUserId))
      .where(eq(schema.finoraDocuments.licenseId, id))
      .orderBy(desc(schema.finoraDocuments.issued)),
    db.select().from(schema.finoraCheckins).where(eq(schema.finoraCheckins.licenseId, id)).orderBy(desc(schema.finoraCheckins.seenAt)),
    db
      .select({ id: schema.user.id, name: schema.user.name, email: schema.user.email })
      .from(schema.customerUsers)
      .innerJoin(schema.user, eq(schema.user.id, schema.customerUsers.userId))
      .where(eq(schema.customerUsers.customerId, c.id)),
  ]);
  const status = licenseStatus(l, todayTR());
  const seen = new Map(checkins.map((k) => [k.device, k]));

  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <p><Link href="/yonetim/finora" className="underline underline-offset-4">Finora lisansları</Link></p>
      <h1 className="display mt-3 text-4xl text-emaye sm:text-5xl">{c.name}</h1>
      <p className="mt-4 text-soluk">{l.serial}, {l.plan}. {formatDate(new Date(l.startsOn))} ile {formatDate(new Date(l.endsOn))} arası. Durum: {status.label}</p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-12">
          <div>
            <h2 className="ui mb-4 text-xl">Paket ve cihazlar</h2>
            <TermsForm id={id} initial={{ plan: l.plan, users: String(l.userLimit), firms: String(l.firmLimit), deviceLimit: String(l.deviceLimit), ai: String(l.aiLimit), modules: l.modules, devices: l.devices.join("\n") }} />
          </div>
          <div>
            <h2 className="ui mb-4 text-xl">Müşteri bilgisi</h2>
            <CustomerForm id={id} initial={{ name: c.name, contactName: c.contactName ?? "", contactPhone: c.contactPhone ?? "", email: c.email ?? "", city: c.city ?? "", taxOffice: c.taxOffice ?? "", taxNumber: c.taxNumber ?? "", notes: c.notes ?? "" }} />
          </div>
        </div>
        <div className="space-y-12">
          <div>
            <h2 className="ui mb-4 text-xl">Süre ve durum</h2>
            <LicenseActions id={id} stopped={l.stop !== ""} />
          </div>
          <CopyLicenseKey id={id} text={l.document} />
          <div>
            <h2 className="ui mb-4 text-xl">Müşteri paneli hesabı</h2>
            <AccountForm id={id} accounts={accounts} />
          </div>
          <div>
            <h2 className="ui mb-3 text-xl">Cihazların son bağlantısı</h2>
            <ul className="space-y-2">
              {l.devices.map((d) => {
                const k = seen.get(d);
                return <li key={d}>{d}<span className="block text-sm text-soluk">{k ? `${formatDateTime(k.seenAt)}, sürüm ${k.version}` : "Henüz bağlanmadı"}</span></li>;
              })}
            </ul>
          </div>
          <div>
            <h2 className="ui mb-3 text-xl">Geçmiş</h2>
            <ol className="space-y-2">
              {documents.map((d) => <li key={d.id}>Lisans {d.reason}<span className="block text-sm text-soluk">{formatDateTime(d.at)}, {d.email ?? "silinmiş kullanıcı"}</span></li>)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
