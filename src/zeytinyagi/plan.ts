// ZEYTİNYAĞI FABRİKASI · TASLAK TUR · tek deneme deliğinin planı (Kemal, 13 Aralık 2026 soru turu: "Sıradaki tur Zeytinyağı
// fabrikası; oyun Antigravity'nin 11 Aralık 'his' görsellerine yaklaşsın, önce bir delik denenir").
//
// Bu dosya deliğin TEK kaynağıdır: oyundaki pist (src/zeytinyagi/delik.ts, Sahne.tsx) ve kroki (scripts/zeytinyagi-kroki.mjs →
// docs/galeri/zeytinyagi/delik-01.svg) ikisi de buradan çizilir. Krokiden oyuna aktarım birebir (CLAUDE.md): krokide çim olan yer
// oyunda çim, taş taş, tahta tahta; renkler krokinin lejantıyla aynı (RENK, aşağıda; oyunda dokunun ortalama rengi bu renk olur).
//
// Saf veri: three ve React yok (kroki betiği Node'da okur). Eksen: x sağa, z geriye; pist başlangıçtan -z yönüne gider.
// Krokide yukarı = -z. Birim metre. BÜTÜN ölçüler, par ve zorluk DENEME (Kemal onaylamadı). Tur ve delik adı yok ([Kemal]).
// Künyede fabrikanın içi tarif edilmiyor (KKM docs/03-duzada-kunyesi.md): avlu, taş duvar, değirmen taşı, küp, zeytin ağacı
// yalnız görünüş içindir, kanon değildir.

import { TARZ } from '../sahne/tarz';
import { YUMUSAK, yumusat } from '../sahne/yumusak';

export type Nokta = [number, number]; // [x, z]
export type ZeminTuru = 'cim' | 'tas' | 'tahta';

// Renkler: kroki ve oyun aynı değeri kullanır (DENEME; Antigravity görsellerinden göz kararı, ölçülmedi). Fener'le paylaşılanlar
// 14 Aralık 2026'dan beri ortak tarz dosyasında (src/sahne/tarz.ts; değerler aynı).
export const RENK = {
  cim: TARZ.cim, // pistin yeşili (çim)
  tas: TARZ.tasDoseme, // pistin içindeki taş döşeme
  tahta: TARZ.tahta, // pistin içindeki tahta (Fener 7'nin köprüsüyle aynı renk)
  kenar: TARZ.kenar, // pistin kenarı (marka kiremidi)
  avlu: TARZ.avlu, // avlunun taş döşemesi (pistin dışı; oynanmaz)
  degirmen: '#A8A194', // değirmen taşı (engel ve süs)
  kup: '#B8683F', // toprak küp (engel ve süs)
  blok: '#BFB29A', // kesme taş blok (engel)
  toprak: TARZ.toprak, // avlunun dışı (kuru toprak)
  zeytin: TARZ.zeytin, // zeytin ağacının tacı (Fener'deki zeytinle aynı)
  sandik: '#9A774F', // tahta sandık ve zeytin kasası (süs)
  delik: '#141414',
  // Cila (14 Aralık 2026, Kemal: tur kooperatifin fabrikasında; duvarlar sağlam ve bakımlı). DENEME.
  siva: TARZ.siva, // duvarların sıvası (badanalı, krem; marka kreminden bir ton koyu)
  harpusta: TARZ.tasEtek, // duvarların üstündeki taş harpusta ve dipteki taş etek
  cati: TARZ.cati, // fabrika binasının kiremit çatısı
  dograma: TARZ.dograma, // kapı ve pencere doğraması (paletin golf yeşili)
  zeytinTanesi: '#4A4A2C', // kasalardaki zeytin
  teneke: '#B9B8AE', // yağ tenekesi
} as const;

export const PIST = {
  en: 0.9, // pistin eni (DENEME; Stadyum'un minyatür pisti gibi)
  kenarYukseklik: 0.08, // src/maket/olculer.ts → DENEME.bordurYukseklik ile aynı
  kenarEn: 0.06,
  kalinlik: 0.06, // pist avlunun döşemesinden bu kadar yüksek
} as const;

// Yay üzerinde noktalar (merkez, yarıçap, başlangıç ve bitiş açısı derece; açı x'ten z'ye).
export function yay(m: Nokta, r: number, a0: number, a1: number, adim = 10): Nokta[] {
  const sayi = Math.max(1, Math.ceil(Math.abs(a1 - a0) / adim));
  return Array.from({ length: sayi + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / sayi) * Math.PI) / 180;
    return [m[0] + r * Math.cos(a), m[1] + r * Math.sin(a)] as Nokta;
  });
}

const h = PIST.en / 2;
// Deliğin çizgisi (topun yolu): başlangıç düzlüğü -z yönüne iner, sağa döner (+x), sonra yine -z yönüne; S biçimi.
// Ayaklar: 1) x = 0, z 0 → -4,65; 2) z = -4,65, x 0 → 3,85; 3) x = 3,85, z -4,65 → -8,3.
const DONUS1: Nokta = [h, -4.2]; // ilk dönüşün iç köşesi
const DONUS2: Nokta = [3.4, -5.1]; // ikinci dönüşün iç köşesi
const SON: Nokta = [3.85, -8.3]; // son ayağın yuvarlak ucunun merkezi

// Pistin dış çizgisi (kenar bunun üstünde). Başlangıçta ve sonda yarım daire, dönüşlerin dış köşesi çeyrek daire; iç köşeler de yaylı
// (Kemal, 22 Aralık 2026: köşeler yumuşak; kural src/sahne/yumusak.ts). Kenar, zemin bölgeleri ve fizik aynı yayı kullanır.
const T = YUMUSAK.pist;
const icKose = (a: Nokta, k: Nokta, b: Nokta): Nokta[] => yumusat([a, k, b], [k], T, false).slice(1, -1);
export const DIS_CIZGI: Nokta[] = yumusat([
  ...yay([0, 0], h, 0, 180), // başlangıcın arkası
  [-h, -4.2],
  ...yay(DONUS1, PIST.en, 180, 270).slice(1), // ilk dönüşün dış köşesi
  [3.4, -5.1],
  [3.4, -8.3],
  ...yay(SON, h, 180, 360).slice(1), // sonun yuvarlak ucu
  [4.3, -5.1],
  ...yay(DONUS2, PIST.en, 0, 90).slice(1), // ikinci dönüşün dış köşesi
  [h, -4.2],
], [DONUS1, DONUS2]);

// Pistin zemin bölgeleri (her biri tek renk; kroki ve oyun aynı). Yolun sırasıyla.
export const BOLGELER: { tur: ZeminTuru; cokgen: Nokta[] }[] = [
  { tur: 'cim', cokgen: [...yay([0, 0], h, 0, 180), [-h, -2.6], [h, -2.6]] },
  { tur: 'tas', cokgen: [[h, -2.6], [-h, -2.6], [-h, -3.6], [h, -3.6]] },
  { tur: 'cim', cokgen: [[h, -3.6], [-h, -3.6], [-h, -4.2], ...yay(DONUS1, PIST.en, 180, 270).slice(1), DONUS1, ...icKose([1.6, -4.2], DONUS1, [h, -3.6])] },
  { tur: 'tahta', cokgen: [[h, -4.2], [h, -5.1], [1.6, -5.1], [1.6, -4.2]] },
  { tur: 'cim', cokgen: [[1.6, -4.2], [1.6, -5.1], ...icKose([1.6, -5.1], DONUS2, [3.4, -5.8]), [3.4, -5.8], [4.3, -5.8], ...yay(DONUS2, PIST.en, 0, 90)] },
  { tur: 'tas', cokgen: [[3.4, -5.8], [3.4, -6.5], [4.3, -6.5], [4.3, -5.8]] },
  { tur: 'cim', cokgen: [[3.4, -6.5], [3.4, -8.3], ...yay(SON, h, 180, 360).slice(1), [4.3, -6.5]] },
];

// Fizikteki zemin kutuları (dikdörtgen; yuvarlak yerlerde kenar topu içeride tutar). Son kutu delikli.
export const ZEMIN_KUTULARI: { tur: ZeminTuru; x0: number; x1: number; z0: number; z1: number; delikli?: boolean }[] = [
  { tur: 'cim', x0: -h, x1: h, z0: -2.6, z1: h },
  { tur: 'tas', x0: -h, x1: h, z0: -3.6, z1: -2.6 },
  { tur: 'cim', x0: -h, x1: h, z0: -5.1, z1: -3.6 },
  { tur: 'cim', x0: h, x1: h + T, z0: -4.2, z1: -4.2 + T }, // ilk iç köşenin yayı
  { tur: 'tahta', x0: h, x1: 1.6, z0: -5.1, z1: -4.2 },
  { tur: 'cim', x0: 1.6, x1: 4.3, z0: -5.1, z1: -4.2 },
  { tur: 'cim', x0: 3.4 - T, x1: 3.4, z0: -5.1 - T, z1: -5.1 }, // ikinci iç köşenin yayı
  { tur: 'cim', x0: 3.4, x1: 4.3, z0: -5.8, z1: -5.1 },
  { tur: 'tas', x0: 3.4, x1: 4.3, z0: -6.5, z1: -5.8 },
  { tur: 'cim', x0: 3.4, x1: 4.3, z0: -8.3 - h, z1: -6.5, delikli: true },
];

// Engeller (fiziğe girer). Değirmen taşı dik durur (yüzü yola bakar); küp ve blok son ayakta sırayla solda ve sağda (slalom).
export const ENGELLER = {
  // Değirmen taşı: ikinci ayağın iç kenarına dayalı; top dış kenardan (≈ 0,44 m aralık) geçer.
  degirmen: { x: 2.45, z: -4.2 - 0.23, cap: 0.46, kalinlik: 0.16 },
  // Toprak küp: son ayağın sol yanında; top sağından geçer.
  kup: { x: 3.62, z: -6.95, yaricap: 0.14, boy: 0.42 },
  // Kesme taş blok: küpten sonra sağ yanda; top solundan geçer.
  blok: { x: 4.08, z: -7.55, yari: 0.11, boy: 0.22 },
} as const;

export const BASLANGIC: Nokta = [0, -0.05];
export const DELIK: Nokta = [3.85, -8.2];
export const PAR = 3; // DENEME
export const ZORLUK = 'orta' as const; // DENEME

// Avlu: pistin oturduğu taş döşeme ve çevresindeki duvarlar (yalnız görünüş; oynanmaz). Duvarlar arka (-z), sol (-x) ve sağda
// (+x) yüksek; ön (+z, kameranın yanı) alçak duvar, ortasında kapı aralığı. Fabrikanın içi künyede yok: yıkık değil, sağlam,
// çatısız bir avlu olarak çizildi (Kemal'e soruldu).
export const AVLU = { x0: -1.4, x1: 5.4, z0: -10.6, z1: 2.2, duvarYuksek: 2.4, duvarAlcak: 0.7, kalinlik: 0.4 } as const;
// Avlunun içinde ara duvar: sağ duvardan pistin ilk ayağına doğru, ortasında kemerli geçit (görseldeki iç duvarlar gibi; DENEME).
export const ARA_DUVAR = { x0: 2.0, x1: 5.4, z: -1.6, kalinlik: 0.35, yukseklik: 2.0, kapi: { x0: 3.2, x1: 4.0, ust: 1.1 } } as const;

// Fabrika binası (cila, 14 Aralık 2026): avlunun arka duvarı çalışan bir binanın cephesi; arkasında kiremit çatılı bina.
// Künyede binanın biçimi yok: yalnız görünüş (kanon değil). DENEME.
export const BINA = { derinlik: 3.2, mahyaYukseklik: 1.1, sacak: 0.35, kapi: { x0: 2.9, x1: 3.9, ust: 1.95 } } as const;

// Süs eşyası (yalnız görünüş; pistin dışında, krokide de var).
export const SUSLER = {
  // Yatık olan: eski ezme düzeni (taban taşı ve üstünde dik taş), avluda bakımlı sergi gibi duruyor; dik olan duvara dayalı.
  degirmenTaslari: [
    { x: 0.7, z: -7.3, cap: 1.2, yatik: true, aci: 0 },
    { x: 4.9, z: -2.9, cap: 0.8, yatik: false, aci: 20 },
  ],
  // Zeytin kasaları (tahta; içi zeytin dolu): yığınlar, kat sayısı ve açısı. Binanın kapısının iki yanında ve sağ duvar dibinde.
  kasalar: [
    { x: 0.85, z: -10.15, kat: 3, aci: 0 },
    { x: 0.3, z: -10.15, kat: 2, aci: 0 },
    { x: 1.1, z: -9.6, kat: 1, aci: 8 },
    { x: 5.0, z: -6.9, kat: 2, aci: 90 },
    { x: 5.0, z: -7.5, kat: 1, aci: 90 },
  ],
  // Yağ tenekeleri (kare, sıra hâlinde; etiket ve yazı yok).
  tenekeler: [{ x: -1.0, z: -8.6, sira: 3 }],
  kupler: [
    { x: 4.95, z: -9.8, olcek: 1.3 },
    { x: 4.5, z: -10.1, olcek: 1.0 },
    { x: -0.7, z: -9.7, olcek: 1.15 },
    { x: 1.9, z: -2.6, olcek: 1.0 },
    { x: 2.3, z: -2.95, olcek: 0.8 },
  ],
  sandiklar: [
    { x: -0.95, z: 1.3, boy: 0.6, aci: 15 },
    { x: 0.5, z: -9.1, boy: 0.55, aci: -10 },
  ],
  yalak: [{ x: 2.0, z: -9.95, en: 1.2, derin: 0.55 }],
  // Avlunun dışında, duvara yakın zeytinler (gövde ve taç); tacı duvarın üstünden görünür. Uzaktaki zeytinlik: zeytinlik().
  zeytinler: [
    { x: -2.4, z: 3.2 },
    { x: 6.5, z: 2.8 },
    { x: -2.6, z: -5.5 },
    { x: 6.6, z: -7.5 },
  ],
} as const;

// Çevredeki zeytinlik (cila, 14 Aralık 2026; künye: Çiftlik'te zeytinlikler, kooperatif üyeleri adanın zeytincileri): avlunun ve
// binanın dışında sıra sıra ağaç. Yeri her açılışta aynı (rastgele değil). Avluya ve binaya çok yakın olanlar atlanır. DENEME.
export function zeytinlik(): { x: number; z: number; olcek: number; aci: number }[] {
  const sonuc: { x: number; z: number; olcek: number; aci: number }[] = [];
  const pay = 2.2;
  const x0 = AVLU.x0 - AVLU.kalinlik - pay;
  const x1 = AVLU.x1 + AVLU.kalinlik + pay;
  const z0 = AVLU.z0 - AVLU.kalinlik - BINA.derinlik - pay;
  const z1 = AVLU.z1 + AVLU.kalinlik + pay;
  let n = 0;
  for (let i = -5; i <= 5; i++) {
    for (let j = -6; j <= 4; j++) {
      const x = 2 + i * 4.2 + (j % 2 ? 2.1 : 0) + Math.sin(i * 12.9 + j * 78.2) * 0.5;
      const z = -4 + j * 4.2 + Math.cos(i * 39.3 + j * 11.7) * 0.5;
      if (x > x0 && x < x1 && z > z0 && z < z1) continue;
      n++;
      sonuc.push({ x, z, olcek: 0.85 + ((n * 7) % 5) * 0.07, aci: (n * 1.7) % (Math.PI * 2) });
    }
  }
  return sonuc;
}
