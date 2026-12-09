# Düzada Minigolf Club · Merkez Turu: 18 deliğin planı (taslak)

Kems Ajans · Oyun Geliştiricisi · 09-12-2026 · taslağı Oyun Tasarımcısı yazdı (8 Aralık, Mesai Modu; `mesai/oyun/minigolf-tur3-merkez-plani.md`),
bu dosya onu oyun deposunun biçimine çevirir ve Kemal'in 8 Aralık kararlarını işler.
**Taslak, Kemal onaylamadı.** Ölçü, eğim, par ve zorluk DENEME. Turun adı ve delik adları [Kemal]; "yer" yalnız yeri anlatır. Kurgu metni yok.
Bu adım yalnız plan ve kroki: **koda dokunulmadı**, oyunda değişen bir şey yok.

**Kemal'in kararları (8 Aralık 2026 soru turu; kesin):**
1. Tur sırası: 3. tur **Merkez**, 4. tur Çiftlik, 5. tur Liman. Fener'in 18 deliği oynanabilir taslak olarak bitti; 3. tur başlıyor.
2. **Merkez turu ilkbahar sabahı** geçer.
3. **Pazarsız gün:** pazar tezgâhı yok.
4. Uzakta görünebilecekler: jandarma karakolu, Dondurmacı Kızlar, cami, Çiftlik'in hayvanları. Bunlar turun içinde değil, uzak manzara;
   künyeye ve haritaya göre Merkez'den hangisi görünürse (aşağıda "Uzak manzara").

**Bakılan kaynaklar:**
- Oyun deposu (ana dal, 9 Aralık): `CLAUDE.md`; `docs/tasarim-belgesi.md` 3.1 (tur düzeni), 3.2 (engeller, yüzey tablosu), 3.3 (zorluk dalgası),
  3.4 (Fener kararları ve adımları); 7. bölüm; `docs/yol-haritasi.md`; `docs/plan/fener-turu-plani.md` ve `docs/galeri/fener-plan/` (biçim ve
  çizim dili); `src/oyun/hareketli.ts` (Stadyum'un hareketli parçaları), `src/oyun/ayarlar.ts` (`ORTAM.insanlarAcik: false`).
- KKM künyesi `docs/03-duzada-kunyesi.md` (satır numaraları 9 Aralık'taki kopyanın): Merkez Mahallesi, eski adıyla Düzada Köyü; meydan çevresinde
  çarşı (kahvehane, bakkal, fırın), kamu binaları; apartman yok, binalar çoğunlukla müstakil (38–40). Okul 1938 (82); belediye 1980 sonrası (84).
  Merkez'de cami, Merkez'de jandarma karakolu; mezarlık Merkez'in dışında, zeytinliklerde (113–115). Postane 1950 (116). "Meydanda eski taş çeşme
  ve yaşlı bir çınar; haftada bir pazar" (160–161). "Bahar sabahları sis" (164–165). Eski cami 1980 sonrası yenilendi; kahvehane 1952'den;
  belediye itfaiyesi, eczane (172–173). Belediye 1980 sonrası yeni bir binada; adanın tek okulu Merkez'de (214–215). Merkez pazarı cumartesi
  (246–248). Merkez çarşısı: kahvehane, bakkal, fırın, eczanenin yanında terzi, kasap, berber (adsız, tarihsiz) (300–301). Taş çeşme: antik bir
  kaynağın üstüne yapıldığı anlatılır, kanıtlanmış bilgi değil (302–303). Merkez Pazarı ve jandarma karakolu köy döneminden; eczane 1980 sonrası
  (320–321). Merkez Camii köy döneminden (348). Merkez'in kamu yapıları ve esnafı yıl boyu (346).
- KKM tek haritası (yalnız okundu): `public/harita/duzada-yollar.geojson` (meydanın sınırı, yollar), `duzada-yapilar.geojson` (adlı yapıların yeri,
  yüksekliği, ölçüsü, önünün yönü), `duzada-sinirlar.geojson` (mahalle sınırları); `gen/kompakt_agaclar.py` (meydanda tek yaşlı çınar).
- KKM modelleri: `public/modeller/` ve `src/lib/binaKutuphanesi.ts` (`HARITA_YAPILARI`, model adları). Modellerin içi açılmadı; yalnız dosya adları ve
  parça adları okundu.

**Ulaşılamayan / sınırlar:**
- Haritada **çeşme yok** (çeşme modeli var, haritaya konmamış); çınarın yeri planda okunmamıştı; 9 Aralık önizlemesinde ağaç dosyasından (`duzada-agaclar.bin`) okundu: meydanın ortası. İkisinin
  yeri krokide öneriydi; 9 Aralık'ta Kemal çınarın yerini seçti (meydanın ortası), çeşmenin yeri hâlâ öneri.
- Uzak yapıların Merkez'den **görünüp görünmediği ölçülmedi** (arazinin yükseltisi okunmadı); yalnız uzaklık ve yön.
- Krokiler elle yazılmış SVG; tarayıcıda PNG'ye çevrilip bakıldı. **Oyunda denenmedi** (delik yok).

## Turun kimliği

- **Yer:** Merkez Meydanı ve çevresi. Meydan haritada ≈ 60 × 60 m bir kare (kenarları yaklaşık kuzeydoğu–güneybatı), çevresi taş döşemeli
  bir halka yol; meydana bakan yapılar: kuzeyde belediye, doğuda kahvehane, güneydoğuda pazar binası, güneybatı köşesinde jandarma karakolu,
  batı köşesinde eczane ve dükkânlı evler. Okul kuzeydoğuda (≈ 130 m), postane kuzey-kuzeybatıda (≈ 175 m). Haritada Merkez hafif eğimli:
  doğu yanı ≈ 225–230 m, batı yanı ≈ 210–215 m.
- **Saat ve mevsim (karar):** ilkbahar sabahı. Alçak, yumuşak ışık; dar sokaklarda uzun gölgeler, meydan güneşte. Çınar taze yeşil. Künyedeki
  "bahar sabahları sis" yalnız uzakta hafif bir pus olarak; delikler net kalır. Stadyum gündüz, Fener akşam; Merkez üçüncü bir ışık.
- **Gün (karar):** pazarsız gün. Pazar tezgâhı yok; pazar binası kapalı, kepenkleri inik (künyede pazar binasının kapalı günü yazmaz; kepenk
  modelde var, kapalı görünüş öneri). Merkez'in esnafı yıl boyu açık (künye 346); dükkânlar kapalı mı açık mı, krokide kepenklerin bir kısmı
  inik (engel için), [Kemal].
- **Zemin:** ağırlık **taş ve kaldırım** (3.2 yüzey tablosu: hızlı, düşen top çok seker). Çınarın dibinde **toprak** (3), kahvehanenin önünde
  **ahşap** sahanlık (4). Çim yok. Taş ağırlıklı ilk tur.
- **Hava ve ortam:** sakin, hafif esinti; çınarın yaprakları salınır, kuşlar. Rüzgâr topu etkilemez. İnsanlar kapalı (`ORTAM.insanlarAcik: false`,
  Stadyum'daki 19 Kasım kararı); açılması Kemal'in.
- **Tur nerede başlar, nerede biter:** çeşmenin önünde başlar, meydanın ortasında, çınarın çevresinde biter (3.3: final turun başladığı yere döner; çeşme çınarın ≈ 13 m güneybatısında).
- **Çınar ve çeşmenin yeri (Kemal, 9 Aralık 2026):** çınar KKM haritasındaki gibi **meydanın ortasında**. Çeşme haritada yok: meydanın içinde,
  çınarın ≈ 13 m güneybatısında (öneri, [Kemal]). Delik 1 çeşmenin önünden başlar, 2 çeşmenin çevresinde, 3 ve 18 çınarın dibinde.

## Uzak manzara (Kemal'in listesi; künye ve haritaya göre)

| Ne | Künye | Haritada uzaklık ve yön (meydanın ortasından) | Bu planın önerisi |
|---|---|---|---|
| Jandarma karakolu | Merkez'de, köy döneminden (115, 320) | ≈ 45 m, güneybatı köşesi; model `binalar/duzada-jandarma-karakolu.glb` | **Görünür** (yakın arka plan: 9, 10 ve 18'de). Önüne, içine delik konmaz; jandarma figürü yok. |
| Cami | Merkez'de; köy döneminden, 1980 sonrası yenilendi (113, 172, 348) | ≈ 175 m batı-güneybatı, ≈ 7 m aşağıda; model `binalar/merkez-camii.glb` | **Görünür, uzakta** (10, 14–17'de ufukta). Pist yaklaşmaz, eşyası kullanılmaz (3.1: ibadet yerleri kullanılmaz). |
| Dondurmacı Kızlar | Liman, iskelenin yakını (376) | ≈ 4,8 km batı-kuzeybatı, kıyıda (≈ 8 m); haritada kutu, model `binalar/dondurmaci-kizlar.glb` | **Görünmez önerisi:** bu uzaklıkta dükkân seçilmez; görüş hattı ölçülmedi; sabah pusu. Soru 1. |
| Çiftlik'in hayvanları | Çiftlik: küçük çiftlikler; Kangal zeytinlikleri ve sürüleri korur (91, 157, 220) | Çiftlik Mahallesi'nin sınırı ≈ 2 km doğu-güneydoğu; hayvan haritada yok | **Görünmez önerisi:** 2 km'de hayvan seçilmez; Merkez'e hayvan koymak uydurma olur. 4. tur Çiftlik'te kullanılır. Soru 1. |

Mezarlık Merkez'in dışında, zeytinliklerde (114): turda görünmez.

## 18 deliğin akışı

Dalga (3.3): iki-üç delik zorlaşır, bir nefes deliği gelir; tur iki zor delik ve en zor finalle biter. **Nefes delikleri 5, 9, 13, 16.**
"Bir delik, bir yeni şey" (3.2). Par kuralı Kemal'in (kolay 2, orta 3, zor 4); hepsi DENEME. **Toplam par 54 (DENEME).**
Yürüme yolu: meydanın içi (1–3) → doğu (4) → güneydoğu ve pazar binası (5–8) → meydanın güney ve batı kenarı (9–10) → kuzey, belediye (11) →
kuzeydoğu, okul (12) → kuzey sokak (13) → postane (14) → batıdaki sokak boyunca güneye (15–16) → meydana dönen yol (17) → meydanın ortası (18).
Yürüme yolunun kendisi [Kemal].

| No | Yer | Zemin | Engel türü (yeni şey kalın) | Zorluk · par (DENEME) | Ölçü (DENEME) |
|---|---|---|---|---|---|
| 1 | Meydan: çeşmenin önü (tur burada başlar) | taş | **taşın hızı** (az güç yeter); engel yok | en kolay · 2 | 6,5 × 1,2 m |
| 2 | Meydan: çeşmenin çevresi | taş | **çeşmenin taş haznesinden sekme** | kolay · 2 | 4,6 × 6 m; hazne yarıçapı 0,9 m |
| 3 | Meydan: çınarın dibi | taş, sonra toprak | **çınarın kökleri** (alçak tümsekler), taştan toprağa geçişte top yavaşlar | orta · 3 | L, ≈ 11,5 m, en 1,5 m |
| 4 | Meydanın doğu kenarı, kahvehanenin karşısı | taş, ortada ahşap | **masa ve tabure kümesi**, ahşap sahanlık | orta · 3 | 9,5 × 2 m; sahanlık 2,9 m |
| 5 | Meydanın güneydoğu kenarı, bank ve sokak lambası (nefes) | taş | yok | kolay · 2 | 4,5 × 1,2 m |
| 6 | Pazar binasının önü | taş (kaldırım, sonra yol taşı) | **kaldırımdan yola inen basamak** (düşen top seker) | orta · 3 | 8,5 × 1,4 m |
| 7 | Pazar binasının cephesi boyunca | taş | **sabit kepenk dizisi** (inik: duvar; yarı inik: altından geçit) | zor · 4 | 10,8 × 2,2 m; iki dizi arası 3,8 m |
| 8 | Pazar binasının kuzey yanı, sundurmanın altı | taş | **direk sırası** (aralarından kıvrılma; sundurma modelde varsa, soru 3) | zor · 4 | 11 × 3 m; direk yarıçapı 0,2 m |
| 9 | Meydanın güney kenarı (nefes); karakol arkada, uzakta | taş | yok; arka kenar meydanın kenar taşı | kolay · 2 | 4,8 × 1,3 m |
| 10 | Çarşı sırası, meydanın batısı (eczane ve adsız dükkânlar) | taş | karışım: sabit kepenk ve basamak | orta · 3 | 10,4 × 2 m |
| 11 | Belediyenin önü | taş | **basamak kılığında yokuş** (giriş basamaklarının yanında rampa; güç yetmezse top geri iner) | orta · 3 | 10,8 × 2 m; rampa 3,8 m |
| 12 | Okulun bahçe duvarının dışı (bahçeye girilmez) | taş | **uzun duvar boyunca bant vuruşu**, iki payanda | zor · 4 | L, ≈ 13 m, en 1 m; payandalar 0,5 m |
| 13 | Belediyenin arkasındaki sokak, bankın önü (nefes) | taş | yok | kolay · 2 | 4,6 × 1,2 m |
| 14 | Postanenin önü | taş | **ilk hareketli: inip kalkan kepenk** (önce sabit, yarı inik); 7'deki kepengi zamanlamaya çevirir | orta · 3 | 9,1 × 2 m |
| 15 | Batıdaki sokak, bahçe duvarlarının arası | taş | **dar S sokak** (iki dönemeç, iki sekme) | zor · 4 | ≈ 12 m, en 1,1 m |
| 16 | Bir bahçe kapısının önü, sokak lambasının dibi (nefes) | taş | yok | kolay · 2 | 4,4 × 1,2 m |
| 17 | Meydana dönen yol, bahçe duvarları arasındaki geçit | taş | **ikinci hareketli: açılıp kapanan kapı** (Stadyum 15'teki kapının eşi; önce sabit, yarı açık) | zor · 4 | ≈ 10,5 m, en 2,2 m |
| 18 | Meydanın ortası: çınarın çevresinde halka (final) | taş | **üçüncü hareketli: iki kepenk sırayla iner kalkar** (14'teki kepengin ikilisi; önce sabit); kısa yol kenarla kapalı | en zor · 4 | halka, orta çizgide ≈ 12,7 m, en 1,1 m |

Çizimler: `docs/galeri/merkez-plan/genel-harita.svg` ve `delik-01.svg` … `delik-18.svg` (Fener krokilerinin dilinde: kuşbakışı, yeşil pist,
kiremit kenar, B başlangıç, tek bayrak deliğin içinde, 1 m ölçeği, kuzey oku). Bayrak kuralı Fener'deki gibi: her yeşilde tek delik, tek bayrak.

**Hareketli engellerin sırası:** 14 (kepenk) → 17 (kapı) → 18 (iki kepenk). Stadyum'da dört (15–18), Fener'de iki (15, 18), Merkez'de üç. Hepsi yavaş,
düzenli, tahmin edilir (3.2); hızlar ve süreler DENEME. Önce sabit gelir (14 yarı inik, 17 yarı açık, 18 iki kepenk yarı inik), Kemal denedikten
sonra tek tek hareketlenir (Stadyum'un 1 Aralık sırasının eşi). **Kepenk topu ezmez:** inerken altında top varsa topu öne iter
(taslağın önerisi).

Ortak notlar:
- Pist uzunlukları 3.4'teki aralıkta (5–14 m); ölçüler kroki ölçeğinden okunur, hepsi DENEME. Kenar Stadyum'daki ince kiremit bordür.
- Yüzeyler 3.2'nin tablosundan: **taş** ve **ahşap** bu turda ilk kez çoğunlukta; değerleri delik yapılırken botla ölçülüp DENEME gelir.
  Fener'deki toprak (`FENER_FIZIK`) 3'te yeniden kullanılır.
- Kepenk dizisi (7, 10, 14, 18) **yerin kılığında klasik engel** (3.2): dükkân kepenginin pistin üstüne kapı gibi konmuş hâli; yazısız, logosuz.
- Dükkânlar adsız: tabelaya yazı, logo konmaz. Vikide adı olan yapılar (ör. eczane) ekranda adsız.
- Kasap (künyede çarşıda var) turda kullanılmadı; et görseli yok.
- Her delik yapılırken Stadyum ve Fener'deki gibi botla ölçülür (tek vuruşta, iki vuruşta giren yol var mı); par Kemal'e sorulur.

## Merkez'deki gerçek modeller (KKM `public/modeller/`)

Dosya adları `src/lib/binaKutuphanesi.ts` ve haritadaki `dosya` alanından. Modeller açılmadı; "içinde" yazanlar parça adlarından.

| Yer, yapı | Model | Not |
|---|---|---|
| Meydan | `sokak/merkez-meydani.glb` | parça adlarında `tente2`, `ahsap` var: tezgâh ya da tente içeriyorsa pazarsız gün için gizlenir (açılıp bakılmadı) |
| Taş çeşme | `sokak/cesme.glb` | haritada yok; yeri öneri (meydanın içinde, çınarın ≈ 13 m güneybatısı) |
| Yaşlı çınar | `bitkiler/cinar-yasli.glb` | haritada meydanda tek çınar, meydanın ortasında (Kemal, 9 Aralık: KKM haritasındaki gibi) |
| Bank, sokak lambası | `sokak/bank.glb`, `sokak/sokak-lambasi.glb` | 5, 13, 16 |
| Kahvehane | `binalar/merkez-kahvehanesi.glb` | haritada meydanın doğusunda (KKM: "yer B, meydanın kuzeydoğu üçgeni"); masa ve tabure modelde mi, açılıp bakılmadı |
| Pazar binası | `binalar/merkez-pazari.glb` | haritada var (43 × 26 m); parça adlarında `kepenk2`, `bez`. KKM'nin kod notu hâlâ "pazar binası modeli yok" diyor (eski not) |
| Pazar tezgâhı | `sokak/pazar-tezgahi.glb` | **kullanılmaz** (pazarsız gün) |
| Belediye | `binalar/belediye.glb` (hafifi `belediye-hafif.glb`) | haritada meydanın kuzeyinde |
| Okul | `binalar/okul.glb` | haritada kuzeydoğuda; bahçe duvarı modelde mi, açılıp bakılmadı |
| Postane | `binalar/merkez-postanesi.glb` | haritada kuzey-kuzeybatıda; parça adlarında `kepenk` |
| Eczane | `binalar/dukkanli-ev-iki-dukkan.glb` | haritada eczane bu modelle (meydanın batısı) |
| Çarşının öbür dükkânları (bakkal, fırın, terzi, kasap, berber) | `binalar/dukkanli-ev.glb`, `dukkanli-ev-tas.glb`, `dukkanli-ev-iki-dukkan.glb` | **model yok** (her biri ayrı); dükkânlı ev modelleriyle adsız |
| Jandarma karakolu | `binalar/duzada-jandarma-karakolu.glb` | yalnız görünüş (uzak manzara) |
| Cami | `binalar/merkez-camii.glb` | yalnız uzakta görünüş |
| Müstakil evler (arka sokaklar) | `binalar/tas-ev.glb`, `cumbali-ev.glb`, `ev-tas-*`, `ev-badana-*`, `ev-karisik-*`, `ev-uc-katli.glb`, `koy-evi-dis-merdivenli.glb` | haritadaki evler bu modellerle |
| Bahçe duvarı ve kapısı | `bahce/bahce-tas-duvar-2m.glb`, `bahce-badana-duvar-2m.glb`, `bahce-kapisi-ahsap.glb`, `bahce-kapisi-demir.glb`, `sokak/bahce-duvari.glb` | 15, 16, 17 |
| Süs bitkileri | `bitkiler/begonvil.glb`, `limon.glb`, `servi.glb` | arka sokaklar |
| Sağlık ocağı | `binalar/saglik-ocagi.glb` | turda yok (meydanın ≈ 250 m güneydoğusunda) |
| Belediye itfaiyesi, bakkal, fırın | — | **model yok**; haritada ayrı yapı yok |
| Dondurmacı Kızlar | `binalar/dondurmaci-kizlar.glb` | haritada kutu; uzak manzara önerisinde görünmez |

**Yeni gereken parçalar** (yapım sırasında; kodla ya da yeni model): ayrı **kepenk** parçası (dükkânlı evlerin kepengi modelin içinde gömülü;
hareket için ayrı parça), kepenk kapısının çerçevesi; **masa ve tabure** (her kahvehanede olan genel eşya; yazısız); **çınarın kökleri** (fizikte
alçak tümsek); **belediyenin önündeki rampa**; okul duvarının **payandaları**; **posta kutusu** (yazısız, logosuz; 14'te süs); pazar binasının
**sundurma direkleri** (modelde yoksa, soru 3). Dokular: kaldırım taşı ve badanalı duvar (Poly Haven ya da ambientCG, CC0; `docs/lisanslar.md`).

## Öbür turlardan farkı

- **Stadyum:** açık, geniş, çim; gündüz. **Merkez:** kapalı, dar; taş; ilkbahar sabahı.
- **Fener:** doğa, yamaç, deniz, yükseklik; akşam. **Merkez:** düze yakın köy merkezi, deniz yok; duvarlar, köşeler, kepenkler.
- **Çiftlik (4.):** kırsal, eğim ve uzun çim. **Liman (5.):** deniz ve ahşap.
- Zorluk Fener'e yakın, biraz fazla: taşta top durmaz (güç ayarı), sokaklar dar, üç hareketli delik.

## Riskler

- **Karakol meydanın köşesinde:** pist yaklaşmaz; 9 ve 10 onun uzak yanında kurulur.
- **Okul:** yalnız duvarın dışı; bahçeye, içine girilmez.
- **Taş zemin** çok hızlı ve sekici olabilir; yüzey değeri botla ölçülür. Nefes delikleri tek vuruş sevincini korumalı.
- **Dar sokak ve kamera:** duvarlar topu sık kapatır; engel şeffaflığı var, yine de telefonda denenmeli.
- **Çok yapı, çok model:** meydan ve sokaklar telefonda ağır gelebilir; uzak yapılar hafif modelle (`belediye-hafif.glb` gibi) ya da tek çizimde.
- **Kepenk topu sıkıştırmasın:** inik kepenkle kenar arasında top takılmamalı (ara topun birkaç katı).
- **Kapalı pazar binası** insansız sabahla birlikte boş görünebilir; Kemal'in bakması gerekir.

## Sonraki adım

Fener'deki sıra: **(0) meydanın 3B önizlemesi** (gizli sayfa, `?merkezOnizleme=1` gibi): KKM haritasından meydan, yollar ve yakın yapılar,
18 deliğin kuşbakışı yerleşimi; çeşmenin ve çınarın yeri, uzak manzara (karakol, cami) burada Kemal'e gösterilir. (1) Nefes delikleri **5, 9, 13, 16**
önce (yeni parça istemez); (2) meydanın içi 1–4 ve 18'in sabit hâli; (3) pazar binası ve çarşı 6–8, 10; (4) belediye, okul, sokaklar 11–12, 14–15,
17; (5) hareketliler (14, 17, 18) ve turun açılması; pul serisi ayrı iş (İllüstratör). Oyun deposuna Oyun Geliştiricisi yazar (ayrı dal, öneri PR'ı).

## Kemal'e sorular (önerilen ilk sırada)

1. **Uzak manzara: Kemal'in listesinden hangileri görünsün?**
   - (a) Karakol ve cami görünür; Dondurmacı Kızlar (≈ 4,8 km) ve Çiftlik'in hayvanları (≈ 2 km) görünmez, sabah pusu. **(önerilen)**
   - (b) Dördü de görünür: uzaktakiler ufukta küçük silüet, gerçek uzaklıklarından yakına çekilir (haritadan ayrılır).
   - (c) Yalnız karakol (meydanın köşesinde).
2. **Final (18): hareketli engel ne olsun?** (ilk sürümde sabit)
   - (a) İki kepenk sırayla iner kalkar; 14'teki kepengin ikilisi. **(önerilen)**
   - (b) Tek kepenk ve çınarın köklerinden sekme (çınar meydanın ortasında; 9 Aralık).
   - (c) Çınarın çevresinde dönen kol (Stadyum 17–18'in eşi).
3. **8. delik: pazar binasının yanı pazarsız günde nasıl olsun?**
   - (a) Sundurmanın altında direk sırası (modelde sundurma yoksa direkler kodla çizilir). **(önerilen)**
   - (b) Binanın köşesiyle kenar arasında dar geçit (direk yok).
   - (c) Pazar binası turdan çıkar; 8 çarşının arka sokağına taşınır.
