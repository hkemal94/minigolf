// THE IMPERIAL KEMSKÖY · TASLAK TUR · 1, 2 ve 3. deliğin planı: otelin girişinin çevresi (Kemal, 22 Aralık 2026: iç delikleri beğendi, turun
// kalanı sürüyor). TEK kaynak: sahne (OtelGirisi.tsx), fizik (disDelik.ts), kroki (scripts/imperial-dis-kroki.mjs) buradan çizilir.
//
// Üç delik üç ayrı fikir: 1 kenarları daralan kısa huni (turun açılışı, bağışlayıcı); 2 taş babaların ayırdığı iki yol, biri kısa ve dar, öbürü
// uzun ve geniş; 3 otelin duvarı boyunca gidip köşeyi dönmek (karşıdaki eğik kenardan sektirerek).
//
// Nereden: girişin yeri ("sağ kolun ucunda tek büyük giriş, bir ucu acil çıkış, sundurma gösterişsiz") Kemal'in 4 Kasım planı ve sözü; giriş
// kapısı, düz saçak, sahanlık ve basamaklar, iki saksı, önündeki taş alan, pencerelerin yeri otelin yayındaki 3B modeli (KKM harita;
// Kems-Ajans araclar/blender_imperial.py → sade_giris, imperial_48). Otel Yolu'nun otele çıktığı künyede. Denize inen merdivenler bu yanda
// değil, çizilmedi (eski merdiven kalıntısı kalktı: Kemal, 22 Aralık). ÖNERİ: pistler, taş babalar, Otel Yolu'nun son kıvrımının biçimi ve
// zemini, yol kenarındaki alçak çalılar. Pist ölçüsü, par, zorluk DENEME. Ad [Kemal].
//
// Saf veri. Birim metre. Deliklerin ekseni iki türlü (güneş oynanan yüzü aydınlatsın diye):
//   1 ve 2: otele bakar. x = 18 - (plandaki x) ; z = (plandaki y) - 36. Kapı z = 0'da, ortası x = 0.
//   3: duvar solda.      x = (plandaki x) - 24 ; z = 36 - (plandaki y). Duvar x = 0, otelin köşesi (0, 0).
import { PIST, RENK, type Nokta } from './plan';
import { yayi } from './plan14';
import { yumusat } from '../sahne/yumusak';

export const RENK_DIS = {
  tas: RENK.tas, // pistin taşı (hızlı)
  cim: RENK.cim, // pistin çimi
  kenar: RENK.kenar,
  yol: RENK.yol, // girişin önündeki taş alan, Otel Yolu (oynanmaz)
  avluCim: RENK.avluCim, // çevredeki çim (oynanmaz)
  kesme: RENK.kesme, // otelin kesme taş duvarı
  silme: RENK.silme, // söve, saçak, basamak
  kapi: '#5E4A38', // kapının ahşabı (model)
  cam: RENK.cam,
  camUst: RENK.camUst,
  cati: RENK.cati,
  baba: '#A8A194', // taş baba (engel)
  saksi: RENK.saksi,
  cali: RENK.cali,
  fener: '#E9D9A6', // duvar feneri (model)
  demir: RENK.demir,
  delik: '#141414',
} as const;

export type Kutucuk = { x0: number; x1: number; z0: number; z1: number };
export type DisPlan = {
  no: 1 | 2 | 3;
  par: number;
  zorluk: 'kolay' | 'orta';
  bolgeler: { tur: 'tas' | 'cim'; cokgen: Nokta[] }[]; // pistin üstü
  pist: Nokta[]; // pistin dış çizgisi (kapalı)
  kenar: Nokta[][]; // kiremit kenarlar
  zemin: { tur: 'tas' | 'cim'; k: Kutucuk; delikli?: boolean }[]; // fizik
  babalar: Nokta[]; // taş baba
  baslangic: Nokta;
  delik: Nokta;
  yol: Nokta[]; // önerilen yol (yalnız krokide)
  kamera: [number, number, number];
  bakis: [number, number, number];
};

// ---------- 1 · girişin önü: kısa huni ----------
const Y1 = 1.0; // başlangıçta yarı en
const D1 = 0.5; // deliğin çevresinde yarı en
const huniKose: Nokta[] = [[D1, 5.5], [Y1, 7.6], [-Y1, 7.6], [-D1, 5.5]];
const huni: Nokta[] = yumusat([[D1, 5.5], [Y1, 7.6], ...yayi([0, 9.7], Y1, 0, 180), [-Y1, 7.6], [-D1, 5.5], ...yayi([0, 4.7], D1, 180, 360)], huniKose, 0.7);
const PLAN1: DisPlan = {
  no: 1,
  par: 2, // DENEME (3.3'teki kural: kolay 2)
  zorluk: 'kolay',
  bolgeler: [{ tur: 'tas', cokgen: huni }],
  pist: huni,
  kenar: [[...huni, huni[0]]],
  zemin: [{ tur: 'tas', k: { x0: -1.1, x1: 1.1, z0: 4.1, z1: 10.8 }, delikli: true }],
  babalar: [],
  baslangic: [0, 9.8],
  delik: [0, 4.75],
  yol: [[0, 9.8], [0, 4.75]],
  kamera: [2.6, 9.4, 20.8],
  bakis: [0, 0.6, 6.4],
};

// ---------- 2 · Otel Yolu'nun son kıvrımı: taş babalar iki yol ayırır ----------
export const KIVRIM: { m: Nokta; ic: number; dis: number } = { m: [2.6, 15.8], ic: 1.6, dis: 3.8 };
const K = KIVRIM;
const ORTA = (K.ic + K.dis) / 2;
const YE = (K.dis - K.ic) / 2; // yarı en
const BAS2: Nokta = [5.6, K.m[1] + ORTA];
const UC2: Nokta = [K.m[0] - ORTA, 12.9];
const kivrim: Nokta[] = [
  ...yayi(BAS2, YE, 90, -90), // başlangıcın yuvarlak arkası (sağda)
  ...yayi(K.m, K.ic, 90, 180), // iç kenar
  ...yayi(UC2, YE, 0, -180), // deliğin yuvarlak ucu
  ...yayi(K.m, K.dis, 180, 90), // dış kenar
];
const babaYayi = (aci: number): Nokta => [K.m[0] + (K.ic + 0.78) * Math.cos((aci * Math.PI) / 180), K.m[1] + (K.ic + 0.78) * Math.sin((aci * Math.PI) / 180)];
const PLAN2: DisPlan = {
  no: 2,
  par: 3, // DENEME (orta 3)
  zorluk: 'orta',
  bolgeler: [{ tur: 'tas', cokgen: kivrim }],
  pist: kivrim,
  kenar: [[...kivrim, kivrim[0]]],
  zemin: [{ tur: 'tas', k: { x0: -1.4, x1: 6.9, z0: 11.6, z1: 19.8 }, delikli: true }],
  babalar: [100, 118, 136, 154, 172].map(babaYayi),
  baslangic: BAS2,
  delik: [UC2[0], 12.75],
  yol: [BAS2, ...yayi(K.m, K.dis - 0.5, 92, 178, 14), [UC2[0], 12.75]],
  kamera: [5.4, 18, 30.8],
  bakis: [2.4, 0, 15.2],
};

// ---------- 3 · sağ kolun duvarı, köşenin ardı ----------
const EN3 = 1.6;
const TAS_Z = -3; // girişin önündeki taş alan burada başlar
const IC_Z = -3.5; // köşeden sonraki ayağın otel yanındaki kenarı
const DIS_Z = IC_Z - EN3;
const UC3: Nokta = [-2.0, (IC_Z + DIS_Z) / 2];
const BAS3: Nokta = [EN3 / 2, 6.6];
// Köşeler yayla döner (yumusak.ts); eğik kenarın ortası düz kalır, topu yine köşenin ardına çevirir.
const KOSE3: Nokta[] = [[0, IC_Z], [EN3 - 1.5, DIS_Z], [EN3, DIS_Z + 1.5]];
const kosePist: Nokta[] = yumusat([
  [0, 0], // otelin köşesi
  [0, IC_Z],
  ...yayi(UC3, EN3 / 2, 90, 270), // deliğin yuvarlak ucu (solda)
  [EN3 - 1.5, DIS_Z], // eğik kenar: topu sola, köşenin ardına çevirir
  [EN3, DIS_Z + 1.5],
  ...yayi(BAS3, EN3 / 2, 0, 180),
], KOSE3);
const PLAN3: DisPlan = {
  no: 3,
  par: 3, // DENEME (orta 3)
  zorluk: 'orta',
  bolgeler: [
    { tur: 'cim', cokgen: [[0, TAS_Z], [EN3, TAS_Z], ...yayi(BAS3, EN3 / 2, 0, 180)] },
    { tur: 'tas', cokgen: yumusat([[0, TAS_Z], [0, IC_Z], ...yayi(UC3, EN3 / 2, 90, 270), [EN3 - 1.5, DIS_Z], [EN3, DIS_Z + 1.5], [EN3, TAS_Z]], KOSE3) },
  ],
  pist: kosePist,
  // Duvarın önünde kenar yok: orada duvar otelin kendisi (z 0'dan başlangıca kadar).
  kenar: [kosePist],
  zemin: [
    { tur: 'cim', k: { x0: -0.1, x1: EN3 + 0.1, z0: TAS_Z, z1: BAS3[1] + 0.9 } },
    { tur: 'tas', k: { x0: -3.0, x1: EN3 + 0.1, z0: DIS_Z - 0.1, z1: TAS_Z }, delikli: true },
  ],
  babalar: [],
  baslangic: BAS3,
  delik: [-2.05, UC3[1]],
  yol: [BAS3, [0.95, DIS_Z + 0.95], [-2.05, UC3[1]]],
  kamera: [8.4, 16.5, 16.6],
  bakis: [0.1, 0, 1.0],
};

export const DIS_PLANLAR = { 1: PLAN1, 2: PLAN2, 3: PLAN3 } as const;

// Taş baba (öneri): alçak, yuvarlak başlı.
export const BABA = { r: 0.13, boy: 0.42 } as const;

// ---------- Otelin görünen kısmı (plan ekseninde: px, py; sahne çevirir) ----------
// Girişin iki yanındaki taş saksılar (modeldeki yer): sağdaki 3. deliğin köşesinde, engel olur.
export const SAKSILAR_DIS: Nokta[] = [[24, 37.2], [12, 37.2]];
export const SAKSI_DIS = { yari: 0.4, boy: 0.7, cali: 1.45 } as const;
export const GIRIS = { x0: 13.6, x1: 22.4, sahanlik: 2.4, basamak: 0.35, sacak: 1.9 } as const; // kapının açıklığı (8,8 m) ve önü
export const TAS_ALAN = { x0: 11.6, x1: 24.4, y0: 39, y1: 47 } as const;
export const ACIL = 19.6; // kapının acil çıkış bölmesini ayıran kayıt (px)
// Sağ kolun dış yüzündeki pencerelerin yeri (plandaki y; giriş katı ve üst katlar) ve kol ucundaki pencereler (plandaki x).
export const YAN_PENCERE = { alt: [-4, 4, 11, 18, 26, 33], ust: [-4, 4, 11, 19, 26, 33] } as const;
export const UC_PENCERE = 18;
export const UC_ACIL_PENCERE = 21;
// Yol kenarındaki alçak çalılar (öneri), plan ekseninde.
export const CALI_SIRALARI = [
  { x0: 24.9, x1: 25.35, y0: 42.6, y1: 47 },
  { x0: 10.65, x1: 11.1, y0: 39, y1: 47 },
] as const;
export const KALINLIK_DIS = PIST.kalinlik;
