// OYNANABİLİR PROTOTİP · ayarlar. Buradaki her değer DENEME'dir: kaynağı olsa da oyundaki seçimi
// Kemal onaylamadı; telefonda denendikten sonra Kemal karar verir (tasarım belgesi 6.4).
// Gerçek ölçüler (top 42,67 mm, delik 108 mm) src/maket/olculer.ts'ten gelir, burada tekrar edilmez.

import { DENEME as GORUNUM_DENEMESI, sahneRengi } from './gorunumDenemesi';

// --- Fizik
export const FIZIK = {
  // Yerçekimi: 9,81 m/s² (gerçek; DENEME değil).
  yercekimi: 9.81,
  // Hesap adımı (saniye). Top en hızlı hâlinde bir adımda yarıçapından az yol alır; duvardan geçemez.
  adim: 1 / 480,
  // Zeminlerin yavaşlaması (çim, toprak, beton, karo, taş, kaya, kum, kuru ot) burada değil: src/oyun/zeminler.ts (tek tablo;
  // 9 Aralık 2026).
  // DENEME · Sekme katsayıları (çarpmadan sonra kalan hızın oranı); kaynağı yok.
  bordurSekme: 0.72,
  direkSekme: 0.6,
  esyaSekme: 0.5, // huni, koltuk
  agSekme: 0.1, // kale ağı topu yumuşak durdurur
  cimZeminSekme: 0.25, // düşen topun çimden sekmesi
  betonZeminSekme: 0.4, // düşen topun betondan sekmesi
  delikKenarSekme: 0.3,
  delikTabanSekme: 0.15,
  // DENEME · Duvara sürtünme (çarpma anında yana kayışı keser); kaynağı yok.
  duvarSurtunme: 0.12,
  // Karar (Kemal, 9 Aralık 2026): tribünde tam güçte vurulan top koltukların üstünden aşabilsin. Koltuğa (oturak ya da
  // sırtlık) bu hızdan (m/s) hızlı çarpan top koltuğun üstünden sıçrar; yavaş top eskisi gibi seker. Eşik DENEME:
  // 7,8 m/s; güç çubuğunun yaklaşık %95 ve üstü (hız = 8,5 × güç^1,5), yani tam güçte. Sıçrayan top yatay hızının
  // koltukAsmaKalan kadarını korur (DENEME). Yalnız Stadyum'un koltukları (7 ve 8. delik); başka engel aşılmaz.
  koltukAsmaHizi: 7.8, // DENEME
  koltukAsmaKalan: 0.8, // DENEME
  // Bundan yavaş çarpmada top sekmez (titreme olmasın); m/s.
  sekmeEsigi: 0.25,
  // DENEME · Duvar boyunca kayma (9 Aralık 2026, mühendislik taraması; fizik.ts → degme): top son kaymaSuresi saniye içinde yönü
  // benzer (iki yönün çarpımı kaymaBenzerlik'ten büyük, ≈ 25°'den az fark) bir duvara değdiyse ve yeni değmenin dik hızı yana hızın
  // kaymaOrani katından azsa (≈ 14°'den sığ) sekmez, kayar. Kavisli duvarın kısa parçalarında titremeyi keser; köşe ve ilk çarpma eskisi gibi.
  kaymaSuresi: 0.4,
  kaymaBenzerlik: 0.9,
  kaymaOrani: 0.25,
  // DENEME · Dar aralık (10 Aralık 2026; fizik.ts → degme): top son kaymaSuresi saniye içinde karşı yüze bakan (iki yönün çarpımı
  // darKarsi'dan küçük, ≈ 120°'den çok fark) bir yüzeyden sekmiş ve o sekmeden bu yana darAralik metreden az yol almışsa gidip geliyor
  // demektir; ikinci gidip gelmede sekmez, dayanır (aldığı yol darSiki'den kısaysa, yani top aralığa ancak sığıyorsa, ilkinde). Topun
  // sığmadığı ya da ancak sığdığı aralıkta (Fener 6, 13; Stadyum 13, 16) titremeyi keser.
  darKarsi: -0.5,
  darAralik: 0.2,
  darSiki: 0.1,
  // DENEME · 5. deliğin oval kenarı (11 Aralık 2026, titreme): kenar 96 kısa parçadan (≈ 9 cm); her parçanın fizik kutusu ucundan
  // komşusunun arkasına bu kadar (m) uzar (önceden kenarın yarı eni, 3 cm). Ovalin sivri ucuna hızlı çarpan top kısa kutunun ucundaki
  // köşeye de değip aynı çarpmada iki kez sekiyordu. Uzantı kenarın dışında kalır (oval dışbükey): görünmez, pist aynı.
  ovalBindirme: 0.15,
  // Bir vuruş en çok bu kadar sürer (saniye); top bir yerde sıkışıp titrerse oyun kilitlenmesin diye durdurulur.
  enUzunVurus: 30,
  // Top bu hızın altında bu kadar süre kalırsa durmuş sayılır.
  durmaHizi: 0.02,
  durmaSuresi: 0.2,
  // Golf deliğinin derinliği en az 4 inç = 101,6 mm (R&A ve USGA Golf Kuralları, tanım "Hole";
  // bu oturumda kaynaktan okunmadı, DENEME).
  delikDerinlik: 0.1016,
  // DENEME · Fizik için kale ağının kalınlığı (m).
  agKalinlik: 0.05,
} as const;

// --- Vuruş
export const VURUS = {
  // DENEME · En güçlü vuruşta topun hızı (m/s): güç sınırı. 19 Kasım (Kemal: "top çok yavaş"; en uzun delik
  // rahatça %60–70 güçle oynansın): 5'ten 8,5'e çıktı. En uzun delik (3; 13,4 m) tarifteki yolla gücün
  // yaklaşık %61–69'unu ister (tek vuruşta deliğe giren hızlar 4,1–4,85 m/s; scripts/oyna-bot.mjs hesabı).
  // Bir hesap adımında top en çok 8,5 / 480 = 1,8 cm gider; yarıçapından (2,13 cm) az, duvardan geçemez.
  enCokHiz: 8.5,
  // DENEME · Gücün dolduğu çekme boyu (ekran pikseli).
  enCokCekme: 150,
  // Karar: Kemal, 19 Kasım 2026 · Bırakmadan önce parmak topun üstüne geri getirilip bırakılırsa atış cezasız
  // iptal olur (vuruş sayılmaz). Sınırın kendisi (piksel) DENEME: bundan kısa çekme vuruş sayılmaz.
  enAzCekme: 14,
  // DENEME · Güç eğrisi: hız = enCokHiz × (çekme / enCokCekme) ^ us. 1'den büyük: kısa vuruş daha ince ayarlanır.
  us: 1.5,
  // DENEME · Topa dokunma payı (ekran pikseli): parmak topun bu kadar yakınına değerse vuruş başlar.
  dokunmaPayi: 44,
  // DENEME · Nişan okunun boyu (m): en az ve en çok güçte.
  okEnAz: 0.25,
  okEnCok: 1.4,
  // Karar (Kemal, 9 Aralık 2026): nişan oku sekmeyi yalnız kolay modda gösterir. Kolay modda çekerken topun yolu noktalarla
  // çizilir: ilk sekmeye kadar, sekmeden sonra bu kadar (m) daha. Normal modda ok düz kalır. Değerler DENEME.
  sekmeSonrasi: 0.8, // DENEME
  sekmeNoktaAraligi: 0.12, // DENEME · iki nokta arası (m)
  sekmeNoktaSayisi: 48, // en çok bu kadar nokta (telefonda ucuz)
} as const;

// --- Kamera (eğik yukarıdan, izometrik; topu izler). 19 Kasım (Kemal): topun çevresinde tam tur, yukarı aşağı
// eğme, vuruştan sonra topu izleme, "Deliğe bak" düğmesi; iki parmakla yakınlaştırma kalır.
export const KAMERA = {
  // Karar: Kemal, 19 Kasım 2026 · Başlangıç yakınlığı: ekranın bir pikseline düşen yer. 200: ekranın eni yaklaşık
  // 1,95 m (maketteki uzaklık).
  yakinlik: 200,
  // DENEME · En uzak hâl (iki parmakla uzaklaştırmanın sınırı). 19 Kasım (Kemal: "biraz daha uzaklaşabilsin, çevre
  // daha çok görünsün"): 55'ten 25'e indi; telefonun eni (390 piksel) 7,1 m yerine yaklaşık 15,6 m yer gösterir.
  // Kamera eğik yukarıdan dik izdüşümle bakar (uzaklıkla küçülme yok); görüş alanını bu sınır belirler.
  enUzak: 25,
  enYakin: 420,
  // Kameranın başlangıçta yerden açısı (maketteki bakış: 17 m yukarı, 13,4 m geri; yaklaşık 52°).
  egim: Math.atan2(17, 13.4),
  // DENEME · Eğmenin sınırları (derece → radyan). En az 20°: kamera yere yatmaz, yerin altına inmez.
  // En çok 80°: tam tepeden (90°) bakılmaz, yön duygusu kaybolmasın.
  enAzEgim: (20 * Math.PI) / 180,
  enCokEgim: (80 * Math.PI) / 180,
  // DENEME · Tek parmakla çevirme ve eğme hızı (radyan / ekran pikseli). Sağa sola sürüklemek çevirir
  // (sınırsız, tam tur), yukarı aşağı sürüklemek eğer. 0,012: yaklaşık 520 piksel sürükleme bir tam tur.
  cevirHizi: 0.012,
  egimHizi: 0.006,
  uzaklik: 22,
  // DENEME · Uzaklaşınca kamera ekranın alt ucundaki yerin bu kadar (m) gerisine çekilir (yüksek duvarlar kesilmesin).
  kesilmePayi: 10,
  // DENEME · Top ekranın ortasından bu kadar aşağıda durur (ekran boyunun oranı): önü görünsün, çekmeye yer kalsın.
  topAsagi: 0.12,
  // DENEME · Kameranın topu izleme yumuşaklığı (büyük: daha çabuk).
  izleme: 6,
  // DENEME · Vuruştan sonra, top durana kadar: kamera topu daha sıkı izler ve yavaşça topun gittiği yöne döner
  // (topun arkasından bakar). Oyuncu bu sırada kamerayı elle çevirirse izleme o vuruş için bırakılır.
  takipIzleme: 12,
  takipDonme: 1.2, // dönme hızı (büyük: daha çabuk); top yavaşladıkça azalır
  takipHizi: 2, // top bu hızdan (m/s) hızlıyken tam hızla döner, yavaşken orantılı
  // DENEME · "Deliğe bak" düğmesinde dönüşün yumuşaklığı (büyük: daha çabuk).
  delikBakisi: 8,
} as const;

// --- Engelin arkasında kalan top (Kemal, 19 Kasım: aradaki engel yumuşakça şeffaflaşsın). src/oyun/seffaflik.ts.
// Duvar, tribün, koltuk, kulüp binası, sundurma, kale direği, bordür, huni: topun önündeki kısmı yuvarlak bir pencerede
// şeffaflaşır; top görünür, çevresine ince bir halka çıkar. Zemin (çim, toprak, saha çizgisi) şeffaflaşmaz.
export const SEFFAFLIK = {
  // Karar: Kemal, 19 Kasım 2026 · Şeffaflaşan yerin opaklığı (1: hiç şeffaf değil, 0: hiç görünmez).
  opaklik: 0.25,
  // DENEME · Açılma ve kapanma süresi (saniye).
  sure: 0.3,
  // DENEME · Topun engelin arkasında olup olmadığına saniyede kaç kez bakılır (her karede değil; telefonda ucuz).
  bakisSikligi: 10,
  // DENEME · Pencerenin yarıçapı (ekran pikseli; yakınlaştırınca da uzaklaştırınca da ekranda aynı boyda).
  pencere: 110,
  // DENEME · Engelin arkasındaki topun halkası: opaklığı ve ekrandaki en küçük boyu (top yarıçapının katı, başlangıç yakınlığında).
  halkaOpaklik: 0.9,
  halkaBoy: 1.9,
} as const;

// --- Kamera ve görüş (Kemal, 9 Aralık 2026, telefonda oynayınca: "top tepelerin ve binaların arkasında kalınca görünmüyor").
// Top durunca kamera kendiliğinden topa döner; ekranda her an "Topa dön" düğmesi; engelin arkasındaki topun silüeti
// engelin önünde çizilir. Stadyum (src/oyun/Sahne.tsx) ve Fener turu (src/fener/Oyna.tsx). Bütün değerler DENEME.
export const GORUS = {
  // DENEME · Kameranın topa dönüşünün yumuşaklığı (büyük: daha çabuk). Telefonda "hareketi azalt" açıksa dönüş anında olur.
  donus: 4,
  // DENEME · Stadyum: top durunca kamera en az bu yakınlığa (KAMERA.yakinlik ölçüsünde) ve en az bu eğime gelir; oyuncu
  // çok uzaklaştırdıysa ya da kamerayı yere yatırdıysa geri gelir. Daha yakın ya da daha tepeden bakıyorsa dokunulmaz.
  enAzYakinlik: 120,
  enAzEgim: (38 * Math.PI) / 180,
  // DENEME · Fener turu: top durunca kameranın topa uzaklığı (m) bu aralığa, yerden açısı en az bu değere gelir.
  fenerEnYakin: 1.8,
  fenerEnUzak: 4.5,
  fenerEnAzAci: (30 * Math.PI) / 180,
  // DENEME · Fener turu: aradaki tepe ya da bina topu örtünce kamera bu açıya kadar (yerden) yükselir.
  fenerEnCokAci: (62 * Math.PI) / 180,
  // DENEME · Engelin arkasındaki topun silüeti: ekrandaki en küçük yarıçapı (piksel) ve opaklığı.
  siluetPiksel: 7,
  siluetOpaklik: 0.92,
} as const;

// --- Oyuncu ayarları (oyundaki küçük ayar menüsü)
export const OYUNCU = {
  // Karar: Kemal, 19 Kasım 2026 · Kolay mod: çekerken topun duracağı yer gösterilir (aynı fizikle, sekmeler dahil).
  // Oyun ilk açılışta normal modla başlar (kapalı); kolay mod ayar menüsünden açılır, seçim telefonda hatırlanır.
  kolayMod: false,
  // Karar: Kemal, 19 Kasım 2026 · Engelin arkasındaki topun halkasının rengi ayar menüsünden seçilir (krem, lacivert,
  // kiremit; marka kitinin renkleri). Başta krem; seçim oyuncunun telefonunda hatırlanır.
  halkaRengi: 'krem' as HalkaRengi,
} as const;
export const HALKA_RENKLERI = ['krem', 'lacivert', 'kiremit'] as const;

// --- Renk körlüğü modu (Karar: Kemal, 9 Aralık 2026: "genel bir renk körlüğü modu da olsun"). Ayarlar → Görünüm'de anahtar,
// kapalı başlar, telefonda hatırlanır (src/oyun/renkKorlugu.ts). Açıkken kırmızı-yeşil ayrımına dayanan yerler mavi-turuncu
// palete geçer ve şekille de ayrılır. Renkler Okabe-Ito paletinden (renk körlüğüne uygun, yaygın kullanılan bilimsel palet;
// kaynak: Okabe ve Ito, "Color Universal Design", 2008; bu oturumda sayfası açılmadı). Seçim DENEME: Kemal telefonda bakar.
export const RENK_KORLUGU = {
  turuncu: '#E69F00', // kiremidin yerine: bordür, bayrak, nişan oku, halka seçeneği
  mavi: '#0072B2', // "dışarı" işaretleri (kolay moddaki tahmin halkası), uyarı kutusu
  acikMavi: '#56B4E9',
} as const;
export type HalkaRengi = (typeof HALKA_RENKLERI)[number];

// --- Kural
export const KURAL = {
  // Karar (Kemal, 19 Kasım 2026): top dışarı çıkarsa (saha dışı, taç, su) son vuruşun yerine döner;
  // o vuruş sayılır, üstüne 1 ceza vuruşu eklenir (sayaç 2 artar).
  disariCeza: 1,
  // Karar (Kemal, 19 Kasım 2026): geri al cezalı, "geri alınan vuruş +1 vuruş sayılır": top son vuruşun yerine döner, geri alınan
  // vuruş sayıdan düşmez. Karar (Kemal, 5 Aralık 2026 gece): üstüne ayrıca +1 ceza (geri al iki vuruşa mal olur). Eski hâli (cezasız)
  // için 0 yazılır; ekrandaki "+1" ve Nasıl oynanır satırı bu sayıyı okur.
  geriAlEk: 1,
  // Karar (Kemal, 5 Aralık 2026 gece): geri alınan delikte Tertemiz rozeti (cezasız) gelmez. false: gelir.
  geriAlTertemiziBozar: true as boolean,
  // Karar (Kemal, 9 Aralık 2026): delik başına vuruş sınırı olsun; değeri 10 (Kemal onayladı, 9 Aralık 2026; tek yer).
  // Sınıra gelince (son vuruştan sonra top durunca, delikte değilse) delik ceza olmadan biter, skor = sınır; oyun sürer.
  // Ceza vuruşları (dışarı, geri al) sayıyı sınırın üstüne çıkarsa da skor sınırda kalır. Sınırı kaldırmak için 0 yazılır.
  vurusSiniri: 10, // Kemal onayladı (9 Aralık 2026)
} as const;

// --- Stadyum Turu cilası (5 Aralık 2026; Kemal: "Hepsi; son hâlinde bazı çıkaracağım şeyler olacak"). Her yeni davranış
// buradan tek satırla kapatılır: false yapınca o davranış oyundan çıkar, oyun bugünkü (cila öncesi) hâline döner.
export const CILA = {
  // Karar (Kemal, 15 Kasım 2026: yardımcılar "geri al vuruş" ve "kaldığı yerden devam"). Kapatmak için false.
  kaldigiYerdenDevam: true as boolean, // src/oyun/kayit.ts; ana ekranda "Devam et"
  geriAl: true as boolean, // oyunda "Geri al" düğmesi
  // Hareketli engeller (Kemal, 16 Kasım 2026: "hareketli engeller en son deliklerde"; 1 Aralık: tek tek, 15, 16, 17, 18).
  // Her delik ayrı kapatılır: false olan delikte engel bugünkü gibi sabit durur. src/oyun/hareketli.ts.
  hareketli: { 15: true, 16: true, 17: true, 18: true } as Record<number, boolean>,
} as const;

// --- Zorluk ince ayarı (Stadyum cilası, 5 Aralık 2026; tasarım belgesi 4.4 ve 7. bölüm). Ölçüm: oyunun fiziğiyle oynayan bot,
// parmağın kusuru yerine her vuruşta açıda 1,5°, güçte %4 rastgele sapma; delik başına 16 deneme, ortalama vuruş. Bir ölçümdür,
// oyuncu verisi değildir; sonuçlar belgede (6.4). Değerler DENEME.
export const ZORLUK = {
  // 8. delik ("8. delik zor mu?"): hesapta oluk boyunca orta güçte vurulan top köşeden köprüye dönüp çoğu zaman 1–2 vuruşta
  // giriyordu (zor delik, par 4). 'arkaKenarYok': sahanlığın arka kenarı kalkar; hızlı gelen top duvarın arkasına düşer
  // (dışarı, +1). 'kose': köprünün ağzındaki köşe topu yavaşlatır (ZORLUK.koseSekme). 'yok': bugünkü gibi.
  // Ölçüm (5 Aralık): bugünkü 2,4; arka kenar yokken 3,1 vuruş. Alçak kenar (1–2 cm) ve yavaşlatan köşe fark etmedi (2,1–2,3).
  delik8: 'arkaKenarYok' as 'yok' | 'arkaKenarYok' | 'kose',
  koseSekme: 0.35, // DENEME · 'kose' seçilirse köşenin sekmesi (öbür kenarlar 0,72)
  // 1. delik (19 Kasım'daki huni kapısı): kolay ve ilk delik olduğu hâlde ölçümde par'ı en zor tutturulan delikti (ortalama
  // 3,6; par 2). Kapının iç aralığı 0,30 m'den 0,40 m'ye (ortalama 2,9). Eski hâli için 0.3 yazılır. Maket ve şema da bunu okur.
  delik1HuniKapisi: 0.4,
  // 9. delik (nefes, par 2; Kemal, 5 Aralık 2026 gece: "kolaylaşsın"). Deliğin cepteki yeri: [tribün köşesinden ileri (x), köşenin
  // hizasından cebin içine (z)], metre. 19 Kasım'dan beri [1.4, 0.8]; 5 Aralık gece [1.7, 1.0]: delik cebin arka ve uç kenarına
  // yaklaştı, taş duvardan seken top cebin kenarına dayanıp deliğin yanında durur. Eski hâli için [1.4, 0.8] yazılır. Maket ve şema
  // da bunu okur. Ölçüm belgede (6.4).
  delik9Delik: [1.7, 1.0] as [number, number],
} as const;

// --- Hareketli engellerin hareketi (tasarım belgesi 3.2: yavaş, düzenli, tahmin edilir; oyuncu bekleyip zamanlayabilir).
// Bütün süreler ve açılar DENEME: kaynağı yok, telefonda denendikten sonra Kemal onaylar ya da değiştirir. Süreler saniye.
export const HAREKETLI = {
  // 15 · Soyunma odasının kapısı: açık bekler, kapanır, kapalı bekler, açılır. Açı kapalı hâlden (0 kapalı, 90 tam açık).
  kapi: { kapaliAci: 0, acikAci: 90, acikBekleme: 2.5, kapaliBekleme: 1.5, gecis: 1.5 },
  // 16 · Üst sıradaki blok pistin enine (öne, arkaya) gidip gelir; bir yandaki boşluk açılırken öbürü daralır. Bir gidiş
  // dönüşün süresi; en dar boşluk top çapının bu katı (top sıkışmasın).
  blok16: { tur: 4, enDarBosluk: 1.4 },
  // 17 · Dönen kol: çeyrek tur döner, bekler (bayrak direğinin önünde, nefes deliği; yavaş).
  kol17: { donus: 1.2, bekleme: 1.8 },
  // 18 · Final: iki kanatlı kol durmadan, yavaş döner (bir tam tur); deliğin önündeki blok sağa sola gidip gelir.
  kol18: { tur: 8 },
  blok18: { tur: 5, enDarBosluk: 1.4 },
} as const;

// --- Görüntü (fizikle ilgisi yok)
export const GORUNTU = {
  huniBoy: 0.3, // DENEME · antrenman hunisinin boyu (maketteki gibi)
  direkBoy: 2.44, // kale direği (IFAB)
  // Saha çizgileri modelde çimden 1 cm yüksek; top çizginin içine gömülmesin diye çimde bu kadar yukarıda çizilir.
  cimKaldirma: 0.011,
  // DENEME · Kale filesinin göz aralığı (m). Model filesi oyunda çizilmez; yerine ince çizgilerle file ağı
  // (fizikteki yan ağlar ve arka ağ). Kaynağı yok; gerçek file sonraki adımda.
  fileGoz: 0.12,
  // Modeldeki arka filenin boyu (m; dirlik-stadi.glb).
  fileArkaBoy: 1.7,
} as const;

// --- Görünüş: dokulu gerçekçi (Karar: Kemal, 19 Kasım 2026; tasarım belgesi 5.2). Dokuların kaynağı
// docs/lisanslar.md'de. Buradaki her değer DENEME; fizikle ilgisi yok.
export const GORUNUS = {
  // Dokunun yerde kapladığı kenar (m): kaynağın kendi ölçüsü (ambientCG ve Poly Haven sayfalarındaki boyut).
  // kuruot ve kaya yalnız Fener turu önizlemesinde (?fenerOnizleme=1; 5 Aralık 2026); Stadyum yüklemez.
  dokuBoyu: { cim: 1.4, toprak: 2.07, beton: 2.0, tas: 2.0, ahsap: 1.5, kuruot: 2.2, kaya: 3.0 },
  // Renk dokularının ortalama rengi (doğrusal; dosyalardan ölçüldü: scripts/dokulari-hazirla.py). Modelin kendi rengi korunsun diye
  // doku bu ortalamaya bölünür: yüzey uzaktan modelin renginde, yakından dokulu görünür.
  dokuOrtalama: {
    cim: [0.0581, 0.1061, 0.0217],
    toprak: [0.4709, 0.2611, 0.1272],
    beton: [0.1878, 0.1573, 0.1047],
    tas: [0.4333, 0.3127, 0.189],
    ahsap: [0.191, 0.0992, 0.0413],
    kuruot: [0.4159, 0.2947, 0.1942],
    kaya: [0.1591, 0.1182, 0.0833],
  },
  // DENEME · Kabartının (normal dokusu) gücü.
  kabarti: { cim: 0.7, toprak: 0.8, beton: 0.7, tas: 1.2, ahsap: 0.8, bordur: 0.5, kuruot: 0.8, kaya: 1.0 },
  // DENEME · Eğik bakışta dokunun netliği (telefonun izin verdiği kadar; en çok bu).
  netlik: GORUNUM_DENEMESI.yeni ? GORUNUM_DENEMESI.dokuNetlik : 4, // ?gorunum=yeni: daha net (gorunumDenemesi.ts); Stadyum her zaman net (STADYUM_YUMUSAK)
  // DENEME · Güneş: yönü (hedefe göre; x, y, z), rengi, gücü. Sakin gün ışığı (maçsız gün).
  gunesYon: [22, 40, 26],
  gunesRenk: sahneRengi('stadGunes', '#FFF3DC'), // ?palet=1|2|3 (gorunumDenemesi.ts)
  gunesGuc: 2.8,
  // DENEME · Gökten ve yerden gelen dolgu ışığı.
  gokRenk: sahneRengi('stadGok', '#DCE9F5'),
  yerRenk: sahneRengi('stadYer', '#7A6A4F'),
  dolguGuc: 1.7,
  // DENEME · Gölge dokusunun kenarı (piksel). Tek gölge veren ışık; kutu deliğin tamamını kaplar.
  golgeBoyu: 2048,
  // DENEME · Kalite düşürme: saniyedeki kare sayısı art arda iki ölçümde bunun altındaysa gölgeler kapanır
  // (o açılış için; geri açılmaz). Açılıştan sonraki ilk süre sayılmaz (yükleme takılmaları).
  golgeKapatFps: 30,
  olcumSuresi: 2, // bir ölçümün süresi (sn)
  olcumBekleme: 2, // açılıştan sonra ölçüme başlamadan beklenen süre (sn)
  // DENEME · Golf topu: gamze sayısı ve derinliğin görünüşü. Gerçek toplarda gamze sayısı markaya göre değişir;
  // kaynaktan okunmadı.
  gamzeSayisi: 336,
  gamzeGucu: 0.8,
  // DENEME · Kale filesi: ipin kalınlığı (m; telefonda seçilsin diye gerçeğinden kalın). Göz aralığı GORUNTU.fileGoz.
  fileIp: 0.009,
  // DENEME · Uzaktan bakınca ipin solmasını azaltan üs (1: olduğu gibi; küçüldükçe ip uzaktan daha belirgin).
  fileUzakUs: 0.6,
  // DENEME · Delik bayrağı: hafif rüzgârda dalgalanma (genlik m, hız, bayrak boyunca dalga sayısı).
  bayrakGenlik: 0.014,
  bayrakHiz: 3.2,
  bayrakDalga: 1.3,
} as const;

// --- Par, yıldız, rozet (Karar: Kemal, 19 Kasım 2026: her deliğin hedef vuruş sayısı ve yıldızı olur; delik
// listesinde küçük rozetler. Par ve yıldız değerleri ile rozetlerin üçü de Kemal'in kararı, 19 Kasım 2026; tasarım
// belgesi 3.3 ve 8). Rozetlerin adları [Kemal]: ekranda yalnız ne oldukları yazar.
export const PUAN = {
  // Karar: Kemal, 19 Kasım 2026 · Par (hedef vuruş sayısı): delik 1 → 2, delik 3 → 3, delik 7 → 4.
  par: { 1: 2, 3: 3, 7: 4 } as Record<number, number>,
  // DENEME · Öbür oynanabilir deliklerin par'ı (29 Kasım 2026; Kemal onaylamadı, Kemal'e soru): aynı kural, zorluk
  // kelimesinden (tasarım belgesi 3.3: kolay 2, orta 3, zor 4). Belge: "kalan deliklerin par'ı Kemal'e sorulur".
  parZorluk: { 'maket.zorluk.kolay': 2, 'maket.zorluk.orta': 3, 'maket.zorluk.zor': 4 } as Record<string, number>,
  // Karar: Kemal, 19 Kasım 2026 · Yıldız: en çok 3. Par ya da altı 3 yıldız; par + 1 vuruş 2 yıldız; daha fazlası 1.
  // Liste: [3 yıldız için par'dan en çok kaç fazla, 2 yıldız için en çok kaç fazla].
  yildizSayisi: 3,
  yildizEsik: [0, 1],
  // Karar: Kemal, 19 Kasım 2026 · Rozetler üçü kalır (yalnız delik listesinde küçük simge; pulun yerine geçmez).
  // Adlar: Kemal, 1 Aralık 2026 · Tek Vuruş, Par Altı, Tertemiz (cezasız); metinler src/metinler'de.
  rozetler: ['tekVurus', 'parAlti', 'cezasiz'],
} as const;

// --- Kutlama: top deliğe düşünce kısa, sakin bir an (Karar: Kemal, 19 Kasım 2026). Bayrak delikten kalkar ve
// dalgalanır, deliğin çevresinde ince bir halka açılır. Ses ve titreşim yok (sonra). Hepsi DENEME.
export const KUTLAMA = {
  sure: 1.7, // delik sonu kartı bu kadar sonra açılır (sn)
  kalkis: 0.28, // bayrağın yükseldiği boy (m)
  kalkisSuresi: 0.55, // yükselmenin süresi (sn)
  dalga: 3.2, // dalga genliği olağanın kaç katına çıkar
  dalgaSonme: 1.1, // genliğin olağana dönme süresi (sn; üstel)
  halkaCap: 0.55, // halkanın açıldığı çap (m)
  halkaSuresi: 1.1, // halkanın açılıp kaybolma süresi (sn)
  halkaGecikme: 0.28, // ikinci halkanın gecikmesi (sn)
} as const;

// --- Arka plan (Kemal, 19 Kasım 2026: sahanın dışında boşluk yerine gökyüzü, ada, mahalle ve ağaçlar). src/oyun/ArkaPlan.tsx.
// Çevre KKM haritasının 3B parçalarından (duzada-harita) gerçek yerinde: stadın çevresindeki 200 m ayrıntılı (evler, duvarlar,
// sokaklar, ağaçlar), 200–900 m kaba arazi, deniz. Saha merkezi ve yönü haritadan; çevre gerçek ölçüde (saha oyunda 90 × 58 kalır).
// Üretim: scripts/arka-plani-uret.mjs → public/modeller/arka-plan.glb. Engel sayılmaz (şeffaflık ışınına girmez), gölge almaz, vermez.
export const ARKA_PLAN = {
  // DENEME · Gök: ekranın üstünden altına yumuşak geçiş (yukarıda açık mavi, ufukta uzaklık pusu).
  gokUst: sahneRengi('stadGokUst', '#A9C6DA'),
  gokAlt: sahneRengi('stadGokAlt', '#E3E7E6'),
  // DENEME · Oyun yavaşlayıp gölgeleri kapatınca evler, duvarlar ve ağaçlar gizlenir; yalnız arazi ve deniz kalır.
  dusukteAyrintiYok: true as boolean,
  // DENEME · Kameranın en uzak çizim mesafesi (m). Önce 200; uzaklaşıp eğince çevre yarıda kesilmesin diye 600.
  kameraUzak: 600,
} as const;

// --- Ortam: maç olmayan, sakin bir gün (Karar: Kemal, 19 Kasım 2026: rüzgâr, kuşlar, uzakta birkaç kişi; ad ve
// hikâye yok). Hepsi kodla çizilir (dış model yok), fizikle ilgisi yok. Sayılar ve yerler DENEME.
export const ORTAM = {
  // Karar: Kemal, 19 Kasım 2026 · Uzaktaki insanlar kapalı ("bir müddet gerek yok"; ileride dönülür). Kod ve yerler
  // aşağıda duruyor; açınca yeniden çizilir. Kuşlar ve esinti aynen kalır.
  insanlarAcik: false as boolean,
  // Rüzgâr: esinti yavaş yavaş artıp azalır (0…1). Bayrağın dalgası esintiyle büyür.
  esintiHizi: 0.35,
  bayrakEsinti: 0.5, // esintinin bayrak genliğine katkısı (oran)
  // Ağaçlar (modeldeki zeytinler): tepesi en çok bu kadar salınır (m).
  agacSalinim: 0.06,
  agacAltY: 2.3, // modelde yaprakların başladığı yükseklik (dirlik-stadi.glb'den ölçüldü)
  agacBoy: 2.6, // yaprakların boyu (modelden)
  // Çim: üstünden geçen esinti, hafif açılıp koyulan bantlar (parlaklık oranı; dalga boyu m; hız m/sn).
  cimEsinti: 0.07,
  cimDalgaBoyu: 9,
  cimHiz: 2.2,
  // Kuşlar: sayı, kanat açıklığı (m), uçuş yüksekliği (m), hız (m/sn), dönüş yarıçapı (m). Tür adı yok.
  kusSayisi: 5,
  kusKanat: 0.32,
  kusYukseklik: [5, 8],
  kusHiz: 5,
  kusYaricap: [12, 17],
  // Uzaktaki insanlar: yer (x, z), baktığı ya da yürüdüğü yön; yürüyenlerde gidip geldiği öbür uç.
  // Yerler pistlerin dışında, toptan uzakta (top onlara ulaşamaz; fizikte yoklar). Boy 1,7 m (kaynağı yok).
  insanBoy: 1.7,
  yurumeHizi: 0.9, // m/sn
  insanlar: [
    { x: -2.6, z: -20.6, yon: -0.4 }, // A ucunda, kale çizgisinin gerisinde, kalenin yanında duran
    { x: 51.2, z: -31, yon: 0.5 }, // sahada, orta yuvarlağın içinde duran iki kişi
    { x: 38.5, z: -61.1, yon: Math.PI / 2 }, // açık tribünün önünde, korkuluğun yanında duran
    { x: 51.9, z: -30.5, yon: 0.5 + Math.PI },
    { x: -8.5, z: -44, x2: -8.5, z2: -20 }, // A ucunda, duvar içindeki toprak yolda yürüyen
  ] as { x: number; z: number; yon?: number; x2?: number; z2?: number }[],
  // Düşük kalitede (kare hızı düşünce; gölgelerle birlikte): kuş ve insan azalır (listenin başındakiler kalır;
  // yürüyen sonda), ağaç ve çim durur.
  dusukKus: 2,
  dusukInsan: 3,
} as const;

// --- Gizli deneme anahtarı (Kemal, 5 Aralık 2026): Ayarlar → Hakkında → Sürüm → "Deneme kodu" düğmesiyle sorulan kod
// (src/oyun/deneme.ts; iki aşamalı giriş 13 Aralık 2026). Dört oyunda aynı: DK Lite'ta Kemal'in 13 Aralık'ta seçtiği kod
// (önceden 4 haneli sayıydı). Kaynakta düz yazıyla durur: gerçek bir kilit değil. Mağaza derlemesinde
// (VITE_DENEME_GIRISI=kapali) kullanılmadığı için pakete girmez (araclar/deneme-denetimi.mjs denetler).
export const DENEME_KODU = 'komuta'; // DENEME: Minigolf için Kemal başka kod seçerse yalnız bu satır değişir
