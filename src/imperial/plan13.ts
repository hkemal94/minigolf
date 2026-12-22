// THE IMPERIAL KEMSKÖY · TASLAK TUR · 13. deliğin planı: içeride, restoran (sol kule dahil). Kemal, 22 Aralık 2026: üç iç delikten biri;
// 14'ün çatısız maket görünüşünü beğendi, bu da öyle. Deliğin TEK kaynağı: sahne (Restoran.tsx), fizik (delik13.ts), kroki
// (scripts/imperial-ic-kroki.mjs → docs/galeri/imperial/delik-13.svg) buradan çizilir.
//
// Oynanış fikri (14'ten ayrı): top masaların AYAKLARININ arasından, tablaların altından geçer; sonra kulenin yuvarlak duvarına yaslanıp
// duvar boyunca döner. Engel yönlendirmez, topun kendisi duvarı izler.
//
// Nereden: duvarlar, sol kule, mutfağın camı, restoranın kapısı Kemal'in 4 Kasım giriş katı planından; masaların yaklaşık yeri ve biçimi
// ajansın 3B modelinden (yer tutucu, planda yok). ÖNERİ: pist, pistteki iki masa ve ayakları, masaların kaydırılması, pencerelerin yeri. Pist
// ölçüsü, par, zorluk DENEME. Kanon değildir. Tur ve delik adı [Kemal].
//
// Saf veri. Birim metre. Plan çeyrek tur döner; kapıdan kuleye giden yön ekranda yukarı (-z), deniz solda, mutfak sağda:
//   x = (plandaki y) + 8,5 ; z = (plandaki x) + 6. Kulenin merkezi (-3,5, -18).
import { TARZ } from '../sahne/tarz';
import { OTEL, PIST, type Nokta } from './plan';
import { RENK14, yayi } from './plan14';

export const RENK13 = {
  tahta: TARZ.tahta,
  kenar: TARZ.kenar,
  zemin: RENK14.zemin,
  duvar: RENK14.duvar,
  silme: RENK14.silme,
  cam: RENK14.cam,
  ortu: '#FBF8F2', // masa tablası (modeldeki açık renk)
  ayak: '#C98F3F', // pistteki masaların ayakları (engel; ilk bakışta seçilsin)
  sandalye: '#8E4632', // modelin sandalye rengi
  govde: '#7A5C3A', // öbür masaların ayağı
  dis: TARZ.avlu,
  delik: '#141414',
} as const;

// ---------- Oda ----------
export const KULE13: { m: Nokta; r: number } = { m: [-3.5, -18], r: OTEL.kuleYaricap };
const M = KULE13.m;
// Duvarın iç çizgisi (içerisi yönün solunda): deniz cephesi aşağıdan yukarı değil, sırayla: orta alan duvarı, koridor duvarı (kapı aralığıyla
// iki parça), mutfağın yanı, sağ kolun dış duvarı, kule, deniz cephesi.
export const KAPI13 = { x: 3.5, z0: -6.5, z1: -4.5 } as const;
export const DUVARLAR13: Nokta[][] = [
  [[-3.5, 1], [3.5, 1], [3.5, KAPI13.z1]],
  [[3.5, KAPI13.z0], [3.5, -12], [8.5, -12]],
  [[8.5, -18], [0.5, -18], ...yayi(M, KULE13.r, 0, -270).slice(1), [-3.5, 1]],
];
export const MUTFAK_CAMI: [Nokta, Nokta] = [[8.5, -12], [8.5, -18]]; // yarım duvar, üstü cam; ortası servis kapısı (Kemal, 4 Kasım)
export const ZEMIN13: Nokta[] = [[-3.5, 1], [3.5, 1], [3.5, -12], [8.5, -12], [8.5, -18], [0.5, -18], ...yayi(M, KULE13.r, 0, -270).slice(1)];
export const PENCERELER13 = [-2.2, -6.2, -10.2] as const; // deniz cephesinde (x = -3,5) z merkezleri

// ---------- Pist (DENEME) ----------
export const EN13 = 1.6;
const X1 = M[0] + KULE13.r; // kule duvarının sağ yanı: yolun sağ kenarı buraya teğet
const X0 = X1 - EN13;
export const IC_R = KULE13.r - EN13; // kulenin içindeki kuşağın iç kenarı
const SON = -162; // kuşağın bittiği açı (0 sağ, -90 yukarı, -180 sol)
const BAS: Nokta = [(X0 + X1) / 2, -8.6];
const ucNokta = (a: number, r: number): Nokta => [M[0] + r * Math.cos((a * Math.PI) / 180), M[1] + r * Math.sin((a * Math.PI) / 180)];
const UCM = ucNokta(SON, KULE13.r - EN13 / 2);
const bas = yayi(BAS, EN13 / 2, 0, 180);
const uc = yayi(UCM, EN13 / 2, SON, SON - 180); // yuvarlak uç: dış duvardan iç kenara
export const DIS_YAY: Nokta[] = yayi(M, KULE13.r, 0, SON, 6); // kule duvarı; top buna yaslanır
export const IC_YAY: Nokta[] = yayi(M, IC_R, 0, SON, 6);
// Kiremit kenar: kule duvarının bittiği yerden ucu dolanır, iç kenardan döner, başlangıcı dolanır, duvarın başladığı yerde biter.
export const KENAR13: Nokta[] = [...uc, ...[...IC_YAY].reverse().slice(1), ...[...bas].reverse(), [X1, M[1]]];
export const PIST13: Nokta[] = [...KENAR13, ...DIS_YAY.slice(1, -1)];
export const DUZ13 = { x0: X0, x1: X1, z0: M[1], z1: BAS[1] + EN13 / 2 } as const;

// Engel: pistin üstünde duran iki masa; dört ayak, tablanın altından geçilir. Tabla yarı saydam çizilir (altındaki top görünsün; Stadyum 10'daki
// çatı gibi). İkinci masa yana kaymış: ayak araları üst üste gelmez.
export const AYAK = { yari: 0.045, boy: 0.72 } as const;
export const PIST_MASALARI: { x: number; z: number; en: number; boy: number }[] = [
  { x: X0 + 0.95, z: -11.6, en: 0.8, boy: 0.9 },
  { x: X0 + 0.62, z: -14.9, en: 0.8, boy: 0.9 },
];
export const AYAKLAR: Nokta[] = PIST_MASALARI.flatMap((m) => [-1, 1].flatMap((i) => [-1, 1].map((k) => [m.x + (i * m.en) / 2, m.z + (k * m.boy) / 2] as Nokta)));

export const BASLANGIC13: Nokta = [BAS[0], -8.6];
export const DELIK13: Nokta = ucNokta(SON + 4, KULE13.r - EN13 / 2 - 0.15);
export const PAR13 = 4; // DENEME (3.3'teki kural: zor 4)
export const ZORLUK13 = 'zor' as const; // DENEME
export const YOL13: Nokta[] = [BASLANGIC13, [X0 + 0.9, -11.6], [X1 - 0.35, -16.5], ...yayi(M, KULE13.r - 0.25, -8, SON + 22, 10), DELIK13];

// ---------- Eşya (yalnız görünüş): yuvarlak masalar, dört sandalye ----------
export const MASALAR13: Nokta[] = [[1.95, -1.0], [-2.3, -1.0], [1.95, -7.9], [-2.3, -4.4], [-2.3, -7.9], [-2.3, -11.4], [1.95, -11.3], [2.4, -14.6], [5.9, -15.0], [-3.5, -18.0]];
export const MASA13 = { r: 0.55, boy: 0.75, uzak: 0.88, yari: 0.2 } as const;
export const KALINLIK13 = PIST.kalinlik;
