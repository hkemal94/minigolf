// THE IMPERIAL KEMSKÖY · TASLAK TUR · 14. deliğin planı: içeride, lobby barın oturma alanı (sağ kule dahil). Kemal, 22 Aralık 2026: üç iç
// delikten biri; 17 beğenilince sıradaki. Çatısız maket gibi yukarıdan bakılır (Kemal, 16 Aralık).
//
// Bu dosya deliğin TEK kaynağıdır: oyundaki sahne (LobiBar.tsx, delik14.ts) ve kroki (scripts/imperial-14-kroki.mjs →
// docs/galeri/imperial/delik-14.svg) ikisi de buradan çizilir; renkler lejantla aynı (RENK14).
//
// Nereden: duvarlar, kule, bar tezgâhının bölgesi, oturma alanının sınırları Kemal'in 4 Kasım giriş katı planından ("duvarsız, paravanlarla
// ayrılmış, sağ kule dahil"). L biçimli tezgâh, arkadaki raf, tabureler, paravanlar ve koltuk grupları ajansın giriş katı 3B modelinden
// (Kems-Ajans araclar/imperial_ic/giris-kati.html); biçimleri planda yok, yer tutucudur. ÖNERİ: ahşap pist, koltukların yeri (pist sığsın diye
// kaydırıldı), pistteki üç alçak paravan, halılar, pencerelerin yeri. Pist ölçüsü, par, zorluk DENEME. Tur ve delik adı [Kemal]. Kanon değildir.
//
// Saf veri: three ve React yok. Birim metre. Eksen: plan çeyrek tur döner, girişten kuleye giden yön ekranda yukarı (-z), deniz sağda:
//   x = -(plandaki y) - 8,5 ; z = 5 - (plandaki x). Deniz cephesi x = 3,5; oturma alanı z 0 … -15; kulenin merkezi (3,5, -19).
import { TARZ } from '../sahne/tarz';
import { OTEL, PIST, RENK, type Nokta } from './plan';
import { YUMUSAK, yumusat } from '../sahne/yumusak';

export const RENK14 = {
  tahta: TARZ.tahta, // pistin ahşabı
  kenar: TARZ.kenar,
  zemin: '#E2D8C4', // odanın döşemesi (oynanmaz)
  duvar: '#EFE7D6', // iç duvar (kesik)
  silme: RENK.silme,
  cam: RENK.cam,
  bar: '#B5813F', // bar tezgâhının gövdesi (modelin bal rengi, açılmış)
  barUst: '#F3EFE8', // tezgâhın üstü
  raf: '#7A5C3A', // barın arkasındaki raf, masalar, tabure ayağı
  paravan: '#F3EFE8', // paravanın kumaşı
  cerceve: '#C98F3F', // paravanın çerçevesi
  koltuk: '#4D767C', // modelin koltuk rengi
  hali: '#C9A79A', // halı
  dis: TARZ.avlu, // dışarıdaki taş teras
  delik: '#141414',
} as const;

const RAD = Math.PI / 180;
export const yayi = (m: Nokta, r: number, a0: number, a1: number, adim = 10): Nokta[] => {
  const n = Math.ceil(Math.abs(a1 - a0) / adim);
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = (a0 + ((a1 - a0) * i) / n) * RAD;
    return [m[0] + r * Math.cos(a), m[1] + r * Math.sin(a)] as Nokta;
  });
};

// ---------- Oda ----------
export const DENIZ_X = 3.5; // deniz cephesinin iç yüzü
export const KULE: { m: Nokta; r: number } = { m: [DENIZ_X, -19], r: OTEL.kuleYaricap };
export const ODA_Z = 2.2; // orta alanın (girişten gelinen yerin) görünen kısmı
export const SOL_X = -8.5; // ana bloğun avlu cephesi (boydan cam)
export const DUVAR = { boy: 1.1, kalinlik: 0.4 } as const; // maket gibi kesik duvar (DENEME)
// Duvarın iç çizgisi: deniz cephesi, kulenin çevresi, sağ kolun dış duvarı.
export const DUVAR_CIZGISI: Nokta[] = [[DENIZ_X, ODA_Z], [DENIZ_X, -15], ...yayi(KULE.m, KULE.r, 90, -180).slice(1), [-9.5, -19]];
export const ZEMIN: Nokta[] = [...DUVAR_CIZGISI, [-9.5, -7], [SOL_X, -7], [SOL_X, ODA_Z]];
// Deniz cephesindeki pencereler (düz üstlü: Kemal, 30 Kasım, C1; yerleri öneri) ve avluya bakan boydan cam (D3).
export const PENCERELER = [-1.6, -5.4, -9.2, -13.0] as const; // z merkezleri
export const PENCERE_EN = 1.5;
export const AVLU_CAMI = { x: SOL_X, z0: -7, z1: ODA_Z } as const;

// ---------- Bar (model): L biçimli tezgâh, arkada raf ----------
export const BAR = { x0: -1.8, x1: -1.1, z0: -17.5, z1: -13.4, boy: 1.05, kolX0: -6.9, kolZ0: -14.1 } as const; // piste bakan yüz x1; kol sola uzanır
// Tezgâhın üstten çizgisi, köşeleri yaylı (yumusak.ts). pay: arkada ve solda, on: önde ve sağda taşma (tezgâhın üstü).
export const barCizgisi = (pay = 0, on = 0): Nokta[] => {
  const B = BAR;
  const k: Nokta[] = [[B.x0 - pay, B.z0 - pay], [B.x1 + on, B.z0 - pay], [B.x1 + on, B.z1 + on], [B.kolX0 - pay, B.z1 + on], [B.kolX0 - pay, B.kolZ0 - pay], [B.x0 - pay, B.kolZ0 - pay]];
  return yumusat(k, k, YUMUSAK.tezgah);
};
export const RAF = { x0: -7.3, x1: -0.9, z0: -18.85, z1: -18.4, boy: 1.5 } as const;
export const TABURELER: Nokta[] = [[-2.0, -12.9], [-3.1, -12.9], [-4.2, -12.9], [-5.3, -12.9], [-6.4, -12.9]];

// ---------- Pist (DENEME) ----------
// Ahşap yol oturma alanından bara gelir; barın önünde tezgâhın yüzü duvar olur; oradan sağa, kulenin içine döner.
export const EN14 = 1.6;
const X0 = BAR.x1;
const X1 = X0 + EN14;
const BAS: Nokta = [(X0 + X1) / 2, -6.6];
const DON_Z = -17.2; // yolun kuleye döndüğü yer
const YON: Nokta = [0.737, -0.676]; // kuleye giden ayağın yönü
const DIK: Nokta = [0.676, 0.737];
const BOY = 5.0;
const solSon: Nokta = [X0 + YON[0] * BOY, DON_Z + YON[1] * BOY];
const sagIlk: Nokta = [X0 + DIK[0] * EN14, DON_Z + DIK[1] * EN14];
const sagKose: Nokta = [X1, sagIlk[1] + ((X1 - sagIlk[0]) / YON[0]) * YON[1]];
const UC: Nokta = [solSon[0] + (DIK[0] * EN14) / 2, solSon[1] + (DIK[1] * EN14) / 2]; // yuvarlak ucun merkezi
const aciD = Math.atan2(-DIK[1], -DIK[0]) / RAD;
const uc = yayi(UC, EN14 / 2, aciD, aciD + 180);
const bas = yayi(BAS, EN14 / 2, 0, 180);

// Kiremit kenar: tezgâhın arka ucundan başlar, kuleyi ve sağ yanı dolanır, tezgâhın ön ucunda biter. Arada duvar tezgâhın kendisi.
// Köşeler yayla döner (yumusak.ts): tezgâhın ucundaki dönüş ve sağdaki iç köşe. Tezgâhın önündeki yay tezgâhın yüzüne teğet başlar;
// kenarın öbür ucu tezgâhın yuvarlak köşesini geçip yüzüne dayanır.
const kapaliKenar: Nokta[] = yumusat([[X0, DON_Z], ...uc, sagKose, ...bas, [X0, BAR.z1 - YUMUSAK.tezgah]], [[X0, DON_Z], sagKose]);
export const KENAR14: Nokta[] = kapaliKenar;
export const PIST14: Nokta[] = KENAR14;
export const BAR_YUZU: [Nokta, Nokta] = [kapaliKenar[0], [X0, BAR.z1 - YUMUSAK.tezgah]];
export const DUZ_ZEMIN = { x0: X0, x1: X1 + 0.2, z0: sagKose[1] - 0.2, z1: BAS[1] + EN14 / 2 } as const;
export const EGIK_ZEMIN: [Nokta, Nokta] = [[X0 + (DIK[0] * EN14) / 2, DON_Z + (DIK[1] * EN14) / 2], UC];

// Engeller: üç alçak paravan, sırayla sağdan, soldan, sağdan; topu bir sola bir sağa yönlendirir. Boy: top arkasında kaybolmasın diye alçak.
export const PARAVAN = { boy: 0.42, kalinlik: 0.08 } as const; // açıkta kalan ucu yuvarlak
export const PARAVANLAR: { x0: number; x1: number; z: number }[] = [
  { x0: X0 + 0.78, x1: X1, z: -8.9 },
  { x0: X0, x1: X1 - 0.78, z: -10.8 },
  { x0: X0 + 0.78, x1: X1, z: -12.7 },
];

export const BASLANGIC14: Nokta = [BAS[0], -6.7];
export const DELIK14: Nokta = [UC[0] - 0.1, UC[1] + 0.1];
export const PAR14 = 3; // DENEME (3.3'teki kural: orta 3)
export const ZORLUK14 = 'orta' as const; // DENEME
// Önerilen yol (krokide kesik çizgi): paravanların açık yanları, bar tezgâhının önü, kule.
export const YOL14: Nokta[] = [BASLANGIC14, [X0 + 0.38, -8.9], [X1 - 0.38, -10.8], [X0 + 0.38, -12.7], [X0 + 0.45, -16.6], DELIK14];

// ---------- Eşya (yalnız görünüş) ----------
// Koltuk grupları: ortada alçak masa, çevresinde koltuklar (yon: 0 sağ, 1 aşağı, 2 sol, 3 yukarı).
export const GRUPLAR: { x: number; z: number; koltuk: number[] }[] = [
  { x: 1.75, z: -4.4, koltuk: [0, 1, 3] },
  { x: 1.75, z: -9.0, koltuk: [0, 1, 3] },
  { x: 1.75, z: -13.4, koltuk: [0, 1, 3] },
  { x: -2.05, z: -4.6, koltuk: [1, 2, 3] },
  { x: -2.05, z: -9.2, koltuk: [1, 2, 3] },
  { x: 5.3, z: -18.1, koltuk: [0, 1, 3] },
];
export const KOLTUK = { uzak: 1.05, yari: 0.4, boy: 0.4, sirt: 0.75, masa: 0.4, masaBoy: 0.38 } as const;
// Oturma alanını ayıran paravanlar (model: planın kesik çizgisi üstünde).
export const AYIRICILAR: { a: Nokta; b: Nokta }[] = [
  { a: [3.3, 0], b: [1.0, 0] },
  { a: [-1.0, 0], b: [-3.6, 0] },
  { a: [-3.6, 0], b: [-3.6, -3.6] },
  { a: [-3.6, -6.0], b: [-3.6, -10.6] },
];
export const AYIRICI_BOY = 1.2;
export const KALINLIK14 = PIST.kalinlik;
