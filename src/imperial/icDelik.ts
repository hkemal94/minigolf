// İç deliklerin (13, 15) fiziği: ortak kurucu. Fizik, top, vuruş ve zeminler öbür turlarla aynı. Ölçü, par, zorluk DENEME.
import { TOP_YARICAP } from '../maket/olculer';
import { FIZIK } from '../oyun/ayarlar';
import { duvar, kutu, silindir, type Dunya, type Kutu } from '../oyun/fizik';
import { zeminli, zeminSurtunme } from '../oyun/zeminler';
import type { TaslakDelik } from '../fener/deliklerTaslak';
import { PIST, type Nokta } from './plan';
import { AYAK, AYAKLAR, BASLANGIC13, DELIK13, DIS_YAY, DUZ13, IC_R, KENAR13, KULE13, PAR13, ZORLUK13 } from './plan13';
import { ARALIKLAR, BANKO, BANKOLAR, BASLANGIC15, DELIK15, DUZ15, KENAR15, PAR15, ZORLUK15 } from './plan15';

const R = TOP_YARICAP;
// DENEME · Sekmeler (kaynak yok).
export const IC_FIZIK = { duvarSekme: 0.72, bankoSekme: 0.65, ayakSekme: 0.5 } as const;

export const kenarlar = (n: Nokta[]): Kutu[] => n.slice(0, -1).map((a, i) => duvar(a, n[i + 1], 0, PIST.kenarYukseklik, PIST.kenarEn, FIZIK.bordurSekme, FIZIK.duvarSurtunme));

type Tarif = { no: number; par: number; zorluk: TaslakDelik['zorluk']; kutular: Kutu[]; baslangic: Nokta; delik: Nokta; icerde: (x: number, z: number) => boolean; kamera: [number, number, number]; bakis: [number, number, number] };
export function kur(t: Tarif): TaslakDelik {
  const [dx, dz] = t.delik;
  const dunya: Dunya = {
    kutular: t.kutular,
    delik: { x: dx, y: 0, z: dz, yaricap: 0.054, derinlik: FIZIK.delikDerinlik },
    topYaricap: R,
    // Kenarı aşan top odaya düşer: dışarı (+1, son vuruşun yerine). Deliğe hızla düşen top dışarı sayılmaz.
    icerde: (x, y, z) => Math.hypot(x - dx, z - dz) < 0.054 || (y > -PIST.kalinlik + R * 0.5 && t.icerde(x, z)),
    pistte: (x, y, z) => y > -0.05 && t.icerde(x, z),
  };
  return { no: t.no, par: t.par, zorluk: t.zorluk, dunya, parcalar: [], baslangic: [t.baslangic[0], R, t.baslangic[1]], konum: [0, 0, 0], aci: 0, kamera: t.kamera, bakis: t.bakis };
}

// 13 · restoran: düz ahşap yol, dört ayaklı iki masa, sonra kulenin duvarı boyunca kuşak.
const [KX, KZ] = KULE13.m;
const tahta = (x0: number, x1: number, z0: number, z1: number, delikli = false) => zeminli('tahta', kutu(x0, x1, z0, z1, -0.3, 0, FIZIK.betonZeminSekme, zeminSurtunme('tahta'), delikli));
export const IMPERIAL_13 = kur({
  no: 13,
  par: PAR13,
  zorluk: ZORLUK13,
  kutular: [
    tahta(DUZ13.x0, DUZ13.x1, DUZ13.z0, DUZ13.z1),
    tahta(KX - KULE13.r, KX + KULE13.r, KZ - KULE13.r, KZ + 1.6, true),
    ...kenarlar(KENAR13),
    // Kulenin duvarı: kısa düz parçalar, yüzü çizginin üstünde (kalınlık dışarı doğru).
    ...DIS_YAY.slice(0, -1).map((a, i) => {
      const b = DIS_YAY[i + 1];
      const k = 0.2;
      const it = (p: Nokta): Nokta => [KX + ((p[0] - KX) * (KULE13.r + k / 2)) / KULE13.r, KZ + ((p[1] - KZ) * (KULE13.r + k / 2)) / KULE13.r];
      return duvar(it(a), it(b), 0, 1.1, k, IC_FIZIK.duvarSekme, FIZIK.duvarSurtunme);
    }),
    ...AYAKLAR.map(([x, z]) => silindir(x, z, AYAK.yari, 0, AYAK.boy, IC_FIZIK.ayakSekme, FIZIK.duvarSurtunme)),
  ],
  baslangic: BASLANGIC13,
  delik: DELIK13,
  // Kuşağın iç kenarını aşan top kulenin ortasına düşer: dışarı.
  icerde: (x, z) => {
    const u = Math.hypot(x - KX, z - KZ);
    if (z > KZ + 0.1 && x > KX) return x > DUZ13.x0 - 0.3 && x < DUZ13.x1 + 0.3 && z < DUZ13.z1 + 0.3;
    return u > IC_R - 0.15 && u < KULE13.r + 0.3;
  },
  // Kamera: topun arkasından, yüksekten, biraz sağdan; kulenin duvarı kuşağı örtmez. DENEME.
  kamera: [2.8, 20.5, 1.6],
  bakis: [-2.5, 0, -14.6],
});

// 15 · bankoların önü: engelsiz, uzun, düz taş.
export const IMPERIAL_15 = kur({
  no: 15,
  par: PAR15,
  zorluk: ZORLUK15,
  kutular: [
    zeminli('tas', kutu(DUZ15.x0, DUZ15.x1, DUZ15.z0, DUZ15.z1, -0.3, 0, FIZIK.betonZeminSekme, zeminSurtunme('tas'), true)),
    ...kenarlar(KENAR15),
    ...ARALIKLAR.flatMap((a) => kenarlar(a)),
    ...BANKOLAR.map((b) => kutu(BANKO.onX - BANKO.onEn, BANKO.onX, b.z0, b.z1, -0.3, BANKO.boy, IC_FIZIK.bankoSekme, FIZIK.duvarSurtunme)),
  ],
  baslangic: BASLANGIC15,
  delik: DELIK15,
  icerde: (x, z) => x > DUZ15.x0 - 0.5 && x < DUZ15.x1 + 0.5 && z > DUZ15.z0 - 0.5 && z < DUZ15.z1 + 0.5,
  // Kamera: topun arkasından, sağdan ve yüksekten; bankoların renkli yüzü görünür, pisti örtmez. DENEME.
  kamera: [0.4, 15.5, 10.4],
  bakis: [-2.0, 0, -8.6],
});
