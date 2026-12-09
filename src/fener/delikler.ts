// FENER TURU · 18 deliğin kaba yeri (öneri; oynanabilir delik değil). Her delikte topun yolu (başlangıçtan deliğe) bir çizgi.
// Sıra Kemal'in 5 Aralık akşamki kararına göre: fenerin kapısında başlar, burnun tepesinde biter; 14–16 fenerin içinde.
// Noktalar arazinin eksenlerinde (src/fener/arazi.ts): x doğu, z güney, metre. y verilmezse çizgi araziye (ya da avlunun
// zeminine) yatırılır. Uzunluklar 5–14 m (gerçek minigolf pistleri 6,25 ve 12 m; belge 4.8). Hepsi DENEME.

import { DENEME } from './arazi';

export type Bolge = 'avlu' | 'yamac' | 'kiyi' | 'ic' | 'tepe';
export type FenerDeligi = {
  no: number;
  bolge: Bolge;
  zorluk: 'kolay' | 'orta' | 'zor' | 'enZor';
  par: number; // DENEME (Stadyum'daki kural: kolay 2, orta 3, zor 4)
  yol: [number, number, number?][];
  // Fenerin içi: çizgi kulenin içinden geçer, duvarın ardından görünür çizilir.
  icMekan?: boolean;
};

// Kulenin tepesindeki galeri ve fener odası (modelden ölçüldü: galeri döşemesi kulenin dibinden ≈ 17,3 m yukarıda,
// korkuluk yarıçapı ≈ 3,1 m, fener odasının camı ≈ 1,9 m).
const GALERI_Y = DENEME.fenerY + 17.45;
const yay = (r: number, y: number, a0: number, a1: number, adim = 12): [number, number, number][] => {
  const n = Math.max(2, Math.round(Math.abs(a1 - a0) / adim));
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [r * Math.cos(a), y, r * Math.sin(a)];
  });
};
// Merdiven: kulenin içinde aşağı iniş (dönen merdiven, Kemal 6 Aralık; oynanabilir taslağı deliklerTaslak.ts'te). Burada yalnız inişin yeri.
const merdiven = (): [number, number, number][] =>
  Array.from({ length: 49 }, (_, i) => {
    const t = i / 48;
    const a = t * Math.PI * 2 * 2.5;
    return [1.45 * Math.cos(a), GALERI_Y - 0.6 - t * 16.4, 1.45 * Math.sin(a)];
  });

export const FENER_DELIKLERI: FenerDeligi[] = [
  // 1, 16 ve 18'in (6 Aralık), 5, 9, 12'nin (8 Aralık), 2, 3, 4'ün, 7, 10'un ve 13'ün (8 Aralık gece), 11'in, 15'in ve 17'nin (9 Aralık) oynanabilir taslağı var (18 deliğin hepsi) (deliklerTaslak.ts): çizgi taslağın başlangıcından deliğine.
  { no: 1, bolge: 'avlu', zorluk: 'kolay', par: 2, yol: [[3.7, 0, 0.12], [7.47, 0, 0.9]] },
  { no: 2, bolge: 'avlu', zorluk: 'orta', par: 3, yol: [[7.18, 0, 3.03], [7.18, 0, 7.58], [4.83, 0, 7.33]] },
  { no: 3, bolge: 'yamac', zorluk: 'orta', par: 3, yol: [[-6.2, 0, 14.3], [-9.65, 0, 18.19], [-12.96, 0, 20.22]] },
  { no: 4, bolge: 'yamac', zorluk: 'zor', par: 4, yol: [[-40.61, 0, 36.97], [-45.53, 0, 40.91], [-50.89, 0, 42.37]] },
  { no: 5, bolge: 'yamac', zorluk: 'kolay', par: 2, yol: [[-93.66, 0, 50.88], [-96.11, 0, 52.93]] },
  { no: 6, bolge: 'kiyi', zorluk: 'orta', par: 3, yol: [[-202.15, 0, 13.6], [-203.93, 0, 9.57], [-205.73, 0, 6.21]] }, // 9 Aralık 2026: yarın kenarında
  { no: 7, bolge: 'kiyi', zorluk: 'zor', par: 4, yol: [[-200.22, 0, -20.17], [-197.33, 0, -27.63], [-201.06, 0, -27.92]] }, // 9 Aralık 2026: gerçek kıyıda
  { no: 8, bolge: 'yamac', zorluk: 'zor', par: 4, yol: [[-151, 0, -41], [-145, 0, -37], [-139, 0, -36]] },
  { no: 9, bolge: 'yamac', zorluk: 'kolay', par: 2, yol: [[-64.36, 0, -24.36], [-67.4, 0, -27.4]] },
  { no: 10, bolge: 'avlu', zorluk: 'orta', par: 3, yol: [[-14.7, 0, 9.4], [-16.53, 0, 3.78], [-15.81, 0, -0.08]] },
  { no: 11, bolge: 'avlu', zorluk: 'zor', par: 4, yol: yay(4.05, 0, -18, -94, 10) },
  { no: 12, bolge: 'avlu', zorluk: 'kolay', par: 2, yol: [[-2.5, 0, 4.6], [-6.3, 0, 4.6]] },
  { no: 13, bolge: 'avlu', zorluk: 'orta', par: 3, yol: [[13, 0, 3.6], [13, 0, -0.3], [12.23, 0, -3.98]] },
  { no: 14, bolge: 'ic', zorluk: 'zor', par: 4, icMekan: true, yol: yay(2.55, GALERI_Y, 30, 330, 10) },
  { no: 15, bolge: 'ic', zorluk: 'orta', par: 3, icMekan: true, yol: yay(1.2, DENEME.fenerY + 18.25, 200, 460, 15) },
  { no: 16, bolge: 'ic', zorluk: 'kolay', par: 2, icMekan: true, yol: merdiven() },
  { no: 17, bolge: 'tepe', zorluk: 'zor', par: 4, yol: [[37.2, 0, -10.6], [41.4, 0, -12.7], [45.51, 0, -14.76]] },
  { no: 18, bolge: 'tepe', zorluk: 'enZor', par: 4, yol: [[87.77, 0, -35.7], [91.4, 0, -37.9], [95, 0, -40]] },
];

// Toplam par (DENEME): 56.
export const TOPLAM_PAR = FENER_DELIKLERI.reduce((t, d) => t + d.par, 0);
