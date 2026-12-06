// FENER TURU · ilk üç oynanabilir taslak delik (5 Aralık 2026 akşam; öneri, yalnız ?fenerOnizleme=1). Belge 3.4 "Adım 1".
// Hangi delikler: planın yapım adımı 1'deki üç örnek (yokuş ve kuru ot, deniz, galeri); turun yeni sırasında 8, 6 ve 14.
// Fizik Stadyum'unkiyle aynı (src/oyun/fizik.ts): kutular, delik, aynı top ve vuruş. Her delik kendi yerel ekseninde kurulur
// (başlangıç (0, 0, 0) yakını, pist -z yönünde), sonra arazinin üstüne taşınıp çevrilir. Ad yok.
// BÜTÜN ölçüler, eğimler, yavaşlamalar, par ve zorluk DENEME (Kemal onaylamadı).

import { DENEME as OLCU, TOP_YARICAP } from '../maket/olculer';
import { FIZIK } from '../oyun/ayarlar';
import { duvar, kutu, rampa, silindir, type Dunya, type Kutu } from '../oyun/fizik';
import { DENEME as ARAZI, DUZLUKLER, duzlukY } from './arazi';

// DENEME · Fener turunun yüzeyleri (belge 3.2 yüzey tablosu: taş ve kaya hızlı, kuru ot yavaşlatır). Kaynak yok.
export const FENER_FIZIK = {
  toprakYavaslama: FIZIK.toprakYavaslama, // Stadyum'daki toprak
  kayaYavaslama: FIZIK.betonYavaslama, // kaya taş gibi hızlı: beton kadar
  kuruOtYavaslama: 1.6, // uzun çim gibi belirgin yavaşlatır (kumdan az)
  tasYavaslama: FIZIK.betonYavaslama, // galerinin döşemesi
  kayaZeminSekme: 0.4,
  toprakZeminSekme: 0.25,
  makiSekme: 0.3, // çalı topu yumuşak geri verir
  camSekme: 0.55, // fener odasının camlı duvarı
  direkSekme: FIZIK.direkSekme,
  // Galeri korkuluğunun dikmeleri: sayısı ve kalınlığı (modelde sayılmadı; DENEME).
  korkulukDikme: 48,
  korkulukDikmeYaricap: 0.016,
} as const;

const R = TOP_YARICAP;
const g = FIZIK.yercekimi;
const surt = (yavaslama: number) => yavaslama / g;
const BY = OLCU.bordurYukseklik;
const BE = OLCU.bordurEn;

export type Gorunus = 'toprak' | 'kaya' | 'kuruOt' | 'tas' | 'bordur' | 'maki' | 'gizli';
export type Parca = { kutu: Kutu; gorunus: Gorunus };

export type TaslakDelik = {
  no: number;
  par: number; // DENEME
  zorluk: 'orta' | 'zor';
  dunya: Dunya;
  parcalar: Parca[]; // çizim için (fizikteki kutuların kendisi)
  baslangic: [number, number, number]; // topun merkezi (yerel)
  // Yerelden dünyaya: önce y ekseninde açı (radyan), sonra öteleme.
  konum: [number, number, number];
  aci: number;
  // Kameranın başta durduğu yer ve baktığı yer (yerel).
  kamera: [number, number, number];
  bakis: [number, number, number];
  // Modelin içinde mi (14: zemin, cam ve korkuluk modelde çizili; pist çizilmez).
  icMekan?: boolean;
};

// Yerel bir noktanın dünyadaki yeri.
export function dunyaya(d: Pick<TaslakDelik, 'konum' | 'aci'>, x: number, y: number, z: number): [number, number, number] {
  const c = Math.cos(d.aci);
  const s = Math.sin(d.aci);
  return [d.konum[0] + x * c + z * s, d.konum[1] + y, d.konum[2] - x * s + z * c];
}
// Dünyadaki bir noktanın yereldeki yeri (yalnız yatay).
export function yerele(d: Pick<TaslakDelik, 'konum' | 'aci'>, x: number, z: number): [number, number] {
  const c = Math.cos(d.aci);
  const s = Math.sin(d.aci);
  const dx = x - d.konum[0];
  const dz = z - d.konum[2];
  return [dx * c - dz * s, dx * s + dz * c];
}

// Pistin ortası düzlüğün ortasına gelsin: yerel orta noktası (ox, oz) dünyada (dx, dz) olacak öteleme.
function yerlestir(duzluk: number, ox: number, oz: number, aci: number, ustY: number): { konum: [number, number, number]; aci: number } {
  const d = DUZLUKLER[duzluk];
  const c = Math.cos(aci);
  const s = Math.sin(aci);
  return { konum: [d.x - (ox * c + oz * s), duzlukY(duzluk) + ustY, d.z - (-ox * s + oz * c)], aci };
}
// Dünyada yönü (dx, dz) olan doğrultuya yerel -z'yi çeviren açı.
const yoneAci = (dx: number, dz: number) => Math.atan2(-dx, -dz);

// Kenarı (bordür) iki nokta arasında; zemin üstü y.
const kenar = (a: [number, number], b: [number, number], y: number): Parca => ({ kutu: duvar(a, b, y, y + BY, BE, FIZIK.bordurSekme, FIZIK.duvarSurtunme), gorunus: 'bordur' });

// ---------- 6 · Burnun ucu: yarın kenarı (orta, par 3; deniz bu turda ilk kez) ----------
// Pist kaya; deniz yanı (yerel -x, batı) kenarsız: aşan top yardan denize düşer, dışarı (+1, son yerine). Kara yanında
// bordür; pistin ortasında bir maki öbeği düz yolu keser. Delik deniz yanına yakın.
function delik6(): TaslakDelik {
  const en = 1.25; // DENEME (minyatür pist 0,90; burada biraz geniş)
  const boy = 10; // DENEME
  const x0 = -en / 2;
  const x1 = en / 2;
  const z0 = -boy + 0.6;
  const z1 = 0.6;
  const delik = { x: -0.3, y: 0, z: -8.2, yaricap: 0.054, derinlik: FIZIK.delikDerinlik };
  const kaya = surt(FENER_FIZIK.kayaYavaslama);
  const parcalar: Parca[] = [
    { kutu: kutu(x0, x1, z0, z1, -0.4, 0, FENER_FIZIK.kayaZeminSekme, kaya, true), gorunus: 'kaya' },
    kenar([x1, z1], [x1, z0], 0),
    kenar([x0, z1], [x1, z1], 0),
    kenar([x0, z0], [x1, z0], 0),
    // Maki öbeği: alçak, yuvarlak; top dibinden seker (DENEME: yeri ve boyu).
    { kutu: silindir(0.22, -4.6, 0.34, 0, 0.55, FENER_FIZIK.makiSekme, 0.3), gorunus: 'maki' },
  ];
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    // Pistin deniz yanından düşen top denize gider: pistin altına inince dışarı.
    icerde: (x, y, z) => y > -0.25 && z < z1 + 0.5 && z > z0 - 0.5 && x < x1 + 0.5 && x > x0 - 0.4,
    pistte: (x, y, z) => y > -0.05 && x >= x0 - R && x <= x1 + R && z >= z0 && z <= z1,
  };
  const aci = yoneAci(-4, -11); // haritadaki kaba çizgiyle aynı doğrultu (güneyden kuzeye, kıyı boyunca)
  const yer = yerlestir(3, 0, -4.4, aci, 0.05);
  return { no: 6, par: 3, zorluk: 'orta', dunya, parcalar, baslangic: [0.1, R, 0], ...yer, kamera: [0.9, 3.4, 4.4], bakis: [0, 0, -3] };
}

// ---------- 8 · Yamaç patikası, yokuş yukarı (zor, par 4; kuru ot) ----------
// Toprak patika: önce yokuş (güç yetmezse top geri yuvarlanır, başlangıçtaki arka kenarda durur), üstte sağa kıvrım; kıvrımın
// dış kenarı kuru ot (topu yavaşlatır, kıvrımda bırakır). Kıvrımdan sonra düz, delik sonda.
function delik8(): TaslakDelik {
  const en = 1.25;
  const ust = 0.6; // DENEME · yokuşun yüksekliği (6 m'de 0,6 m: %10)
  const rampaBoy = 6;
  const kivrimX = 1.875;
  const sonX = 6.0;
  const disKenar = -8.5;
  const otSiniri = -7.9;
  const icKenar = -7.25;
  const toprak = surt(FENER_FIZIK.toprakYavaslama);
  const ot = surt(FENER_FIZIK.kuruOtYavaslama);
  const ts = FENER_FIZIK.toprakZeminSekme;
  const delik = { x: 5.25, y: ust, z: -7.875, yaricap: 0.054, derinlik: FIZIK.delikDerinlik };
  const parcalar: Parca[] = [
    // Başlangıç düzlüğü
    { kutu: kutu(-en / 2, en / 2, 0, 1, -0.3, 0, ts, toprak), gorunus: 'toprak' },
    // Yokuş
    { kutu: rampa(-en / 2, en / 2, -rampaBoy, 0, ust, 0, 0.3, ts, toprak), gorunus: 'toprak' },
    // Kıvrım: toprak, dış kenarı kuru ot
    { kutu: kutu(-en / 2, kivrimX, otSiniri, -rampaBoy, ust - 0.3, ust, ts, toprak), gorunus: 'toprak' },
    { kutu: kutu(-en / 2, kivrimX, disKenar, otSiniri, ust - 0.3, ust, ts, ot), gorunus: 'kuruOt' },
    // Kıvrımdan sonra düz, delikli
    { kutu: kutu(kivrimX, sonX, disKenar, icKenar, ust - 0.3, ust, ts, toprak, true), gorunus: 'toprak' },
    // Kenarlar: başlangıç ve yokuş boyunca (yokuşta basamak basamak yükselir), kıvrım ve son
    kenar([-en / 2, 1], [en / 2, 1], 0),
    kenar([-en / 2, 1], [-en / 2, 0], 0),
    kenar([en / 2, 1], [en / 2, 0], 0),
  ];
  const parca = 6;
  for (let i = 0; i < parca; i++) {
    const za = -(rampaBoy * i) / parca;
    const zb = -(rampaBoy * (i + 1)) / parca;
    const y = (ust * i) / parca;
    for (const x of [-en / 2, en / 2]) {
      parcalar.push({ kutu: duvar([x, za], [x, zb], y, (ust * (i + 1)) / parca + BY, BE, FIZIK.bordurSekme, FIZIK.duvarSurtunme), gorunus: 'bordur' });
    }
  }
  parcalar.push(
    kenar([-en / 2, -rampaBoy], [-en / 2, disKenar], ust),
    kenar([-en / 2, disKenar], [sonX, disKenar], ust),
    kenar([en / 2, -rampaBoy], [kivrimX, -rampaBoy], ust),
    kenar([kivrimX, -rampaBoy], [kivrimX, icKenar], ust),
    kenar([kivrimX, icKenar], [sonX, icKenar], ust),
    kenar([sonX, icKenar], [sonX, disKenar], ust),
  );
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.6 && x > -1.5 && x < sonX + 1 && z < 1.5 && z > disKenar - 1,
    pistte: (_x, y) => y > -0.05,
  };
  const aci = yoneAci(12, 5); // yokuş yamaçtan yukarı, fenere doğru (doğu)
  const yer = yerlestir(4, 2.4, -4.2, aci, 0.05);
  return { no: 8, par: 4, zorluk: 'zor', dunya, parcalar, baslangic: [0, R, 0.5], ...yer, kamera: [-1.4, 3.6, 4.6], bakis: [0.6, 0.3, -2.0] };
}

// ---------- 14 · Fenerin içi: korkuluklu galeri (zor, par 4) ----------
// Halka pist: içte fener odasının camlı duvarı, dışta korkuluk. Dikmelerin arasından geçen top dışarı (+1). Delik halkanın
// öbür yanında, başlangıçtan görünmez; camdan kısa sekmelerle gidilir. Ölçüler modelden: galeri döşemesi kulenin dibinden
// ≈ 17,3 m yukarıda, korkuluk yarıçapı ≈ 3,09 m, camın altındaki duvar ≈ 1,86 m.
function delik14(): TaslakDelik {
  const korkuluk = 3.0;
  const cam = 1.86;
  const tas = surt(FENER_FIZIK.tasYavaslama);
  const delik = { x: -2.45, y: 0, z: 0, yaricap: 0.054, derinlik: FIZIK.delikDerinlik };
  const parcalar: Parca[] = [
    { kutu: kutu(-3.3, 3.3, -3.3, 3.3, -0.3, 0, FIZIK.betonZeminSekme, tas, true), gorunus: 'gizli' },
    { kutu: silindir(0, 0, cam, 0, 2.6, FENER_FIZIK.camSekme, 0.1), gorunus: 'gizli' },
  ];
  for (let i = 0; i < FENER_FIZIK.korkulukDikme; i++) {
    const a = (i / FENER_FIZIK.korkulukDikme) * Math.PI * 2;
    parcalar.push({ kutu: silindir(korkuluk * Math.cos(a), korkuluk * Math.sin(a), FENER_FIZIK.korkulukDikmeYaricap, 0, 1, FENER_FIZIK.direkSekme, 0.1), gorunus: 'gizli' });
  }
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.3 && Math.hypot(x, z) < korkuluk + 0.08,
    pistte: (x, y, z) => y > -0.05 && Math.hypot(x, z) < korkuluk + 0.02,
  };
  return {
    no: 14,
    par: 4,
    zorluk: 'zor',
    dunya,
    parcalar,
    baslangic: [2.45, R, 0.15],
    konum: [0, ARAZI.fenerY + 17.3, 0],
    aci: 0,
    icMekan: true,
    kamera: [6.4, 4.2, 2.6],
    bakis: [1.4, 0, -0.4],
  };
}

export const TASLAK_DELIKLER: TaslakDelik[] = [delik6(), delik8(), delik14()];
export const taslakDelik = (no: number) => TASLAK_DELIKLER.find((d) => d.no === no);
