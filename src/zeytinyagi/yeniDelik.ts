// 3, 6 ve 10. deliğin fiziği (plan: planYeni.ts). Fizik, top, vuruş ve zeminler öbür turlarla aynı. Ölçü, par, zorluk DENEME.
import { TOP_YARICAP } from '../maket/olculer';
import { FIZIK } from '../oyun/ayarlar';
import { duvar, kutu, silindir, type Dunya, type Kutu } from '../oyun/fizik';
import { zeminli, zeminSurtunme, type Zemin } from '../oyun/zeminler';
import type { TaslakDelik } from '../fener/deliklerTaslak';
import { PIST, type Nokta } from './plan';
import { GOVDE, KASA, KASALAR10, YENI_PLANLAR, YOL_AGACLARI, type YeniPlan, type YeniZemin } from './planYeni';

const R = TOP_YARICAP;
export const YENI_FIZIK = { govdeSekme: 0.45, kasaSekme: 0.55 } as const; // DENEME (kaynak yok): ağaç gövdesi, tahta kasa
const ZEMIN: Record<YeniZemin, Zemin> = { cim: 'cim', tas: 'tas', toprak: 'patikaToprak' };

// Nokta pistin çizgisinin içinde mi (kenarın üstünde kalan top da içeride sayılır).
const icinde = (c: Nokta[], pay: number) => (x: number, z: number) => {
  let ic = false;
  for (let i = 0, j = c.length - 1; i < c.length; j = i++) {
    const [ax, az] = c[i];
    const [bx, bz] = c[j];
    if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) ic = !ic;
    const u2 = (bx - ax) ** 2 + (bz - az) ** 2;
    const t = u2 ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / u2)) : 0;
    if (Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)) < pay) return true;
  }
  return ic;
};

function delik(p: YeniPlan): TaslakDelik {
  const kutular: Kutu[] = p.zemin.map((z) => {
    const t = ZEMIN[z.tur];
    return zeminli(t, kutu(z.k.x0, z.k.x1, z.k.z0, z.k.z1, -0.3, 0, z.tur === 'tas' ? FIZIK.betonZeminSekme : FIZIK.cimZeminSekme, zeminSurtunme(t), z.delikli === true));
  });
  p.pist.forEach((a, i) => {
    const b = p.pist[(i + 1) % p.pist.length];
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 1e-6) kutular.push(duvar(a, b, 0, PIST.kenarYukseklik, PIST.kenarEn, FIZIK.bordurSekme, FIZIK.duvarSurtunme));
  });
  if (p.no === 6) for (const { yer: [x, z] } of YOL_AGACLARI) kutular.push(silindir(x, z, GOVDE.r, 0, GOVDE.boy, YENI_FIZIK.govdeSekme, FIZIK.duvarSurtunme));
  if (p.no === 10) for (const k of KASALAR10) kutular.push(kutu(k.x - KASA.en / 2, k.x + KASA.en / 2, k.z - KASA.derin / 2, k.z + KASA.derin / 2, 0, k.kat * KASA.boy, YENI_FIZIK.kasaSekme, FIZIK.duvarSurtunme));
  const [dx, dz] = p.delik;
  const pistte = icinde(p.pist, 0.06);
  const dunya: Dunya = {
    kutular,
    delik: { x: dx, y: 0, z: dz, yaricap: 0.054, derinlik: FIZIK.delikDerinlik },
    topYaricap: R,
    // Kenarı aşan top dışarıdaki döşemeye düşer: dışarı (+1, son vuruşun yerine). Deliğe düşen top dışarı sayılmaz.
    icerde: (x, y, z) => Math.hypot(x - dx, z - dz) < 0.054 || (y > -PIST.kalinlik + R * 0.5 && pistte(x, z)),
    pistte: (x, y, z) => y > -0.05 && pistte(x, z),
  };
  return { no: p.no, par: p.par, zorluk: p.zorluk, dunya, parcalar: [], baslangic: [p.baslangic[0], R, p.baslangic[1]], konum: [0, 0, 0], aci: 0, kamera: p.kamera, bakis: p.bakis };
}

export const ZEYTIN_3 = delik(YENI_PLANLAR[3]);
export const ZEYTIN_6 = delik(YENI_PLANLAR[6]);
export const ZEYTIN_10 = delik(YENI_PLANLAR[10]);
