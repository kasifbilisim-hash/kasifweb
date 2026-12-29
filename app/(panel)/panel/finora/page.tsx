import type { Metadata } from "next";
import { asc, eq, inArray } from "drizzle-orm";
import Link from "next/link";
import { Suspense } from "react";
import { ContactPair } from "@/components/contact-buttons";
import { CopyLicenseKey } from "@/components/license-key";
import { db, schema } from "@/lib/db";
import { licenseStatus, todayTR } from "@/lib/finora/license";
import { MODULES } from "@/lib/finora/plans";
import { getRelease } from "@/lib/finora/release";
import { formatDate, formatDateTime } from "@/lib/format";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Finora lisansım", robots: { index: false } };

const NOTE: Partial<Record<ReturnType<typeof licenseStatus>["key"], string>> = {
  soon: "Lisansınızın bitmesine az kaldı. Yenilemek için bizi arayın; kalan günleriniz yanmaz.",
  grace: "Lisansınızın süresi bitti, ek süredesiniz. Ek süre dolunca program yeni anahtar ister.",
  ended: "Lisansınızın süresi doldu. Yenileyince ayarlarınız ve kayıtlı raporlarınızla devam edersiniz.",
  aski: "Lisansınız askıda. Ayrıntı için bizi arayın.",
  iptal: "Lisansınız iptal edildi. Ayrıntı için bizi arayın.",
};

export default function FinoraLisansPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="display text-4xl text-emaye sm:text-5xl">Finora lisansım</h1>
      <Suspense fallback={<p className="mt-6">Yükleniyor</p>}>
        <Content />
      </Suspense>
    </section>
  );
}

async function Content() {
  const user = await requireUser();
  const l = schema.finoraLicenses;
  const licenses = await db
    .select({
      id: l.id, serial: l.serial, plan: l.plan, startsOn: l.startsOn, endsOn: l.endsOn, stop: l.stop, devices: l.devices, userLimit: l.userLimit,
      firmLimit: l.firmLimit, deviceLimit: l.deviceLimit, aiLimit: l.aiLimit, modules: l.modules, document: l.document, customer: schema.customers.name,
    })
    .from(l)
    .innerJoin(schema.customers, eq(schema.customers.id, l.customerId))
    .innerJoin(schema.customerUsers, eq(schema.customerUsers.customerId, l.customerId))
    .where(eq(schema.customerUsers.userId, user.id))
    .orderBy(asc(l.endsOn));

  if (licenses.length === 0) {
    return (
      <div className="mt-6 max-w-xl space-y-6">
        <p className="text-xl">Hesabınıza bağlı Finora lisansı yok. <Link href="/finora" className="underline underline-offset-4">Finora&apos;yı inceleyin</Link>.</p>
        <p>Lisansınız varsa bizi arayın, hesabınıza bağlayalım.</p>
        <ContactPair size="md" message="Merhaba, Finora lisansımı panel hesabıma bağlatmak istiyorum." />
      </div>
    );
  }

  const checkins = await db.select().from(schema.finoraCheckins).where(inArray(schema.finoraCheckins.licenseId, licenses.map((x) => x.id)));
  const today = todayTR(), release = getRelease();

  return (
    <div className="mt-10 space-y-14">
      {licenses.map((x) => {
        const status = licenseStatus(x, today), note = NOTE[status.key];
        const rows = [
          ["Seri no", x.serial],
          ["Paket", x.plan],
          ["Süre", `${formatDate(new Date(x.startsOn))} ile ${formatDate(new Date(x.endsOn))} arası`],
          ["Durum", status.label],
          ["Sınırlar", `${x.userLimit} kullanıcı, ${x.firmLimit} firma, ${x.deviceLimit} bilgisayar`],
          ["Ek modüller", x.modules.map((m) => (m === "ai" ? `${MODULES.ai} (${x.aiLimit ? `günde ${x.aiLimit} soru` : "sınırsız"})` : (MODULES[m as keyof typeof MODULES] ?? m))).join(", ") || "Yok"],
        ];
        return (
          <article key={x.id} aria-labelledby={`l-${x.id}`}>
            <h2 id={`l-${x.id}`} className="ui text-2xl">{x.customer}</h2>
            {note ? <p role="alert" className="mt-4 max-w-2xl border-2 border-murekkep p-5">{note}</p> : null}
            <div className="mt-6 grid gap-10 lg:grid-cols-2">
              <dl>
                {rows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-cizgi py-2.5">
                    <dt className="ui">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="space-y-8">
                <div>
                  <h3 className="ui">Bilgisayarlar</h3>
                  <ul className="mt-2 space-y-2">
                    {x.devices.map((d) => {
                      const seen = checkins.find((k) => k.licenseId === x.id && k.device === d);
                      return <li key={d}>{d}<span className="block text-sm text-soluk">{seen ? `Son bağlantı ${formatDateTime(seen.seenAt)}, sürüm ${seen.version}` : "Henüz bağlanmadı"}</span></li>;
                    })}
                  </ul>
                </div>
                {x.stop ? null : <CopyLicenseKey id={x.id} text={x.document} />}
              </div>
            </div>
          </article>
        );
      })}
      <div className="border-t border-cizgi pt-8">
        {release ? <p className="mb-6">Güncel sürüm {release.version}. <a href={release.url} rel="noopener" className="underline underline-offset-4">Kurulum dosyasını indir</a></p> : null}
        <p className="mb-4">Yenileme, bilgisayar değişikliği ya da paket yükseltme için:</p>
        <ContactPair size="md" message="Merhaba, Finora lisansım için yazıyorum." />
      </div>
    </div>
  );
}
