import type { Metadata } from "next";
import { asc, eq, max } from "drizzle-orm";
import Link from "next/link";
import { Suspense } from "react";
import { db, schema } from "@/lib/db";
import { licenseStatus, todayTR } from "@/lib/finora/license";
import { formatDate, formatDateTime } from "@/lib/format";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = { title: "Finora lisansları", robots: { index: false } };

export default function FinoraPage() {
  return (
    <Suspense fallback={<p className="mx-auto max-w-6xl px-5 py-16">Yükleniyor</p>}>
      <Content />
    </Suspense>
  );
}

async function Content() {
  await requireAdmin();
  const seen = db
    .select({ licenseId: schema.finoraCheckins.licenseId, at: max(schema.finoraCheckins.seenAt).as("at") })
    .from(schema.finoraCheckins)
    .groupBy(schema.finoraCheckins.licenseId)
    .as("seen");
  const rows = await db
    .select({ license: schema.finoraLicenses, customer: schema.customers, seenAt: seen.at })
    .from(schema.finoraLicenses)
    .innerJoin(schema.customers, eq(schema.customers.id, schema.finoraLicenses.customerId))
    .leftJoin(seen, eq(seen.licenseId, schema.finoraLicenses.id))
    .orderBy(asc(schema.finoraLicenses.endsOn));
  const today = todayTR();
  const items = rows.map((r) => ({ ...r, status: licenseStatus(r.license, today) }));
  const n = (key: string) => items.filter((i) => i.status.key === key).length;

  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="display text-4xl text-emaye sm:text-5xl">Finora lisansları</h1>
        <Link href="/yonetim/finora/yeni" className="ui bg-emaye px-6 py-3 text-beyaz hover:bg-murekkep">Yeni lisans</Link>
      </div>
      <p className="mt-4 text-soluk">
        Toplam {items.length}. 30 gün içinde bitecek: {n("soon")}. Ek sürede: {n("grace")}. Süresi dolan: {n("ended")}. Askıda: {n("aski")}. İptal: {n("iptal")}.
      </p>
      {items.length === 0 ? (
        <p className="mt-10">Henüz lisans verilmedi.</p>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[52rem] border-y-2 border-murekkep text-left">
            <caption className="sr-only">Finora lisansları, bitiş tarihine göre</caption>
            <thead>
              <tr className="border-b-2 border-murekkep">
                {["Müşteri", "Telefon", "Paket", "Bitiş", "Durum", "Cihaz", "Son bağlantı"].map((h) => <th key={h} scope="col" className="ui py-3 pr-4">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {items.map(({ license, customer, status, seenAt }) => (
                <tr key={license.id} className="border-b border-cizgi">
                  <td className="py-3 pr-4">
                    <Link href={`/yonetim/finora/${license.id}`} className="underline underline-offset-4">{customer.name}</Link>
                    <span className="block text-sm text-soluk">{license.serial}</span>
                  </td>
                  <td className="py-3 pr-4">{customer.contactPhone ?? "-"}</td>
                  <td className="py-3 pr-4">{license.plan}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{formatDate(new Date(license.endsOn))}</td>
                  <td className={`py-3 pr-4 ${status.key === "active" ? "" : "font-semibold"} ${["ended", "aski", "iptal"].includes(status.key) ? "text-red-800" : ""}`}>{status.label}</td>
                  <td className="py-3 pr-4">{license.devices.length} / {license.deviceLimit}</td>
                  <td className="py-3">{seenAt ? formatDateTime(new Date(seenAt)) : "Henüz yok"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
