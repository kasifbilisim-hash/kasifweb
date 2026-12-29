# Proje kararları

Onay tarihi: 18.12.2026. CLAUDE.md ile çelişen yerlerde bu dosya geçerlidir (örnek: panel ve yeni hizmetler).

## Kararlar

1. **Google Ads:** mevcut sayfa, paketler, adresler ve SEO değerleri korunur. Yeni hizmet menüsünde ana hizmet olarak öne çıkarılmaz.
2. **Renk:** ana tema gök mavisi (`#168BC5`, ikincil `#42A9D8`, açık zemin `#EAF5FB`, koyu metin `#243746`). Sarı yalnızca küçük vurgu alanlarında kalır.
3. **Ana düğmeler:** `#11709F` üzerine beyaz yazı; kontrast kontrol edilir.
4. **KeepsyCloud:** hazır API varsayılmaz. Müşteri, abonelik ve yedekleme bilgileri önce elle yönetilir; API entegrasyonuna uygun altyapı kurulur. Google Drive depolama, 7 günlük saklama ve müşteri panelinden kurtarma anahtarını görme/kopyalama korunur.
5. **Acronis / Proatak:** API erişimi ve dokümantasyonu beklenir. O zamana kadar lisanslar yönetim panelinden elle girilir; sonradan otomatik eşitleme eklenebilecek şekilde tasarlanır.
6. **Google ile giriş:** müşteri girişi için hazırlanır. Kimlik bilgileri yalnızca ortam değişkenlerinde tutulur. Gerçek bilgiler olmadan çalışıyor gibi gösterilmez.
7. **Müşteri yönetimi:** kullanıcı hesabı ile müşteri kaydı ayrıdır. Bir müşterinin birden fazla kullanıcısı olabilir. Bütün hizmetler tek müşteri profiline bağlanır.
8. **Roller:** yönetici, personel, müşteri. Personel yetkileri modül ve işlem bazında.
9. **Ortak hizmet kaydı:** AKINSOFT, Acronis, KeepsyCloud, sunucu, sVPS ve bakım tek hizmet yapısında; yenileme tarihleri tek takvimde.
10. **Teklif ve sözleşme:** düzenlenebilir şablon, sürüm takibi, PDF, müşteriye gönderme, panelden onay kaydı. Panel onayı nitelikli elektronik imza olarak tanıtılmaz.
11. **Teknik servis:** taleplere personel atanır; yapılan işlem, işçilik, parça, parça fiyatı ve müşteri onayı kaydedilir.
12. **Bakım anlaşması:** 12 ay. Kapsamdaki cihaz ve yazılımlarda uzaktan destek sınırsız ve ücretsiz; yerinde ziyaret ücretli; servise getirilen cihazda işçilik ücretsiz; yedek parça ücretli ve değişimden önce müşteri onayı alınır.

## Çalışma kuralları

- Çalışan özellikler korunur, proje yeniden yazılmaz.
- Aynı dosyada eş zamanlı değişiklik yapılmaz. Her görev test edilir.
- Yapılmamış entegrasyon yapılmış gibi gösterilmez.
- Veritabanı yedeği/ayrı Neon dalı olmadan migration uygulanmaz.

## Google OAuth yapılandırması

Google Cloud Console → APIs & Services → Credentials → OAuth client ID (Web application).

| Alan | Değer |
| --- | --- |
| Authorized JavaScript origins | `http://localhost:3000`, `https://kasifyazilim.com.tr` |
| Authorized redirect URIs | `http://localhost:3000/api/auth/callback/google`, `https://kasifyazilim.com.tr/api/auth/callback/google` |
| Scopes | `openid`, `email`, `profile` |
| Ortam değişkenleri | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (`.env.local` ve Vercel) |

`www` adresi de yayındaysa aynı iki satır onun için de eklenir. Google girişi açılmadan önce e-posta doğrulaması eklenir.

## Bekleyen işler (dışarıdan bilgi gerekiyor)

- [ ] Google OAuth Client ID ve Client Secret
- [ ] Proatak: Acronis API erişimi ve dokümantasyonu
- [ ] KeepsyCloud uygulamasının kaynak kodu (incelenecek) ve varsa API bilgisi
- [ ] Veritabanı için ayrı Neon dalı (migration uygulanmadan önce)
- [ ] VPS / sVPS paket ayrıntıları
