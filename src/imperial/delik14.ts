// THE IMPERIAL KEMSKÖY · TASLAK · 14. deliğin fiziği (yalnız ?imperialOnizleme=1&delik=14). Plan plan14.ts'te. Fizik, top, vuruş öbür
// turlarla aynı; zemin tahta (src/oyun/zeminler.ts). Ölçü, par, zorluk DENEME. Ad yok.
import { TOP_YARICAP } from '../maket/olculer';
import { FIZIK } from '../oyun/ayarlar';
import { duvar, kutu, silindir, type Dunya, type Kutu } from '../oyun/fizik';
import { zeminli, zeminSurtunme } from '../oyun/zeminler';
import type { TaslakDelik } from '../fener/deliklerTaslak';
import { PIST } from './plan';
import { BAR, BASLANGIC14, DELIK14, DUZ_ZEMIN, EGIK_ZEMIN, EN14, KENAR14, PAR14, PARAVAN, PARAVANLAR, ZORLUK14 } from './plan14';
import { pistIcinde } from '../sahne/yumusak';

// DENEME · Sekmeler (kaynak yok): tezgâhın ahşap yüzü kenardan biraz ölü, paravan daha yumuşak.
export const FIZIK14 = { barSekme: 0.65, paravanSekme: 0.5 } as const;

const R = TOP_YARICAP;
export type Parca14 = { kutu: Kutu; tur: 'zemin' | 'kenar' | 'bar' | 'paravan' };

function delik14(): TaslakDelik & { parcalar14: Parca14[] } {
  const p: Parca14[] = [];
  const s = zeminSurtunme('tahta');
  const d = DUZ_ZEMIN;
  p.push({ kutu: zeminli('tahta', kutu(d.x0, d.x1, d.z0, d.z1, -0.3, 0, FIZIK.betonZeminSekme, s)), tur: 'zemin' });
  p.push({ kutu: { ...zeminli('tahta', duvar(EGIK_ZEMIN[0], EGIK_ZEMIN[1], -0.3, 0, EN14, FIZIK.betonZeminSekme, s)), delikli: true }, tur: 'zemin' });
  for (let i = 0; i + 1 < KENAR14.length; i++) p.push({ kutu: duvar(KENAR14[i], KENAR14[i + 1], 0, PIST.kenarYukseklik, PIST.kenarEn, FIZIK.bordurSekme, FIZIK.duvarSurtunme), tur: 'kenar' });
  p.push({ kutu: kutu(BAR.x0, BAR.x1, BAR.z0, BAR.z1, -0.3, BAR.boy, FIZIK14.barSekme, FIZIK.duvarSurtunme), tur: 'bar' });
  for (const v of PARAVANLAR) {
    // Uçları yuvarlak (çizimdeki dikmeyle aynı).
    const h = PARAVAN.kalinlik / 2;
    p.push({ kutu: kutu(v.x0 + h, v.x1 - h, v.z - h, v.z + h, 0, PARAVAN.boy, FIZIK14.paravanSekme, FIZIK.duvarSurtunme), tur: 'paravan' });
    for (const x of [v.x0 + h, v.x1 - h]) p.push({ kutu: silindir(x, v.z, h, 0, PARAVAN.boy, FIZIK14.paravanSekme, FIZIK.duvarSurtunme), tur: 'paravan' });
  }

  const icinde = pistIcinde(KENAR14, 0.06);
  const dunya: Dunya = {
    kutular: p.map((k) => k.kutu),
    delik: { x: DELIK14[0], y: 0, z: DELIK14[1], yaricap: 0.054, derinlik: FIZIK.delikDerinlik },
    topYaricap: R,
    // Kenarı aşan top odanın döşemesine düşer: dışarı (+1, son vuruşun yerine). Deliğe hızla düşen top dışarı sayılmaz.
    icerde: (x, y, z) => Math.hypot(x - DELIK14[0], z - DELIK14[1]) < 0.054 || (y > -PIST.kalinlik + R * 0.5 && icinde(x, z)),
    pistte: (x, y, z) => y > -0.05 && icinde(x, z),
  };
  return {
    no: 14,
    par: PAR14,
    zorluk: ZORLUK14,
    dunya,
    parcalar: [], // çizim LobiBar.tsx'te
    parcalar14: p,
    baslangic: [BASLANGIC14[0], R, BASLANGIC14[1]],
    konum: [0, 0, 0],
    aci: 0,
    // Kamera: topun arkasından, yüksekten ve biraz sağdan; böylece bar tezgâhı pistin üstünü örtmez, yüzü görünür. DENEME.
    kamera: [2.4, 17.5, 2.6],
    bakis: [0.9, 0, -12.6],
  };
}

export const IMPERIAL_14 = delik14();
