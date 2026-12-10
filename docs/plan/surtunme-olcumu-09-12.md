# Sürtünme ölçümü ve tek zemin tablosu (9 Aralık 2026; öneri, `ajans/surtunme-tablosu`)

> **Öneri · Kemal onaylamadı.** Yeni değerler DENEME. Ölçüm oyunun kendi fizik koduyla bilgisayarda yapıldı; gerçek telefonda
> denenmedi.

> **10 Aralık (Kemal, "Eskisi gibi kalsın"):** sert zeminler (beton, karo, taş, kaya) bu belgedeki "Önce" değerine, 0,4'e döndü
> (`ajans/sert-zemin-eski`). Toprak yokuşları ve iki toprak böyle kaldı. Aşağıdaki "Sonra" sütunları 9 Aralık önerisinin ölçümüdür.

Kemal (9 Aralık, Minigolf'ü oynadıktan sonra): "Top sürtünmesi her bölümde aynı değil; bazı delikler sanki buz üstünde."

## Kısaca

- **Neden kayıyordu:** sert zeminlerin hepsi (Stadyum'da beton ve karo, Fener'de kaya ve taş) çimden çok daha az yavaşlatıyordu:
  0,4 m/s², çimde 0,65. Aynı vuruşla top bu zeminlerde çimin **1,6 katı** yol alıp **1,6 kat** uzun yuvarlanıyordu. Kaygan bulunan delikler:
  **Stadyum 6 (tribünün basamağı), 7, 8, 12, 13, 14, 15, 16; Fener 6, 7, 14, 15, 16, 18.** En belirgini Stadyum 8: köprünün hafif
  eğimli betonunda yokuş aşağı yuvarlanan top neredeyse hiç yavaşlamıyordu (%40 güçlü bir vuruş 19 saniye sürdü).
- **Ne değişti:** bütün zeminlerin yavaşlaması tek bir tabloda (`src/oyun/zeminler.ts`). Stadyum'un ve Fener'in bütün delikleri
  yalnız buradan okur; delik içinde elle verilmiş zemin değeri kalmadı. Sert zeminler çim kadar yavaşlatır (0,4 → 0,65, DENEME):
  hiçbir zemin çimden hızlı değil. Çim, toprak, kum, kuru ot aynı kaldı.
- **Yuvarlanma sesi** (#62 ile birleşince): ses zemini artık sürtünmeden değil, aynı tablodaki zemin türünden seçer (her zemin kutusu
  türüyle işaretli: `zeminli`). Beton, karo, taş, kaya yine sert ses; çim, toprak, kuru ot boğuk; kum hışırtılı.
- **Değişmeyen:** deliklerin biçimi, ölçüsü, engeller, par; vuruş gücü; düşen topun sekmesi (sert zemin hâlâ daha çok seker).
- **Par:** fizikle oynayan bot her deliği önce de sonra da par içinde bitirdi (36 deliğin hepsi).

## Tek zemin tablosu (`src/oyun/zeminler.ts`)

Yavaşlama: düz zeminde yuvarlanan topun hızı saniyede bu kadar azalır (m/s²). Aynı vuruşta yol yavaşlamayla ters orantılı.
"%50 güç" = topun ilk hızı 3,0 m/s (oyunun güç eğrisi: 8,5 × 0,5^1,5); yol ve süre 80 m'lik düz bir zeminde ölçüldü.

| Zemin | Nerede | Önce | Sonra | %50 güçle yol · süre (önce → sonra) | Kaynak |
|---|---|---|---|---|---|
| Çim | Stadyum 1–6, 10, 12, 18 | 0,65 | 0,65 | 7,0 m · 4,8 sn | Kemal'in isteği (6 Aralık: "çimde top çok gidiyor"); değer DENEME |
| Saha toprağı | Stadyum 6, 9, 10, 11, 12, 17 | 0,65 | 0,65 (her zaman çimle aynı) | 7,0 m · 4,8 sn | Karar (Kemal, 6 Aralık: "çimle aynı olsun") |
| Patika toprağı | Fener 1–5, 8–13, 17 | 1,0 | 1,0 | 4,5 m · 3,2 sn | Karar (Kemal, 9 Aralık: "uygun") |
| Beton | Stadyum 6 (basamak), 7, 8, 12, 15, 16 | 0,4 | **0,65** | 11,3 m · 7,7 sn → 7,0 m · 4,8 sn | DENEME |
| Karo | Stadyum 13, 14, 15 | 0,4 | **0,65** | 11,3 m · 7,7 sn → 7,0 m · 4,8 sn | DENEME (aşağıda soru 2) |
| Taş | Fener 14, 15, 16 | 0,4 | **0,65** | 11,3 m · 7,7 sn → 7,0 m · 4,8 sn | DENEME |
| Kaya | Fener 6, 7, 18 | 0,4 | **0,65** | 11,3 m · 7,7 sn → 7,0 m · 4,8 sn | DENEME |
| Kum | Stadyum 11 | 2,5 | 2,5 | 1,8 m · 1,4 sn | DENEME (29 Kasım) |
| Kuru ot | Fener 4, 8, 10, 17 | 1,6 | 1,6 | 2,8 m · 2,1 sn | DENEME |

Durma: top 0,02 m/s'nin altına inip 0,2 saniye öyle kalınca durmuş sayılır (`FIZIK.durmaHizi`, `durmaSuresi`; değişmedi). Yavaşlama
sabit olduğu için top düz zeminde sona doğru sürünmez: son 0,2 m/s'lik yavaşlama çimde ve sert zeminlerde artık ≈ 0,5 sn (önce sert
zeminde ≈ 0,65 sn). Eğimde aynı kural: eğimin yerçekimi payı (≈ 9,81 × eğim oranı) zeminin yavaşlamasından büyükse duran top yokuş aşağı
kendiliğinden kayar; küçükse durur. Fener 16'nın basamakları bilerek eğik (payı ≈ 1,17): top yine durmadan iner.

## Delik delik ölçüm (önce ve sonra)

Nasıl ölçüldü: her delikte topun yuvarlanabildiği her zemin parçasında (fizikteki zemin kutuları) 25'e kadar rastgele nokta seçildi;
top oraya kondu, 16 yöne aynı hızla (1,5 m/s; dar yerde 1,0 ya da 0,6) vuruldu. Hiçbir şeye çarpmadan, deliğe yaklaşmadan ve parçadan
çıkmadan duran vuruşlardan yavaşlama hesaplandı (yavaşlama = hız² / (2 × yol)); tabloda ortanca. "%50 güçle yol · süre" bu yavaşlamadan
(ilk hız 3,0 m/s). Eğik parçalarda: duran top kendiliğinden kayıyor mu (konan topların kaçı) ve yokuş aşağı net yavaşlama (zeminin
yavaşlaması eksi eğimin payı; 0'a yakınsa top yokuş aşağı neredeyse hiç yavaşlamaz). Ölçülen değer koddaki değerle bütün parçalarda
%0,5 içinde aynı çıktı: kaygan his bir hata değil, zeminin değeriydi. "Kaygan mı": düz zeminde çimden belirgin hızlı (%5'ten çok) ya da
yokuş aşağı net yavaşlama 0,2'nin altında.

| Tur · delik | Zemin | Eğim | Bugünkü yavaşlama (m/s²) | Ölçülen | %50 güçle düz vuruş: yol · süre | Kaygan mı | Sonra: yavaşlama | Sonra: ölçülen | Sonra: yol · süre | Sonra: kaygan mı |
|---|---|---|---|---|---|---|---|---|---|---|
| Stadyum 1 | çim | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 2 | çim | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 3 | çim | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 4 | çim | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 5 | çim | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 6 | çim | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 6 | toprak (Stadyum) | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 6 | beton | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 7 | beton (3 parça) | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 8 | beton (3 parça) | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,648 | 7,0 m · 4,8 sn | hayır |
| Stadyum 8 | beton | %4 | 0,40 | yokuş aşağı net 0,02 | durgan top kayar: 0/25 | **evet** (yokuş aşağı neredeyse yavaşlamıyor) | 0,65 | yokuş aşağı net 0,27 | durgan top kayar: 0/25 | hayır |
| Stadyum 9 | toprak (Stadyum) | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 10 | çim | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 10 | toprak (Stadyum) | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 11 | kum | düz | 2,50 | 2,491 | 1,8 m · 1,4 sn | hayır | 2,50 | 2,491 | 1,8 m · 1,4 sn | hayır |
| Stadyum 11 | toprak (Stadyum) | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 12 | beton (10 parça) | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 12 | çim | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 12 | toprak (Stadyum) | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 13 | karo | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 14 | karo | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 15 | beton | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 15 | karo | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 16 | beton | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 17 | toprak (Stadyum) | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Stadyum 18 | çim | düz | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Fener 1 | toprak (Fener) | düz | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır |
| Fener 2 | toprak (Fener) (2 parça) | düz | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır |
| Fener 3 | toprak (Fener) (3 parça) | düz | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır |
| Fener 3 | toprak (Fener) | %10 | 1,00 | yokuş aşağı net 0,01 | durgan top kayar: 0/25 | **evet** (yokuş aşağı neredeyse yavaşlamıyor) | 1,00 | yokuş aşağı net 0,01 | durgan top kayar: 0/25 | **evet** (yokuş aşağı neredeyse yavaşlamıyor) |
| Fener 4 | toprak (Fener) (4 parça) | düz | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır |
| Fener 4 | kuru ot | düz | 1,60 | 1,594 | 2,8 m · 2,1 sn | hayır | 1,60 | 1,594 | 2,8 m · 2,1 sn | hayır |
| Fener 4 | toprak (Fener) (2 parça) | %8 | 1,00 | yokuş aşağı net 0,21 | durgan top kayar: 0/50 | hayır | 1,00 | yokuş aşağı net 0,21 | durgan top kayar: 0/50 | hayır |
| Fener 4 | kuru ot | %8 | 1,60 | yokuş aşağı net 0,81 | durgan top kayar: 0/25 | hayır | 1,60 | yokuş aşağı net 0,81 | durgan top kayar: 0/25 | hayır |
| Fener 5 | toprak (Fener) | düz | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır |
| Fener 6 | kaya | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Fener 7 | kaya (4 parça) | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Fener 8 | toprak (Fener) (3 parça) | düz | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır |
| Fener 8 | kuru ot | düz | 1,60 | 1,596 | 2,8 m · 2,1 sn | hayır | 1,60 | 1,596 | 2,8 m · 2,1 sn | hayır |
| Fener 8 | toprak (Fener) | %10 | 1,00 | yokuş aşağı net 0,02 | durgan top kayar: 0/25 | **evet** (yokuş aşağı neredeyse yavaşlamıyor) | 1,00 | yokuş aşağı net 0,02 | durgan top kayar: 0/25 | **evet** (yokuş aşağı neredeyse yavaşlamıyor) |
| Fener 9 | toprak (Fener) | düz | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır |
| Fener 10 | toprak (Fener) (4 parça) | düz | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır |
| Fener 10 | kuru ot | düz | 1,60 | 1,596 | 2,8 m · 2,1 sn | hayır | 1,60 | 1,596 | 2,8 m · 2,1 sn | hayır |
| Fener 11 | toprak (Fener) (23 parça) | %4 | 1,00 | yokuş aşağı net 0,61 | durgan top kayar: 0/575 | hayır | 1,00 | yokuş aşağı net 0,61 | durgan top kayar: 0/575 | hayır |
| Fener 12 | toprak (Fener) | düz | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır |
| Fener 13 | toprak (Fener) (2 parça) | düz | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır |
| Fener 14 | taş | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Fener 15 | taş | düz | 0,40 | 0,402 | 11,2 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Fener 16 | taş | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Fener 16 | taş (90 parça) | %12 | 0,40 | yokuş aşağı net -0,77 | durgan top kayar: 2249/2250 | top yokuşta durmaz (bilerek eğik basamak) | 0,65 | yokuş aşağı net -0,52 | durgan top kayar: 2244/2250 | top yokuşta durmaz (bilerek eğik basamak) |
| Fener 17 | toprak (Fener) (8 parça) | düz | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır | 1,00 | 0,999 | 4,5 m · 3,2 sn | hayır |
| Fener 17 | toprak (Fener) (16 parça) | %10 | 1,00 | yokuş aşağı net 0,02 | durgan top kayar: 0/400 | **evet** (yokuş aşağı neredeyse yavaşlamıyor) | 1,00 | yokuş aşağı net 0,02 | durgan top kayar: 0/400 | **evet** (yokuş aşağı neredeyse yavaşlamıyor) |
| Fener 17 | kuru ot (4 parça) | %10 | 1,60 | yokuş aşağı net 0,62 | durgan top kayar: 0/100 | hayır | 1,60 | yokuş aşağı net 0,62 | durgan top kayar: 0/100 | hayır |
| Fener 18 | kaya (2 parça) | düz | 0,40 | 0,400 | 11,3 m · 7,7 sn | **evet** (çimin 1,6 katı yol) | 0,65 | 0,649 | 7,0 m · 4,8 sn | hayır |
| Fener 18 | kaya | %10 | 0,40 | yokuş aşağı net -0,58 | durgan top kayar: 25/25 | top yokuşta durmaz (tepenin kubbesi) | 0,65 | yokuş aşağı net -0,33 | durgan top kayar: 25/25 | top yokuşta durmaz (tepenin kubbesi) |

## Eğim bulguları

- **Stadyum 8 (köprünün rampası, %4, beton):** önce yokuş aşağı net yavaşlama 0,02 (buz gibi); sonra 0,27. Düzeldi.
- **Fener 3, 8, 17 (toprak yokuşlar, %10):** patika toprağının yavaşlaması (1,0) ile %10 eğimin payı (≈ 0,98) neredeyse eşit. Yokuş
  aşağı yuvarlanan top neredeyse hiç yavaşlamaz; yokuş yukarı vurulup gücü yetmeyen top yokuşun ortasında durur, geri yuvarlanmaz.
  Plandaki "güç yetmezse top geri yuvarlanır, başlangıcın arka kenarında durur" (8 ve 17) toprak 0,65 iken doğruydu; 1,0'dan beri değil.
  **Değiştirilmedi:** toprağın hızı Kemal'in kararı (9 Aralık), yokuşun eğimi deliğin biçimi (dokunulmadı). Soru 3.
- **Fener 16 (dönen merdiven, %12, taş):** basamaklar bilerek eğik; top yine durmadan iner. İniş biraz yavaşladı: üstten bırakılan
  topun alta varışı ortanca 8,9 → 10,3 sn (en kısa 6,8 → 7,4 sn; Kemal, 7 Aralık: "iniş ≈ 8 sn").
- **Fener 18 (tepenin kubbesi, %10, kaya):** duran top yokuş aşağı kayar (önce de öyleydi); kayma yavaşladı (net hızlanma 0,58 → 0,33).
- Fener 4 (%8) ve 11 (%4, yan eğim) değişmedi; ikisinde de duran top yerinde kalır.

## Önce ve sonra: topun izi

Aynı vuruş (aynı yön, aynı güç), yukarıdan; kesik kiremit çizgi önce, düz lacivert çizgi sonra.

![Stadyum 8 · köprü](../galeri/surtunme/stadyum-08.png)
![Stadyum 13 · soyunma odası](../galeri/surtunme/stadyum-13.png)
![Fener 6 · burnun ucu](../galeri/surtunme/fener-06.png)

## Par denetimi (botla)

Bot oyunun fiziğiyle oynar, kusursuz parmakla (açıda ve güçte sapma yok): her vuruşta 120 yön × 24 güç dener (hareketli engelli
deliklerde ayrıca 0–3,75 sn bekleyerek), deliğe giren yoksa deliğe yürüme yolu en kısa kalan 6 yeri tutup oradan devam eder. Bot oyuncu
değildir; yalnız "par içinde giren bir yol var mı" sorusuna cevap verir. Delikler değişmedi; yalnız zemin.

| Delik | Par | Önce: vuruş (güçler) | Sonra: vuruş (güçler) | Sonra par içinde |
|---|---|---|---|---|
| Stadyum 1 | 2 | 1 (%92) | 1 (%92) | evet |
| Stadyum 2 | 3 | 1 (%79) | 1 (%79) | evet |
| Stadyum 3 | 3 | 2 (%79 + %54) | 2 (%79 + %54) | evet |
| Stadyum 4 | 4 | 1 (%75) | 1 (%75) | evet |
| Stadyum 5 | 2 | 1 (%63) | 1 (%63) | evet |
| Stadyum 6 | 3 | 1 (%92) | 1 (%79) | evet |
| Stadyum 7 | 4 | 2 (%83 + %58) | 2 (%96 + %46) | evet |
| Stadyum 8 | 4 | 1 (%42) | 1 (%58) | evet |
| Stadyum 9 | 2 | 1 (%100) | 1 (%100) | evet |
| Stadyum 10 | 3 | 1 (%88) | 1 (%88) | evet |
| Stadyum 11 | 3 | 1 (%67) | 1 (%67) | evet |
| Stadyum 12 | 2 | 1 (%75) | 1 (%75) | evet |
| Stadyum 13 | 4 | 1 (%54) | 1 (%63) | evet |
| Stadyum 14 | 4 | 2 (%92 + %100) | 2 (%100 + %50) | evet |
| Stadyum 15 | 3 | 1 (%100 (1,5 sn bekleyip)) | 1 (%100 (3 sn bekleyip)) | evet |
| Stadyum 16 | 4 | 1 (%92) | 1 (%71) | evet |
| Stadyum 17 | 3 | 1 (%75) | 1 (%75) | evet |
| Stadyum 18 | 4 | 1 (%83 (0,75 sn bekleyip)) | 1 (%83 (0,75 sn bekleyip)) | evet |
| Fener 1 | 2 | 1 (%67) | 1 (%67) | evet |
| Fener 2 | 3 | 2 (%100 + %33) | 2 (%100 + %33) | evet |
| Fener 3 | 3 | 1 (%83) | 1 (%83) | evet |
| Fener 4 | 4 | 1 (%96) | 1 (%96) | evet |
| Fener 5 | 2 | 1 (%88) | 1 (%88) | evet |
| Fener 6 | 3 | 2 (%46 + %17) | 2 (%54 + %21) | evet |
| Fener 7 | 4 | 2 (%88 + %42) | 2 (%79 + %29) | evet |
| Fener 8 | 4 | 2 (%96 + %58) | 2 (%96 + %58) | evet |
| Fener 9 | 2 | 1 (%96) | 1 (%96) | evet |
| Fener 10 | 3 | 1 (%88) | 1 (%88) | evet |
| Fener 11 | 4 | 1 (%75) | 1 (%75) | evet |
| Fener 12 | 2 | 1 (%83) | 1 (%83) | evet |
| Fener 13 | 3 | 2 (%71 + %38) | 2 (%71 + %38) | evet |
| Fener 14 | 4 | 2 (%83 + %33) | 2 (%50 + %42) | evet |
| Fener 15 | 3 | 2 (%100 + %54) | 2 (%83 (0,75 sn bekleyip) + %21) | evet |
| Fener 16 | 2 | 2 (%83 + %46) | 2 (%96 + %54) | evet |
| Fener 17 | 4 | 1 (%100) | 1 (%100) | evet |
| Fener 18 | 4 | 1 (%58 (3,75 sn bekleyip)) | 1 (%67 (3,75 sn bekleyip)) | evet |

## Denenmedi

- Gerçek telefonda oynanmadı; yalnız bilgisayarda fizik koduyla ölçüldü.
- Botun ölçümü kusursuz parmakla; parmağın kusuruyla (açıda ve güçte sapma) ortalama vuruş sayısı ölçülmedi. Sert zeminli deliklerde
  (7, 8, 12–16; Fener 6, 7, 14, 15) oyuncu artık daha güçlü vurmak zorunda; zorluk biraz değişmiş olabilir.
- Oyunu açıp dokunmatikle oynayan botlar (`scripts/delik-bot.mjs`, `oyna-bot.mjs`) koşturulmadı.
- Merkez turunun fiziği yok (yalnız önizleme); ölçülmedi.

## Kemal'e sorular (önerilen ilk sırada)

1. **Sert zeminlerin hızı:** (a) çim kadar (0,65; bu öneri); (b) çimden biraz hızlı, 0,55 (top çimin ≈ 1,2 katı gider; 6 Aralık'tan
   önceki çim gibi); (c) eskisi gibi 0,4 (çimin 1,6 katı).
2. **Karo:** 9 Aralık'ta "Stadyum'da toprak ve karo şimdilik böyle kalsın" denmişti; bugünkü "buz gibi" notuyla karo da beton gibi
   0,65'e çekildi. (a) böyle (çim kadar); (b) karo eski hızına (0,4) dönsün (13, 14, 15 yine kaygan).
3. **Fener'in %10'luk toprak yokuşları (3, 8, 17):** toprağın yeni hızıyla top yokuşta dengede (aşağı inerken yavaşlamıyor, yukarıda
   durup kalıyor). (a) böyle kalsın; (b) yalnız yokuşlar biraz daha az eğik olsun (ör. %7; deliğin biçimi değişir, top geri yuvarlanır);
   (c) patika toprağı 0,8 olsun (düzde biraz hızlanır, yokuşta top geri yuvarlanır).
4. **Stadyum'da iki toprak:** saha toprağı çimle aynı (6 Aralık), Fener'in patika toprağı 1,0 (9 Aralık). Tabloda iki ayrı satır.
   (a) böyle; (b) tek toprak, her yerde 1,0 (Stadyum'un toprağı çimden yavaşlar).
