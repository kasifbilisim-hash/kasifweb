import type { FaqItem } from "@/components/faq";

export type ServiceGroupId = "web" | "isletme" | "altyapi";

export const serviceGroups: { id: ServiceGroupId; title: string; lead: string }[] = [
  { id: "web", title: "Web", lead: "Sitenizi kurar, Google'da bulunabilmesi için hazırlarız. Abonelik ve tek seferlik paketlerimiz vardır." },
  { id: "isletme", title: "Program, bilgisayar ve destek", lead: "AKINSOFT programları, bilgisayar servisi ve 12 aylık bakım anlaşması." },
  { id: "altyapi", title: "Güvenlik, yedek ve sunucu", lead: "Verinizi koruyan, yedekleyen ve çalıştıran altyapı." },
];

export type Service = {
  slug: string;
  pictogram: "tasarim" | "reklam" | "bakim" | "arama" | "program" | "servis" | "guvenlik" | "yedek" | "sunucu";
  group: ServiceGroupId;
  /** Hizmet sayfasındaki çizim (app/(site)/hizmetler/[slug]) */
  visual: "site" | "reklam" | "arama" | "bakim" | "akinsoft" | "servis" | "guvenlik" | "yedek" | "sunucu";
  title: string;
  short: string;
  lead: string;
  does: { title: string; text: string }[];
  deliverables: string[];
  forWho: string[];
  notIncluded: string[];
  faq: FaqItem[];
  seoDescription: string;
};

export const servicesContent: Service[] = [
  {
    slug: "kurumsal-web-sitesi",
    pictogram: "tasarim",
    group: "web",
    visual: "site",
    title: "Kurumsal web sitesi",
    short: "Firmanıza özel tasarlanmış, yayına alınmış ve bakımı bize ait site.",
    lead: "Hazır şablonu firmanıza giydirmiyoruz. Sektörünüzü, müşterinizi ve vermek istediğiniz mesajı dinleyip siteyi sıfırdan tasarlıyoruz; yayına alıyor, barındırıyor ve sonrasında bakımını yapıyoruz.",
    does: [
      { title: "Tasarım", text: "Başlangıç formunda anlattıklarınızdan yola çıkıp ana sayfa ve alt sayfaları tasarlarız. Önizleme size panelden gelir; beğenirseniz onaylar, değişiklik isterseniz revizyon talebi açarsınız." },
      { title: "İçerik düzeni", text: "Metinleri siz gönderebilir ya da bizden isteyebilirsiniz. Sayfa başlıkları, görsellerin yerleşimi ve iletişim yönlendirmeleri tasarımın parçasıdır." },
      { title: "Mobil uyum ve hız", text: "Site telefonda, tablette ve masaüstünde düzgün görünür. Görseller sıkıştırılır, gereksiz yük taşınmaz." },
      { title: "Yayın ve barındırma", text: "Siteyi sizin alan adınıza bağlar, güvenli bağlantıyla (HTTPS) yayına alırız. Barındırma abonelik içindedir." },
      { title: "Bakım", text: "Güncellemeler, güvenlik önlemleri ve küçük değişiklikler abonelik süresince bizdedir. Talebinizi panelden açarsınız." },
      { title: "Özel web yazılımı", text: "Hazır paketle çözülmeyen bir ekran, form ya da iş akışı gerekiyorsa önce ne yapılacağını birlikte yazarız, sonra ayrıca teklif veririz." },
    ],
    deliverables: [
      "Firmanıza özel tasarlanmış, mobil uyumlu site",
      "Sizin adınıza kayıtlı alan adı ve güvenli bağlantı",
      "Arama motorlarının sitenizi anlaması için teknik altyapı",
      "İletişim formu ve (isterseniz) WhatsApp, telefon yönlendirmeleri",
      "Panelden destek ve değişiklik talebi",
    ],
    forWho: [
      "Henüz sitesi olmayan, ilk kurumsal sitesini yaptıracak firmalar",
      "Eski ve mobilde bozuk sitesini yenilemek isteyenler",
      "Bir kerelik büyük bütçe yerine aylık, öngörülebilir ödeme isteyenler",
      "Site bakımıyla uğraşmak istemeyenler",
    ],
    notIncluded: [
      "Paket kapsamını aşan işler (ör. çok sayıda ek sayfa ya da özel yazılım) paket fiyatına dahil değildir; ayrıca teklif edilir, onayınız olmadan yapılmaz.",
      "Ürün satışı yapılan e-ticaret altyapısı bu hizmetin kapsamında değildir.",
    ],
    faq: [
      { q: "Siteyi hazır şablondan mı yapıyorsunuz?", a: "Hayır. Tasarım firmanıza ve sektörünüze göre hazırlanır. Ortak yazılım bileşenleri kullanırız ama görünüm ve yerleşim sizin için kurgulanır." },
      { q: "Alan adı kimde kalır?", a: "Sizde. Alan adı sizin adınıza kaydedilir; abonelik bitse de size aittir." },
      { q: "Metinleri ben mi yazacağım?", a: "İsterseniz siz gönderirsiniz, isterseniz bizden yazmamızı istersiniz. Başlangıç formunda bunu seçersiniz." },
      { q: "Siteyi sonradan değiştirebilir miyim?", a: "Evet. Metin, görsel ve küçük düzen değişikliklerini panelden talep olarak iletirsiniz, abonelik süresince bizim tarafımızdan yapılır." },
    ],
    seoDescription: "Firmanıza özel tasarlanan, yayına alınan ve bakımı yapılan kurumsal web sitesi. Abonelik ya da tek seferlik paket, alan adı sizde kalır.",
  },
  {
    slug: "google-ads-yonetimi",
    pictogram: "reklam",
    group: "web",
    visual: "reklam",
    title: "Google Ads yönetimi",
    short: "Hesabın kurulumu, reklam metinleri, anahtar kelimeler ve düzenli optimizasyon.",
    lead: "Reklam hesabı sizin adınıza açılır, reklam bütçesi kartınızdan doğrudan Google'a gider. Biz hesabı kurar, reklamları yazar, aramaları ve bölgeyi ayarlar ve düzenli olarak iyileştiririz.",
    does: [
      { title: "Hesap kurulumu", text: "Google Ads hesabınız yoksa sizin adınıza açılmasına yardım ederiz; varsa mevcut hesabı inceler, düzenleriz. Hesap her zaman size aittir." },
      { title: "Anahtar kelime ve reklam metni", text: "Hizmetlerinizi arayan kişilerin yazdığı aramaları belirler, bunlara uygun reklam metinleri hazırlarız." },
      { title: "Bölge ve hedef", text: "Reklamlar yalnızca hizmet verdiğiniz bölgede, hedeflediğiniz işlem için (arama, form, WhatsApp) gösterilir." },
      { title: "Dönüşüm takibi", text: "Telefon, form ve WhatsApp yönlendirmelerinin hangi reklamdan geldiğini ölçebilmeniz için gerekli takip kurulumunu yaparız." },
      { title: "Düzenli optimizasyon", text: "Fayda sağlamayan aramaları ve reklamları eleriz, bütçenin işe yarayan yere gitmesi için düzenli ayar yaparız." },
    ],
    deliverables: [
      "Size ait, düzgün yapılandırılmış Google Ads hesabı",
      "Hedef aramalara göre hazırlanmış kampanya ve reklam metinleri",
      "Telefon, form ve WhatsApp için dönüşüm takibi",
      "Aylık performans raporu: harcama, tıklama ve dönüşüm özeti",
      "Reklamla ilgili sorularınız için panelden destek",
    ],
    forWho: [
      "Yerel müşteri arayan hizmet firmaları (klinik, hukuk bürosu, atölye, kurs vb.)",
      "Sitesi hazır ama ziyaretçi getiremeyenler",
      "Reklam bütçesini kendi kontrolünde tutmak isteyenler",
    ],
    notIncluded: [
      "Reklam bütçesi hizmet bedeline dahil değildir. Siz belirlersiniz ve kartınızdan doğrudan Google'a ödersiniz.",
      "Belirli sayıda tıklama, arama ya da satış garantisi verilmez; sonuç sektöre, rekabete ve bütçeye göre değişir.",
    ],
    faq: [
      { q: "Reklam bütçesini kim öder?", a: "Siz. Google, harcamayı doğrudan sizin kartınızdan çeker. Bize ödediğiniz aylık bedel yalnızca hizmet bedelidir." },
      { q: "Hesap kimde olur?", a: "Sizde. Hesabın sahibi sizsiniz; biz yalnızca yönetim erişimiyle çalışırız. Abonelik biterse erişimi kaldırırız, hesabınız ve geçmişi sizde kalır." },
      { q: "Ne kadar bütçeyle başlamalıyım?", a: "Sektörünüze ve bölgenize bağlı. Başlangıç formunda hedef aylık bütçenizi yazarsınız; gerçekçi olup olmadığını sizinle konuşuruz." },
      { q: "Sonuç garantisi veriyor musunuz?", a: "Hayır. Kimsenin dürüstçe verebileceği bir garanti değil. Ölçülebilir bir kurulum yapar, düzenli iyileştirir ve ne olduğunu şeffaf biçimde anlatırız." },
    ],
    seoDescription: "Google Ads hesabı kurulumu, reklam metinleri, anahtar kelime ve bölge ayarı, dönüşüm takibi ve düzenli optimizasyon. Reklam bütçesi size aittir.",
  },
  {
    slug: "arama-motoru-uyumu",
    pictogram: "arama",
    group: "web",
    visual: "arama",
    title: "Arama motoru uyumu",
    short: "Sitenizin Google'da bulunabilmesi için teknik altyapı.",
    lead: "Her sitemiz arama motorlarının anlayacağı biçimde kurulur. Bu, bir sıralama garantisi değil; sitenizin Google tarafından düzgün taranıp anlaşılabilmesi için yapılması gereken teknik işlerdir.",
    does: [
      { title: "Teknik altyapı", text: "Doğru başlık yapısı, sayfa başlıkları ve açıklamaları, site haritası, düzgün adresler ve yapılandırılmış veri." },
      { title: "Hız ve mobil uyum", text: "Hızlı açılan, mobilde rahat kullanılan sayfalar. Google bunu değerlendirmede dikkate alır." },
      { title: "Google araçlarının kurulumu", text: "Sitenizin Google tarafından tanınması için gerekli doğrulama ve site haritası gönderimi." },
      { title: "Yerel görünürlük", text: "Firma bilgilerinizin (adres, telefon, çalışma saatleri) site ve Google işletme profilinizle tutarlı olması için yönlendirme." },
    ],
    deliverables: [
      "Arama motoru uyumlu sayfa yapısı ve meta bilgileri",
      "Site haritası ve robots ayarı",
      "Firma bilgileri için yapılandırılmış veri",
      "Google Search Console doğrulaması",
    ],
    forWho: ["Sitesinin Google'da bulunmasını isteyen herkes", "Yerel aramalarda görünmek isteyen firmalar"],
    notIncluded: [
      "Belirli bir anahtar kelimede belirli bir sıra garantisi verilmez; sıralamayı yüzlerce etken belirler.",
      "Düzenli içerik üretimi (blog yazıları vb.) bu hizmetin kapsamında değildir, ayrıca konuşulur.",
    ],
    faq: [
      { q: "Sitem Google'da ilk sırada çıkar mı?", a: "Bunu kimse dürüstçe garanti edemez. Biz sitenizin teknik olarak Google'a hazır olmasını sağlarız; sıralama içeriğe, rekabete ve zamana göre değişir." },
      { q: "Google Ads ile arasındaki fark ne?", a: "Arama motoru uyumu, organik (ücretsiz) sonuçlarda bulunabilirlik içindir ve zaman alır. Google Ads, ücretli reklamdır ve hemen görünür; bütçeniz harcandığı sürece." },
    ],
    seoDescription: "Kurumsal sitenizin Google'da bulunabilmesi için teknik arama motoru uyumu: yapı, hız, site haritası ve yapılandırılmış veri.",
  },
  {
    slug: "akinsoft-cozumleri",
    pictogram: "program",
    group: "isletme",
    visual: "akinsoft",
    title: "AKINSOFT çözümleri",
    short: "Gaziantep'te AKINSOFT bayisiyiz: program seçimi, lisans ve kurulum.",
    lead: "Gaziantep'te AKINSOFT bayisiyiz. İşinizi nasıl yürüttüğünüzü dinler, hangi programın ve lisansın gerektiğini söyleriz.",
    does: [
      { title: "İhtiyaç görüşmesi", text: "Satışı, stoğu, cariyi şu an nasıl tuttuğunuzu ve kaç bilgisayarda çalışacağınızı konuşuruz." },
      { title: "Program ve lisans", text: "İşinize uyan AKINSOFT programını belirler, lisans için teklif veririz." },
      { title: "Kurulum", text: "Programı bilgisayarlarınıza ya da sunucunuza kurarız." },
      { title: "Sonrası", text: "Bilgisayar ve sunucu tarafı için bakım anlaşması, veritabanınız için bulut yedekleme seçeneği sunarız." },
    ],
    deliverables: [
      "İşinize göre program ve lisans önerisi",
      "AKINSOFT lisansı",
      "Bilgisayarınıza ya da sunucunuza kurulum",
    ],
    forWho: [
      "Stok, cari ve satışı deftere ya da tabloya yazan işletmeler",
      "AKINSOFT kullanmaya başlayacak ya da lisans ekleyecek firmalar",
      "Gaziantep'te ulaşabileceği bir bayi arayanlar",
    ],
    notIncluded: [
      "Lisans, donanım ve hizmet bedelleri teklifte ayrıca belirtilir.",
      "Programın yapmadığı bir iş için geliştirme sözü vermeyiz; gerekiyorsa önce konuşuruz.",
    ],
    faq: [
      { q: "Hangi programı almam gerektiğini bilmiyorum.", a: "Arayın ya da WhatsApp'tan yazın. İşinizi ve bilgisayar sayınızı öğrenip size söyleriz." },
      { q: "Verilerim nasıl yedeklenecek?", a: "Veritabanı ve klasör yedeği için KeepsyCloud bulut yedekleme hizmetimizi kullanabilirsiniz." },
    ],
    seoDescription: "Gaziantep AKINSOFT bayisi Kaşif Yazılım: program seçimi, lisans ve kurulum.",
  },
  {
    slug: "bilgisayar-teknik-servis",
    pictogram: "servis",
    group: "isletme",
    visual: "servis",
    title: "Bilgisayar ve teknik servis",
    short: "Masaüstü ve dizüstü bilgisayarda arıza tespiti, onarım ve kurulum.",
    lead: "Açılmayan, yavaşlayan ya da hata veren bilgisayarı inceler, sorunun ne olduğunu ve ne gerektiğini size anlatırız.",
    does: [
      { title: "Arıza tespiti", text: "Sorunun donanımda mı yazılımda mı olduğunu buluruz." },
      { title: "Onarım ve parça", text: "Disk, bellek, güç kaynağı gibi parça değişimlerini ne gerektiğini söyledikten sonra yaparız." },
      { title: "Kurulum", text: "İşletim sistemi, sürücü ve kullandığınız programların kurulumu." },
      { title: "Uzaktan ve yerinde", text: "Uzaktan çözülebilen sorunlara bağlanarak bakarız; gerekirse yerinize geliriz ya da cihaz atölyeye gelir." },
      { title: "Bakım anlaşması", text: "Düzenli destek isteyen işletmeler 12 aylık bakım anlaşması yapar: kapsamdaki sistemlerde uzaktan destek ve atölye işçiliği ücretsizdir." },
    ],
    deliverables: [
      "Arızanın ne olduğuna dair açık bilgi",
      "Onarılmış ya da kurulumu yapılmış cihaz",
      "Parça gerekiyorsa önceden bilgi",
    ],
    forWho: ["Ofis bilgisayarları arıza veren işletmeler", "Dizüstü ya da masaüstü bilgisayarı için servis arayan kişiler"],
    notIncluded: [
      "Parça bedelleri ayrıca ücretlendirilir.",
      "Arızalı diskten verinin kurtarılacağı garanti edilemez.",
    ],
    faq: [
      { q: "Ücreti nasıl öğrenirim?", a: "Arızayı telefonda ya da WhatsApp'tan anlatın; neye bakılması gerektiğini ve ücretlendirmeyi konuşalım." },
      { q: "Bakım anlaşmam yoksa da gelebilir miyim?", a: "Evet. Anlaşma, düzenli destek isteyenler içindir; tek seferlik servis için de arayabilirsiniz." },
    ],
    seoDescription: "Gaziantep Şahinbey'de bilgisayar teknik servisi: arıza tespiti, onarım, parça değişimi ve kurulum.",
  },
  {
    slug: "bakim-ve-destek",
    pictogram: "bakim",
    group: "isletme",
    visual: "bakim",
    title: "Bakım ve teknik destek",
    short: "12 aylık bakım anlaşması ve web sitesi aboneliğinde site bakımı.",
    lead: "İki ayrı iş için bakım veriyoruz: bilgisayar ve sistemleriniz için 12 aylık bakım anlaşması, web sitesi aboneleri için abonelik boyunca site bakımı.",
    does: [
      { title: "Uzaktan destek", text: "12 aylık bakım anlaşmasında, anlaşma kapsamındaki sistemler için uzaktan destek sınırsız ve ücretsizdir." },
      { title: "Yerinde destek", text: "Yerinize gelmemiz gereken işlerde yerinde destek ayrıca ücretlendirilir." },
      { title: "Atölye işçiliği", text: "Anlaşma kapsamında atölyemizde yapılan onarımda işçilik ücreti alınmaz." },
      { title: "Parça", text: "Gereken parça ayrıca ücretlendirilir; önce size bildirir, onayınızı alırız." },
      { title: "Web sitesi bakımı", text: "Abonelik süresince altyapı ve yazılım güncellemeleri, güvenlik önlemleri, yedekleme ve metin, görsel, telefon numarası gibi değişiklikler bizdedir." },
      { title: "Müşteri paneli", text: "Web sitesi aboneleri taleplerini panelden açar, yazışmayı ve dosyaları orada tutar, ödemelerini ve faturalarını görür." },
    ],
    deliverables: [
      "Bakım anlaşmasında: kapsamdaki sistemler için sınırsız, ücretsiz uzaktan destek",
      "Bakım anlaşmasında: ücretsiz atölye işçiliği",
      "Parça değişiminde önceden bilgilendirme ve onay",
      "Web aboneliğinde: bakım, güncelleme ve panelden talep takibi",
      "Web aboneliğinde: taleplerinize 2 iş günü içinde dönüş",
    ],
    forWho: [
      "Bilgisayar arızasında her seferinde yeni birini aramak istemeyen işletmeler",
      "Kendi bilgi işlem personeli olmayan ofisler",
      "Sitesini bir kez yaptırıp sonra sahipsiz kalmaktan yorulanlar",
    ],
    notIncluded: [
      "Yerinde destek ziyaretleri ücretlidir.",
      "Parçalar anlaşma bedeline dahil değildir; onayınızla ayrıca faturalanır.",
      "Anlaşmada yazılı olmayan sistemler ücretsiz uzaktan destek kapsamında değildir.",
      "Web paketinin kapsamını aşan yeni sayfa ve özellik istekleri ayrıca teklif edilir.",
    ],
    faq: [
      { q: "Bakım anlaşması ne kadar süreli?", a: "12 aylıktır." },
      { q: "Uzaktan destek sayıyla sınırlı mı?", a: "Hayır. Anlaşma kapsamındaki sistemler için uzaktan destek sınırsız ve ücretsizdir." },
      { q: "Yerinize geldiğinizde ücret alıyor musunuz?", a: "Evet, yerinde destek ziyaretleri ücretlidir. Cihaz atölyemize geldiğinde işçilik ücretsizdir; parça gerekirse onayınızı alarak ayrıca ücretlendiririz." },
      { q: "Web sitemde değişiklik için nasıl ulaşırım?", a: "Panelinizden yeni talep açarsınız. Web sitesi taleplerinde hedefimiz 2 iş günü içinde dönüş yapmaktır." },
      { q: "Web sitesi yedekleniyor mu?", a: "Evet, site içeriği ve veritabanı düzenli olarak yedeklenir; yedekler en az haftalık alınır." },
    ],
    seoDescription: "Gaziantep'te 12 aylık bilgisayar bakım anlaşması: sınırsız uzaktan destek, ücretsiz atölye işçiliği. Web sitesi aboneliğinde site bakımı.",
  },
  {
    slug: "siber-guvenlik",
    pictogram: "guvenlik",
    group: "altyapi",
    visual: "guvenlik",
    title: "Siber güvenlik",
    short: "Acronis, EDR/XDR, Zyxel USG FLEX güvenlik duvarı ve VPN.",
    lead: "Bilgisayarlarınızı, ağınızın girişini ve dışarıdan bağlantıyı ayrı ayrı ele alırız: uç nokta koruması, güvenlik duvarı ve VPN.",
    does: [
      { title: "Acronis", text: "Bilgisayar ve sunucularınız için Acronis lisansı ve kurulumu." },
      { title: "Acronis Advanced Security", text: "Temel Acronis korumasına ek güvenlik katmanı isteyenler için ayrı paket olarak lisanslanır." },
      { title: "EDR ve XDR", text: "EDR, bilgisayardaki şüpheli davranışı tespit edip incelemeye ve müdahaleye yarar. XDR buna başka kaynaklardan gelen olayları ekler. İkisi de ürün bazında ayrıca lisanslanır." },
      { title: "Güvenlik duvarı", text: "Zyxel USG FLEX cihazını ağınızın girişine kurar, erişim kurallarını işinize göre ayarlarız." },
      { title: "VPN", text: "Evden ya da şubeden ofis ağına bağlanmanız gerektiğinde VPN erişimini kurarız." },
    ],
    deliverables: [
      "İhtiyacınıza göre ürün ve lisans listesi",
      "Acronis kurulumu",
      "Güvenlik duvarı kurulumu ve kural ayarı",
      "Uzaktan çalışanlar için VPN erişimi",
    ],
    forWho: [
      "Müşteri ve muhasebe verisi tutan ofisler",
      "Uzaktan ya da şubeden ofise bağlanan ekipler",
      "Modemin kendi ayarlarından fazlasına ihtiyaç duyan işletmeler",
    ],
    notIncluded: [
      "Hiçbir ürün saldırıya uğramayacağınızı garanti edemez; koruma, güncel tutma ve yedekle birlikte anlam kazanır.",
      "Cihaz ve lisans bedelleri teklifte ayrıca belirtilir.",
    ],
    faq: [
      { q: "EDR ya da XDR şart mı?", a: "Her işletme için değil. Ne sakladığınıza ve kaç cihaz olduğuna bakıp söyleriz; bu modüller ayrıca lisanslanır." },
      { q: "Güvenlik ürünü varken yedek gerekir mi?", a: "Evet. Koruma ürünü riski azaltır, veriyi geri getiren yedektir." },
    ],
    seoDescription: "Gaziantep'te siber güvenlik: Acronis, Advanced Security, EDR/XDR, Zyxel USG FLEX güvenlik duvarı ve VPN kurulumu.",
  },
  {
    slug: "bulut-yedekleme",
    pictogram: "yedek",
    group: "altyapi",
    visual: "yedek",
    title: "Bulut yedekleme: KeepsyCloud",
    short: "Firebird, MSSQL, SQL veritabanı ve klasör yedeği, kurtarma anahtarı yönetimi.",
    lead: "Yedek aynı bilgisayarda ya da yanındaki diskte durursa arıza, hırsızlık ya da fidye yazılımında ikisi birden gidebilir. KeepsyCloud ile yedeğin bir kopyası buluta alınır.",
    does: [
      { title: "Veritabanı yedeği", text: "Firebird, MSSQL ve SQL veritabanlarının yedeklenmesi." },
      { title: "Klasör yedeği", text: "Belge, çizim ve muhasebe dosyalarınız gibi seçtiğiniz klasörlerin yedeklenmesi." },
      { title: "Kurtarma anahtarı", text: "Yedeği geri açmak için gereken kurtarma anahtarının yönetimi." },
      { title: "Kurulum", text: "Neyin yedekleneceğini birlikte belirler, bilgisayarınızda ya da sunucunuzda ayarlarız." },
    ],
    deliverables: ["Yedeklenecek veritabanı ve klasörlerin listesi", "KeepsyCloud yedekleme kurulumu", "Kurtarma anahtarı yönetimi"],
    forWho: ["Muhasebe ve ticari program verisini kaybetmeyi göze alamayan işletmeler", "Yedeği elle, hatırladıkça alan ofisler"],
    notIncluded: [
      "Listeye eklenmeyen klasör ve veritabanları yedeklenmez.",
      "Yedekleme, bilgisayarı virüsten korumaz; güvenlik ayrı bir iştir.",
    ],
    faq: [
      { q: "Hangi veritabanlarını yedekliyorsunuz?", a: "Firebird, MSSQL ve SQL veritabanlarını, ayrıca seçtiğiniz klasörleri." },
      { q: "Kurtarma anahtarı neden önemli?", a: "Yedeği geri açmak için gerekir. Kaybolmaması için nasıl saklanacağını kurulumda belirleriz." },
    ],
    seoDescription: "KeepsyCloud bulut yedekleme: Firebird, MSSQL, SQL veritabanı ve klasör yedeği, kurtarma anahtarı yönetimi.",
  },
  {
    slug: "sunucu-svps",
    pictogram: "sunucu",
    group: "altyapi",
    visual: "sunucu",
    title: "Sunucu ve sVPS",
    short: "Programınız ve veritabanınız için fiziksel sunucu ya da sanal sunucu.",
    lead: "Birden fazla kişinin aynı programa ve veriye bağlandığı yerde sunucu gerekir. İster ofisinizdeki makine ister sVPS sanal sunucu olsun, hangisinin işinize uyduğunu konuşuruz.",
    does: [
      { title: "Seçim", text: "Kullanıcı sayınıza, programınıza ve internet bağlantınıza bakıp fiziksel sunucu mu sVPS mi gerektiğini söyleriz." },
      { title: "Kurulum", text: "Sunucuyu hazırlar, programınızı ve veritabanınızı kurarız." },
      { title: "Erişim", text: "Kimin nereden bağlanacağını ayarlarız; ofis sunucusuna dışarıdan erişim için VPN kurulabilir." },
      { title: "sVPS", text: "Ofiste cihaz bulundurmak istemeyenler için sanal sunucu." },
    ],
    deliverables: ["Fiziksel sunucu ya da sVPS önerisi", "Sunucu kurulumu", "Kullanıcı erişimlerinin ayarlanması"],
    forWho: ["Aynı programı birkaç bilgisayardan kullanan işletmeler", "Şubeden ya da dışarıdan programa bağlanması gerekenler"],
    notIncluded: ["Donanım, sanal sunucu ve lisans bedelleri teklifte ayrıca belirtilir.", "Sunucu kurulumu yedekleme yerine geçmez; yedek ayrıca planlanır."],
    faq: [
      { q: "Ofise sunucu mu, sVPS mi?", a: "Kullanıcıların nereden bağlandığına ve internetinize bağlı. Durumu dinleyip birini öneririz." },
      { q: "AKINSOFT programım sunucuya taşınabilir mi?", a: "Programınıza ve lisansınıza bakmamız gerekir; arayın, birlikte kontrol edelim." },
    ],
    seoDescription: "Sunucu ve sVPS sanal sunucu: ihtiyaca göre seçim, kurulum ve kullanıcı erişimi. Gaziantep.",
  },
];

export const getService = (slug: string) => servicesContent.find((s) => s.slug === slug);
