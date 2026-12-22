// 1, 2 ve 3. deliğin fiziği (planDis.ts). Fizik, top, vuruş ve zeminler öbür turlarla aynı. Ölçü, par, zorluk DENEME.
import { FIZIK } from '../oyun/ayarlar';
import { kutu, silindir, type Kutu } from '../oyun/fizik';
import { zeminli, zeminSurtunme } from '../oyun/zeminler';
import { kenarlar, kur } from './icDelik';
import type { Nokta } from './plan';
import { BABA, DIS_PLANLAR, SAKSI_DIS, type DisPlan } from './planDis';

export const DIS_FIZIK = { duvarSekme: 0.6, tasSekme: 0.5 } as const; // DENEME (kaynak yok): otelin taş duvarı, taş baba ve saksı

// Nokta pistin çizgisinin içinde mi (kenarın üstünde kalan top da içeride sayılır).
const pistte = (c: Nokta[], pay: number) => (x: number, z: number) => {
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

function delik(p: DisPlan) {
  const kutular: Kutu[] = p.zemin.map((z) => zeminli(z.tur, kutu(z.k.x0, z.k.x1, z.k.z0, z.k.z1, -0.3, 0, z.tur === 'cim' ? FIZIK.cimZeminSekme : FIZIK.betonZeminSekme, zeminSurtunme(z.tur), z.delikli === true)));
  for (const k of p.kenar) kutular.push(...kenarlar(k));
  for (const [x, z] of p.babalar) kutular.push(silindir(x, z, BABA.r, 0, BABA.boy, DIS_FIZIK.tasSekme, FIZIK.duvarSurtunme));
  if (p.no === 3) {
    // Otelin duvarı (x = 0'ın solu, köşeye kadar) ve köşedeki taş saksı.
    kutular.push(kutu(-1.5, 0, 0, 12, -0.3, 4, DIS_FIZIK.duvarSekme, FIZIK.duvarSurtunme));
    const s = SAKSI_DIS;
    kutular.push(kutu(-s.yari, s.yari, -1.2 - s.yari, -1.2 + s.yari, -0.3, s.boy, DIS_FIZIK.tasSekme, FIZIK.duvarSurtunme));
  }
  return kur({ no: p.no, par: p.par, zorluk: p.zorluk, kutular, baslangic: p.baslangic, delik: p.delik, icerde: pistte(p.pist, 0.15), kamera: p.kamera, bakis: p.bakis });
}

export const IMPERIAL_1 = delik(DIS_PLANLAR[1]);
export const IMPERIAL_2 = delik(DIS_PLANLAR[2]);
export const IMPERIAL_3 = delik(DIS_PLANLAR[3]);
