// ZEYTİNYAĞI FABRİKASI · TASLAK TUR · 3, 6 ve 10. deliğin planı (22 Aralık 2026; 18 delik listesi tasarım belgesi 3.6). TEK kaynak: sahne
// (YeniDelikler.tsx), fizik (yeniDelik.ts) ve kroki (scripts/zeytinyagi-yeni-kroki.mjs) buradan çizilir; krokiden oyuna aktarım birebir.
//
// Üç delik üç ayrı fikir: 3 duran ezme taşının çevresinden dönmek (topu dış kenar çevirir); 6 zeytin gövdelerinin arasından geçmek (toprak,
// yavaş); 10 iki kasa sırasının karşılıklı uçlarındaki dar geçitler (yan kenardan sektirerek).
//
// Nereden: 3'ün avlusu 1. delikle aynı (plan.ts). 6: Çiftlik'te zeytinlikler künyede; ağaçların yeri, örtü ve kasalar öneri. 10: hasat ekim–kasımda
// kooperatifin önünde (künye); yükleme yeri, yağ depoları ve kamyonet Kemal'in kararı (22 Aralık 2026; yalnız oyunda, künyeye girmez), biçimleri
// ajansın 3B fabrika modelinden (Kems-Ajans araclar/blender_mekanlar.py) küçültüldü; çatı 1. delikteki gibi kiremit.
// Pistlerin köşeleri yayla döner (Kemal, 22 Aralık 2026: köşeler yumuşak olsun). BÜTÜN ölçüler, par ve zorluk DENEME. Ad [Kemal].
//
// Saf veri: three ve React yok. Eksen: x sağa, z geriye; pist -z yönüne gider. Birim metre.
import { PIST, RENK, SUSLER, yay, type Nokta } from './plan';

export type YeniZemin = 'cim' | 'tas' | 'toprak';
export const RENK_YENI = {
  ...RENK,
  pistToprak: '#A67C52', // 6'nın pisti: sıkışmış toprak (çevredeki kuru topraktan koyu)
  govde: '#5E4A34', // zeytin gövdesi (src/sahne/tarz.ts ile aynı)
  ortu: '#8FA3A0', // ağaçların altına serilen hasat örtüsü
  depo: '#CFCBBE', // yağ deposu
  beton: '#CDBFA6', // yükleme yerinin betonu
  kamyonet: '#5F8F84', // kamyonet (3B modeldeki renk)
  lastik: '#33302C',
} as const;
export const zeminRengi = (t: YeniZemin): string => (t === 'toprak' ? RENK_YENI.pistToprak : RENK_YENI[t]);

export type Kutucuk = { x0: number; x1: number; z0: number; z1: number };
export type YeniPlan = {
  no: 3 | 6 | 10;
  par: number;
  zorluk: 'orta';
  pist: Nokta[]; // dış çizgi (kapalı); kiremit kenar bunun üstünde
  bolgeler: { tur: YeniZemin; cokgen: Nokta[] }[]; // pistin üstü
  zemin: { tur: YeniZemin; k: Kutucuk; delikli?: boolean }[]; // fizik
  baslangic: Nokta;
  delik: Nokta;
  yol: Nokta[]; // önerilen yol (yalnız krokide)
  kamera: [number, number, number];
  bakis: [number, number, number];
};

const YAY_ADIM = 6; // yayların parçası (derece)

// ---------- 3 · avlu, eski ezme taşının çevresi ----------
const EZME = SUSLER.degirmenTaslari[0]; // duran taş: 1. delikteki yeri
const M3: Nokta = [EZME.x, EZME.z];
const IC3 = 0.7; // taşın çevresindeki iç kenar (taban taşının yarıçapı 0,6)
const DIS3 = IC3 + PIST.en;
const ORTA3 = (IC3 + DIS3) / 2;
const BAS3: Nokta = [M3[0] - ORTA3, -2.6];
const UC3: Nokta = [M3[0] + ORTA3, -4.6];
const TAS3 = -6.7; // taş döşeme burada başlar (iki ayakta)
const h = PIST.en / 2;
const DIS_YAY3 = yay(M3, DIS3, 180, 360, YAY_ADIM);
const IC_YAY3 = yay(M3, IC3, 360, 180, YAY_ADIM);
export const PLAN3: YeniPlan = {
  no: 3,
  par: 3,
  zorluk: 'orta',
  pist: [...yay(BAS3, h, 0, 180, YAY_ADIM), ...DIS_YAY3, ...yay(UC3, h, 0, 180, YAY_ADIM), ...IC_YAY3],
  bolgeler: [
    { tur: 'cim', cokgen: [...yay(BAS3, h, 0, 180, YAY_ADIM), [BAS3[0] - h, TAS3], [BAS3[0] + h, TAS3]] },
    { tur: 'tas', cokgen: [[BAS3[0] - h, TAS3], ...DIS_YAY3, [UC3[0] + h, TAS3], [UC3[0] - h, TAS3], ...IC_YAY3, [BAS3[0] + h, TAS3]] },
    { tur: 'cim', cokgen: [[UC3[0] + h, TAS3], ...yay(UC3, h, 0, 180, YAY_ADIM), [UC3[0] - h, TAS3]] },
  ],
  zemin: [
    { tur: 'cim', k: { x0: BAS3[0] - h - 0.1, x1: M3[0], z0: TAS3, z1: BAS3[1] + h + 0.1 } },
    { tur: 'tas', k: { x0: BAS3[0] - h - 0.1, x1: UC3[0] + h + 0.1, z0: M3[1] - DIS3 - 0.1, z1: TAS3 } },
    { tur: 'cim', k: { x0: M3[0], x1: UC3[0] + h + 0.1, z0: TAS3, z1: UC3[1] + h + 0.1 }, delikli: true },
  ],
  baslangic: BAS3,
  delik: [UC3[0], UC3[1] - 0.05],
  yol: [BAS3, [BAS3[0], M3[1]], ...yay(M3, ORTA3, 180, 360, 15), [UC3[0], UC3[1] - 0.05]],
  kamera: [2.0, 13.2, 3.4],
  bakis: [0.6, 0, -5.45],
};
export const EZME_TASI = { m: M3, r: EZME.cap / 2, boy: 0.34 } as const;

// ---------- 6 · zeytinlik, ağaç sıralarının arası ----------
const EN6 = 1.5;
const BOY6 = 9.4;
const KAYMA6 = 1.7; // pist bu kadar sağa kayar (yumuşak S)
const orta6 = (t: number): Nokta => [KAYMA6 * t * t * (3 - 2 * t), -BOY6 * t];
const yan6 = (t: number, d: number): Nokta => {
  const [x, z] = orta6(t);
  const tx = KAYMA6 * 6 * t * (1 - t);
  const u = Math.hypot(tx, BOY6);
  return [x + (d * BOY6) / u, z + (d * tx) / u]; // d > 0: sağ yan
};
const N6 = 24;
const T6 = Array.from({ length: N6 + 1 }, (_, i) => i / N6);
const PIST6: Nokta[] = [
  ...yay([0, 0], EN6 / 2, 0, 180, YAY_ADIM),
  ...T6.slice(1, -1).map((t) => yan6(t, -EN6 / 2)),
  ...yay(orta6(1), EN6 / 2, 180, 360, YAY_ADIM),
  ...T6.slice(1, -1).reverse().map((t) => yan6(t, EN6 / 2)),
];
// Gövdeler: yol boyunca sırayla solda (-) ve sağda (+). Gövde pistin dışına doğru yatar, tacı pistin yanında kalır.
export const GOVDE = { r: 0.17, boy: 1.2 } as const;
export const YOL_AGACLARI = ([[0.24, -0.3], [0.43, 0.3], [0.62, -0.3], [0.8, 0.3]] as const).map(([t, d]) => ({ yer: yan6(t, d), yon: Math.sign(d) as 1 | -1 }));
export const PLAN6: YeniPlan = {
  no: 6,
  par: 3,
  zorluk: 'orta',
  pist: PIST6,
  bolgeler: [{ tur: 'toprak', cokgen: PIST6 }],
  zemin: [{ tur: 'toprak', k: { x0: -0.9, x1: KAYMA6 + 0.9, z0: -BOY6 - 0.9, z1: 0.9 }, delikli: true }],
  baslangic: [0, 0.1],
  delik: [KAYMA6, -BOY6 - 0.1],
  yol: [[0, 0.1], yan6(0.24, 0.3), yan6(0.43, -0.3), yan6(0.62, 0.3), yan6(0.8, -0.3), [KAYMA6, -BOY6 - 0.1]],
  kamera: [-1.4, 14.6, 6.2],
  bakis: [0.85, 0, -4.3],
};
// Çevredeki zeytinlik: pistle aynı yöne uzanan sıralar; pistin ve yol ağaçlarının üstüne gelenler atlanır. Yeri her açılışta aynı.
export function sira6(): { x: number; z: number; olcek: number; aci: number }[] {
  const s: { x: number; z: number; olcek: number; aci: number }[] = [];
  let n = 0;
  for (let i = -5; i <= 5; i++)
    for (let j = -8; j <= 2; j++) {
      const x = 0.85 + i * 3.9 + Math.sin(i * 12.9 + j * 78.2) * 0.25;
      const z = -1.2 + j * 3.6 + Math.cos(i * 39.3 + j * 11.7) * 0.25;
      n++;
      const uzak = Math.min(...PIST6.map(([a, b]) => Math.hypot(a - x, b - z)));
      if (uzak < 2.0 || (i === 0 && z > -BOY6)) continue;
      s.push({ x, z, olcek: 0.82 + ((n * 7) % 5) * 0.06, aci: (n * 1.7) % (Math.PI * 2) });
    }
  return s;
}
export const KASALAR6 = [
  { x: -1.75, z: -6.4, kat: 2, aci: 12 },
  { x: -1.55, z: -5.8, kat: 1, aci: -8 },
  { x: 3.1, z: -2.6, kat: 1, aci: 20 },
] as const;
export const ORTULER6 = [
  { x: -2.6, z: -8.2, en: 2.3, boy: 2.0, aci: 8 },
  { x: 3.7, z: -4.6, en: 2.1, boy: 2.4, aci: -10 },
] as const;

// ---------- 10 · fabrikanın önü, hasat alanı ----------
const X10 = 1.0; // pistin yarı eni
const Z10 = { on: 0.9, arka: -7.9 } as const;
const R10 = 0.5; // köşelerin yayı
const PIST10: Nokta[] = [
  ...yay([X10 - R10, Z10.on - R10], R10, 0, 90, YAY_ADIM),
  ...yay([-X10 + R10, Z10.on - R10], R10, 90, 180, YAY_ADIM),
  ...yay([-X10 + R10, Z10.arka + R10], R10, 180, 270, YAY_ADIM),
  ...yay([X10 - R10, Z10.arka + R10], R10, 270, 360, YAY_ADIM),
];
export const KASA = { en: 0.5, boy: 0.3, derin: 0.35 } as const;
// İki sıra kasa (engel): ilk sıra soldan başlar, geçit sağda; ikinci sıra sağdan başlar, geçit solda. kat: üst üste kaç kasa.
const kenar10 = X10 - PIST.kenarEn / 2;
export const KASALAR10 = [
  ...[2, 1, 2].map((kat, i) => ({ x: -kenar10 + KASA.en * (i + 0.5), z: -2.9, kat })),
  ...[2, 3, 1].map((kat, i) => ({ x: kenar10 - KASA.en * (i + 0.5), z: -5.3, kat })),
];
export const PLAN10: YeniPlan = {
  no: 10,
  par: 3,
  zorluk: 'orta',
  pist: PIST10,
  bolgeler: [{ tur: 'tas', cokgen: PIST10 }],
  zemin: [{ tur: 'tas', k: { x0: -X10, x1: X10, z0: Z10.arka, z1: Z10.on }, delikli: true }],
  baslangic: [-0.55, 0.2],
  delik: [0.1, -7.2],
  yol: [[-0.55, 0.2], [0.95, -2.35], [0.75, -2.9], [-0.75, -5.3], [-0.95, -5.7], [0.1, -7.2]],
  kamera: [-3.0, 12.4, 8.0],
  bakis: [0.0, 0, -4.7],
};
// Fabrikanın önü (oynanmaz). Cephe z = on'da, avluya bakan yüzün karşısı (yola bakan yüz); önünde boydan yükleme yeri, sağ yanda iki yağ deposu,
// solda duran kamyonet.
export const HASAT = { x0: -4.9, x1: 3.6, z0: -9.2, z1: 2.4 } as const; // taş döşeli alan
export const ON = { x0: -11, x1: 3.1, on: -10.4, derinlik: 4.2, yuk: 3.0, mahya: 1.2, sacak: 0.35 } as const;
export const YUKLEME = { x0: -11, x1: 3.1, derin: 1.5, boy: 0.55 } as const;
export const KAPILAR10 = [{ x: -4.6, en: 1.7 }, { x: 0.2, en: 1.7 }] as const; // sürgülü kapıların ortası ve eni (boyu 1,7)
export const KAPI10_BOY = 1.75;
export const PENCERELER10 = [-9.6, -8.3, -7.0, -2.9, -1.6, 1.9] as const; // şerit pencerelerin ortası
export const DEPOLAR = [{ x: 4.7, z: -11.6, r: 1.15 }, { x: 4.7, z: -14.3, r: 1.15 }] as const;
export const DEPO_BOY = 3.4;
export const KAMYONET = { x: -3.0, z: -5.2, en: 1.5, boy: 3.7 } as const; // ortası; burnu +z yönünde
export const KAMYONET_KASALARI = [[-0.3, -1.4], [0.3, -1.4], [-0.3, -0.95], [0.3, -0.5]] as const; // kasasındaki zeytin kasaları (ortasına göre)
// Yükleme yerinin üstündeki ve önündeki kasalar (süs).
export const SUS_KASALAR10 = [
  { x: -2.2, z: -10.0, kat: 2, ust: true, aci: 0 },
  { x: -1.65, z: -10.0, kat: 3, ust: true, aci: 0 },
  { x: -1.9, z: -9.45, kat: 1, ust: true, aci: 8 },
  { x: 1.9, z: -10.0, kat: 2, ust: true, aci: 0 },
  { x: 2.45, z: -10.0, kat: 1, ust: true, aci: 0 },
  { x: 1.75, z: -7.0, kat: 2, ust: false, aci: 90 },
  { x: 1.75, z: -6.45, kat: 1, ust: false, aci: 84 },
  { x: -1.6, z: -7.7, kat: 1, ust: false, aci: 10 },
] as const;
export const ZEYTINLER10 = [{ x: 4.6, z: -2.2 }, { x: 5.0, z: 3.4 }, { x: -6.6, z: 1.2 }, { x: 7.6, z: -7.4 }, { x: -7.8, z: -4.2 }] as const;

export const YENI_PLANLAR = { 3: PLAN3, 6: PLAN6, 10: PLAN10 } as const;
