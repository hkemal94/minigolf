// THE IMPERIAL KEMSKÖY · TASLAK · 17. deliğin fiziği (yalnız ?imperialOnizleme=1). Plan plan.ts'te; burada fizik kutularına çevrilir.
// Fizik, top ve vuruş öbür turlarla aynı (src/oyun/fizik.ts); zeminler tek tablodan (src/oyun/zeminler.ts: taş hızlı, çim normal).
// Oynanış Fener'in taslak delik sahnesiyle (src/fener/Oyna.tsx → OynaSahne). Ölçü, par, zorluk DENEME. Ad yok.
import { TOP_YARICAP } from '../maket/olculer';
import { FIZIK } from '../oyun/ayarlar';
import { duvar, kutu, type Dunya, type Kutu } from '../oyun/fizik';
import { zeminli, zeminSurtunme } from '../oyun/zeminler';
import type { TaslakDelik } from '../fener/deliklerTaslak';
import { ASANSOR, AVLU, BASLANGIC, CAM, DELIK, EGIK_AYAK, KENAR, PAR, PIST, SAKSI, ZEMIN_KUTULARI, ZORLUK } from './plan';

// DENEME · Sekmeler (kaynak yok): cam kenar kadar canlı, taş saksı Zeytinyağı'ndaki kesme taş gibi.
export const IMPERIAL_FIZIK = { camSekme: 0.72, saksiSekme: 0.5, camKalinlik: 0.1 } as const;

const R = TOP_YARICAP;
export type ImperialParca = { kutu: Kutu; tur: 'zemin' | 'kenar' | 'cam' | 'saksi' };

function delik17(): TaslakDelik & { imperialParcalari: ImperialParca[] } {
  const parcalar: ImperialParca[] = [];
  for (const z of ZEMIN_KUTULARI) {
    const sekme = z.tur === 'cim' ? FIZIK.cimZeminSekme : FIZIK.betonZeminSekme;
    parcalar.push({ kutu: zeminli(z.tur, kutu(z.x0, z.x1, z.z0, z.z1, -0.3, 0, sekme, zeminSurtunme(z.tur), z.delikli === true)), tur: 'zemin' });
  }
  parcalar.push({ kutu: zeminli('tas', duvar(EGIK_AYAK[0], EGIK_AYAK[1], -0.3, 0, PIST.en, FIZIK.betonZeminSekme, zeminSurtunme('tas'))), tur: 'zemin' });
  for (let i = 0; i + 1 < KENAR.length; i++) parcalar.push({ kutu: duvar(KENAR[i], KENAR[i + 1], 0, PIST.kenarYukseklik, PIST.kenarEn, FIZIK.bordurSekme, FIZIK.duvarSurtunme), tur: 'kenar' });
  // Cam: asansörün yan yüzü; üstünden aşılmaz.
  parcalar.push({ kutu: kutu(CAM[0][0] - IMPERIAL_FIZIK.camKalinlik, CAM[0][0], 0, ASANSOR.derin, 0, 2.5, IMPERIAL_FIZIK.camSekme, FIZIK.duvarSurtunme), tur: 'cam' });
  // Otelin cephesi: kenarın üstünden aşan top cama çarpar, binanın içine girmez.
  parcalar.push({ kutu: kutu(CAM[0][0], AVLU.x1, -0.2, 0, -0.3, 4, IMPERIAL_FIZIK.camSekme, FIZIK.duvarSurtunme), tur: 'cam' });
  const s = SAKSI;
  parcalar.push({ kutu: kutu(s.x - s.yari, s.x + s.yari, s.z - s.yari, s.z + s.yari, 0, s.boy, IMPERIAL_FIZIK.saksiSekme, FIZIK.duvarSurtunme), tur: 'saksi' });

  const xs = KENAR.map((p) => p[0]);
  const zs = KENAR.map((p) => p[1]);
  const [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik: { x: DELIK[0], y: 0, z: DELIK[1], yaricap: 0.054, derinlik: FIZIK.delikDerinlik },
    topYaricap: R,
    // Kenarın üstünden aşan top avluya düşer: dışarı (+1, son vuruşun yerine). Deliğin içine hızla düşen top dışarı sayılmaz.
    icerde: (x, y, z) => Math.hypot(x - DELIK[0], z - DELIK[1]) < 0.054 || (y > -PIST.kalinlik + R * 0.5 && x > x0 - 1 && x < x1 + 1 && z > z0 - 1 && z < z1 + 1),
    pistte: (x, y, z) => y > -0.05 && x >= x0 - R && x <= x1 + R && z >= z0 - R && z <= z1 + R,
  };
  return {
    no: 17,
    par: PAR,
    zorluk: ZORLUK,
    dunya,
    parcalar: [], // çizim ImperialTuru.tsx'te
    imperialParcalari: parcalar,
    baslangic: [BASLANGIC[0], R, BASLANGIC[1]],
    konum: [0, 0, 0],
    aci: 0,
    // Kamera: topun arkasından, yüksekten; deliğin tamamı ve cam asansör görünsün. DENEME.
    kamera: [10.4, 14.5, 20.2],
    bakis: [6.0, 0, 5.6],
  };
}

export const IMPERIAL_17 = delik17();
