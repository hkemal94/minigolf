import { ZORLUK } from '../oyun/ayarlar';

// Örnek deliklerin ölçüleri (Kemal, 18 Kasım 2026: "pistler gerçek boyutlarda olsun").
// Birim metre; 3B Dirlik Stadı modeli de metreyle çizilmiş (1 birim = 1 m).
// Kaynağı olan sayı kaynağıyla yazıldı; kaynağı olmayan her değer DENEME (Kemal onaylamadı).

// --- Futbol sahası: IFAB Oyun Kuralları, Kural 1 "The Field of Play"
// (https://www.theifab.com/laws/latest/the-field-of-play/, 18 Kasım 2026'da okundu).
export const IFAB = {
  kaleGenislik: 7.32, // direklerin iç yüzleri arası
  kaleYukseklik: 2.44, // üst direğin alt kenarı
  direkEnCok: 0.12, // direk ve çizgi genişliği en çok
  kaleSahasi: 5.5, // direğin iç yüzünden yana ve sahanın içine
  cezaSahasi: 16.5,
  penaltiNoktasi: 11, // iki direğin ortasından
  ortaYuvarlakYaricap: 9.15,
  koseBayragiEnAz: 1.5, // yükseklik
  koseYayiYaricap: 1, // köşe bayrağından, sahanın içine çeyrek daire (18 Kasım 2026'da yeniden okundu)
  sahaBoyEnAz: 90, // taç çizgisi 90–120 m
  sahaEnEnAz: 45, // kale çizgisi 45–90 m
} as const;

// --- Gerçek minigolf pistleri: Dünya Minigolf Sporu Federasyonu (WMF) norm sistemleri.
// Beton pist: Avusturya federasyonu ÖBGV kural kitabı 2.3 "Minigolf (Concrete)" (WMF-2.4):
// boy 12,00 m, en 1,25 m, başlangıç işareti 30 cm çaplı daire
// (https://www.oebgv.at/uploads/pdf/regelwerk/OEBGV-Re-2.3.pdf, 18 Kasım 2026'da okundu).
// Minyatür ve keçe pist ile top çapı aralığı: Almanca Vikipedi "Bahnengolf" ve "Minigolf" maddeleri
// (ÖBGV ve WMF kural kitaplarına dayanır). WMF'nin kendi sitesi bu oturumda açılamadı.
export const WMF = {
  betonBoy: 12,
  betonEn: 1.25,
  minyaturBoy: 6.25, // "Miniaturgolf" (eternit) pisti
  minyaturEn: 0.9,
  keceBoyEnAz: 9, // keçe pist 9–18 m, en 0,90
  keceBoyEnCok: 18,
  baslangicDairesi: 0.3,
  topCapEnAz: 0.037, // minigolf topu 37–43 mm
  topCapEnCok: 0.043,
} as const;

// --- Top ve delik gerçek ölçüde (Kemal, 18 Kasım 2026: "top ve delik gerçek ölçü").
// Top: golf topunun çapı en az 1,680 inç = 42,67 mm (R&A ve USGA Ekipman Kuralları; İngilizce
// Vikipedi "Golf ball", 18 Kasım 2026'da okundu). WMF'nin 37–43 mm aralığının içinde.
// Delik: 10,8 cm. Karar (Kemal, 18 Kasım 2026). Golf deliğinin çapıyla aynı (4,25 inç = 108 mm).
export const GOLF = {
  topCap: 0.04267,
  delikCap: 0.108, // Kemal, 18 Kasım 2026
} as const;

// --- 3B Dirlik Stadı modelinden ölçülenler (public/modeller/dirlik-stadi.glb; Kems Ajans modeli).
// Model IFAB ölçüleriyle çizilmiş: saha 90 × 58, kale 7,32 × 2,44, kale sahası 5,5, ceza sahası 16,5.
// Model 19 Kasım 2026'da düzeltildi (Kemal): sahanın çimi çevre çimle aynı düzeyde (basamak yok), orta yuvarlak
// sürekli çizgi, çizgi eni 0,12; köşe ve penaltı yayları, penaltı ve orta noktaları, köşe bayrakları modelde.
export const MODEL = {
  sahaBoy: 90,
  sahaEn: 58,
  // A ucundaki kale (x = 0 kale çizgisi; ağ x = -2'ye kadar)
  kaleCizgisiX: 0,
  yakinDirekZ: -32.66,
  uzakDirekZ: -25.34,
  direkEn: 0.14, // modeldeki direk (IFAB en çok 0,12)
  agDerinlik: 2,
  kaleSahasiCizgisiZ: -38.1, // kale sahasının yan çizgisinin ortası (yakın direkten 5,5 m; çizgi z -38,16 … -38,04)
  // Saha çizgileri: en 0,12 (IFAB en çok 0,12). Dış çizgiler sahanın içinde kalır (taç çizgisi z -58 … -57,88).
  cizgiEn: 0.12,
  ortaYuvarlakCizgiEn: 0.12, // orta yuvarlak sürekli çizgi, öbür çizgilerle aynı ende
  // Sahanın çimi çevredeki çimle aynı düzeyde (0). Çizgilerin üstü 0,01; yaylar 0,011; noktalar 0,012.
  cimUstu: 0,
  cizgiUstu: 0.01,
  yayUstu: 0.011,
  noktaUstu: 0.012,
  penaltiNoktasiCap: 0.22, // penaltı ve orta noktası (IFAB çap vermez)
  koseDirekEn: 0.04, // köşe bayrağının direği (boyu 1,5 m; IFAB en az 1,5)
  tacCizgisiZ: -58, // açık tribün yanındaki taç çizgisinin dış kenarı
  // Tribün basamakları (iki tribünde aynı): derinlik ve yükseklik
  basamakDerinlik: 0.85,
  basamakYukseklik: 0.42,
  tahtaEn: 0.4, // basamağın üstündeki oturma tahtası (makette yerine tek tek koltuk çizilir)
  tahtaKalinlik: 0.08,
  tahtaOndenBosluk: 0.1,
  // Açık tribün: x 28–62, ilk basamağın ön kenarı z = -63, altı basamak
  acikTribunOnZ: -63,
  acikTribunX0: 28,
  acikTribunX1: 62,
  acikTribunSira: 6,
  // Açık tribünün ortasındaki taş merdiven: x 44,4–45,6 (en 1,2 m), basamaktan 3 cm yüksek
  merdivenEn: 1.2,
  // --- Adım 2 (delik 6, 8, 9) için ölçülenler
  // Sahayı saran çimin açık tribün yanındaki kenarı (çim z -62'de biter; tribüne kadar 1 m toprak).
  cevreCimKenarZ: -62,
  // Açık tribünün önündeki demir korkuluk: tribün boyunca (x 28–62), her 2 m'de bir direk, üstte tek boru.
  // Direklerin arası boş: top borunun altından geçer, direğe çarpar.
  korkulukZ: -62.6,
  korkulukDirekAralik: 2,
  korkulukDirekEn: 0.08,
  korkulukYukseklik: 1,
  // Tribün merdivenleri (üç tane: x 28–29,2 · 44,4–45,6 · 60,8–62): ilk basamak tribünün ön kenarında, 0,24 m yüksek.
  merdivenIlkBasamak: 0.24,
  bMerdivenX0: 60.8, // B ucundaki merdivenin batı kenarı
  // Açık tribünün arka duvarı (z -68,4 … -68,1; üst sıradan 1,1 m yüksek) ve B ucundaki yan duvarı (x 62 … 62,3).
  arkaDuvarIcZ: -68.1,
  arkaDuvarDisZ: -68.4,
  arkaDuvarYukseklik: 3.62,
  yanDuvarX0: 62,
  yanDuvarX1: 62.3,
  yanDuvarYukseklik: 3.52,
  // Kompleksi saran taş duvar (açık tribünün arkasında): iç yüzü z -71,5, kalınlık 0,5 m.
  // Taşlar tek tek, boyları 2,2–2,5 m arasında değişir. Tribünle arasındaki toprak koridor 3,1 m.
  tasDuvarIcZ: -71.5,
  tasDuvarDisZ: -72,
  // --- Adım 3 (delik 10, 11) için ölçülenler (model, 19 Kasım sürümü; Kems-Ajans #182)
  // Kulüp binası: B ucunda, açık tribün yanındaki köşe. Saha yüzündeki duvar x = 95, arkası 102; z -62 … -50; boy 3,4.
  binaOnX: 95,
  binaArkaX: 102,
  binaZ0: -62,
  binaZ1: -50,
  binaYukseklik: 3.4,
  // Saha yüzündeki kapı (mavi): z -56,6 … -55,2 (en 1,4 m), boy 2,2 m; duvarla bir hizada.
  kapiZ0: -56.6,
  kapiZ1: -55.2,
  // Sundurma: binanın saha yüzünde, bütün boyunca. Dört direk, 0,2 × 0,2 m, boyları 2,5 m; aralarında 3,8–3,9 m.
  // Boy modeldeki gibi kalır (karar: Kemal, 29 Kasım 2026; 19 Kasım'daki "2 m" yerine).
  // Direklerin iç yüzü ile binanın duvarı arası 1,8 m.
  sundurmaDirekX0: 93.0,
  sundurmaDirekX1: 93.2,
  sundurmaDirekleriZ: [-61.8, -57.9, -54.1, -50.2],
  sundurmaDirekBoy: 2.5,
  // Sundurmanın çatısı: duvardan 2,15 m çıkar (x 92,85 … 95), z -62,1 … -49,9; altı dış kenarda 2,47, duvarda 2,90; kalınlık 0,12.
  sundurmaCatiX: 92.85,
  sundurmaCatiZ0: -62.1,
  sundurmaCatiZ1: -49.9,
  sundurmaCatiAltDis: 2.47,
  sundurmaCatiAltDuvar: 2.9,
  sundurmaCatiKalinlik: 0.12,
  // Sahayı saran çim B ucunda x = 94'te, kapalı tribün yanında z = 4'te biter; ötesi toprak (taş duvara kadar).
  cevreCimBUcuX: 94,
  cevreCimKapaliZ: 4,
  // Işık direkleri: dört köşede, 0,6 × 0,6 m beton gövde, 22 m (tepede dört fener). B ucunda kapalı tribün yanındaki: (97, 8).
  isikDirekleri: [
    [-7, -66],
    [-7, 8],
    [97, -66],
    [97, 8],
  ],
  isikDirekEn: 0.6,
  isikDirekBoy: 22,
  // Taş duvarın B ucundaki iç yüzü (x) ve kapalı tribün arkasındaki iç yüzü (z).
  tasDuvarBIcX: 103.5,
  tasDuvarKapaliIcZ: 17.5,
  // --- Adım 4 ve 5 (delik 12, 13, 15, 16, 17, 18) için ölçülenler (model, 19 Kasım sürümü; 29 Kasım'da ölçüldü)
  // Kapalı tribün: x 23–67, ilk basamağın alnı z = 5, on basamak (derinlik ve yükseklik açık tribünle aynı: 0,85 · 0,42).
  // Basamağın önünde oturma tahtası (0,1 m içeride, eni 0,4; krem ve lacivert). Arka duvar z 13,5 … 13,8, boyu 5,3
  // (üst sıradan 1,1 m yüksek); yan duvarlar x 22,7 … 23 ve 67 … 67,3. Üç merdiven: x 23–24,2 · 44,4–45,6 · 65,8–67.
  kapaliTribunOnZ: 5,
  kapaliTribunX0: 23,
  kapaliTribunX1: 67,
  kapaliTribunSira: 10,
  kapaliArkaDuvarIcZ: 13.5,
  kapaliArkaDuvarDisZ: 13.8,
  kapaliArkaDuvarYukseklik: 5.3,
  kapaliMerdivenOrtaX0: 44.4,
  kapaliMerdivenOrtaX1: 45.6,
  // Kapalı tribünün önündeki demir korkuluk: z 4,55 … 4,65, her 2 m'de bir direk (x 23, 25 … 67), üstte boru (1,02 m).
  kapaliKorkulukZ0: 4.55,
  kapaliKorkulukZ1: 4.65,
  // Çatı: kiremit, x 22,4 … 67,6, z 7,12 … 14; altı 7,82 (düz, lacivert), üstü önde 7,9, arkada 9,1 (eğimli).
  kapaliCatiX0: 22.4,
  kapaliCatiX1: 67.6,
  kapaliCatiZ0: 7.12,
  kapaliCatiZ1: 14,
  kapaliCatiAlt: 7.82,
  kapaliCatiOnUst: 7.9,
  kapaliCatiArkaUst: 9.1,
  // Çatının direkleri: arka duvarın üstünde (y 5,3 … 9), her 8 m'de bir (x 23, 31 … 63); kesit 0,28 × 0,25 (z 13,4 … 13,65).
  // Topun yolunda değiller (üst sıradan 1,1 m yukarıda başlarlar).
  kapaliCatiDirekleriX: [23, 31, 39, 47, 55, 63],
  kapaliCatiDirekYariEn: 0.14,
  kapaliCatiDirekZ0: 13.4,
  kapaliCatiDirekZ1: 13.65,
  // Kompleksin A ucundaki kapısı (kapalı tribün yanındaki taş duvarda): demir kanat x 6 … 12, boy 2,6; iki yanında taş
  // ayak (x 5,4 … 6 ve 12 … 12,6; z 17,2 … 18,3; boy 3,6). Taş duvarın dış yüzü z = 18.
  tasDuvarKapaliDisZ: 18,
  kapiAyagiDoguX0: 12,
  kapiAyagiDoguX1: 12.6,
  kapiAyagiZ1: 18.3,
  // Kapalı tribünün önünde iki yedek kulübesi (lacivert, içinde ahşap bank): x 34,8 … 41,2 ve 48,8 … 55,2; z 1,3 … 3,1; boy 2,3.
  yedekKulubeleri: [
    [34.8, 41.2],
    [48.8, 55.2],
  ],
  yedekKulubeZ0: 1.3,
  yedekKulubeZ1: 3.1,
  yedekKulubeBoy: 2.3,
  // Bayrak direkleri: duvarın dışında, kapının iki yanında (x 4 ve 14,5; z 19,2); kesit 0,14 × 0,12, boy 8 m.
  bayrakDirekleri: [
    [4, 19.2],
    [14.5, 19.2],
  ],
  bayrakDirekEn: 0.14,
  bayrakDirekBoy: 8,
} as const;
// Tribün basamağı için dış kaynak (standart) bu oturumda doğrulanamadı; ölçü modelin kendisinden.

// --- DENEME: kaynağı yok, Kemal onaylamadı.
export const DENEME = {
  bordurYukseklik: 0.08, // pist sınırı: ince, yükseltilmiş bordür
  bordurEn: 0.06,
  bayrakBoy: 0.9,
  // Duşlar (oda modelde yok; maket için kodla çizildi)
  dusEn: 2.7,
  dusBolmeBoy: 1.7,
  dusBolmeKalinlik: 0.08,
  dusGecit: 1.0,
  dusDuvarYukseklik: 1.1, // içi görünsün diye kesik
  dusBolmeYukseklik: 0.7, // arkası görünsün diye kesik
  karo: 0.3,
  birikintiYaricap: 0.38,
  // Tribün koltukları (modelde yok; makette kodla çizildi). Koltuğun derinliği modeldeki tahtanın eni.
  koltukEn: 0.43,
  koltukAralik: 0.45, // iki koltuğun ortası arası; arada top geçmez (2 cm)
  koltukSirt: 0.28,
  // Adım 1 (delik 1, 2, 4, 5; saha, çim). Hepsi kaynaksız, Kemal onaylamadı.
  baslangicPayi: 0.45, // başlangıç işaretinin arkasında kalan pist
  delikPayi: 0.3, // deliğin arkasında kalan pist
  ortaYuvarlakYayAcisi: 45, // 1. delik: pistin orta yuvarlak çizgisinde kapladığı yay (derece); boyu 7,19 m
  // Yerin eşyası olarak eklenenler: modelde ve künyede yok; DENEME, Kemal onaylamadı. Yazı, logo yok.
  // Kemal, 19 Kasım 2026: üçü de kalsın, gerçeğe yakın modellensin. Kaynağı olan ölçüler ESYA'da (aşağıda);
  // buradakilerin kaynağı bulunamadı.
  huniTaban: 0.2, // antrenman hunisinin kare tabanı (1. delik)
  huniUc: 0.03, // huninin kesik ucunun çapı
  // 2. delik: antrenman mini kalesi ve içi top dolu file (Kemal, 5 Aralık 2026 gece: sulama başlıkları kalktı, "mini kale ve top
  // filesi"). Satılan küçük antrenman kalelerinin ölçüsüne yakın seçildi; kaynaktan okunmadı, hepsi DENEME.
  miniKaleEn: 0.6, // iki direğin iç arası (kalenin ağzı)
  miniKaleYukseklik: 1.0, // üst direğin yerden yüksekliği (bayrak 0,9 m; çatı filesinin altında kalır)
  miniKaleDerinlik: 0.6, // ağızdan arka fileye
  miniKaleDirek: 0.04, // direklerin kalınlığı (kare kesit gibi hesaplanır, yuvarlak çizilir)
  miniKaleOnu: 0.3, // deliğin kalenin ağzından içeride kalan uzaklığı (delik kalenin içinde)
  // Arka file taç çizgisinin hemen içinde: kalenin arkasında top kalmaz (yanından geçen top çizgiyi geçer, dışarı). Delik böylece
  // taç çizgisinden 0,05 + 0,6 − 0,3 = 0,35 m içeride (19 Kasım'dan beri 1 m'ydi, DENEME).
  miniKaleArkaPay: 0.05,
  topFilesiYaricap: 0.2, // içi top dolu filenin yerde kapladığı yarıçap (yuvarlak engel)
  topFilesiBoy: 0.5, // filenin yüksekliği
  topFilesiOnde: 0.75, // filenin ortasının kalenin ağzından önde kalan uzaklığı (pistin ortasında; düz yolu ve ağzı keser)
  topFilesiSekme: 0.3, // file yumuşak: çarpan topun kalan hızı (bordür 0,72)
  mankenEn: 0.5, // baraj mankeninin omuz eni (5. delik)
  mankenKalinlik: 0.05,
  mankenAralik: 0.55, // iki mankenin ortası arası
  mankenTaban: 0.4, // mankenin yuvarlak ayak tabanının çapı
  ovalYariEn: 1.25, // 5. delik: oval pistin yarı eni (iki pist eni)
  vurguKenarYukseklik: 0.16, // 4. delik: eğik sektirme kenarı öbür kenarın iki katı yüksek, üstü krem
  // Adım 2 (delik 6, 8, 9). Hepsi kaynaksız, Kemal onaylamadı.
  korkulukPistX: 42, // 6. delik: pistin tribüne inen kolunun yeri; 42'deki direk kolun ağzında (zorluk, 19 Kasım)
  kopruKalinlik: 0.1, // eni 0,6 m artık karar (KARAR.kopruEn)
  kopruSahanlikY: 2.4, // köprünün taş duvarın üstüne oturduğu yükseklik (duvar taşları modelde 2,2–2,5 m)
  kopruOluk: 4.5, // 8. delik: başlangıçtan köprünün ağzına, üst sıranın oluğunda (19 Kasım: 3 → 4,5; zorluk)
  kopruAyak: 0.3, // köprünün koridordaki iki ayağı (açıklığın üçte birlerinde; 9. delikte engel)
  koridorBaslangic: 1.5, // 9. delik: başlangıcın köprü ayağına uzaklığı
  // 9. delik: taş duvarın dibinde saha kenarı bankları (Kemal, 19 Kasım 2026; taş sırasının yerine). Statlarda
  // saha kenarında duran sırtsız alüminyum oyuncu bankı. Ölçüler gerçeğe yakın ama kaynaksız: DENEME.
  bankBoy: 2.0, // bankın boyu
  bankDerinlik: 0.3, // oturağın derinliği (duvardan ne kadar çıkar)
  bankYukseklik: 0.45, // oturağın üstü
  bankOturakKalinlik: 0.05,
  bankAyakEn: 0.05, // uçlardaki ayak: dik direk ve yerde bütün derinlik boyunca taban (top geçmez)
  bankAyakPayi: 0.1, // ayağın bankın ucundan içeride kalan payı
  bankTabanYukseklik: 0.05, // ayak tabanının yerden yüksekliği (top 4,27 cm; üstünden geçmez)
  bankAralik: 0.9, // iki bankın arası: topun duvardan sekebildiği açık yer
  // Zorluk (Kemal, 19 Kasım 2026: "bazı delikler fazla kolay görünüyor"). Hepsi DENEME.
  huniKapiAraligi: ZORLUK.delik1HuniKapisi, // 1. delik: deliğin önündeki iki hunilik kapının iç aralığı (19 Kasım 0,30; 5 Aralık
  // zorluk ince ayarı: src/oyun/ayarlar.ts → ZORLUK)
  kosePahDar: 0.6, // 4. delik: pist 0,90 m'ye inince eğik kenarın iki yana boyu
  koridorCepBoy: 2.2, // 9. delik: tribünün köşesinden sonraki cebin boyu (x) ve derinliği (z)
  koridorCepDerinlik: 1.4,
  // Adım 3 (delik 10, 11). Hepsi kaynaksız, Kemal onaylamadı.
  sundurmaPistEn: 2.5, // 10: pistin eni, dış kenardan binanın duvarına (iki beton pist eni); direklerin dışında 0,47 m kalır
  sundurmaBaslangicPayi: 0.8, // 10: başlangıç direklerin hattında, köşedeki direkten (z -50,2) 0,8 m ileride
  sundurmaDelikArkasi: 0.8, // 10: delik direklerin hattında, başlangıçtan sayınca üçüncü direğin (z -57,9) 0,8 m arkasında
  isikGenisEn: 2.5, // 11: pistin direğin çevresinde genişleyen ortası (iki beton pist eni)
  isikGenisBoy: 2.8, // 11: genişleyen ortanın düz kısmı (iki yanında 45° genişleme)
  kumYaricap: 0.85, // 11: direğin dibindeki kumun yarıçapı (kum topu yavaşlatır; yavaşlatma oyuna girince, DENEME)
  // Adım 4 (delik 12, 13, 15; yerler modelde yok, kodla çizilir). Hepsi kaynaksız, Kemal onaylamadı.
  tunelX0: 44, // 12: tünelin iç yüzleri (en 2,0); kapalı tribünün ortasında, orta çizginin hizasında (orta merdiven orada kesilir),
  tunelX1: 46, // iki yedek kulübesinin arasında
  tunelSonZ: 11.6, // 12: tünelin iç ucu (kapalı tribünün altında; ilk basamaktan 6,6 m)
  tunelDuvar: 0.25, // tünelin duvar kalınlığı
  tunelAgizAci: 30, // 12: sahadan tünele gelen kolun tünelle yaptığı açı (derece; tek hafif kıvrım)
  tunelAgizBoy: 4.0, // 12: o kolun boyu (ortasından, tünelin ağzına kadar)
  tunelDelikPayi: 0.7, // 12: deliğin tünelin ucuna uzaklığı
  tunelKapiZ0: 9.15, // 12: soyunma odasının kapısı tünelin batı duvarında (görüntü; 15. delik bu kapı)
  tunelKapiZ1: 10.05,
  kapiEn: 0.9, // 13, 15: soyunma odasının kapısı (kasanın içi)
  soyunmaEn: 4.0, // 13: odanın eni (boyu minyatür norm pist, 6,25 m)
  dolapDerinlik: 0.5, // 13: duvar boyunca dolaplar (önleri kenar gibi seker)
  dolapEn: 0.4, // 13: bir dolap kapağının eni (görüntü)
  dolapBoy: 1.8, // 13: dolabın boyu (fizikte; çizimde içi görünsün diye kesik)
  soyunmaBankDerinlik: 0.4, // 13: soyunma bankının oturağı; altı açık (Kemal, 1 Aralık 2026), ayaklar 9. delikteki gibi
  soyunmaBankYukseklik: 0.45,
  kapiOdaEn: 2.4, // 15: kapının çizildiği yerin eni (tünelin bir parçası ve odanın bir parçası)
  kapiKanatKalinlik: 0.04, // 15: kapı kanadı (sabit: yarı açık, Kemal 1 Aralık 2026; hareketli kapı sonra)
  kapiDuvarX: 2.0, // 15: tünelin duvarı (yerel x 2,0 … 2,2; tünelin eni 2,0)
  // Adım 5 (delik 16, 17, 18). Hepsi kaynaksız, Kemal onaylamadı. Hareketli engeller sonra; şimdi sabit hâlleri.
  blokEn: 0.5, // 16: kayan blok (sabit hâli): pist boyunca eni
  blokDerinlik: 0.4, // 16: pistin enine kalınlığı
  blokYukseklik: 0.25,
  blok18Derinlik: 0.25, // 18: deliğin önündeki blok
  blok18En: 0.6,
  blok18Uzaklik: 0.6, // 18: bloğun ortasının deliğe uzaklığı
  kolKalinlik: 0.06, // 17, 18: dönen kol (sabit hâli): kesit ve yerden yüksekliği
  kolAlt: 0.01,
  kolUst: 0.08,
  kol17Boy: 0.6, // 17: göbekten batıya; kolla kenar arası topa yetmez
  kol18Boy: 1.9, // 18: iki kanatlı kol, pistin ortasında enine; iki yanında 0,27 m boşluk
  kol18Uzaklik: 4.55, // 18: kolun başlangıca uzaklığı (iki bölümün sınırı)
  finalEn: 2.5, // 18: pistin eni (1. delikten geniş; iki beton pist eni)
  bayrakPah: 0.6, // 17: dış köşedeki eğik kenar (duvarın dibinde)
  // Atış işaretleri (yerde): güç halkası ve nişan çizgisi
  gucHalkasiIc: 0.085,
  gucHalkasiDis: 0.11,
  nisanKalinlik: 0.016,
} as const;

// --- Yerin eşyaları (Kemal, 19 Kasım 2026: "kalsın, gerçeğe yakın"). Yerleri DENEME; ölçüleri kaynaktan.
// Künyede ve 3B modelde yoklar; her sahada olan genel eşya. Üstlerinde yazı, logo yok.
export const ESYA = {
  // Huni: en küçük yaygın boy 12 inç = 305 mm (İngilizce Vikipedi "Traffic cone", ABD boyları;
  // 19 Kasım 2026'da okundu). Taban ölçüsü kaynakta yok (DENEME.huniTaban).
  huniBoy: 0.305,
  // 2. delikteki filenin topları: 5 numara futbol topu, çevresi 68–70 cm (IFAB Oyun Kuralları, Kural 2 "The Ball"; bu oturumda
  // kaynaktan okunmadı). Çap 70 / π ≈ 22 cm. (19 Kasım'daki sulama başlığı ölçüleri 5 Aralık gece kalktı; git geçmişinde.)
  futbolTopuCap: 0.22,
  // Baraj (serbest vuruş) mankeni: boy 180 cm (Precision Training "Senior Pro Club Mannequin" ürün sayfası,
  // https://www.precisiontraining.uk.com, 19 Kasım 2026'da okundu). En ve taban kaynakta yok (DENEME).
  mankenBoy: 1.8,
} as const;

// --- Kemal'in verdiği değerler (karar; kaynağı Kemal).
export const KARAR = {
  kopruEn: 0.6, // 8. delik: köprünün eni. Kemal, 19 Kasım 2026: "kenarsız düz beton, 0,6 m kalsın".
} as const;

export const TOP_YARICAP = GOLF.topCap / 2;
