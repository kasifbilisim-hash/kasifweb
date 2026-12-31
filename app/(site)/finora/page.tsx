import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactPair } from "@/components/contact-buttons";
import { Faq } from "@/components/faq";
import { PageHead } from "@/components/page-head";
import { CtaBand, SectionHead } from "@/components/sections";
import { MODULES, PLANS } from "@/lib/finora/plans";
import { getRelease } from "@/lib/finora/release";

export const metadata: Metadata = {
  title: "Kaşif Finora",
  description: "AKINSOFT Wolvox verilerinizi okuyan rapor ve tahsilat programı: kâr, cari, stok, kasa, çek ve şube raporları, tahsilat takibi, cari ekstre ve uyarılar.",
  alternates: { canonical: "/finora" },
};

const WA = "Merhaba, Kaşif Finora hakkında bilgi almak istiyorum.";

const does = [
  { title: "Tahsilat takibi", text: "Bugün aranacak müşterileri sıralar. Verilen ödeme sözünü kaydeder, günü gelince müşteriyi yeniden listeye alır, ödeme Wolvox'a işlenince sözü kapatır." },
  { title: "Kâr hesabı", text: "Satıştan maliyeti ve giderleri düşer, kalan kârı gösterir. Hangi giderin sayılmayacağını siz seçersiniz; seçiminiz raporda yazar." },
  { title: "Hazır raporlar", text: "Satış, alış, cari, stok, kasa, banka, çek ve senet, sipariş, teklif, servis. Hepsi Excel'e ve PDF'e aktarılır." },
  { title: "Kendi raporunuz", text: "Sütunları ve süzgeçleri seçer, raporu kaydeder, isterseniz diğer kullanıcılarla paylaşırsınız." },
  { title: "Cari ekstre ve mutabakat", text: "Logonuzla hazırlanan ekstreyi müşterinize e-postayla gönderirsiniz. Belgenin tasarımını programdan değiştirirsiniz." },
  { title: "Uyarılar", text: "Vadesi geçen alacak, yaklaşan çek, eksiye düşen kasa ya da stok, maliyetin altında satış gibi durumları listeler." },
  { title: "Otomatik rapor", text: "Seçtiğiniz raporu günlük, haftalık ya da aylık hazırlar; klasöre kaydeder ya da e-postayla yollar." },
  { title: "Yazılı soru", text: "\"Bu ay en çok ne sattık?\" diye yazarsınız, ilgili raporu açıp yanıtlar. Yalnızca programın yaptığı işlerle ilgili soruları yanıtlar." },
  { title: "Şube ve firma", text: "Şubeleri ve birden fazla firmayı yan yana görürsünüz. Kullanıcının hangi şubeyi göreceğini yönetici belirler." },
];

const steps = [
  { title: "Kurun", text: "Kurulum dosyasını AKINSOFT veritabanınıza erişen bir Windows bilgisayarda çalıştırın. İlk açılışta yönetici hesabını siz oluşturursunuz." },
  { title: "Bağlayın", text: "Veritabanı bilgilerinizi girin. Firebird ve SQL Server desteklenir. Bağlantı parolası Windows'un kasasında saklanır." },
  { title: "30 gün deneyin", text: "Bütün modüller açıktır." },
  { title: "Lisansınızı alın", text: "Programdaki cihaz kodunu bize iletin, 12 aylık lisans anahtarınızı gönderelim." },
];

const faq = [
  { q: "Finora AKINSOFT kayıtlarımı değiştirir mi?", a: "Hayır. Finora veritabanınızı yalnızca okur; fatura, cari ya da stok kaydı açmaz, değiştirmez, silmez." },
  { q: "Verilerim size ya da internete gider mi?", a: "Raporlar bilgisayarınızda hazırlanır. Lisans denetiminde Kaşif Yazılım’a lisans seri numarası, cihaz kodu ve program sürümü gönderilir. Google Drive yedeklemeyi açarsanız yedekler doğrudan bağladığınız Google hesabına yüklenir. E-posta ile gönderdiğiniz raporlar seçtiğiniz alıcılara gider." },
  { q: "İnternet olmadan çalışır mı?", a: "Evet. Veritabanınıza yerel ağdan ulaşıyorsanız raporlar internetsiz çalışır. E-posta göndermek ve Google Drive’a yedek almak için internet gerekir." },
  { q: "Lisansım bitince ne olur?", a: "Bitişe 30 gün kala program uyarır. Bitişten sonra 15 gün daha kullanabilirsiniz. Sonra program yeni anahtar ister; ayarlarınız ve kayıtlı raporlarınız silinmez, anahtarı girince kaldığınız yerden devam edersiniz." },
  { q: "Bilgisayarımı değiştirirsem?", a: "Yeni bilgisayardaki cihaz kodunu bize iletin, lisansınızı oraya taşıyalım." },
  { q: "Finora, AKINSOFT'un ürünü mü?", a: "Hayır. Finora'yı Kaşif Yazılım geliştirdi. AKINSOFT Wolvox kullanan işletmeler içindir, Wolvox'un yerine geçmez." },
];

const rows: [string, (p: (typeof PLANS)[string]) => string][] = [
  ["Kullanıcı", (p) => String(p.users)],
  ["Firma bağlantısı", (p) => String(p.firms)],
  ["Bilgisayar", (p) => String(p.devices)],
  ["Hazır raporlar, ekstre, Excel ve PDF", () => "Var"],
  ...Object.entries(MODULES).map(([key, name]): [string, (p: (typeof PLANS)[string]) => string] => [
    key === "ai" ? "Yazılı soru (Finora AI)" : name,
    (p) => (!p.modules.includes(key as keyof typeof MODULES) ? "Yok" : key === "ai" ? (p.ai ? `Günde ${p.ai} soru` : "Sınırsız") : "Var"),
  ]),
];

export default function FinoraPage() {
  const release = getRelease();
  return (
    <>
      <PageHead eyebrow="Kaşif Finora" title="Wolvox'taki rakamlar, okunur raporlar" lead="Finora, AKINSOFT Wolvox veritabanınızı okur; ne kazandığınızı, kimden alacaklı olduğunuzu ve neyin geciktiğini gösterir. Kayıtlarınıza dokunmaz.">
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {release ? <a href="#indir" className="ui bg-dugme px-7 py-4 text-lg text-beyaz hover:bg-murekkep">30 gün deneyin</a> : null}
          <ContactPair message={WA} />
        </div>
      </PageHead>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <figure>
          <Image src="/finora/ana-ekran.png" alt="Finora ana sayfası: kârlılık özeti, modüller ve göstergeler" width={1600} height={1000} className="h-auto w-full border border-cizgi" priority />
          <figcaption className="mt-3 text-soluk">Ekran görüntüsündeki firma, müşteri ve tutarlar örnektir.</figcaption>
        </figure>
      </section>

      <section className="border-y border-cizgi bg-kagit">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <SectionHead title="Neler yapar" />
          <dl className="mt-10 grid gap-x-12 md:grid-cols-2">
            {does.map((d) => (
              <div key={d.title} className="border-t border-cizgi py-6">
                <dt className="ui text-xl text-emaye">{d.title}</dt>
                <dd className="mt-2">{d.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-16">
        <SectionHead title="Tahsilat takibi" lead="Kimin ne kadar geciktiği, kimin hangi gün ödeme sözü verdiği aynı listede." />
        <figure className="mt-8">
          <Image src="/finora/tahsilat.png" alt="Finora Tahsilat Takibi ekranı: aranacak müşteriler, ödeme sözleri ve geciken tutarlar" width={1600} height={1000} className="h-auto w-full border border-cizgi" />
          <figcaption className="mt-3 text-soluk">Ekrandaki firma, müşteri ve tutarlar örnektir.</figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionHead title="Paketler" lead="Lisans 12 aylıktır. Sınırlar işinize uymuyorsa teklifte değiştirebiliriz." />
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-y-2 border-murekkep text-left">
            <caption className="sr-only">Finora paketlerinin karşılaştırması</caption>
            <thead>
              <tr className="border-b-2 border-murekkep">
                <th scope="col" className="ui py-3 pr-4">İçerik</th>
                {Object.keys(PLANS).map((p) => <th key={p} scope="col" className="ui py-3 pr-4">{p}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map(([name, value]) => (
                <tr key={name} className="border-b border-cizgi">
                  <th scope="row" className="py-3 pr-4 font-normal">{name}</th>
                  {Object.entries(PLANS).map(([p, plan]) => <td key={p} className="py-3 pr-4">{value(plan)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6">Bilgi ve sipariş için WhatsApp&apos;tan yazın; kullanıcı ve şube sayınıza göre teklif verelim.</p>
      </section>

      <section id="google-drive" className="mx-auto max-w-6xl px-5 pt-16">
        <SectionHead title="Google Drive yedekleme ve gizlilik" />
        <p className="mt-5 max-w-3xl text-lg">
          Yedekleme isteğe bağlıdır. Finora’da kendi Google hesabınızı bağlayıp gün ve saat seçebilirsiniz.
          Yedekler bilgisayarınızdan doğrudan hesabınızdaki Finora Yedekleri klasörüne gider.
        </p>
        <dl className="mt-8 grid gap-x-12 md:grid-cols-2">
          <div className="border-t border-cizgi py-5">
            <dt className="ui text-lg">Finora hangi dosyalara erişir?</dt>
            <dd className="mt-2">
              Google’ın drive.file izni, Finora’nın oluşturduğu veya uygulamayla açtığınız dosyalarla sınırlıdır.
              Finora yedekleri listeler, yükler, günceller ve geri yüklemek için indirir. Google parolanızı almaz.
              Bağlantı anahtarı Windows Kimlik Bilgileri Yöneticisi’nde saklanır.
            </dd>
          </div>
          <div className="border-t border-cizgi py-5">
            <dt className="ui text-lg">Yedeğin içinde ne var?</dt>
            <dd className="mt-2">
              Finora ayarları, müşteri adları, görüşme notları ve ödeme sözleri yedekte bulunabilir.
              Finora yedeğine parolalar ve Wolvox veritabanı dahil edilmez. Yedek dosyası şifresizdir.
              Yedek klasörünü paylaşmayın.
            </dd>
          </div>
          <div className="border-t border-cizgi py-5">
            <dt className="ui text-lg">Ek klasör seçersem ne olur?</dt>
            <dd className="mt-2">
              Seçtiğiniz klasörün ve alt klasörlerinin dosyaları içerikleri değiştirilmeden yüklenir.
              Bilgisayardan sildiğiniz dosyaların Finora kopyaları sonraki başarılı eşitlemede Drive çöp kutusuna taşınır.
              Gizli bilgi içeren klasörleri seçmeyin.
            </dd>
          </div>
          <div className="border-t border-cizgi py-5">
            <dt className="ui text-lg">Yedekler ne kadar saklanır?</dt>
            <dd className="mt-2">
              Finora her kurulumun son 14 uygulama yedeğini tutar, eskilerini Drive çöp kutusuna taşır.
              Bu sınır ek klasöre uygulanmaz. Bağlantıyı kesmek yeni yüklemeleri durdurur.
              Mevcut kopyaları Drive’dan silebilir, Google hesabınızdan erişimi kaldırabilirsiniz.
            </dd>
          </div>
        </dl>
        <p className="mt-3 max-w-3xl">
          Yedek içeriği Kaşif Yazılım sunucularına gönderilmez. Google Drive verileri yalnızca yedekleme,
          eşitleme ve geri yükleme için kullanılır. Destek için{" "}
          <a className="underline underline-offset-4" href="mailto:kasifbilisim@gmail.com">kasifbilisim@gmail.com</a>.
        </p>
        <p className="mt-4 flex flex-wrap gap-5">
          <Link href="/yasal/gizlilik-ve-cerez" className="underline underline-offset-4">Gizlilik ve çerez politikası</Link>
          <Link href="/yasal/kullanim-kosullari" className="underline underline-offset-4">Kullanım koşulları</Link>
        </p>
      </section>

      <section id="indir" className="on-gece bg-gece text-beyaz">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHead light title="Nasıl başlanır" />
            <ol className="mt-8 list-decimal space-y-5 pl-6">
              {steps.map((s) => <li key={s.title}><strong className="ui">{s.title}.</strong> {s.text}</li>)}
            </ol>
          </div>
          <div>
            <h3 className="ui text-xl">Kurulum dosyası</h3>
            {release ? (
              <>
                <p className="mt-3">Sürüm {release.version}, Windows 10 ve 11 (64 bit)</p>
                <a href={release.url} rel="noopener" className="ui mt-5 inline-block border-2 border-beyaz bg-dugme px-7 py-4 text-lg hover:bg-beyaz hover:text-dugme">Finora&apos;yı indir</a>
                <p className="mt-5 text-sm">Kurulum dosyasında kod imzası yoktur; Windows &quot;bilinmeyen yayımcı&quot; uyarısı gösterebilir. Dosyanın değişmediğini SHA-256 değeriyle denetleyebilirsiniz:</p>
                <code className="mt-2 block break-all text-sm">{release.sha256}</code>
              </>
            ) : (
              <>
                <p className="mb-5 mt-3">Kurulum dosyasını şimdilik kendimiz gönderiyoruz. Yazın, birlikte kuralım.</p>
                <ContactPair surface="dark" size="md" message={WA} />
              </>
            )}
            <p className="mt-6 text-sm">Lisans denetiminde işlenen bilgiler <Link href="/yasal/kvkk" className="underline underline-offset-4">KVKK aydınlatma metninde</Link> yazar.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionHead title="Sık sorulanlar" />
        <div className="mt-8"><Faq items={faq} /></div>
      </section>

      <CtaBand title="Kendi verinizle görün." text="Arayın, kurulumu birlikte yapalım; 30 gün deneyip karar verin." />
    </>
  );
}
