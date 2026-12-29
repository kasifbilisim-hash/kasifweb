# Tasarım yönü: "Tabela" (Yön A)

Esnaf tabelası ve dükkân camı dili. Hedef kitle (KOBİ, esnaf) zaten bu dünyanın içinde.

Ana tema gök mavisidir. Sarı kaldırılmadı; yalnızca küçük vurgu alanlarında kalır (üst etiket, işaret, adım numarası, odak halkası, logonun koyu zemindeki hali).

## Fontlar
- Başlık: Archivo (Expanded / Black ağırlık, geniş ve ağır, tabela harfi)
- Metin: Newsreader (serif, Türkçe karakter desteği tam; serif olduğu için line-height 1.6+)
- Her ikisi `next/font/google` ile, `subset: ["latin", "latin-ext"]` (ğ, ş, İ, ı için latin-ext şart)

## Renk token'ları (globals.css'e CSS değişkeni olarak)

Marka renkleri: ana `#168BC5`, ikincil `#42A9D8`, açık zemin `#EAF5FB`, koyu metin `#243746`, ana düğme `#11709F`. Sarı `#F2B705` küçük vurgu rengidir.

| Token | Hex | Kullanım |
|---|---|---|
| `--duvar` | `#E3EDF4` | Sayfa zemini (kâğıttan bir tık koyu) |
| `--kagit` | `#EAF5FB` | Açık bölüm ve kart yüzeyi |
| `--cizgi` | `#CFDFEA` | İnce ayırıcı çizgi |
| `--emaye` | `#11638C` | Koyu mavi bantlar; yönetim başlıkları, koyu bağlantı (beyaz üzerinde 6.6:1) |
| `--ana` | `#168BC5` | Marka mavisi: dekoratif ve büyük öğeler. Beyaz yazı için kullanma (3.8:1) |
| `--dugme` | `#11709F` | Ana çağrı düğmeleri ve "Paketleri gör". Beyaz yazıyla 5.5:1 |
| `--ikincil` | `#42A9D8` | Açık mavi büyük yüzeyler (levha, bant). Üstünde yalnızca murekkep metin (4.6:1) |
| `--gece` | `#1C2C39` | Koyu bölümler, kepenk ve açılış ekranı; murekkep'in bir ton koyusu |
| `--tabela` | `#F2B705` | Sarı küçük vurgu: üst etiket, işaret, adım numarası, odak halkası, kepenk çerçevesi. Büyük yüzey ve düğme için kullanılmaz |
| `--tabela-acik` | `#FDF0C2` | Sarının açık hali: küçük not zemini |
| `--murekkep` | `#243746` | Metin ve çizgi |
| `--beyaz` | `#FFFFFF` | Koyu ve düğme zeminde metin, kâğıt yüzeyler |
| `--soluk` | `#4D5F6D` | İkincil metin (duvar üzerinde 5.6:1) |

Kontrast (WCAG oranları, ölçülmüş):
- beyaz / `--dugme` `#11709F`: 5.5:1 (ana düğme, AA)
- murekkep `#243746` / `--ikincil` `#42A9D8`: 4.6:1 (bant ve levha metni, AA)
- murekkep / sarı `#F2B705`: 6.8:1; sarı / gece: 7.9:1
- murekkep / kâğıt `#EAF5FB`: 11:1; murekkep / duvar: 10.3:1
- beyaz / emaye: 6.6:1; beyaz / gece: 14.3:1
- `--dugme` / `--gece`: 2.6:1. Koyu zeminde düğme beyaz kenarlıkla ayrılır (`CallButton` koyu yüzey).
- `--dugme` / `--ikincil` bandı: 2.1:1. Bant üzerinde düğme murekkep kenarlıkla ayrılır.
- `--ana` (`#168BC5`) üzerinde beyaz yazı yalnızca 3.8:1, bu yüzden metin ve düğmelerde kullanılmaz.

Kural: büyük yüzey ve ana düğme sarı olmaz (sarı yalnızca küçük vurgu). Sarı zeminde yalnızca murekkep metin; sarı üzerine beyaz yazı yok.

Odak halkası: açık zeminde koyu dış çizgi (murekkep) ile içte sarı bant; koyu bölümlerde (`.on-gece`) sarı dış çizgi ile içte beyaz bant; emaye bölümde (`.on-emaye`) beyaz dış çizgi ile içte sarı bant.

## Düzen ilkeleri
- Sol hizalı, dev başlıklar kenara taşabilir. Ortalanmış "başlık + alt başlık + 3 kart" kalıbı yok.
- Her bölüm farklı ritimde: tam genişlik emaye bandı, açık mavi (`--ikincil`) bant, dar iki sütun, fiyat levhası.
- Fiyat hero'nun parçası: ilk ekranda fiyat, 12 ay taahhüt ve "reklam bütçesi sizin kartınızdan Google'a gider" yazar.
- İkon, emoji, gradyan, blob, glassmorphism yok. Gölge yok ya da tek tip sert gölge (levha hissi).
- Hareket: yalnızca ilk ekranda tek bir giriş anı. Kaydırınca fade-in yok. `prefers-reduced-motion` saygı görür.
- Odak halkası her zeminde görünür (yukarıdaki kontrast notuna bakın, 3px çizgi).

## İlk ekran (kaba tarif)
Soldan taşan dev başlık: "Siteniz ve Google reklamınız. Ayda 3.000 TL." Altında tek cümle reklam bütçesi ayrımı. Sağda açık mavi (`--ikincil`) zemin üzerine "levha": 12 ay taahhüt, memnun kalmazsan iptal talebi, alan adı sende kalır. Birincil düğme (`--dugme`, beyaz yazı): "Paketleri gör".

## Risk ve önlem
Fazla "esnaf" görünüp kurumsal güveni zayıflatma riski var. Önlem: tipografiyi disiplinli tut, renk sayısını sınırla, metinleri somut ve sakin yaz.
