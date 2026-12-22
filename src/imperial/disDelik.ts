// 1, 2 ve 3. deliğin fiziği (planDis.ts). Fizik, top, vuruş ve zeminler öbür turlarla aynı. Ölçü, par, zorluk DENEME.
import { FIZIK } from '../oyun/ayarlar';
import { kutu, silindir, type Kutu } from '../oyun/fizik';
import { zeminli, zeminSurtunme } from '../oyun/zeminler';
import { kenarlar, kur } from './icDelik';
import { BABA, DIS_PLANLAR, SAKSI_DIS, type DisPlan } from './planDis';
import { YUMUSAK, pistIcinde, yumusakEngel } from '../sahne/yumusak';

export const DIS_FIZIK = { duvarSekme: 0.6, tasSekme: 0.5 } as const; // DENEME (kaynak yok): otelin taş duvarı, taş baba ve saksı

function delik(p: DisPlan) {
  const kutular: Kutu[] = p.zemin.map((z) => zeminli(z.tur, kutu(z.k.x0, z.k.x1, z.k.z0, z.k.z1, -0.3, 0, z.tur === 'cim' ? FIZIK.cimZeminSekme : FIZIK.betonZeminSekme, zeminSurtunme(z.tur), z.delikli === true)));
  for (const k of p.kenar) kutular.push(...kenarlar(k));
  for (const [x, z] of p.babalar) kutular.push(silindir(x, z, BABA.r, 0, BABA.boy, DIS_FIZIK.tasSekme, FIZIK.duvarSurtunme));
  if (p.no === 3) {
    // Otelin duvarı (x = 0'ın solu, köşeye kadar) ve köşedeki taş saksı.
    kutular.push(kutu(-1.5, 0, 0, 12, -0.3, 4, DIS_FIZIK.duvarSekme, FIZIK.duvarSurtunme));
    const s = SAKSI_DIS;
    kutular.push(...yumusakEngel(-s.yari, s.yari, -1.2 - s.yari, -1.2 + s.yari, -0.3, s.boy, YUMUSAK.buyuk, DIS_FIZIK.tasSekme, FIZIK.duvarSurtunme));
  }
  return kur({ no: p.no, par: p.par, zorluk: p.zorluk, kutular, baslangic: p.baslangic, delik: p.delik, icerde: pistIcinde(p.pist, 0.06), kamera: p.kamera, bakis: p.bakis });
}

export const IMPERIAL_1 = delik(DIS_PLANLAR[1]);
export const IMPERIAL_2 = delik(DIS_PLANLAR[2]);
export const IMPERIAL_3 = delik(DIS_PLANLAR[3]);
