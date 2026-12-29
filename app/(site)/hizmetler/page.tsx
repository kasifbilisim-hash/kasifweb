import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/page-head";
import { CtaBand, SectionHead } from "@/components/sections";
import { MaintenanceTerms, Pictogram, SecurityDiagram } from "@/components/visuals";
import { type Service, type ServiceGroupId, serviceGroups, servicesContent } from "@/lib/services-content";

export const metadata: Metadata = {
  title: "Hizmetler",
  description: "Web sitesi, AKINSOFT çözümleri, bilgisayar teknik servisi, bakım anlaşması, siber güvenlik, bulut yedekleme ve sunucu hizmetleri.",
  alternates: { canonical: "/hizmetler" },
};

const inGroup = (id: ServiceGroupId) => servicesContent.filter((s) => s.group === id);
const [web, isletme, altyapi] = serviceGroups;

const more = "ui mt-4 inline-block border-b-2 border-current pb-0.5";

/** Satır satır liste: solda pictogram, sağda ad ve açıklama. */
function Rows({ items }: { items: Service[] }) {
  return (
    <ul className="divide-y divide-cizgi border-y border-cizgi">
      {items.map((s) => (
        <li key={s.slug}>
          <Link href={`/hizmetler/${s.slug}`} className="group flex gap-5 py-7 sm:gap-7">
            <span className="text-emaye"><Pictogram name={s.pictogram} className="h-10 w-10 shrink-0" /></span>
            <span>
              <span className="display block text-2xl text-emaye group-hover:underline group-hover:underline-offset-4">{s.title}</span>
              <span className="mt-2 block text-lg">{s.short}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function HizmetlerPage() {
  return (
    <>
      <PageHead eyebrow="Hizmetler" title="Siteden sunucuya, ne yapıyoruz" lead="Web sitesi, AKINSOFT programları, bilgisayar servisi, güvenlik, yedekleme ve sunucu. Hangisine ihtiyacınız varsa oradan başlayın." />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:py-20 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHead title={web.title} lead={web.lead} />
          <p className="mt-6"><Link href="/paketler" className={more}>Paketler</Link></p>
        </div>
        <div>
          <Rows items={inGroup(web.id).filter((s) => s.slug !== "google-ads-yonetimi")} />
          <p className="mt-4 text-soluk">Ayrıca: <Link href="/hizmetler/google-ads-yonetimi" className="underline underline-offset-4">Google Ads yönetimi</Link></p>
        </div>
      </section>

      <section className="on-gece bg-gece text-beyaz">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SectionHead light title={isletme.title} lead={isletme.lead} />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <ul className="border-t border-beyaz/25">
              {inGroup(isletme.id).map((s) => (
                <li key={s.slug} className="border-b border-beyaz/25">
                  <Link href={`/hizmetler/${s.slug}`} className="group grid gap-2 py-7 sm:grid-cols-[1fr_1.2fr] sm:gap-8">
                    <span className="display text-2xl text-tabela group-hover:underline group-hover:underline-offset-4">{s.title}</span>
                    <span className="text-beyaz/85">{s.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="self-start"><MaintenanceTerms /></div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-16 md:py-20 lg:grid-cols-[1fr_1.3fr]">
        <div className="order-2 lg:order-1"><SecurityDiagram /></div>
        <div className="order-1 lg:order-2">
          <SectionHead title={altyapi.title} lead={altyapi.lead} />
          <div className="mt-8"><Rows items={inGroup(altyapi.id)} /></div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
