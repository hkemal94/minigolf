import { DENEME, ESYA, GOLF, IFAB, MODEL, TOP_YARICAP } from '../maket/olculer';
import {
  ornekDelik,
  siraArka,
  siraOn,
  siraY,
  koltukZ,
  korkulukDirekleri,
  kopruY,
  BANKLAR,
  DUS_BOLMELER,
  KOPRU,
  ISIK_DIREGI,
  KOPRU_AYAKLAR,
  TUNEL,
  SOYUNMA_BOY,
  SOYUNMA_EN,
  SOYUNMA_BANKLARI,
  SOYUNMA_BANK_AYAKLARI,
  KAPI_BOY,
  KAPI_EN,
  KAPI_ACIKLIK,
  KAPI_KANAT,
  KAPI_DUVARI,
  BLOK16,
  KAPALI_PIST,
  BAYRAK_DIREGI,
  KOL17,
  KOL17_GOBEK,
  kapaliSiraOn,
  kapaliSiraY,
  MANKENLER,
  TOP_FILESI,
  TRIBUN_X0,
  TRIBUN_X1,
  type N2,
  type OrnekDelik,
} from '../maket/ornekDelikler';
import { FIZIK, GORUNTU, ZORLUK } from './ayarlar';
import { duvar, kutu, rampa, silindir, type Dunya, type Kutu } from './fizik';
import { hareketliKur, hareketliMi } from './hareketli';
import { zeminli, zeminSurtunme } from './zeminler';
import { pistIcinde } from '../sahne/yumusak';

// OYNANABİLİR PROTOTİP · deliklerin fizik dünyası. Deliklerin yeri ve ölçüsü yeniden yazılmaz:
// maketin verisinden (src/maket/ornekDelikler.ts) okunur; burada yalnız o veriden çarpılacak
// kutular kurulur. Delik verisi değişirse oyun da kendiliğinden değişir.

export type OyunDeligi = {
  no: number;
  veri: OrnekDelik;
  dunya: Dunya;
  baslangic: [number, number, number]; // topun merkezi
  // Çizim için: bordürler (yükseklikleri zemine oturtulmuş), deliğin zemini
  bordurler: { noktalar: N2[]; y: number }[];
  zeminY: number; // deliğin bulunduğu zeminin yüksekliği
  baslangicY: number;
  // Oyun yönü (x, z): küçük planda yukarı bakan yön.
  yon: N2;
  // Kameranın başta baktığı yön (x, z): topun arkasından, biraz yandan (maketteki bakış; DENEME).
  bakis: N2;
  // Top ve işaretler çizilirken bu kadar yukarıda (çimde saha çizgisinin üstünde kalsın diye).
  kaldirma: number;
  // Küçük planın çerçevesi
  cerceve: { x0: number; x1: number; z0: number; z1: number };
};

// Zeminlerin sürtünmesi tek tablodan (src/oyun/zeminler.ts); burada delik başına değer verilmez.
const cimSurtunme = zeminSurtunme('cim');
const betonSurtunme = zeminSurtunme('beton');
const YONLER: Record<OrnekDelik['eksen'], N2> = { x: [1, 0], '-x': [-1, 0], z: [0, 1], '-z': [0, -1] };
// Kameranın başlangıç yönü: maketin delik ekranındaki bakışla aynı (src/maket/OrnekDelik.tsx, BAKISLAR; DENEME).
// Yeni oynanan deliklerde de maketin bakışı (29 Kasım 2026): 2 ve 6 sahadan tribüne, 4 ve 5 A ucuna, 8, 9 ve 14 x boyunca.
const BAKISLAR: Record<number, N2> = {
  1: [-13.3, -1.5],
  2: [1.5, -13.3],
  3: [-5.5, 12.3],
  4: [-13.3, -1.5],
  5: [-13.3, -1.5],
  6: [1.5, -13.3],
  7: [-11.2, -2.45],
  8: [12, -4.45],
  9: [12, -4.45],
  // 10 ve 11 (29 Kasım 2026): maketin bakışı; 10'da binanın duvarı sağda, 11'de biraz doğudan (direk deliği örtmesin).
  10: [5.5, -12.3],
  11: [-3, 13],
  14: [12, -4.45],
  // Adım 4 ve 5 (29 Kasım 2026): maketin bakışı. 12 sahadan tünele; 13 ve 15 odalar (14 gibi); 16 sahadan üst sıraya;
  // 17 ve 18 topun arkasından.
  12: [6.2, 11.3],
  13: [12, -4.45],
  15: [12, -4.45],
  16: [12, 4.45],
  17: [1.5, 13.3],
  18: [1.5, -13.3],
};
const toprakSurtunme = zeminSurtunme('sahaToprak');
const karoSurtunme = zeminSurtunme('karo');
const kumSurtunme = zeminSurtunme('kum');

function bordurKutulari(noktalar: N2[], y: number): Kutu[] {
  return noktalar.slice(0, -1).map((a, i) => duvar(a, noktalar[i + 1], y, y + DENEME.bordurYukseklik, DENEME.bordurEn, FIZIK.bordurSekme, FIZIK.duvarSurtunme));
}

// Kutuyu kendi boyunca iki ucundan verilen kadar uzatır (fizikte; çizim kutudan okunmaz).
function uzat(k: Kutu, pay: number): void {
  k.hx += pay;
  k.kap = Math.hypot(k.hx, k.hz);
}

function sinir(noktalar: N2[], pay: number) {
  const xs = noktalar.map((n) => n[0]);
  const zs = noktalar.map((n) => n[1]);
  return { x0: Math.min(...xs) - pay, x1: Math.max(...xs) + pay, z0: Math.min(...zs) - pay, z1: Math.max(...zs) + pay };
}

// Dönen kol (sabit hâli): yere yakın kol ve ortasındaki göbek (göbek yalnız 18'de; 17'de kol direğin dibinde).
function kolKutulari(k: OrnekDelik['kutular'][number], y: number, gobek: N2 = [(k.x0 + k.x1) / 2, (k.z0 + k.z1) / 2]): Kutu[] {
  return [
    kutu(k.x0, k.x1, k.z0, k.z1, y + DENEME.kolAlt, y + DENEME.kolUst, FIZIK.direkSekme, FIZIK.duvarSurtunme),
    silindir(gobek[0], gobek[1], 0.08, y, y + 0.14, FIZIK.direkSekme, FIZIK.duvarSurtunme),
  ];
}

// Sahadaki delikler (1, 3): zemin sahanın çimi, tek düzey (model 19 Kasım 2026: çim 0'da).
function cimDeligi(no: number): OyunDeligi {
  const veri = ornekDelik(no);
  const y = 0;
  const bordurler = veri.bordurler.map((b) => ({ noktalar: b.noktalar, y }));
  const kutular: Kutu[] = [];
  // Çim: geniş tek kutu (üstü 0); delik bunun içinde.
  const [cx, , cz] = veri.cukur;
  kutular.push(zeminli('cim', kutu(cx - 40, cx + 40, cz - 40, cz + 40, -3, y, FIZIK.cimZeminSekme, cimSurtunme, true)));
  for (const b of bordurler) {
    const parcalar = bordurKutulari(b.noktalar, y);
    // 5 · Ovalin kısa parçaları komşularının arkasına uzar (FIZIK.ovalBindirme; çizim aynı).
    if (no === 5) for (const k of parcalar) uzat(k, FIZIK.ovalBindirme - DENEME.bordurEn / 2);
    kutular.push(...parcalar);
  }
  const aglar = veri.cizgiler.filter((c) => c.tur === 'ag');
  for (const a of aglar) kutular.push(duvar(a.a, a.b, y, y + IFAB.kaleYukseklik, FIZIK.agKalinlik, FIZIK.agSekme, 0.5));
  for (const k of veri.kutular) {
    if (k.tur === 'direk') kutular.push(kutu(k.x0, k.x1, k.z0, k.z1, y, y + GORUNTU.direkBoy, FIZIK.direkSekme, FIZIK.duvarSurtunme));
    else if (k.tur === 'huni') kutular.push(kutu(k.x0, k.x1, k.z0, k.z1, y, y + GORUNTU.huniBoy, FIZIK.esyaSekme, FIZIK.duvarSurtunme));
    // 18 · Dönen kol ve kayan blok: hareketliyse (src/oyun/hareketli.ts) yalnız kolun göbeği burada; kol ve blok sonra
    // eklenir. Kapalıysa sabit hâlleri. Kol direk gibi, blok kenar gibi seker (DENEME).
    else if (k.tur === 'kol') kutular.push(...(hareketliMi(no) ? kolKutulari(k, y).slice(1) : kolKutulari(k, y)));
    else if (k.tur === 'blok' && !hareketliMi(no)) kutular.push(kutu(k.x0, k.x1, k.z0, k.z1, y, y + DENEME.blokYukseklik, FIZIK.bordurSekme, FIZIK.duvarSurtunme));
  }
  // 2 · Mini kale (Kemal, 5 Aralık 2026 gece): direkler direk gibi seker; yan ve arka file topu yumuşakça tutar (kale filesi
  // gibi, FIZIK.agSekme). İçi top dolu file yuvarlak engel, yumuşak (DENEME.topFilesiSekme).
  if (no === 2) {
    for (const k of veri.kutular) {
      if (k.tur === 'miniKaleDirek') kutular.push(kutu(k.x0, k.x1, k.z0, k.z1, y, y + DENEME.miniKaleYukseklik, FIZIK.direkSekme, FIZIK.duvarSurtunme));
      else if (k.tur === 'miniKaleAg') kutular.push(kutu(k.x0, k.x1, k.z0, k.z1, y, y + DENEME.miniKaleYukseklik, FIZIK.agSekme, 0.5));
    }
    kutular.push(silindir(TOP_FILESI.n[0], TOP_FILESI.n[1], TOP_FILESI.r, y, y + DENEME.topFilesiBoy, DENEME.topFilesiSekme, FIZIK.duvarSurtunme));
  }
  // 5 · Baraj mankenleri: topun boyunda yalnız yuvarlak ayak tabanı ve direk engel (silüet yukarıda).
  if (no === 5) {
    for (const n of MANKENLER) {
      kutular.push(silindir(n[0], n[1], DENEME.mankenTaban / 2, y, y + 0.04, FIZIK.esyaSekme, FIZIK.duvarSurtunme));
      kutular.push(kutu(n[0] - DENEME.mankenKalinlik * 0.4, n[0] + DENEME.mankenKalinlik * 0.4, n[1] - 0.035, n[1] + 0.035, y, y + ESYA.mankenBoy * 0.3, FIZIK.esyaSekme, FIZIK.duvarSurtunme));
    }
  }
  const alan = sinir([...bordurler.flatMap((b) => b.noktalar), ...aglar.flatMap((a) => [a.a, a.b])], 0.3);
  // 2 · Taç (Kemal, 19 Kasım 2026): pistin ucu açık, sınır taç çizgisinin kendisi; topun tamamı çizgiyi geçince dışarı.
  const tac = no === 2 ? MODEL.tacCizgisiZ - TOP_YARICAP : -Infinity;
  const icerde = (x: number, yy: number, z: number) => x > alan.x0 && x < alan.x1 && z > alan.z0 && z > tac && z < alan.z1 && yy > y - 0.5;
  const dunya: Dunya = {
    kutular,
    delik: { x: cx, y, z: cz, yaricap: GOLF.delikCap / 2, derinlik: FIZIK.delikDerinlik },
    topYaricap: TOP_YARICAP,
    icerde,
    pistte: icerde,
    hareketli: hareketliKur(no, kutular),
  };
  return {
    no,
    veri,
    dunya,
    baslangic: [veri.baslangic[0], y + TOP_YARICAP, veri.baslangic[2]],
    bordurler,
    zeminY: y,
    baslangicY: y,
    yon: YONLER[veri.eksen],
    bakis: BAKISLAR[no] ?? YONLER[veri.eksen],
    kaldirma: GORUNTU.cimKaldirma,
    cerceve: sinir([...bordurler.flatMap((b) => b.noktalar), ...aglar.flatMap((a) => [a.a, a.b])], 0.25),
  };
}

// 7 · Açık tribün sıraları: zemin beton basamaklar; koltuklar engel, boş koltuktan alt sıraya düşülür.
export const TRIBUN_SIRALARI = [5, 4, 3]; // pistin geçtiği sıralar, yukarıdan aşağı
function tribunDeligi(): OyunDeligi {
  const veri = ornekDelik(7);
  const kutular: Kutu[] = [];
  const delikSira = 3;
  // Basamaklar: her biri kendi üst düzeyine kadar dolu kutu. Alt sıradaki top için bir üst basamağın alnı duvardır.
  for (let k: number = MODEL.acikTribunSira; k >= 1; k--) {
    kutular.push(zeminli('beton', kutu(MODEL.acikTribunX0, MODEL.acikTribunX1, siraArka(k), siraOn(k), -1, siraY(k), FIZIK.betonZeminSekme, betonSurtunme, k === delikSira)));
  }
  for (const b of veri.bordurler) kutular.push(...bordurKutulari(b.noktalar, b.y));
  // Koltuklar: oturak (alçak, dolu) ve sırtlık (ince, yüksek). Top hızlıysa sırtlığın üstünden aşabilir.
  // Yan yana koltukların oturakları fizikte tek parça (11 Aralık 2026, titreme): aradaki 2 cm'lik aralık topun geçemeyeceği kadar
  // dar, ama koltukların önü boyunca giden top aralığın köşesine takılıp birkaç kez sekiyordu. Çizim, koltukların yeri, eni ve
  // boş koltuk aynı; sırtlıklar tek tek kalır.
  for (const sira of TRIBUN_SIRALARI) {
    const dizi = veri.kutular
      .filter((k) => (k.tur === 'koltuk' || k.tur === 'koltukAcik') && Math.abs(koltukZ(sira)[0] - k.z0) < 1e-6)
      .sort((a, b) => a.x0 - b.x0);
    let bas = 0;
    for (let i = 1; i <= dizi.length; i++) {
      if (i < dizi.length && dizi[i].x0 - dizi[i - 1].x1 < 2 * TOP_YARICAP) continue;
      const [oturak] = koltukKutulari({ ...dizi[bas], x1: dizi[i - 1].x1 }, sira);
      kutular.push(oturak);
      for (let j = bas; j < i; j++) kutular.push(koltukKutulari(dizi[j], sira)[1]);
      bas = i;
    }
  }
  const [cx, cy, cz] = veri.cukur;
  const alan = { x0: TRIBUN_X0 - 0.4, x1: TRIBUN_X1 + 0.4, z0: siraArka(5) - 0.3, z1: siraOn(delikSira) + 0.03 };
  const icerde = (x: number, y: number, z: number) => x > alan.x0 && x < alan.x1 && z > alan.z0 && z < alan.z1 && y > siraY(delikSira) - 0.3;
  // Top yalnız basamağın betonunda durursa oyunda kalır (koltuğun üstünde durduysa dışarı).
  const pistte = (x: number, y: number, z: number) => icerde(x, y, z) && TRIBUN_SIRALARI.some((s) => Math.abs(y - TOP_YARICAP - siraY(s)) < 0.01);
  const dunya: Dunya = {
    kutular,
    delik: { x: cx, y: cy, z: cz, yaricap: GOLF.delikCap / 2, derinlik: FIZIK.delikDerinlik },
    topYaricap: TOP_YARICAP,
    icerde,
    pistte,
  };
  return {
    no: 7,
    veri,
    dunya,
    baslangic: [veri.baslangic[0], veri.baslangic[1] + TOP_YARICAP, veri.baslangic[2]],
    bordurler: veri.bordurler,
    zeminY: cy,
    baslangicY: veri.baslangic[1],
    yon: YONLER[veri.eksen],
    bakis: BAKISLAR[7],
    kaldirma: 0,
    cerceve: { x0: TRIBUN_X0 - 0.3, x1: TRIBUN_X1 + 0.3, z0: siraArka(5) - 0.2, z1: siraOn(delikSira) + 0.2 },
  };
}

// Ortak: bütün alanı kaplayan sınır kutusundan iç/dış denetimi.
const icindeMi = (a: { x0: number; x1: number; z0: number; z1: number }, x: number, z: number) => x > a.x0 && x < a.x1 && z > a.z0 && z < a.z1;
const tumNoktalar = (v: OrnekDelik) => [...v.bordurler.flatMap((b) => b.noktalar), ...(v.dis ?? [])];

// 6 · Açık tribünün önü: zemin çim ve toprak (y 0); sınır ilk basamağın alnı, korkuluğun direkleri engel.
function tribunOnuDeligi(): OyunDeligi {
  const veri = ornekDelik(6);
  const kutular: Kutu[] = [];
  const zOn = MODEL.acikTribunOnZ;
  const zCim = MODEL.cevreCimKenarZ;
  const c = veri.cerceve;
  kutular.push(zeminli('cim', kutu(c.x0, c.x1, zCim, c.z1 + 2, -3, 0, FIZIK.cimZeminSekme, cimSurtunme, true)));
  kutular.push(zeminli('sahaToprak', kutu(c.x0, c.x1, zOn, zCim, -3, 0, FIZIK.cimZeminSekme, toprakSurtunme, true)));
  // İlk basamağın alnı (0,42 m): top ondan seker.
  kutular.push(zeminli('beton', kutu(c.x0, c.x1, siraArka(1), zOn, -1, siraY(1), FIZIK.betonZeminSekme, betonSurtunme)));
  const dy = MODEL.korkulukDirekEn / 2;
  for (const x of korkulukDirekleri(c.x0, c.x1)) kutular.push(kutu(x - dy, x + dy, MODEL.korkulukZ - dy, MODEL.korkulukZ + dy, 0, MODEL.korkulukYukseklik, FIZIK.direkSekme, FIZIK.duvarSurtunme));
  for (const b of veri.bordurler) kutular.push(...bordurKutulari(b.noktalar, b.y));
  const alan = sinir(tumNoktalar(veri), 0.3);
  const icerde = (x: number, y: number, z: number) => icindeMi(alan, x, z) && y > -0.5 && y < 1;
  const [cx, , cz] = veri.cukur;
  return {
    no: 6,
    veri,
    dunya: { kutular, delik: { x: cx, y: 0, z: cz, yaricap: GOLF.delikCap / 2, derinlik: FIZIK.delikDerinlik }, topYaricap: TOP_YARICAP, icerde, pistte: icerde },
    baslangic: [veri.baslangic[0], TOP_YARICAP, veri.baslangic[2]],
    bordurler: veri.bordurler,
    zeminY: 0,
    baslangicY: 0,
    yon: YONLER[veri.eksen],
    bakis: BAKISLAR[6],
    kaldirma: 0,
    cerceve: sinir(tumNoktalar(veri), 0.25),
  };
}

// Tribün koltukları (oturak ve sırtlık), 7. delikteki gibi: verilen sıranın üstünde.
// Kemal, 9 Aralık 2026: tam güçte top koltukların üstünden aşar (FIZIK.koltukAsmaHizi; DENEME). Oturak da sırtlık da
// aşılabilir; sıçrayan top sırtlığın üstünü geçecek kadar yükselir.
function koltukKutulari(k: OrnekDelik['kutular'][number], sira: number): Kutu[] {
  const y = siraY(sira);
  const ust = y + MODEL.tahtaKalinlik + DENEME.koltukSirt;
  const asma = { asmaHizi: FIZIK.koltukAsmaHizi, asmaY: ust };
  return [
    { ...kutu(k.x0, k.x1, k.z0, k.z1, y, y + MODEL.tahtaKalinlik, FIZIK.esyaSekme, FIZIK.duvarSurtunme), ...asma },
    { ...kutu(k.x0 + 0.035, k.x1 - 0.035, k.z0 + 0.005, k.z0 + 0.055, y, ust, FIZIK.esyaSekme, FIZIK.duvarSurtunme), ...asma },
  ];
}

// 8 · Koridor köprüsü: üst sıranın oluğu (2,52 m), arka duvardaki geçit, koridorun üstünden duvara inen köprü
// (kenarsız; yandan düşen top koridora iner, dışarı), taş duvarın üstündeki sahanlık (delik burada).
function kopruDeligi(): OyunDeligi {
  const veri = ornekDelik(8);
  const UST = MODEL.acikTribunSira;
  const kutular: Kutu[] = [];
  const c = veri.cerceve;
  const zIc = MODEL.arkaDuvarIcZ;
  const zDis = MODEL.arkaDuvarDisZ;
  const zTasIc = MODEL.tasDuvarIcZ;
  const zTasDis = MODEL.tasDuvarDisZ;
  // Üst sıra ve bir alttaki (koltuğu aşan top oraya düşer, dışarı sayılır).
  kutular.push(zeminli('beton', kutu(c.x0 - 1, MODEL.yanDuvarX0, siraArka(UST), siraOn(UST), -1, siraY(UST), FIZIK.betonZeminSekme, betonSurtunme)));
  kutular.push(zeminli('beton', kutu(c.x0 - 1, MODEL.yanDuvarX0, siraArka(UST - 1), siraOn(UST - 1), -1, siraY(UST - 1), FIZIK.betonZeminSekme, betonSurtunme)));
  // Merdivenin taşı: basamaktan 3 cm yüksek.
  kutular.push(zeminli('beton', kutu(MODEL.bMerdivenX0, MODEL.yanDuvarX0, siraArka(UST), siraOn(UST), -1, siraY(UST) + 0.03, FIZIK.betonZeminSekme, betonSurtunme)));
  // Arka duvar; köprünün eninde geçit (geçidin tabanı üst sıranın düzeyinde).
  kutular.push(kutu(c.x0 - 1, KOPRU.x0, zDis, zIc, 0, MODEL.arkaDuvarYukseklik, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme));
  kutular.push(kutu(KOPRU.x1, MODEL.yanDuvarX1, zDis, zIc, 0, MODEL.arkaDuvarYukseklik, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme));
  kutular.push(zeminli('beton', kutu(KOPRU.x0, KOPRU.x1, zDis, zIc, -1, KOPRU.y0, FIZIK.betonZeminSekme, betonSurtunme)));
  kutular.push(kutu(MODEL.yanDuvarX0, MODEL.yanDuvarX1, zIc, c.z1, 0, MODEL.yanDuvarYukseklik, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme));
  // Köprü: koridorun üstünde duvara doğru iner (eğik döşeme), sahanlık taş duvarın üstünde düz.
  kutular.push(zeminli('beton', rampa(KOPRU.x0, KOPRU.x1, zTasIc, zDis, kopruY(zTasIc), kopruY(zDis), DENEME.kopruKalinlik, FIZIK.betonZeminSekme, betonSurtunme)));
  kutular.push(zeminli('beton', kutu(KOPRU.x0, KOPRU.x1, zTasDis, zTasIc, -1, KOPRU.y1, FIZIK.betonZeminSekme, betonSurtunme, true)));
  for (const k of veri.kutular) if (k.tur === 'koltuk') kutular.push(...koltukKutulari(k, UST));
  veri.bordurler.forEach((b, i) => {
    const yeni = bordurKutulari(b.noktalar, b.y);
    // Zorluk ince ayarı (ayarlar.ts → ZORLUK.delik8 'kose'): köprünün ağzındaki 45° köşe topu yavaşlatır.
    if (i === 1 && ZORLUK.delik8 === 'kose') yeni[0].sekme = ZORLUK.koseSekme;
    kutular.push(...yeni);
  });
  const [cx, cy, cz] = veri.cukur;
  const R = TOP_YARICAP;
  const alan = { x0: veri.bordurler[0].noktalar[0][0] - 0.3, x1: MODEL.yanDuvarX1, z0: zTasDis - 0.3, z1: siraOn(UST) + 0.05 };
  const icerde = (x: number, y: number, z: number) => icindeMi(alan, x, z) && y > KOPRU.y1 - 0.15;
  // Durduğu yer: olukta, geçitte, köprünün üstünde ya da sahanlıkta (koltuğun üstü dışarı).
  const pistte = (x: number, y: number, z: number) => {
    if (!icerde(x, y, z)) return false;
    const alt = y - R;
    if (z > zDis) return Math.abs(alt - siraY(UST)) < 0.01;
    return x > KOPRU.x0 && x < KOPRU.x1 && Math.abs(alt - kopruY(z)) < 0.015;
  };
  return {
    no: 8,
    veri,
    dunya: { kutular, delik: { x: cx, y: cy, z: cz, yaricap: GOLF.delikCap / 2, derinlik: FIZIK.delikDerinlik }, topYaricap: R, icerde, pistte },
    baslangic: [veri.baslangic[0], veri.baslangic[1] + R, veri.baslangic[2]],
    bordurler: veri.bordurler,
    zeminY: cy,
    baslangicY: veri.baslangic[1],
    yon: YONLER[veri.eksen],
    bakis: BAKISLAR[8],
    kaldirma: 0,
    cerceve: sinir(tumNoktalar(veri), 0.25),
  };
}

// 9 · Duvar içi koridor: zemin toprak yol (y 0); bir yan tribünün arka duvarı, öbür yan taş duvar; köprünün iki
// ayağı ve taş duvarın dibindeki bankların ayakları engel (top oturağın altından geçer).
function koridorDeligi(): OyunDeligi {
  const veri = ornekDelik(9);
  const kutular: Kutu[] = [];
  const c = veri.cerceve;
  const zIc = MODEL.arkaDuvarIcZ;
  const zDis = MODEL.arkaDuvarDisZ;
  const zTasIc = MODEL.tasDuvarIcZ;
  kutular.push(zeminli('sahaToprak', kutu(c.x0 - 1, c.x1 + 1, zTasIc, c.z1, -3, 0, FIZIK.cimZeminSekme, toprakSurtunme, true)));
  kutular.push(kutu(c.x0 - 1, MODEL.yanDuvarX1, zDis, zIc, 0, MODEL.arkaDuvarYukseklik, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme));
  kutular.push(kutu(MODEL.yanDuvarX0, MODEL.yanDuvarX1, zIc, c.z1, 0, MODEL.yanDuvarYukseklik, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme));
  kutular.push(kutu(c.x0 - 1, c.x1 + 1, MODEL.tasDuvarDisZ, zTasIc, 0, KOPRU.y1, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme));
  const ay = DENEME.kopruAyak / 2;
  for (const a of KOPRU_AYAKLAR) kutular.push(kutu(a[0] - ay, a[0] + ay, a[1] - ay, a[1] + ay, 0, kopruY(a[1]), FIZIK.betonZeminSekme, FIZIK.duvarSurtunme));
  const d = DENEME.bankDerinlik;
  const ae = DENEME.bankAyakEn / 2;
  for (const b of BANKLAR) {
    // Oturak (yüksekte; top altından geçer) ve uçlardaki ayaklar: yerde bütün derinlik boyunca taban, önde ve arkada direk.
    kutular.push(kutu(b.x0, b.x1, zTasIc, zTasIc + d, DENEME.bankYukseklik - DENEME.bankOturakKalinlik, DENEME.bankYukseklik, FIZIK.direkSekme, FIZIK.duvarSurtunme));
    for (const x of b.ayaklar) {
      kutular.push(kutu(x - ae, x + ae, zTasIc, zTasIc + d, 0, DENEME.bankTabanYukseklik, FIZIK.direkSekme, FIZIK.duvarSurtunme));
      kutular.push(kutu(x - ae, x + ae, zTasIc, zTasIc + d, 0, DENEME.bankYukseklik, FIZIK.direkSekme, FIZIK.duvarSurtunme));
    }
  }
  for (const b of veri.bordurler) kutular.push(...bordurKutulari(b.noktalar, b.y));
  const alan = sinir(tumNoktalar(veri), 0.3);
  const icerde = (x: number, y: number, z: number) => icindeMi(alan, x, z) && y > -0.5;
  const [cx, , cz] = veri.cukur;
  return {
    no: 9,
    veri,
    dunya: { kutular, delik: { x: cx, y: 0, z: cz, yaricap: GOLF.delikCap / 2, derinlik: FIZIK.delikDerinlik }, topYaricap: TOP_YARICAP, icerde, pistte: icerde },
    baslangic: [veri.baslangic[0], TOP_YARICAP, veri.baslangic[2]],
    bordurler: veri.bordurler,
    zeminY: 0,
    baslangicY: 0,
    yon: YONLER[veri.eksen],
    bakis: BAKISLAR[9],
    kaldirma: 0,
    cerceve: sinir(tumNoktalar(veri), 0.25),
  };
}

// 10 · Kulüp binasının sundurması: zemin çim, binanın dibinde 1 m toprak (y 0). Bir yan binanın duvarı (yerin kendi
// duvarı, kenar gibi seker); öbür üç yan kiremit kenar. Sundurmanın direkleri engel (Kemal, 22 Kasım 2026: top direğe
// çarpıp seker; sekme direkle aynı, 0,6, DENEME). Kapı duvardan 3 cm taşar (maketteki gibi).
function sundurmaDeligi(): OyunDeligi {
  const veri = ornekDelik(10);
  const kutular: Kutu[] = [];
  const c = veri.cerceve;
  kutular.push(zeminli('cim', kutu(c.x0 - 1, MODEL.cevreCimBUcuX, c.z0 - 1, c.z1 + 1, -3, 0, FIZIK.cimZeminSekme, cimSurtunme, true)));
  kutular.push(zeminli('sahaToprak', kutu(MODEL.cevreCimBUcuX, MODEL.binaOnX, c.z0 - 1, c.z1 + 1, -3, 0, FIZIK.cimZeminSekme, toprakSurtunme)));
  kutular.push(kutu(MODEL.binaOnX, MODEL.binaArkaX, MODEL.binaZ0, MODEL.binaZ1, 0, MODEL.binaYukseklik, FIZIK.bordurSekme, FIZIK.duvarSurtunme));
  for (const k of veri.kutular) {
    if (k.tur === 'kapi') kutular.push(kutu(k.x0, k.x1, k.z0, k.z1, 0, MODEL.binaYukseklik, FIZIK.bordurSekme, FIZIK.duvarSurtunme));
    else if (k.tur === 'sundurmaDirek') kutular.push(kutu(k.x0, k.x1, k.z0, k.z1, 0, MODEL.sundurmaDirekBoy, FIZIK.direkSekme, FIZIK.duvarSurtunme));
  }
  for (const b of veri.bordurler) kutular.push(...bordurKutulari(b.noktalar, b.y));
  const alan = sinir(tumNoktalar(veri), 0.3);
  const icerde = (x: number, y: number, z: number) => icindeMi(alan, x, z) && y > -0.5;
  const [cx, , cz] = veri.cukur;
  return {
    no: 10,
    veri,
    dunya: { kutular, delik: { x: cx, y: 0, z: cz, yaricap: GOLF.delikCap / 2, derinlik: FIZIK.delikDerinlik }, topYaricap: TOP_YARICAP, icerde, pistte: icerde },
    baslangic: [veri.baslangic[0], TOP_YARICAP, veri.baslangic[2]],
    bordurler: veri.bordurler,
    zeminY: 0,
    baslangicY: 0,
    yon: YONLER[veri.eksen],
    bakis: BAKISLAR[10],
    kaldirma: 0,
    cerceve: sinir(tumNoktalar(veri), 0.25),
  };
}

// 11 · Işık direği: zemin toprak (y 0); direğin gövdesi (modelde 0,6 × 0,6 m beton) engel, dibinde kum (kum kalır:
// Kemal, 29 Kasım 2026; yarıçapı ve yavaşlatması DENEME; kum topu yavaşlatır). Kum, toprağın üstünde aynı düzeyde yuvarlak bir zemin parçası;
// listede toprağın önünde durur ki top kumdayken yavaşlatmayı kum versin (fizik çözücüsü değişmedi: üstteki
// parçaya değen top alttakine artık değmez).
function isikDiregiDeligi(): OyunDeligi {
  const veri = ornekDelik(11);
  const kutular: Kutu[] = [];
  const c = veri.cerceve;
  if (veri.kum) kutular.push(zeminli('kum', silindir(veri.kum.n[0], veri.kum.n[1], veri.kum.r, -3, 0, FIZIK.cimZeminSekme, kumSurtunme)));
  kutular.push(zeminli('sahaToprak', kutu(c.x0 - 1, c.x1 + 1, c.z0 - 1, c.z1 + 1, -3, 0, FIZIK.cimZeminSekme, toprakSurtunme, true)));
  const yi = MODEL.isikDirekEn / 2;
  kutular.push(kutu(ISIK_DIREGI[0] - yi, ISIK_DIREGI[0] + yi, ISIK_DIREGI[1] - yi, ISIK_DIREGI[1] + yi, 0, MODEL.isikDirekBoy, FIZIK.direkSekme, FIZIK.duvarSurtunme));
  for (const b of veri.bordurler) kutular.push(...bordurKutulari(b.noktalar, b.y));
  const alan = sinir(tumNoktalar(veri), 0.3);
  const icerde = (x: number, y: number, z: number) => icindeMi(alan, x, z) && y > -0.5;
  const [cx, , cz] = veri.cukur;
  return {
    no: 11,
    veri,
    dunya: { kutular, delik: { x: cx, y: 0, z: cz, yaricap: GOLF.delikCap / 2, derinlik: FIZIK.delikDerinlik }, topYaricap: TOP_YARICAP, icerde, pistte: icerde },
    baslangic: [veri.baslangic[0], TOP_YARICAP, veri.baslangic[2]],
    bordurler: veri.bordurler,
    zeminY: 0,
    baslangicY: 0,
    yon: YONLER[veri.eksen],
    bakis: BAKISLAR[11],
    kaldirma: 0,
    cerceve: sinir(tumNoktalar(veri), 0.25),
  };
}

// 14 · Duşlar (oda modelde yok; maketteki gibi kodla çizilir): zemin karo, çevresi kenar, üç bölme engel.
// Birikintiye giren top dışarı sayılır (DENEME; tasarım belgesi 4.8). Süzgece doğru eğim henüz yok (değeri yok).
function dusDeligi(): OyunDeligi {
  const veri = ornekDelik(14);
  const kutular: Kutu[] = [];
  const c = veri.cerceve;
  kutular.push(zeminli('karo', kutu(c.x0, c.x1, c.z0, c.z1, -3, 0, FIZIK.betonZeminSekme, karoSurtunme, true)));
  const k = DENEME.dusBolmeKalinlik / 2;
  for (const b of DUS_BOLMELER) kutular.push(kutu(b.x - k, b.x + k, b.z0, b.z1, 0, DENEME.dusBolmeYukseklik, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme));
  for (const b of veri.bordurler) kutular.push(...bordurKutulari(b.noktalar, b.y));
  const alan = sinir(tumNoktalar(veri), 0.3);
  // Birikinti: maketteki gibi yatayda 1,25, derinlikte 0,85 katı basık daire.
  const bk = veri.birikinti;
  const birikintide = (x: number, z: number) => !!bk && ((x - bk.n[0]) / (bk.r * 1.25)) ** 2 + ((z - bk.n[1]) / (bk.r * 0.85)) ** 2 < 1;
  const icerde = (x: number, y: number, z: number) => icindeMi(alan, x, z) && y > -0.5 && !birikintide(x, z);
  const [cx, , cz] = veri.cukur;
  return {
    no: 14,
    veri,
    dunya: { kutular, delik: { x: cx, y: 0, z: cz, yaricap: GOLF.delikCap / 2, derinlik: FIZIK.delikDerinlik }, topYaricap: TOP_YARICAP, icerde, pistte: icerde, suda: birikintide },
    baslangic: [veri.baslangic[0], TOP_YARICAP, veri.baslangic[2]],
    bordurler: veri.bordurler,
    zeminY: 0,
    baslangicY: 0,
    yon: YONLER[veri.eksen],
    bakis: BAKISLAR[14],
    kaldirma: 0,
    cerceve: sinir(tumNoktalar(veri), 0.25),
  };
}

// Ortak: tek düzeyli (zemin y'de) bir deliğin oyun hâli; kutular verilir, sınır deliğin kenarından.
// alt: zeminin ne kadar altına inen top dışarı sayılır (16'da alt sıra 0,42 m aşağıda).
function duzDelik(no: number, kutular: Kutu[], y = 0, alt = 0.5): OyunDeligi {
  const veri = ornekDelik(no);
  for (const b of veri.bordurler) kutular.push(...bordurKutulari(b.noktalar, b.y));
  const alan = sinir(tumNoktalar(veri), 0.3);
  const icerde = (x: number, yy: number, z: number) => icindeMi(alan, x, z) && yy > y - alt;
  const [cx, , cz] = veri.cukur;
  return {
    no,
    veri,
    dunya: { kutular, delik: { x: cx, y, z: cz, yaricap: GOLF.delikCap / 2, derinlik: FIZIK.delikDerinlik }, topYaricap: TOP_YARICAP, icerde, pistte: icerde, hareketli: hareketliKur(no, kutular) },
    baslangic: [veri.baslangic[0], y + TOP_YARICAP, veri.baslangic[2]],
    bordurler: veri.bordurler,
    zeminY: y,
    baslangicY: y,
    yon: YONLER[veri.eksen],
    bakis: BAKISLAR[no] ?? YONLER[veri.eksen],
    kaldirma: 0,
    cerceve: sinir(tumNoktalar(veri), 0.25),
  };
}

// 12 · Oyuncu tüneli: sahayı saran çim (y 0), çimle tribün arasında toprak, tünelin zemini beton. Kiremit kenar sahadaki
// kolda; tünelin içinde sınır tünelin duvarları (yerin duvarı; betondan sekme, DENEME). Yer modelde yok (kodla çizilir).
function tunelDeligi(): OyunDeligi {
  const veri = ornekDelik(12);
  const c = veri.cerceve;
  const td = DENEME.tunelDuvar;
  const kutular: Kutu[] = [
    zeminli('beton', kutu(TUNEL.x0, TUNEL.x1, TUNEL.z0, TUNEL.z1, -3, 0, FIZIK.betonZeminSekme, betonSurtunme, true)),
    zeminli('cim', kutu(c.x0 - 1, c.x1 + 1, c.z0 - 1, MODEL.cevreCimKapaliZ, -3, 0, FIZIK.cimZeminSekme, cimSurtunme)),
    zeminli('sahaToprak', kutu(c.x0 - 1, c.x1 + 1, MODEL.cevreCimKapaliZ, TUNEL.z0, -3, 0, FIZIK.cimZeminSekme, toprakSurtunme)),
    kutu(TUNEL.x0 - td, TUNEL.x0, TUNEL.z0, TUNEL.z1 + td, 0, 3, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
    kutu(TUNEL.x1, TUNEL.x1 + td, TUNEL.z0, TUNEL.z1 + td, 0, 3, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
    kutu(TUNEL.x0, TUNEL.x1, TUNEL.z1, TUNEL.z1 + td, 0, 3, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
  ];
  // Yedek kulübeleri (model; oyun alanının dışında, kenarı aşan top çarpar).
  for (const [a, b] of MODEL.yedekKulubeleri) kutular.push(kutu(a, b, MODEL.yedekKulubeZ0, MODEL.yedekKulubeZ1, 0, MODEL.yedekKulubeBoy, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme));
  // Tünelin dışında kalan tribün (top kenarı aşarsa çarpar; oyun alanının dışı).
  for (let k = 1; k <= MODEL.kapaliTribunSira; k++) {
    for (const [a, b] of [[c.x0 - 1, TUNEL.x0 - td], [TUNEL.x1 + td, c.x1 + 1]]) {
      kutular.push(zeminli('beton', kutu(a, b, kapaliSiraOn(k), kapaliSiraOn(k + 1), -1, kapaliSiraY(k), FIZIK.betonZeminSekme, betonSurtunme)));
    }
  }
  return duzDelik(12, kutular);
}

// 13 · Soyunma odası (kendi başına; 14 gibi): zemin karo; iki yanda dolaplar (önleri seker; metal, direkle aynı 0,6,
// DENEME); banklar 9. delikteki gibi (Kemal, 1 Aralık 2026): altları açık, oturak yüksekte, uçlardaki ayaklar yerden
// oturağa (direk gibi seker); kapı kapalı (duvar). Bütün ölçüler DENEME.
function soyunmaDeligi(): OyunDeligi {
  const DD = DENEME.dolapDerinlik;
  const B = SOYUNMA_BOY;
  const E = SOYUNMA_EN;
  const kutular: Kutu[] = [
    zeminli('karo', kutu(-0.5, B + 0.5, -0.5, E + 0.5, -3, 0, FIZIK.betonZeminSekme, karoSurtunme, true)),
    kutu(-0.5, B + 0.5, -0.5, DD, 0, DENEME.dolapBoy, FIZIK.direkSekme, FIZIK.duvarSurtunme),
    kutu(-0.5, B + 0.5, E - DD, E + 0.5, 0, DENEME.dolapBoy, FIZIK.direkSekme, FIZIK.duvarSurtunme),
    kutu(-0.3, 0, -0.5, E + 0.5, 0, 2, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
    kutu(B, B + 0.3, -0.5, E + 0.5, 0, 2, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
    ...SOYUNMA_BANKLARI.map((b) => kutu(b.x0, b.x1, b.z0, b.z1, DENEME.soyunmaBankYukseklik - DENEME.bankOturakKalinlik, DENEME.soyunmaBankYukseklik, FIZIK.esyaSekme, FIZIK.duvarSurtunme)),
    ...SOYUNMA_BANK_AYAKLARI.map((a) => kutu(a.x0, a.x1, a.z0, a.z1, 0, DENEME.soyunmaBankYukseklik, FIZIK.direkSekme, FIZIK.duvarSurtunme)),
  ];
  return duzDelik(13, kutular);
}

// 15 · Soyunma odasının kapısı (kendi başına): tünelin parçası beton, oda karo; arada tünelin duvarı ve açıklık. Kapı
// kanadı bugün yarı açık (sabit, Kemal 1 Aralık 2026; eğik ince duvar, eşya gibi 0,5, DENEME); açılıp kapanan kapı sonra.
// Açık yanlarda kiremit kenar.
function kapiDeligi(): OyunDeligi {
  const B = KAPI_BOY;
  const E = KAPI_EN;
  const kutular: Kutu[] = [
    zeminli('beton', kutu(-0.5, KAPI_DUVARI.x0, -0.5, E + 0.5, -3, 0, FIZIK.betonZeminSekme, betonSurtunme)),
    zeminli('karo', kutu(KAPI_DUVARI.x0, B + 0.5, -0.5, E + 0.5, -3, 0, FIZIK.betonZeminSekme, karoSurtunme, true)),
    kutu(-0.3, 0, -0.5, E + 0.5, 0, 2, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
    kutu(KAPI_DUVARI.x0, KAPI_DUVARI.x1, -0.5, KAPI_ACIKLIK[0], 0, 2, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
    kutu(KAPI_DUVARI.x0, KAPI_DUVARI.x1, KAPI_ACIKLIK[1], E + 0.5, 0, 2, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
    kutu(KAPI_DUVARI.x1, B + 0.3, -0.3, 0, 0, 2, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
    kutu(B, B + 0.3, -0.3, E + 0.5, 0, 2, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
  ];
  // Kanat: hareketliyse açılıp kapanır (src/oyun/hareketli.ts), değilse bugünkü gibi yarı açık durur.
  if (!hareketliMi(15)) kutular.push(duvar(KAPI_KANAT.a, KAPI_KANAT.b, 0, 2, DENEME.kapiKanatKalinlik, FIZIK.esyaSekme, FIZIK.duvarSurtunme));
  return duzDelik(15, kutular);
}

// 16 · Kapalı tribünün üst sırası (y 4,2): arkası tribünün arka duvarı (model; betondan sekme), önü açık: alt sıraya düşen
// top dışarı. İki ucu kiremit kenar. Kayan blok bugün sabit (kenar gibi seker, DENEME); kayan hâli sonra.
function kapaliTribunDeligi(): OyunDeligi {
  const P = KAPALI_PIST;
  const S = MODEL.kapaliTribunSira;
  const kutular: Kutu[] = [
    zeminli('beton', kutu(P.x0 - 1, P.x1 + 1, kapaliSiraOn(S), P.z1, -1, P.y, FIZIK.betonZeminSekme, betonSurtunme, true)),
    zeminli('beton', kutu(P.x0 - 1, P.x1 + 1, kapaliSiraOn(S - 1), kapaliSiraOn(S), -1, kapaliSiraY(S - 1), FIZIK.betonZeminSekme, betonSurtunme)),
    kutu(P.x0 - 1, P.x1 + 1, P.z1, MODEL.kapaliArkaDuvarDisZ, 0, MODEL.kapaliArkaDuvarYukseklik, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
  ];
  // Blok: hareketliyse pistin enine gidip gelir (src/oyun/hareketli.ts), değilse bugünkü gibi ortada durur.
  if (!hareketliMi(16)) kutular.push(kutu(BLOK16.x0, BLOK16.x1, BLOK16.z0, BLOK16.z1, P.y, P.y + DENEME.blokYukseklik, FIZIK.bordurSekme, FIZIK.duvarSurtunme));
  return duzDelik(16, kutular, P.y, 0.2);
}

// 17 · Bayrak direği: duvarın dibinde (içinde), zemin toprak (y 0). Duvar yanı taş duvarın kendisi (betondan sekme, 9'daki
// gibi), kolun ucu kapının taş ayağı; dönüşteki kol (sabit hâli; direk gibi seker, DENEME) engel. Dönen kol sonra.
// Bayrak direği duvarın dışında (model): topun yolunda değil.
function bayrakDeligi(): OyunDeligi {
  const veri = ornekDelik(17);
  const c = veri.cerceve;
  const bd = MODEL.bayrakDirekEn / 2;
  const kutular: Kutu[] = [
    zeminli('sahaToprak', kutu(c.x0 - 1, c.x1 + 1, c.z0 - 1, MODEL.tasDuvarKapaliIcZ, -3, 0, FIZIK.cimZeminSekme, toprakSurtunme, true)),
    kutu(c.x0 - 1, c.x1 + 1, MODEL.tasDuvarKapaliIcZ, MODEL.tasDuvarKapaliDisZ, 0, 2.2, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
    kutu(MODEL.kapiAyagiDoguX0, MODEL.kapiAyagiDoguX1, 17.2, MODEL.kapiAyagiZ1, 0, 3.6, FIZIK.betonZeminSekme, FIZIK.duvarSurtunme),
    kutu(BAYRAK_DIREGI[0] - bd, BAYRAK_DIREGI[0] + bd, BAYRAK_DIREGI[1] - 0.06, BAYRAK_DIREGI[1] + 0.06, 0, MODEL.bayrakDirekBoy, FIZIK.direkSekme, FIZIK.duvarSurtunme),
    // Kol: hareketliyse yalnız göbeği burada, kol döner (src/oyun/hareketli.ts); değilse bugünkü gibi sabit.
    ...(hareketliMi(17) ? kolKutulari({ tur: 'kol', ...KOL17 }, 0, KOL17_GOBEK).slice(1) : kolKutulari({ tur: 'kol', ...KOL17 }, 0, KOL17_GOBEK)),
  ];
  return duzDelik(17, kutular);
}

// Kenarın dışında duran top pistte sayılmaz (hata düzeltmesi, 23 Aralık 2026): delik ağzına hızlı çarpan top zıplayıp kiremit kenarı
// aşabiliyor; kenarın hemen dışında durunca (alan 30 cm pay bırakır) dışarı sayılmıyor, oyuncu kenarın arkasında kalıyordu. Duran topa
// bakılır: çevresi kapalı kenarda kenarın çizgisinin, öbürlerinde pistin çerçevesinin dışındaysa dışarı. Kenarın üstü (KENAR_PAYI) içeridir.
const KENAR_PAYI = 0.06;
// Köşeli iki delikte (6, 17) kenar duvara dayanıp biter; çizgi duvarın içinden kapatılır (verilen noktalar kenarın son ucundan sonra gelir).
const DUVARDAN_KAPANIS: Record<number, (ilk: N2, son: N2) => N2[]> = {
  6: (ilk, son) => [[son[0], son[1] - 0.1], [ilk[0], ilk[1] - 0.1]],
  17: (ilk, son) => [[son[0], MODEL.tasDuvarKapaliIcZ + 0.1], [ilk[0], MODEL.tasDuvarKapaliIcZ + 0.1]],
};
function kenarDisiDuramaz(o: OyunDeligi): OyunDeligi {
  const { pistte, delik } = o.dunya;
  const kapanis = DUVARDAN_KAPANIS[o.no];
  const kapali = o.bordurler
    .map((b): N2[] => (kapanis ? [...b.noktalar, ...kapanis(b.noktalar[0], b.noktalar[b.noktalar.length - 1]), b.noktalar[0]] : b.noktalar))
    .filter((n) => n.length > 3 && Math.hypot(n[0][0] - n[n.length - 1][0], n[0][1] - n[n.length - 1][1]) < 1e-3)
    .map((n) => ({ ic: pistIcinde(n.slice(0, -1), 0), genis: pistIcinde(n.slice(0, -1), KENAR_PAYI) }))
    .find((k) => k.ic(delik.x, delik.z) && k.ic(o.baslangic[0], o.baslangic[2]));
  // Çerçeve kenarın çizgisinden 0,25 m geniştir (sinir(…, 0.25)).
  const pay = 0.25 - KENAR_PAYI;
  const c = o.cerceve;
  const cercevede = (x: number, z: number) => x > c.x0 + pay && x < c.x1 - pay && z > c.z0 + pay && z < c.z1 - pay;
  o.dunya.pistte = (x, y, z) => pistte(x, y, z) && (kapali ? kapali.genis(x, z) : cercevede(x, z));
  return o;
}

// Oynanabilir delikler (Kemal, 29 Kasım 2026: "ben sadece 3 delikte oynayabiliyorum"): yeni dille çizimi biten
// bütün delikler, turun delik sırasıyla. 10 ve 11 adım 3'te; 12, 13, 15 adım 4'te, 16, 17, 18 adım 5'te çizildi
// (29 Kasım 2026): 18 deliğin hepsi oynanır. Hareketli engeller 5 Aralık 2026'dan beri hareketli (src/oyun/hareketli.ts;
// ayarlar.ts → CILA.hareketli'den delik delik kapatılır).
export const OYNANABILIR = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
// Turun sırası (Stadyum turu, 18 delik): oynanabilir delikler delik numarasıyla.
export const OYUN_SIRASI = OYNANABILIR;

export const oyunDeligi = (no: number): OyunDeligi => kenarDisiDuramaz(deligiKur(no));

function deligiKur(no: number): OyunDeligi {
  if (no === 6) return tribunOnuDeligi();
  if (no === 7) return tribunDeligi();
  if (no === 8) return kopruDeligi();
  if (no === 9) return koridorDeligi();
  if (no === 10) return sundurmaDeligi();
  if (no === 11) return isikDiregiDeligi();
  if (no === 12) return tunelDeligi();
  if (no === 13) return soyunmaDeligi();
  if (no === 14) return dusDeligi();
  if (no === 15) return kapiDeligi();
  if (no === 16) return kapaliTribunDeligi();
  if (no === 17) return bayrakDeligi();
  return cimDeligi(no);
}
