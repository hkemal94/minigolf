// ZEYTİNYAĞI FABRİKASI · TASLAK · tek deneme deliğinin fiziği (yalnız ?tur=zeytinyagi). Plan src/zeytinyagi/plan.ts'te; burada
// yalnız fizik kutularına çevrilir. Fizik Stadyum ve Fener'inkiyle aynı (src/oyun/fizik.ts): kutular, delik, aynı top ve vuruş;
// zeminlerin yavaşlaması tek tablodan (src/oyun/zeminler.ts: çim, taş, tahta). Oynanış Fener'in taslak delik sahnesiyle
// (src/fener/Oyna.tsx → OynaSahne). Ölçü, par, zorluk DENEME (Kemal onaylamadı). Ad yok.

import { TOP_YARICAP } from '../maket/olculer';
import { FIZIK } from '../oyun/ayarlar';
import { duvar, kutu, silindir, type Dunya, type Kutu } from '../oyun/fizik';
import { zeminli, zeminSurtunme } from '../oyun/zeminler';
import type { TaslakDelik } from '../fener/deliklerTaslak';
import { BASLANGIC, DELIK, DIS_CIZGI, ENGELLER, PAR, PIST, ZEMIN_KUTULARI, ZORLUK } from './plan';

// DENEME · Sekmeler (kaynak yok): değirmen taşı ve kesme taş blok taş gibi, toprak küp biraz daha yumuşak.
export const ZEYTIN_FIZIK = {
  tasEngelSekme: 0.5,
  kupSekme: 0.45,
} as const;

const R = TOP_YARICAP;

export type ZeytinParca = { kutu: Kutu; tur: 'zemin' | 'kenar' | 'degirmen' | 'kup' | 'blok' };

export function zeytinDeligi(): TaslakDelik & { zeytinParcalari: ZeytinParca[] } {
  const parcalar: ZeytinParca[] = [];
  // Zemin: avlunun döşemesinden PIST.kalinlik yukarıda; üstü y = 0.
  for (const z of ZEMIN_KUTULARI) {
    const sekme = z.tur === 'cim' ? FIZIK.cimZeminSekme : FIZIK.betonZeminSekme;
    parcalar.push({ kutu: zeminli(z.tur, kutu(z.x0, z.x1, z.z0, z.z1, -0.3, 0, sekme, zeminSurtunme(z.tur), z.delikli === true)), tur: 'zemin' });
  }
  // Kenar: dış çizginin her parçası (çizgi kapalı; son nokta ilkine bağlanır).
  for (let i = 0; i < DIS_CIZGI.length; i++) {
    const a = DIS_CIZGI[i];
    const b = DIS_CIZGI[(i + 1) % DIS_CIZGI.length];
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-6) continue;
    parcalar.push({ kutu: duvar(a, b, 0, PIST.kenarYukseklik, PIST.kenarEn, FIZIK.bordurSekme, FIZIK.duvarSurtunme), tur: 'kenar' });
  }
  // Engeller.
  const g = ENGELLER.degirmen;
  parcalar.push({ kutu: kutu(g.x - g.kalinlik / 2, g.x + g.kalinlik / 2, g.z - g.cap / 2, g.z + g.cap / 2, 0, g.cap, ZEYTIN_FIZIK.tasEngelSekme, FIZIK.duvarSurtunme), tur: 'degirmen' });
  const k = ENGELLER.kup;
  parcalar.push({ kutu: silindir(k.x, k.z, k.yaricap, 0, k.boy, ZEYTIN_FIZIK.kupSekme, FIZIK.duvarSurtunme), tur: 'kup' });
  const b = ENGELLER.blok;
  parcalar.push({ kutu: kutu(b.x - b.yari, b.x + b.yari, b.z - b.yari, b.z + b.yari, 0, b.boy, ZEYTIN_FIZIK.tasEngelSekme, FIZIK.duvarSurtunme), tur: 'blok' });

  const xs = DIS_CIZGI.map((p) => p[0]);
  const zs = DIS_CIZGI.map((p) => p[1]);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const z0 = Math.min(...zs);
  const z1 = Math.max(...zs);
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik: { x: DELIK[0], y: 0, z: DELIK[1], yaricap: 0.054, derinlik: FIZIK.delikDerinlik },
    topYaricap: R,
    // Pistin her yanı kenarlı; kenarın üstünden aşan top avlunun döşemesine düşer: dışarı (+1, son vuruşun yerine).
    // Deliğin içine düşen top dışarı sayılmaz (22 Aralık 2026: sayılıyordu; delik bitmiyor, deliğe düşme sesi hiç çalmıyordu).
    icerde: (x, y, z) => Math.hypot(x - DELIK[0], z - DELIK[1]) < 0.054 || (y > -PIST.kalinlik + R * 0.5 && x > x0 - 1 && x < x1 + 1 && z > z0 - 1 && z < z1 + 1),
    pistte: (x, y, z) => y > -0.05 && x >= x0 - R && x <= x1 + R && z >= z0 - R && z <= z1 + R,
  };
  return {
    no: 1,
    par: PAR,
    zorluk: ZORLUK,
    dunya,
    parcalar: [], // çizim src/zeytinyagi/Sahne.tsx'te (Fener'in çizimi kullanılmaz)
    zeytinParcalari: parcalar,
    baslangic: [BASLANGIC[0], R, BASLANGIC[1]],
    konum: [0, 0, 0],
    aci: 0,
    // Kamera: sol önden, yüksekten; deliğin tamamı görünsün (Antigravity görsellerindeki gibi yukarıdan eğik, köşeden). DENEME.
    kamera: [-4.5, 12.5, 4.5],
    bakis: [2.0, 0, -4.3],
  };
}

export const ZEYTIN_DELIGI = zeytinDeligi();
