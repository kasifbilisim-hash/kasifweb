export const site = {
  name: "Kaşif Yazılım",
  url: "https://www.kasifyazilim.com.tr",
  description:
    "AKINSOFT Wolvox için Kaşif Finora rapor ve tahsilat programı. Gaziantep'te AKINSOFT bayiliği, web sitesi, bilgisayar teknik servisi, siber güvenlik, bulut yedekleme ve sunucu hizmetleri.",
  email: "info@kasifbilisim.com.tr",
  phone: "+90 541 323 89 06",
  // WhatsApp için ayrı numara gerekirse buraya yazın; boşsa telefonla aynı numara kullanılır.
  whatsapp: "",
  address: "ŞAHİNTEPE MAH. 133383 NOLU CAD. UĞUR ÇARŞI A BLOK NO: 6 A/D ŞAHİNBEY/GAZİANTEP",
} as const;

/**
 * Hizmet sağlayıcının resmi kimlik bilgileri: sözleşmelerde, ön bilgilendirmede, KVKK metninde ve
 * taahhütnamede aynen kullanılır. Gerçek bilgiler yalnızca BURADAN girilir; hukuki metinlerin geri kalanı hazırdır.
 */
export const company = {
  tradeName: "Kaşif Yazılım",
  legalName: "Serhat Akçakıl",
  mersis: "", // şahıs işletmesi: MERSİS yok
  taxOffice: "Şahinbey",
  taxNumber: "", // şahıs işletmesi: T.C. kimlik no kesinlikle yayımlanmaz,
  address: "ŞAHİNTEPE MAH. 133383 NOLU CAD. UĞUR ÇARŞI A BLOK NO: 6 A/D ŞAHİNBEY/GAZİANTEP",
  kep: "",
  phone: "+90 541 323 89 06",
  email: "info@kasifbilisim.com.tr",
  website: "kasifyazilim.com.tr",
} as const;

/** Taahhütnamede ve sözleşmelerde tek satırda gösterilen kimlik. */
export const companyLine = `${company.legalName} (${company.tradeName}), Vergi Dairesi: ${company.taxOffice}${company.taxNumber ? ` / ${company.taxNumber}` : ""}${company.mersis ? `, MERSİS: ${company.mersis}` : ""}, Adres: ${company.address}`;

/**
 * Özellik anahtarları. blog: false iken /blog ve yazı sayfaları 404 verir; menüde, alt bilgide, ana sayfada ve
 * sitemap'te görünmez. Yazılar ve yönetim paneli silinmeden durur; true yapınca blog yeniden açılır.
 */
export const features = { blog: false } as const;

export type NavItem = { href: string; label: string; description?: string };

/** Ana menü. "Hizmetler" açılır menüyle, buradaki başlıklar altında gösterilir. */
export const serviceMenu: { title: string; items: NavItem[]; also?: NavItem }[] = [
  {
    title: "Web",
    // Google Ads ana hizmet olarak öne çıkarılmaz; bağlantısı ikincil satırda durur.
    also: { href: "/hizmetler/google-ads-yonetimi", label: "Google Ads yönetimi" },
    items: [
      { href: "/hizmetler/kurumsal-web-sitesi", label: "Kurumsal web sitesi", description: "Tasarım, yayın, bakım ve özel yazılım" },
      { href: "/hizmetler/arama-motoru-uyumu", label: "Arama motoru uyumu", description: "Google'da bulunabilir teknik altyapı" },
    ],
  },
  {
    title: "Program ve destek",
    items: [
      { href: "/hizmetler/akinsoft-cozumleri", label: "AKINSOFT çözümleri", description: "Gaziantep bayisi: lisans ve kurulum" },
      { href: "/finora", label: "Kaşif Finora", description: "Wolvox verisinden kâr, cari ve stok raporları" },
      { href: "/hizmetler/bilgisayar-teknik-servis", label: "Bilgisayar ve teknik servis", description: "Arıza tespiti, onarım, kurulum" },
      { href: "/hizmetler/bakim-ve-destek", label: "Bakım ve teknik destek", description: "12 aylık anlaşma ve site bakımı" },
    ],
  },
  {
    title: "Güvenlik ve altyapı",
    items: [
      { href: "/hizmetler/siber-guvenlik", label: "Siber güvenlik", description: "Acronis, EDR/XDR, güvenlik duvarı, VPN" },
      { href: "/hizmetler/bulut-yedekleme", label: "Bulut yedekleme", description: "KeepsyCloud: veritabanı ve klasör yedeği" },
      { href: "/hizmetler/sunucu-svps", label: "Sunucu ve sVPS", description: "Fiziksel ve sanal sunucu kurulumu" },
    ],
  },
];

/** Hizmet bağlantılarının düz listesi (alt bilgi, site haritası). */
export const services: NavItem[] = serviceMenu.flatMap((g) => (g.also ? [...g.items, g.also] : g.items));

export const nav: NavItem[] = [
  { href: "/finora", label: "Finora" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/nasil-calisir", label: "Nasıl çalışır" },
  { href: "/paketler", label: "Paketler" },
  { href: "/referanslar", label: "Referanslar" },
  ...(features.blog ? [{ href: "/blog", label: "Blog" }] : []),
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

/** Alt bilgide ana menüye ek olarak gösterilen sayfalar. */
export const footerPages: NavItem[] = [
  ...nav.filter((n) => n.href !== "/hizmetler" && n.href !== "/finora"), // Finora alt bilgide hizmetler arasındadır
  { href: "/sss", label: "Sık sorulan sorular" },
];

export const legalPages: NavItem[] = [
  { href: "/yasal/mesafeli-satis", label: "Mesafeli satış sözleşmesi" },
  { href: "/yasal/on-bilgilendirme", label: "Ön bilgilendirme formu" },
  { href: "/yasal/iptal-iade", label: "İptal, cayma ve iade koşulları" },
  { href: "/yasal/kvkk", label: "KVKK aydınlatma metni" },
  { href: "/yasal/gizlilik-ve-cerez", label: "Gizlilik ve çerez politikası" },
  { href: "/yasal/kullanim-kosullari", label: "Site kullanım koşulları" },
];
