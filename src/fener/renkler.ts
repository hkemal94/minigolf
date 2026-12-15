import { TARZ } from '../sahne/tarz';

// FENER TURU · renkler (14 Aralık 2026, Kemal: Zeytinyağı deneme deliğinin tarzı Fener delikleri için de; "ışığıyla, renkleriyle,
// tarzıyla"). Ortak dil src/sahne/tarz.ts'te; burada Fener'e özgü yüzeyler. Oyun ve kroki aynı değeri kullanır: pistin zemin
// renkleri krokilerde de bunlar (scripts/fener-kroki-renk.mjs). Oyunda dokunun ortalama rengi bu renk olur.
//
// Saf veri: three ve React yok (kroki betiği Node'da okur). Bütün renkler DENEME (göz kararı, ölçülmedi). Zemin türleri, sürtünme ve
// fizik değişmedi (src/oyun/zeminler.ts); yalnız görünüş.

// Pistin zeminleri (oynanan yüzey). Türler aynı: toprak patika, kaya, kuru ot, taş; tahta köprü.
export const PIST_RENGI = {
  cim: TARZ.cim, // çim görünüşlü pistlerin üstü (CIM_GORUNUSLU)
  toprak: '#C29B6E', // sıkıştırılmış toprak patika (bakımlı; eskisinden açık, daha az kızıl)
  kaya: '#C4AF8A', // kıyı kayalığı ve tepe: kum-bej (Antigravity'nin 14 Aralık Fener tarz görseli; yön)
  kuruOt: '#CDB777', // kuru ot şeridi
  tas: TARZ.tasEtek, // fenerin içi: galeri, oda, merdiven (kesme taş)
  tahta: TARZ.tahta, // 7'nin köprüsü, 18'in kanadı
} as const;

// Çim görünüşlü pistler (Kemal, 14 Aralık 2026: "Platform gibi görünenler yeşil olsun; her bölüm platform olmak zorunda değil").
// Yükseltilmiş kutu gibi duran pistlerin üstü Zeytinyağı'nın çimiyle (renk ve doku) çizilir; ZEMİN TÜRÜ DEĞİŞMEZ (topun hızı, sesi,
// fizik aynı: toprak toprak, kaya kaya; src/oyun/zeminler.ts). Kuru ot şeritleri kuru ot görünür (yavaşlatan yer seçilsin). Krokide
// lejant "pist: çim görünüşü". Avlu (1, 11, 12), yarın kenarı (6) ve fenerin içi (14–16) kendi görünüşünde.
export const CIM_GORUNUSLU: readonly number[] = [2, 3, 4, 5, 7, 8, 9, 10, 13, 17, 18];
// Pistin yan yüzleri araziye oturur (aynı gün, Kemal): kenarlı yanlardan dışarı, araziye doğru eğimli dolgu (yalnız görünüş; topun yolu
// ve yüksekliği aynı). Arazinin üstündeki delikler; kıyıdaki 7'de dolgu kaya.
export const GOMULU: readonly number[] = [2, 3, 4, 5, 6, 7, 8, 9, 10, 13, 17, 18];

// Arazi (oynanmaz): burnun yüzeyleri, yollar, bitki ve kaya.
export const ARAZI_RENGI = {
  kuruOt: '#CDBC8C', // yamaçtaki kuru ot (Zeytinyağı'nın dış toprağına yakın, biraz otsu)
  toprak: TARZ.toprak,
  maki: '#76824F', // maki (zeytin tacının bir ton koyusu)
  kaya: '#CBB38C', // kaya: kum-bej, low-poly (Antigravity'nin 14 Aralık Fener tarz görseli; yön)
  sahilYolu: '#CFC6B4', // Sahil Yolu (beton)
  patika: '#B69A74', // toprak patika
  etek: '#BCA684', // maketin kesit eteği
  tasSet: TARZ.tasEtek, // taş setlerin duvarı
  deniz: '#2E86A6', // gün ışığında Ege mavisi, turkuaza yakın (kıyıda açık ve saydam, köpüklü; src/fener/kiyiSuyu.ts)
} as const;

// Fenerin modelindeki malzemelerin yeni rengi (modelin kendisi değişmedi: public/modeller/deniz-feneri.glb). Aynı adı taşıyan
// birkaç malzeme tek renge iner: badanalar sıva, taşlar taş etek, kiremitler çatı, kepenk ve kapılar doğrama. Yeni olmayanlar
// (cam, demir, lamba, bakır, çiçek…) kendi renginde kalır, yalnız mat olur.
export const MODEL_RENGI: Record<string, string> = {
  badana: TARZ.siva,
  badana2: TARZ.siva,
  badana_kir: TARZ.siva,
  beyaz: '#F3EDE1',
  // Avlu duvarları ve bekçi evinin duvar taşları badanalı (Kemal'in onayladığı Antigravity Fener görselleri: alçak badanalı duvarlar);
  // kulenin taş kaidesi (tas4) ve koyu taş sıraları taş kalır.
  tas1: TARZ.siva,
  tas2: TARZ.siva,
  tas3: TARZ.siva,
  tas4: TARZ.tasEtek,
  tas_koyu: '#A99C83',
  harc: '#B9AC92',
  kiremit1: TARZ.cati,
  kiremit2: TARZ.cati,
  kiremit3: TARZ.cati,
  kiremit4: TARZ.cati,
  kepenk: TARZ.dograma,
  kepenk2: TARZ.dograma,
  yesil_kepenk: TARZ.dograma,
  mavi_kapi: TARZ.dograma,
  zemin: TARZ.avlu,
  kaya: ARAZI_RENGI.kaya,
  kaya2: ARAZI_RENGI.kaya,
  kaya3: ARAZI_RENGI.kaya,
  zeytin1: TARZ.zeytin,
  zeytin2: TARZ.zeytin,
  zeytin3: TARZ.zeytin,
};
