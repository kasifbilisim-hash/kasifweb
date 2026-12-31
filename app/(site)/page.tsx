import Image from "next/image";
import Link from "next/link";
import { HeroScene } from "@/components/animated-visuals";
import { ContactPair } from "@/components/contact-buttons";
import { HeroSlider } from "@/components/hero-slider";
import { CtaBand, PackageGrid, SectionHead } from "@/components/sections";
import { Faq, faqItems } from "@/components/faq";
import { BackupDiagram, PanelMock, Pictogram, SiteMock } from "@/components/visuals";
import { formatPostDate, getPublishedPosts } from "@/lib/blog";
import { packageWaMessage } from "@/lib/contact";
import { DOMAIN_FEE_NOTE, getPackages } from "@/lib/packages";
import { servicesContent } from "@/lib/services-content";

const steps = [
  { title: "WhatsApp'tan yazın", text: "Size uygun paketi ve koşulları WhatsApp üzerinden konuşup anlaşırız." },
  { title: "Taahhütnameyi imzalayın", text: "Firma bilgilerinizle hazırlanan taahhütnameyi indirir, kaşe ve imzayla yüklersiniz. Başlangıç formunu doldurursunuz." },
  { title: "Biz tasarlarız, siz onaylarsınız", text: "Tasarımı hazırlarız. Önizlemeyi panelden görür, onaylar ya da revizyon istersiniz." },
  { title: "Siteniz yayında", text: "Alan adınıza bağlar, yayına alırız. Google Ads paketindeyseniz reklamlar da başlar." },
];

const finoraPoints = [
  { title: "Söz verilen gün listede", text: "Müşteri \"cuma öderim\" dediyse cuma günü arama listesinin başında görünür." },
  { title: "Tahmini net kâr", text: "Satıştan maliyeti ve giderleri düşer, elinizde kalanı gösterir." },
  { title: "Kayıtlarınıza dokunmaz", text: "Wolvox veritabanını yalnızca okur; fatura, cari ya da stok kaydı değiştirmez." },
];

const homeFaq = [
  { q: "Kaşif Finora nedir?", a: "AKINSOFT Wolvox kullanan işletmeler için geliştirdiğimiz Windows programıdır. Kâr, cari, stok ve kasa raporlarını hazırlar, tahsilat aramalarınızı takip eder. Wolvox'un yerine geçmez." },
  ...faqItems.slice(0, 5),
];

const facts = [
  { icon: "alan" as const, title: "Alan adı sizde", text: "Sizin adınıza kayıtlı olur, abonelik bitse de sizde kalır." },
  { icon: "reklam" as const, title: "Reklam bütçesi sizin", text: "Google harcaması kartınızdan doğrudan Google'a ödenir." },
  { icon: "panel" as const, title: "Satın alma WhatsApp'tan", text: "Paketi ve koşulları WhatsApp'tan konuşuruz." },
  { icon: "iptal" as const, title: "Memnuniyet iptali", text: "12 ay içinde memnun kalmazsanız panelden talep açarsınız." },
];

export default async function Home() {
  const [packages, posts] = await Promise.all([getPackages(), getPublishedPosts(3)]);

  const variants = ["mobilya", "hukuk", "klinik"] as const;

  const slideLabels = ["Kaşif Finora", "Kaşif Yazılım", ...packages.map((p) => p.name)];
  const slides = [
    <div key="finora" className="mx-auto grid h-full max-w-6xl items-center gap-12 px-5 pb-12 pt-14 lg:grid-cols-[1fr_1.15fr] lg:pt-20">
      <div>
        <p className="ui inline-block bg-tabela px-3 py-1 text-sm text-murekkep">Kaşif Finora: AKINSOFT Wolvox için</p>
        <h1 className="display giris mt-6 text-[2.4rem] sm:text-5xl">Ne kazandınız, kim ödemedi? Tek ekranda.</h1>
        <p className="mt-7 max-w-xl text-xl text-beyaz/85">
          Finora, Wolvox verinizi okuyup kârınızı, geciken alacaklarınızı ve bugün aranacak müşterileri gösterir. 30 gün deneyebilirsiniz.
        </p>
        <div className="mt-9">
          <ContactPair surface="dark" message="Merhaba, Kaşif Finora hakkında bilgi almak istiyorum." />
          <p className="mt-5"><Link href="/finora" className="ui underline underline-offset-4 hover:text-tabela">Finora&apos;yı inceleyin</Link></p>
        </div>
      </div>
      <figure>
        <Image src="/finora/ana-ekran.png" alt="Finora ana sayfası: kârlılık özeti, modüller ve göstergeler" width={1600} height={1000} sizes="(min-width: 1024px) 600px, 100vw" className="h-auto w-full border-2 border-beyaz/30" priority />
        <figcaption className="mt-3 text-sm text-beyaz/70">Ekrandaki firma ve tutarlar örnektir.</figcaption>
      </figure>
    </div>,
    <div key="marka" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-12 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
      <div>
        <p className="ui inline-block bg-tabela px-3 py-1 text-sm text-murekkep">Gaziantep: web, yazılım ve bilgi işlem</p>
        <h2 className="display mt-6 text-[2.4rem] sm:text-6xl">Siteniz, programınız, bilgisayarınız: tek firmadan.</h2>
        <p className="mt-7 max-w-xl text-xl text-beyaz/85">
          Web sitesi paketlerinin yanında AKINSOFT çözümleri, bilgisayar servisi, siber güvenlik, bulut yedekleme ve sunucu işlerinizi yapıyoruz.
        </p>
        <div className="mt-9">
          <ContactPair surface="dark" />
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-beyaz/85">
            <Link href="/paketler" className="ui underline underline-offset-4 hover:text-tabela">Paketleri gör</Link>
            <Link href="/nasil-calisir" className="ui underline underline-offset-4 hover:text-tabela">Nasıl çalışır</Link>
          </p>
        </div>
        <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-2 text-beyaz/85">
          {["Koşullar baştan yazılı", "Alan adı sizde kalır", "Reklam bütçesi size ait"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 text-tabela"><path d="M3 10.5l4.5 4.5L17 5" fill="none" stroke="currentColor" strokeWidth="2.6" /></svg>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <HeroScene variant="mobilya" tilt={-1.5} />
    </div>,
    ...packages.map((p, i) => (
      <div key={p.id} className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-12 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
        <div>
          <p className="ui inline-block bg-tabela px-3 py-1 text-sm text-murekkep">{p.billingType === "one_time" ? "Tek seferlik paket" : "12 aylık paket"}</p>
          <h2 className="display mt-6 text-[2.2rem] sm:text-5xl">{p.name}</h2>
          {p.summary ? <p className="mt-6 max-w-xl text-xl text-beyaz/85">{p.summary}</p> : null}
          {p.domainFeeExtra ? <p className="mt-6 text-beyaz/85">{DOMAIN_FEE_NOTE}</p> : null}
          {p.includesAds ? <p className="mt-1 text-beyaz/70">Reklam bütçesi dahil değildir, size aittir.</p> : null}
          {p.features.length > 0 ? (
            <ul className="mt-6 space-y-2 text-beyaz/90">
              {p.features.slice(0, 3).map((f) => (
                <li key={f} className="flex gap-3">
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1.5 h-4 w-4 shrink-0 text-tabela"><path d="M3 10.5l4.5 4.5L17 5" fill="none" stroke="currentColor" strokeWidth="2.6" /></svg>
                  {f}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-8">
            <ContactPair surface="dark" message={packageWaMessage(p.name)} />
            <p className="mt-5"><Link href="/paketler" className="ui underline underline-offset-4 hover:text-tabela">Tüm paketler</Link></p>
          </div>
        </div>
        <HeroScene variant={variants[i % variants.length]} ads={p.includesAds} tilt={i % 2 === 0 ? -1.5 : 1.5} />
      </div>
    )),
  ];

  return (
    <>
      {/* 1. İlk ekran: kayar alan. Finora, marka ve her paket için bir slayt */}
      <section aria-label="Öne çıkanlar" className="on-gece overflow-hidden bg-gece text-beyaz">
        <HeroSlider labels={slideLabels} slides={slides} />
      </section>

      {/* 2. Finora: firmanın kendi programı */}
      <section className="border-b border-cizgi bg-beyaz">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
          <SectionHead title="Bugün kimi aramalısınız?" lead="Finora'nın Tahsilat Takibi, vadesi geçen alacakları Wolvox'tan okur ve arama listesini hazırlar." />
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.7fr_1fr]">
            <figure>
              <Image src="/finora/tahsilat.png" alt="Finora Tahsilat Takibi ekranı: aranacak müşteriler, ödeme sözleri ve geciken tutarlar" width={1600} height={1000} sizes="(min-width: 1024px) 700px, 100vw" className="h-auto w-full border border-cizgi" />
              <figcaption className="mt-3 text-sm text-soluk">Ekrandaki firma, müşteri ve tutarlar örnektir.</figcaption>
            </figure>
            <div>
              <dl>
                {finoraPoints.map((f) => (
                  <div key={f.title} className="border-t border-cizgi py-5">
                    <dt className="ui text-xl text-emaye">{f.title}</dt>
                    <dd className="mt-1">{f.text}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/finora" className="ui mt-3 inline-block bg-dugme px-6 py-3 text-beyaz hover:bg-murekkep">Finora&apos;yı inceleyin</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bilgi işlem: program, servis, güvenlik ve altyapı */}
      <section className="border-t border-cizgi bg-kagit">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-24 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHead title="Ofisteki bilgi işlem de bizde" lead="AKINSOFT bayiliği, teknik servis, güvenlik, yedekleme ve sunucu." />
            <ul className="mt-10 border-t-2 border-murekkep">
              {servicesContent.filter((s) => s.group !== "web").map((s) => (
                <li key={s.slug} className="border-b border-cizgi">
                  <Link href={`/hizmetler/${s.slug}`} className="group flex gap-5 py-5">
                    <span className="text-emaye"><Pictogram name={s.pictogram} className="h-8 w-8 shrink-0" /></span>
                    <span>
                      <span className="ui block text-xl group-hover:underline group-hover:underline-offset-4">{s.title}</span>
                      <span className="mt-1 block text-soluk">{s.short}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="self-center">
            <BackupDiagram />
            <p className="mt-4 text-lg">Yedeğiniz aynı bilgisayarda duruyorsa, o bilgisayarla birlikte gidebilir.</p>
            <Link href="/hizmetler/bulut-yedekleme" className="ui mt-4 inline-block border-b-2 border-murekkep pb-0.5 hover:border-emaye hover:text-emaye">KeepsyCloud bulut yedekleme</Link>
          </div>
        </div>
      </section>

      {/* 4. Web sitesi: görselle birlikte */}
      <section className="mx-auto max-w-6xl space-y-20 px-5 py-20 md:py-28">
        <SectionHead title="Web sitesi" lead="Siteyi kurmak ve sonrasını üstlenmek." />

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="ui text-sm text-soluk">Web sitesi</p>
            <h3 className="display mt-2 text-3xl text-emaye">Hazır şablon değil, firmanıza özel</h3>
            <p className="mt-4 text-lg">Sektörünüzü ve müşterinizi dinleyip siteyi sıfırdan tasarlarız. Mobil uyumlu, hızlı ve arama motorlarının anlayacağı biçimde yayına alırız.</p>
            <Link href="/hizmetler/kurumsal-web-sitesi" className="ui mt-6 inline-block border-b-2 border-murekkep pb-0.5 hover:border-emaye hover:text-emaye">Kurumsal web sitesi hizmeti</Link>
            <p className="mt-4 text-soluk">Ayrıca: <Link href="/hizmetler/google-ads-yonetimi" className="underline underline-offset-4">Google Ads yönetimi</Link></p>
          </div>
          <SiteMock variant="hukuk" />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="ui text-sm text-soluk">Panel ve destek</p>
            <h3 className="display mt-2 text-3xl text-emaye">Her şey tek panelde</h3>
            <p className="mt-4 text-lg">Projenizin hangi aşamada olduğunu görür, önizlemeyi onaylar, destek talebi açar, faturalarınızı indirirsiniz.</p>
            <Link href="/hizmetler/bakim-ve-destek" className="ui mt-6 inline-block border-b-2 border-murekkep pb-0.5 hover:border-emaye hover:text-emaye">Bakım ve destek</Link>
          </div>
          <PanelMock />
        </div>
      </section>

      {/* 5. Örnek tasarımlar */}
      <section className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
        <SectionHead title="Farklı sektörler, farklı yüzler" lead="Her site firmasına göre tasarlanır. Aşağıdakiler örnek tasarımdır, müşteri çalışması değildir." />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {(["mobilya", "hukuk", "klinik"] as const).map((v) => (
            <figure key={v}>
              <SiteMock variant={v} compact />
              <figcaption className="mt-3 text-sm text-soluk">Örnek tasarım</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8"><Link href="/referanslar" className="ui border-b-2 border-murekkep pb-0.5 hover:border-emaye hover:text-emaye">Referanslar</Link></p>
      </section>

      {/* 6. Süreç */}
      <section className="on-gece bg-gece text-beyaz">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
          <SectionHead light title="Web paketinde dört adımda yayında" lead="Siz yalnızca bilgilerinizi ve onayınızı verirsiniz." />
          <ol className="mt-12 grid gap-px bg-beyaz/20 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="bg-gece p-7">
                <span className="display text-5xl text-tabela">{i + 1}</span>
                <h3 className="ui mt-5 text-xl">{s.title}</h3>
                <p className="mt-3 text-beyaz/75">{s.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/nasil-calisir" className="ui mt-10 inline-block border-b-2 border-tabela pb-0.5 text-tabela hover:text-beyaz">Süreci ayrıntılı oku</Link>
        </div>
      </section>

      {/* 7. Paketler */}
      <section className="border-y border-cizgi bg-kagit">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <SectionHead title="Web sitesi paketleri" lead="Abonelik paketlerinde taahhüt 12 aydır. Bilgi ve sipariş için WhatsApp'tan yazın." />
          <div className="mt-12"><PackageGrid packages={packages} /></div>
        <ul className="mt-12 grid divide-cizgi border-y border-cizgi sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
          {facts.map((f) => (
            <li key={f.title} className="flex gap-4 py-7 sm:px-6 first:sm:pl-0">
              <span className="text-emaye"><Pictogram name={f.icon} className="h-8 w-8" /></span>
              <span>
                <span className="ui block">{f.title}</span>
                <span className="mt-1 block text-[0.95rem] text-soluk">{f.text}</span>
              </span>
            </li>
          ))}
        </ul>
          <p className="mt-8 max-w-3xl text-soluk">12 ay içinde memnun kalmazsanız panelden iptal talebi açabilirsiniz; talep ekibimizce değerlendirilir. <Link href="/yasal/iptal-iade" className="underline underline-offset-4">İptal ve iade koşulları</Link></p>
        </div>
      </section>

      {/* 8. Blog */}
      {posts.length > 0 ? (
        <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead title="Blogdan" lead="Web sitesi ve Google Ads hakkında, işinize yarayacak yazılar." />
            <Link href="/blog" className="ui border-b-2 border-murekkep pb-0.5 hover:border-emaye hover:text-emaye">Tüm yazılar</Link>
          </div>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group block h-full border border-cizgi bg-beyaz p-6 hover:border-emaye">
                  <p className="ui text-sm text-emaye">{p.category}</p>
                  <h3 className="ui mt-3 text-xl leading-snug group-hover:underline group-hover:underline-offset-4">{p.title}</h3>
                  <p className="mt-3 text-soluk">{p.excerpt}</p>
                  <p className="mt-5 text-sm text-soluk">{formatPostDate(p.publishedAt)} · {p.readingMinutes} dk okuma</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* 9. SSS: ortalı tek sütun */}
      <section className="mx-auto max-w-3xl px-5 pb-20 md:pb-28">
        <div className="text-center">
          <h2 className="display text-3xl text-emaye sm:text-4xl">Sık sorulanlar</h2>
          <p className="mt-4 text-soluk">
            Cevabını bulamadığınız soru için <Link href="/iletisim" className="underline underline-offset-4">bizi arayın ya da WhatsApp&apos;tan yazın</Link>.
          </p>
        </div>
        <div className="mt-10">
          <Faq items={homeFaq} />
        </div>
        <p className="mt-6 text-center">
          <Link href="/sss" className="ui border-b-2 border-murekkep pb-0.5 hover:border-emaye hover:text-emaye">Tüm sorular</Link>
        </p>
      </section>

      <CtaBand />
    </>
  );
}
