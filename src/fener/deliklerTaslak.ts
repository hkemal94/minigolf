// FENER TURU · oynanabilir taslak delikler (öneri, yalnız ?fenerOnizleme=1). Belge 3.4 "Adım 1" ve "Adım 2".
// Adım 1 (5 Aralık akşam): planın yapım adımı 1'deki üç örnek (yokuş ve kuru ot, deniz, galeri); turun yeni sırasında 8, 6 ve 14.
// Adım 2 (6 Aralık): 1 (kulenin kapısı, turun açılışı), 16 (kulenin içindeki dönen merdiven) ve 18 (final, burnun tepesi: fenerin
// dönen ışığına bağlı açılıp kapanan geçit; tur akşam geçer).
// Adım 3 (8 Aralık): üç nefes deliği 5 (alt taş set), 9 (üst taş set) ve 12 (bekçi evinin önü); plan docs/plan/fener-turu-plani.md.
// Adım 4 (8 Aralık gece): turun başı 2 (avlu duvarının dışı), 3 (avludan yamaca iniş) ve 4 (yamaç, zeytin ağaçları); aynı plan.
// Adım 5 (8 Aralık gece): 7 (kıyı kayalığı: kısa yol ve uzun yol) ve 10 (avlunun dışındaki kayalar: dar kapı); aynı plan.
// Adım 6 (8 Aralık gece): 13 (avlunun yola bakan yanı). Adım 7 (9 Aralık): 11 (kulenin çevresi: yan eğim, kaideden sekme); aynı plan.
// Adım 8 (9 Aralık): 15 (fener odası: lambanın altında dönen kol, turun ilk hareketlisi; fenerin ışığının saatine bağlı); aynı plan.
// Adım 9 (9 Aralık): 17 (burnun sırtı: iki yanı açık dar sırt, yokuş yukarı); aynı plan. Bununla 18 deliğin hepsi oynanabilir taslak.
// Fizik Stadyum'unkiyle aynı (src/oyun/fizik.ts): kutular, delik, aynı top ve vuruş. Her delik kendi yerel ekseninde kurulur
// (başlangıç (0, 0, 0) yakını, pist -z yönünde), sonra arazinin üstüne taşınıp çevrilir. Ad yok.
// BÜTÜN ölçüler, eğimler, yavaşlamalar, par ve zorluk DENEME (Kemal onaylamadı).

import { YUMUSAK } from '../sahne/yumusak';
import { koseBoyu, koseleriYumusat, type FenerKosesi } from './yumusakKose';
import { DENEME as OLCU, TOP_YARICAP } from '../maket/olculer';
import { FIZIK } from '../oyun/ayarlar';
import { duvar, kutu, rampa, silindir, type Dunya, type Hareketli, type Kutu } from '../oyun/fizik';
import { zeminli, zeminSurtunme, type Zemin } from '../oyun/zeminler';
import { DENEME as ARAZI, DUZLUKLER, duzlukY, kiyiYonu } from './arazi';
import type { FenerDeligi } from './delikler';

// DENEME · Fener turunun yüzeyleri (belge 3.2 yüzey tablosu). Yavaşlamalar (toprak patika, kaya, taş, kuru ot) burada değil:
// src/oyun/zeminler.ts (bütün turlar için tek tablo; 9 Aralık 2026). Burada yalnız sekmeler ve ölçüler. Kaynak yok.
export const FENER_FIZIK = {
  kayaZeminSekme: 0.4,
  toprakZeminSekme: 0.25,
  makiSekme: 0.3, // çalı topu yumuşak geri verir
  camSekme: 0.55, // fener odasının camlı duvarı
  direkSekme: FIZIK.direkSekme,
  // Galeri korkuluğunun dikmeleri: sayısı ve kalınlığı (modelde sayılmadı; DENEME).
  korkulukDikme: 48,
  korkulukDikmeYaricap: 0.016,
  // 16 · Dönen merdivenin basamağı (taş). Basamağın üstü iniş yönünde hafif eğik: top basamakta durmaz, kenardan bir alttakine
  // düşer (eğimin payı taşın yavaşlamasından büyük olmalı: 0,12 × 9,81 ≈ 1,17 > 0,4; zeminler.ts). Eğim DENEME.
  basamakSekme: 0.3,
  basamakEgim: 0.12,
  // 5 ve 9 · Taş setin kuru taş duvarı (pistin arka kenarı): yüksekliği, kalınlığı ve sekmesi (Adım 3, 8 Aralık; kaynak yok).
  setDuvarYukseklik: 0.3,
  setDuvarKalinlik: 0.12,
  setDuvarSekme: 0.5,
} as const;

// DENEME · 16 · Dönen (helezon) merdiven (Kemal, 6 Aralık: merdiven dönen). Ölçüler kulenin modelinden: kulenin dış yarıçapı
// ≈ 2,77 m, kapının eşiği kulenin dibinden ≈ 1,5 m yukarıda (dışarıdan basamakla çıkılır), galeri döşemesi ≈ 17,3 m. Duvarın
// kalınlığı modelde yok (içi boş değil); iç yarıçap, basamak sayısı, dönüş ve yükseklik öneri.
export const MERDIVEN = {
  disYaricap: 2.05, // duvarın iç yüzü
  direkYaricap: 0.3, // ortadaki taş direk
  ustY: 16.4, // üst sahanlık (galerinin hemen altı; kulenin dibinden)
  altY: 1.5, // alt sahanlık: kapının eşiği hizası
  basamak: 45, // basamak sayısı: yükseklik farkı / 45 ≈ 0,33 m (Kemal, 7 Aralık: iniş ≈ 8 sn; önce 60, 2 tur)
  dereceBasina: 12, // bir basamağın açısı: tur başına 30 basamak, bir buçuk tur
  // Açılar derece, x ekseninden z'ye (kapı 0°'de, yola bakar). Alt sahanlık kapının iki yanında; üst sahanlık ilk basamağın önünde.
  altSahanlik: [-60, 40] as [number, number],
  ustSahanlikAcisi: 80,
  kalinlik: 0.08,
} as const;

// DENEME · 18 · Final: fenerin dönen ışığı ve geçit (Kemal, 6 Aralık: aday (a); tur akşam geçer). Zamanlama Stadyum'daki 15.
// deliğin kapısıyla aynı yapı (src/oyun/hareketli.ts: kapalı bekler, açılır, açık bekler, kapanır). Işık bir turunu bu dört
// sürenin toplamında atar; ışık tepeye döndüğünde geçit tam açıktır. Süreler DENEME (kaynak yok).
export const FENER_ISIK = {
  kapaliBekleme: 4.4,
  gecis: 0.6,
  acikBekleme: 2.4,
  // Geçit: iki kayanın arasındaki boşluk; önünde menteşeli ahşap kanat (açılınca kayanın yüzüne yatar).
  gecitEn: 0.42,
  kanatKalinlik: 0.05,
  kanatYukseklik: 0.3,
} as const;
export const ISIK_TURU = FENER_ISIK.kapaliBekleme + FENER_ISIK.gecis + FENER_ISIK.acikBekleme + FENER_ISIK.gecis;

const R = TOP_YARICAP;
const BY = OLCU.bordurYukseklik;
const BE = OLCU.bordurEn;

export type Gorunus = 'toprak' | 'kaya' | 'kuruOt' | 'tas' | 'bordur' | 'maki' | 'kayaEngel' | 'zeytin' | 'kopuk' | 'tahta' | 'gizli';
// yalnizCizim: fiziğe girmez, yalnız çizilir (16'nın yuvarlak tabanı; fizikte kare döşeme).
// kenarY: yokuştaki kenarın iki ucunda pistin yüzü (çizimde kenar eğimle yükselir; fizikte basamak basamak).
// cokgen: çizimde kutunun üstten biçimi (yumuşak köşe; yumusakKose.ts), fizikteki kutu aynı kalır.
export type Parca = { kutu: Kutu; gorunus: Gorunus; yalnizCizim?: boolean; cokgen?: [number, number][]; kenarY?: [number, number] };

export type TaslakDelik = {
  no: number;
  par: number; // DENEME
  zorluk: FenerDeligi['zorluk'];
  dunya: Dunya;
  parcalar: Parca[]; // çizim için (fizikteki kutuların kendisi)
  koseler?: FenerKosesi[]; // yayla dönecek kiremit köşeler (yumusakKose.ts)
  baslangic: [number, number, number]; // topun merkezi (yerel)
  // Yerelden dünyaya: önce y ekseninde açı (radyan), sonra öteleme.
  konum: [number, number, number];
  aci: number;
  // Kameranın başta durduğu yer ve baktığı yer (yerel).
  kamera: [number, number, number];
  bakis: [number, number, number];
  // Modelin içinde mi (14: zemin, cam ve korkuluk modelde çizili; pist çizilmez. 16: kulenin içi; oynarken kule kesitle açılır).
  icMekan?: boolean;
  // 16 ve 11: top inerken ya da kuleyi dolanırken kamera kulenin dışında kalır, topun açısıyla kulenin çevresinde döner (uzaklık eksenden, yukarı topun
  // üstünden, önde açı farkı radyan). merkeze: kameranın baktığı yer toptan kulenin eksenine doğru bu oranda kayar (15: oda ekranın ortasında).
  kuleKamerasi?: { uzaklik: number; yukari: number; onde: number; merkeze?: number };
  // 18: geçidin hareketli kanadı (fizikteki kutusu dunya.kutular içinde; açısı zamana göre).
  kapak?: KapakDurumu;
  // 15: lambanın altında dönen kol (fizikteki kutusu dunya.kutular içinde; açısı zamana göre).
  kol?: KolDurumu;
};

// 15 · Kolun o anki açısı (yerel = dünya; x'ten z'ye), göbekten uca uzunluğu, kalınlığı ve yüksekliği; çizim her karede buradan okur.
export type KolDurumu = { aci: number; ic: number; dis: number; kalinlik: number; yukseklik: number; gobek: number; gobekYukseklik: number };

// 18 · Kanadın o anki açısı (yerel; x'ten z'ye), menteşesi, boyu ve fenerin ışığının açısı (dünyada); çizim her karede buradan okur.
export type KapakDurumu = { aci: number; isikAcisi: number; mentese: [number, number]; boy: number };

// Yerel bir noktanın dünyadaki yeri.
export function dunyaya(d: Pick<TaslakDelik, 'konum' | 'aci'>, x: number, y: number, z: number): [number, number, number] {
  const c = Math.cos(d.aci);
  const s = Math.sin(d.aci);
  return [d.konum[0] + x * c + z * s, d.konum[1] + y, d.konum[2] - x * s + z * c];
}
// Dünyadaki bir noktanın yereldeki yeri (yalnız yatay).
export function yerele(d: Pick<TaslakDelik, 'konum' | 'aci'>, x: number, z: number): [number, number] {
  const c = Math.cos(d.aci);
  const s = Math.sin(d.aci);
  const dx = x - d.konum[0];
  const dz = z - d.konum[2];
  return [dx * c - dz * s, dx * s + dz * c];
}

// Pistin ortası düzlüğün ortasına gelsin: yerel orta noktası (ox, oz) dünyada (dx, dz) olacak öteleme.
function yerlestir(duzluk: number, ox: number, oz: number, aci: number, ustY: number): { konum: [number, number, number]; aci: number } {
  const d = DUZLUKLER[duzluk];
  const c = Math.cos(aci);
  const s = Math.sin(aci);
  return { konum: [d.x - (ox * c + oz * s), duzlukY(duzluk) + ustY, d.z - (-ox * s + oz * c)], aci };
}
// Dünyada yönü (dx, dz) olan doğrultuya yerel -z'yi çeviren açı.
const yoneAci = (dx: number, dz: number) => Math.atan2(-dx, -dz);

// Suyun kayaya değdiği kenarda ince köpük şeridi (yalnız çizim; fizikte yok). y: suyun yüzü (yerel).
function kopukSeritleri(kenarlar: [Nokta, Nokta][], y: number): Parca[] {
  return kenarlar.map(([a, b]) => ({ kutu: duvar(a, b, y - 0.005, y + 0.03, 0.12, 0, 0), gorunus: 'kopuk', yalnizCizim: true }));
}

// Kenarı (bordür) iki nokta arasında; zemin üstü y.
const kenar = (a: [number, number], b: [number, number], y: number): Parca => ({ kutu: duvar(a, b, y, y + BY, BE, FIZIK.bordurSekme, FIZIK.duvarSurtunme), gorunus: 'bordur' });

// ---------- 6 · Burnun ucu: yarın kenarı (orta, par 3; deniz bu turda ilk kez) ----------
// Pist kaya; deniz yanı (yerel -x, batı) kenarsız: aşan top yardan denize düşer, dışarı (+1, son yerine). Kara yanında
// bordür; pistin ortasında bir maki öbeği düz yolu keser. Delik deniz yanına yakın.
function delik6(): TaslakDelik {
  const en = 1.25; // DENEME (minyatür pist 0,90; burada biraz geniş)
  const boy = 10; // DENEME
  const x0 = -en / 2;
  const x1 = en / 2;
  const z0 = -boy + 0.6;
  const z1 = 0.6;
  const delik = { x: -0.3, y: 0, z: -8.2, yaricap: 0.054, derinlik: FIZIK.delikDerinlik };
  const kaya = zeminSurtunme('kaya');
  const parcalar: Parca[] = [
    { kutu: zeminli('kaya', kutu(x0, x1, z0, z1, -0.4, 0, FENER_FIZIK.kayaZeminSekme, kaya, true)), gorunus: 'kaya' },
    kenar([x1, z1], [x1, z0], 0),
    kenar([x0, z1], [x1, z1], 0),
    kenar([x0, z0], [x1, z0], 0),
    // Maki öbeği: alçak, yuvarlak; top dibinden seker (DENEME: yeri ve boyu).
    { kutu: silindir(0.22, -4.6, 0.34, 0, 0.55, FENER_FIZIK.makiSekme, 0.3), gorunus: 'maki' },
  ];
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    // Pistin deniz yanından düşen top denize gider: pistin altına inince dışarı.
    icerde: (x, y, z) => y > -0.25 && z < z1 + 0.5 && z > z0 - 0.5 && x < x1 + 0.5 && x > x0 - 0.4,
    suda: (x) => x < x0, // deniz yanından düşen top suya (suya düşme sesi, 9 Aralık 2026)
    pistte: (x, y, z) => y > -0.05 && x >= x0 - R && x <= x1 + R && z >= z0 && z <= z1,
  };
  // 9 Aralık 2026: gerçek yarın kenarında (eskiden kıyıdan ≈ 14 m içerideki bir düzlükteydi). Krokideki gibi pistin deniz kenarından
  // 0,45 m sonra yar dik iner, altı deniz. Pist kıyı boyunca (güneyden kuzeye); üstü arazinin sekisinden 0,05 m yukarıda (arazi.ts).
  const kiyi = kiyiYonu(DUZLUKLER[3].z);
  const aci = yoneAci(kiyi.kuzey[0], kiyi.kuzey[1]);
  const yer = yerlestir(3, x0 - 0.45, -4.4, aci, 0.05);
  return { no: 6, par: 3, zorluk: 'orta', dunya, parcalar, koseler: koseler(en, [x1, z1], [x1, z0]), baslangic: [0.1, R, 0], ...yer, kamera: [0.9, 3.4, 4.4], bakis: [0, 0, -3] };
}

// ---------- 8 · Yamaç patikası, yokuş yukarı (zor, par 4; kuru ot) ----------
// Toprak patika: önce yokuş (güç yetmezse top geri yuvarlanır, başlangıçtaki arka kenarda durur), üstte sağa kıvrım; kıvrımın
// dış kenarı kuru ot (topu yavaşlatır, kıvrımda bırakır). Kıvrımdan sonra düz, delik sonda.
function delik8(): TaslakDelik {
  const en = 1.25;
  const ust = 0.6; // DENEME · yokuşun yüksekliği (6 m'de 0,6 m: %10)
  const rampaBoy = 6;
  const kivrimX = 1.875;
  const sonX = 6.0;
  const disKenar = -8.5;
  const otSiniri = -7.9;
  const icKenar = -7.25;
  const toprak = zeminSurtunme('patikaToprak');
  const ot = zeminSurtunme('kuruOt');
  const ts = FENER_FIZIK.toprakZeminSekme;
  const delik = { x: 5.25, y: ust, z: -7.875, yaricap: 0.054, derinlik: FIZIK.delikDerinlik };
  const parcalar: Parca[] = [
    // Başlangıç düzlüğü
    { kutu: zeminli('patikaToprak', kutu(-en / 2, en / 2, 0, 1, -0.3, 0, ts, toprak)), gorunus: 'toprak' },
    // Yokuş
    { kutu: zeminli('patikaToprak', rampa(-en / 2, en / 2, -rampaBoy, 0, ust, 0, 0.3, ts, toprak)), gorunus: 'toprak' },
    // Kıvrım: toprak, dış kenarı kuru ot
    { kutu: zeminli('patikaToprak', kutu(-en / 2, kivrimX, otSiniri, -rampaBoy, ust - 0.3, ust, ts, toprak)), gorunus: 'toprak' },
    { kutu: zeminli('kuruOt', kutu(-en / 2, kivrimX, disKenar, otSiniri, ust - 0.3, ust, ts, ot)), gorunus: 'kuruOt' },
    // Kıvrımdan sonra düz, delikli
    { kutu: zeminli('patikaToprak', kutu(kivrimX, sonX, disKenar, icKenar, ust - 0.3, ust, ts, toprak, true)), gorunus: 'toprak' },
    // Kenarlar: başlangıç ve yokuş boyunca (yokuşta basamak basamak yükselir), kıvrım ve son
    kenar([-en / 2, 1], [en / 2, 1], 0),
    kenar([-en / 2, 1], [-en / 2, 0], 0),
    kenar([en / 2, 1], [en / 2, 0], 0),
  ];
  const parca = 6;
  for (let i = 0; i < parca; i++) {
    const za = -(rampaBoy * i) / parca;
    const zb = -(rampaBoy * (i + 1)) / parca;
    const y = (ust * i) / parca;
    for (const x of [-en / 2, en / 2]) {
      parcalar.push({ kutu: duvar([x, za], [x, zb], y, (ust * (i + 1)) / parca + BY, BE, FIZIK.bordurSekme, FIZIK.duvarSurtunme), gorunus: 'bordur', kenarY: [y, (ust * (i + 1)) / parca] });
    }
  }
  parcalar.push(
    kenar([-en / 2, -rampaBoy], [-en / 2, disKenar], ust),
    kenar([-en / 2, disKenar], [sonX, disKenar], ust),
    kenar([en / 2, -rampaBoy], [kivrimX, -rampaBoy], ust),
    kenar([kivrimX, -rampaBoy], [kivrimX, icKenar], ust),
    kenar([kivrimX, icKenar], [sonX, icKenar], ust),
    kenar([sonX, icKenar], [sonX, disKenar], ust),
  );
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.6 && x > -1.5 && x < sonX + 1 && z < 1.5 && z > disKenar - 1,
    pistte: (_x, y) => y > -0.05,
  };
  const aci = yoneAci(12, 5); // yokuş yamaçtan yukarı, fenere doğru (doğu)
  const yer = yerlestir(4, 2.4, -4.2, aci, 0.05);
  return { no: 8, par: 4, zorluk: 'zor', dunya, parcalar, koseler: [...koseler(en, [-en / 2, 1], [en / 2, 1], [-en / 2, disKenar], [sonX, disKenar], [sonX, icKenar], [kivrimX, -rampaBoy]), { k: [en / 2, -rampaBoy], t: koseBoyu(en), yama: { yukseklik: (z) => (-ust * z) / rampaBoy } }, { k: [kivrimX, icKenar], t: koseBoyu(en), yama: { yukseklik: () => ust } }], baslangic: [0, R, 0.5], ...yer, kamera: [-1.4, 3.6, 4.6], bakis: [0.6, 0.3, -2.0] };
}

// ---------- 14 · Fenerin içi: korkuluklu galeri (zor, par 4) ----------
// Halka pist: içte fener odasının camlı duvarı, dışta korkuluk. Dikmelerin arasından geçen top dışarı (+1). Delik halkanın
// öbür yanında, başlangıçtan görünmez; camdan kısa sekmelerle gidilir. Ölçüler modelden: galeri döşemesi kulenin dibinden
// ≈ 17,3 m yukarıda, korkuluk yarıçapı ≈ 3,09 m, camın altındaki duvar ≈ 1,86 m.
function delik14(): TaslakDelik {
  const korkuluk = 3.0;
  const cam = 1.86;
  const tas = zeminSurtunme('tas');
  const delik = { x: -2.45, y: 0, z: 0, yaricap: 0.054, derinlik: FIZIK.delikDerinlik };
  const parcalar: Parca[] = [
    { kutu: zeminli('tas', kutu(-3.3, 3.3, -3.3, 3.3, -0.3, 0, FIZIK.betonZeminSekme, tas, true)), gorunus: 'gizli' },
    { kutu: silindir(0, 0, cam, 0, 2.6, FENER_FIZIK.camSekme, 0.1), gorunus: 'gizli' },
  ];
  for (let i = 0; i < FENER_FIZIK.korkulukDikme; i++) {
    const a = (i / FENER_FIZIK.korkulukDikme) * Math.PI * 2;
    parcalar.push({ kutu: silindir(korkuluk * Math.cos(a), korkuluk * Math.sin(a), FENER_FIZIK.korkulukDikmeYaricap, 0, 1, FENER_FIZIK.direkSekme, 0.1), gorunus: 'gizli' });
  }
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.3 && Math.hypot(x, z) < korkuluk + 0.08,
    pistte: (x, y, z) => y > -0.05 && Math.hypot(x, z) < korkuluk + 0.02,
  };
  return {
    no: 14,
    par: 4,
    zorluk: 'zor',
    dunya,
    parcalar,
    baslangic: [2.45, R, 0.15],
    konum: [0, ARAZI.fenerY + 17.3, 0],
    aci: 0,
    icMekan: true,
    kamera: [6.4, 4.2, 2.6],
    bakis: [1.4, 0, -0.4],
  };
}

// ---------- 1 · Avlu: kulenin kapısı (kolay, par 2; turun açılışı) ----------
// Kapının önündeki basamağın dibinden başlar, avlunun yola bakan açık yanına doğru düz, kısa bir toprak pist (avlunun zemini
// toprak). Engel yok; delik sonda, ortadan biraz sağda. Pist avludaki çalıların arasından geçer (modelden ölçüldü).
function delik1(): TaslakDelik {
  const en = 0.9; // DENEME (Stadyum'un minyatür pisti 0,90)
  const boy = 5.0; // DENEME
  const x0 = -en / 2;
  const x1 = en / 2;
  const z0 = -boy + 0.5;
  const z1 = 0.5;
  const delik = { x: 0.12, y: 0, z: -3.85, yaricap: 0.054, derinlik: FIZIK.delikDerinlik };
  const toprak = zeminSurtunme('patikaToprak');
  const parcalar: Parca[] = [
    { kutu: zeminli('patikaToprak', kutu(x0, x1, z0, z1, -0.3, 0, FENER_FIZIK.toprakZeminSekme, toprak, true)), gorunus: 'toprak' },
    kenar([x0, z1], [x1, z1], 0),
    kenar([x0, z0], [x1, z0], 0),
    kenar([x0, z1], [x0, z0], 0),
    kenar([x1, z1], [x1, z0], 0),
  ];
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.3 && x > x0 - 0.6 && x < x1 + 0.6 && z > z0 - 0.6 && z < z1 + 0.6,
    pistte: (x, y, z) => y > -0.05 && x >= x0 && x <= x1 && z >= z0 && z <= z1,
  };
  // Kapının basamağının dibinden (kulenin ekseninden ≈ 3,7 m) doğuya, avlunun açık yanına (yola) doğru. Kamera başta deliğin
  // ötesinden kapıya bakar (topun arkası kulenin duvarı; arkadan bakılamaz); parmakla çevrilir.
  const aci = yoneAci(4.45, 0.78);
  return { no: 1, par: 2, zorluk: 'kolay', dunya, parcalar, koseler: koseler(en, [x0, z1], [x1, z1], [x0, z0], [x1, z0]), baslangic: [0, R, 0], konum: [3.7, ARAZI.fenerY + 0.04, 0.12], aci, kamera: [1.4, 3.4, -7.6], bakis: [0, 0.3, -1.6] };
}

// ---------- 16 · Fenerin içi: dönen (helezon) merdiven, iniş (kolay, par 2; nefes) ----------
// Top üst sahanlıktan (galerinin hemen altı) basamaklara itilir; her basamağın üstü iniş yönünde hafif eğik olduğu için top
// durmadan basamak basamak dönerek iner, kapının eşiği hizasındaki alt sahanlığa varır. Delik alt sahanlıkta, kapının önünde.
// Dışta kulenin duvarı, ortada taş direk; alt sahanlığın sonunda kiremit kenar (merdivenin altına girilmez).
// Yerel eksen = fenerin modelinin ekseni (kulenin dibi y = 0).
const derece = (d: number) => (d * Math.PI) / 180;
// Kulenin ekseni çevresinde, a0–a1 açıları (derece) ve r0–r1 yarıçapları arasındaki dilimi kaplayan dikdörtgen kutu.
// Kutunun yerel x'i yarıçap yönü, yerel z'si açının arttığı yön (inişin yönü). egim verilirse üstü inişe doğru alçalır.
function dilim(a0: number, a1: number, r0: number, r1: number, yUst: number, kalinlik: number, sekme: number, surtunme: number, egim?: number): Kutu {
  const yarim = derece(a1 - a0) / 2;
  const am = derece((a0 + a1) / 2);
  const ic = r0 * Math.cos(yarim);
  const hx = (r1 - ic) / 2;
  const hz = r1 * Math.sin(yarim) + 0.004; // dış kenarda dilimi tam kaplar (komşuyla 4 mm bindirme)
  const rc = (ic + r1) / 2;
  const k: Kutu = { cx: rc * Math.cos(am), cz: rc * Math.sin(am), hx, hz, cos: Math.cos(am), sin: Math.sin(am), y0: yUst - kalinlik, y1: yUst, sekme, surtunme, kap: Math.hypot(hx, hz) };
  if (egim !== undefined) {
    // Yüzün çıkış kenarı (yerel +z) yUst'te, giriş kenarı egim × boy kadar yukarıda; y1 yüzün ortası.
    k.egim = -egim;
    k.y1 = yUst + egim * hz;
  }
  return k;
}
const radyal = (a: number, r0: number, r1: number): [[number, number], [number, number]] => [
  [r0 * Math.cos(derece(a)), r0 * Math.sin(derece(a))],
  [r1 * Math.cos(derece(a)), r1 * Math.sin(derece(a))],
];

function delik16(): TaslakDelik {
  const M = MERDIVEN;
  const ri = M.direkYaricap;
  const ro = M.disYaricap;
  const yukseklik = (M.ustY - M.altY) / M.basamak; // ≈ 0,33 m
  const ilk = M.altSahanlik[0] - M.basamak * M.dereceBasina; // ilk basamağın açısı
  const ustSahanlik = [ilk - M.ustSahanlikAcisi, ilk];
  const tas = zeminSurtunme('tas');
  const BS = FENER_FIZIK.basamakSekme;
  // Basamağı üç şeride bölünür (dikdörtgen kutular dilimi iç yanda da kaplasın).
  const seritler: [number, number][] = [
    [ri, 0.9],
    [0.9, 1.5],
    [1.5, ro],
  ];
  const parcalar: Parca[] = [];
  const cikis = (k: number) => M.ustY - (k + 1) * yukseklik; // k. basamağın çıkış kenarının yüksekliği
  // Üst sahanlık (düz; 10°'lik dilimler) ve arkasında kiremit kenar.
  for (let a = ustSahanlik[0]; a < ustSahanlik[1] - 1e-6; a += 10) {
    for (const [r0, r1] of seritler) parcalar.push({ kutu: zeminli('tas', dilim(a, a + 10, r0, r1, M.ustY, 0.2, BS, tas)), gorunus: 'tas' });
  }
  const [ua, ub] = radyal(ustSahanlik[0], ri, ro);
  parcalar.push({ kutu: duvar(ua, ub, M.ustY, M.ustY + BY, BE, FIZIK.bordurSekme, FIZIK.duvarSurtunme), gorunus: 'bordur' });
  // Basamaklar: üstü inişe doğru eğik; aralarında dik yüz (basamağın alnı).
  for (let k = 0; k < M.basamak; k++) {
    const a0 = ilk + k * M.dereceBasina;
    const a1 = a0 + M.dereceBasina;
    for (const [r0, r1] of seritler) {
      parcalar.push({ kutu: zeminli('tas', dilim(a0, a1, r0, r1, cikis(k), M.kalinlik, BS, tas, FENER_FIZIK.basamakEgim)), gorunus: 'tas' });
    }
    // Basamağın girişindeki dik yüz: bir üstteki basamağın (ya da sahanlığın) kenarından bu basamağın üstüne.
    const ust = k === 0 ? M.ustY : cikis(k - 1);
    const alt = k >= M.basamak - 3 ? M.altY : cikis(k) - M.kalinlik;
    const [a, b] = radyal(a0, ri, ro);
    parcalar.push({ kutu: duvar(a, b, alt, ust, 0.04, BS, FIZIK.duvarSurtunme), gorunus: 'tas' });
  }
  // Alt sahanlık: kulenin bütün tabanı (delikli); sahanlığın sonunda kiremit kenar.
  const dA = derece(10); // delik kapının önünde (kapı 0°'de)
  const delik = { x: 1.3 * Math.cos(dA), y: M.altY, z: 1.3 * Math.sin(dA), yaricap: 0.054, derinlik: FIZIK.delikDerinlik };
  // Taban: fizikte kare döşeme (görünmez; duvarın dışı zaten kapalı), çizimde kulenin içini dolduran yuvarlak taş.
  parcalar.push({ kutu: zeminli('tas', kutu(-ro - 0.2, ro + 0.2, -ro - 0.2, ro + 0.2, M.altY - 0.3, M.altY, BS, tas, true)), gorunus: 'gizli' });
  parcalar.push({ kutu: zeminli('tas', silindir(0, 0, ro + 0.05, M.altY - 0.3, M.altY - 0.002, BS, tas)), gorunus: 'tas', yalnizCizim: true });
  const [sa, sb] = radyal(M.altSahanlik[1], ri, ro);
  parcalar.push({ kutu: duvar(sa, sb, M.altY, M.altY + BY, BE, FIZIK.bordurSekme, FIZIK.duvarSurtunme), gorunus: 'bordur' });
  // Kulenin duvarı (içten; modelde çizili) ve ortadaki direk.
  const kenarSayisi = 40;
  const rd = (ro + 0.05) / Math.cos(Math.PI / kenarSayisi);
  for (let i = 0; i < kenarSayisi; i++) {
    const a = (i / kenarSayisi) * Math.PI * 2;
    const b = ((i + 1) / kenarSayisi) * Math.PI * 2;
    parcalar.push({ kutu: duvar([rd * Math.cos(a), rd * Math.sin(a)], [rd * Math.cos(b), rd * Math.sin(b)], M.altY - 0.3, M.ustY + 0.8, 0.1, BS, FIZIK.duvarSurtunme), gorunus: 'gizli' });
  }
  parcalar.push({ kutu: silindir(0, 0, ri, M.altY - 0.3, M.ustY + 0.8, BS, FIZIK.duvarSurtunme), gorunus: 'tas' });
  const dunya: Dunya = {
    kutular: parcalar.filter((p) => !p.yalnizCizim).map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > M.altY - 0.3 && y < M.ustY + 1 && Math.hypot(x, z) < ro + 0.3,
    pistte: (_x, y) => y > M.altY - 0.05,
  };
  const bA = derece(ilk - 55); // başlangıç üst sahanlıkta, ilk basamağa 55° kala
  return {
    no: 16,
    par: 2,
    zorluk: 'kolay',
    dunya,
    parcalar,
    baslangic: [1.25 * Math.cos(bA), M.ustY + R, 1.25 * Math.sin(bA)],
    konum: [0, ARAZI.fenerY, 0],
    aci: 0,
    icMekan: true,
    kuleKamerasi: { uzaklik: 5.0, yukari: 2.6, onde: 0.35 },
    // Kamera kulenin dışında, başlangıcın hizasında (oynarken kulenin kameraya bakan yarısı kesilir); basamaklara doğru bakar.
    kamera: [6.5 * Math.cos(bA + 0.2), M.ustY + 3.2, 6.5 * Math.sin(bA + 0.2)],
    bakis: [0.3 * Math.cos(bA + 0.2), M.ustY - 1.6, 0.3 * Math.sin(bA + 0.2)],
  };
}

// ---------- 18 · Burnun tepesi: fenerin ışığına bağlı geçit (final; en zor, par 4) ----------
// Tur akşam geçer: fenerin ışığı yanar ve döner. Kaya pist tepeye çıkar; yolun ortasında iki kaya, aralarında dar bir geçit.
// Geçidin önünde menteşeli bir ahşap kanat var; fenerin ışığı tepeyi süpürürken kanat açılır (geçit açılır), ışık geçince kapanır.
// Oyuncu vuruşu ışığın dönüşüne göre zamanlar. Geçitten sonra kısa bir yokuş (tepenin kubbesi), delik tepede.
// 18'in yeri ve fenerin ışığının açısı (15'teki kol da bu saate bağlı). Işık geçide açık bekleyişin ortasında döner.
const finalYeri = () => yerlestir(5, -0.2, -8.4, yoneAci(11.3, -6.1), 0.05); // haritadaki kaba çizginin doğrultusu: patikanın ucundan tepeye
const ISIK_ORTASI = FENER_ISIK.kapaliBekleme + FENER_ISIK.gecis + FENER_ISIK.acikBekleme / 2;
const FINAL_GECIT_Z = -4.5;
const GECIT_DUNYA = dunyaya(finalYeri(), 0, 0, FINAL_GECIT_Z);
const GECIT_YONU = Math.atan2(GECIT_DUNYA[2], GECIT_DUNYA[0]); // fenerden (0, 0) geçide; x'ten z'ye
// Işığın o anki açısı (dünyada, fenerin ekseninde; x'ten z'ye): bir turu ISIK_TURU, açı arttıkça döner.
export const isikAcisi = (zaman: number) => GECIT_YONU + (2 * Math.PI * (zaman - ISIK_ORTASI)) / ISIK_TURU;

function delik18(): TaslakDelik {
  const F = FENER_ISIK;
  const en = 1.3; // DENEME
  const x0 = -en / 2;
  const x1 = en / 2;
  const z1 = 0.6;
  const gecitZ = FINAL_GECIT_Z;
  const yokusBas = -5.4;
  const yokusSon = -6.6;
  const z0 = -9.6;
  const ust = 0.12; // DENEME · kubbenin yüksekliği (yokuş 1,2 m'de 0,12 m: %10)
  const kaya = zeminSurtunme('kaya');
  const ks = FENER_FIZIK.kayaZeminSekme;
  const delik = { x: -0.2, y: ust, z: -8.4, yaricap: 0.054, derinlik: FIZIK.delikDerinlik };
  const g = F.gecitEn / 2;
  const parcalar: Parca[] = [
    { kutu: zeminli('kaya', kutu(x0, x1, yokusBas, z1, -0.3, 0, ks, kaya)), gorunus: 'kaya' },
    { kutu: zeminli('kaya', rampa(x0, x1, yokusSon, yokusBas, ust, 0, 0.3, ks, kaya)), gorunus: 'kaya' },
    { kutu: zeminli('kaya', kutu(x0, x1, z0, yokusSon, ust - 0.3, ust, ks, kaya, true)), gorunus: 'kaya' },
    // Geçidin iki kayası (yerleri ve boyları DENEME)
    { kutu: kutu(x0, -g, gecitZ - 0.4, gecitZ + 0.4, 0, 0.5, FENER_FIZIK.kayaZeminSekme + 0.2, FIZIK.duvarSurtunme), gorunus: 'kayaEngel' },
    { kutu: kutu(g, x1, gecitZ - 0.4, gecitZ + 0.4, 0, 0.5, FENER_FIZIK.kayaZeminSekme + 0.2, FIZIK.duvarSurtunme), gorunus: 'kayaEngel' },
    kenar([x0, z1], [x1, z1], 0),
    kenar([x0, z0], [x1, z0], ust),
    kenar([x0, z1], [x0, yokusBas], 0),
    kenar([x1, z1], [x1, yokusBas], 0),
    kenar([x0, yokusSon], [x0, z0], ust),
    kenar([x1, yokusSon], [x1, z0], ust),
  ];
  // Yokuşun iki yanındaki kenar: yokuşla birlikte yükselir (tek parça, yokuşun üst ucunun yüksekliğinde).
  for (const x of [x0, x1]) parcalar.push({ kutu: duvar([x, yokusBas], [x, yokusSon], 0, ust + BY, BE, FIZIK.bordurSekme, FIZIK.duvarSurtunme), gorunus: 'bordur', kenarY: [0, ust] });
  // Ahşap kanat: menteşesi sağdaki kayanın geçide bakan yüzünde. Kapalıyken geçidin önüne enine uzanır (soldaki kayaya değer),
  // açıkken kayanın yüzü boyunca deliğe doğru yatar. Kanat dönerek açılıp kapandığı için topu kayaya sıkıştırmaz, önünden iter
  // (Stadyum 15'teki kapı gibi). Açı x ekseninden z'ye: açık -90° (deliğe doğru), kapalı -180° (geçidin önü).
  const L = F.gecitEn + 0.02;
  const mentese: [number, number] = [g, gecitZ];
  const kanatKutu: Kutu = { cx: 0, cz: 0, hx: L / 2, hz: F.kanatKalinlik / 2, cos: 1, sin: 0, y0: 0, y1: F.kanatYukseklik, sekme: FIZIK.esyaSekme, surtunme: FIZIK.duvarSurtunme, kap: Math.hypot(L / 2, F.kanatKalinlik / 2), hiz: { vx: 0, vz: 0, w: 0, ox: mentese[0], oz: mentese[1] } };
  const durum: KapakDurumu = { aci: 0, isikAcisi: 0, mentese, boy: L };
  // Geçidin dünyadaki yeri: ışığın tam ona döndüğü an açık bekleyişin ortası.
  const yer = finalYeri();
  const yumusak = (f: number) => f * f * (3 - 2 * f);
  // Açıklık: 0 kapalı, 1 açık.
  const aciklik = (zaman: number) => {
    let p = ((zaman % ISIK_TURU) + ISIK_TURU) % ISIK_TURU;
    if (p < F.kapaliBekleme) return 0;
    p -= F.kapaliBekleme;
    if (p < F.gecis) return yumusak(p / F.gecis);
    p -= F.gecis;
    if (p < F.acikBekleme) return 1;
    p -= F.acikBekleme;
    return 1 - yumusak(p / F.gecis);
  };
  const kanatAcisi = (zaman: number) => -Math.PI + (Math.PI / 2) * aciklik(zaman);
  const hareketli: Hareketli = {
    zaman: 0,
    kutular: [kanatKutu],
    kur: (zaman) => {
      const a = kanatAcisi(zaman);
      const e = 1e-3;
      const c = Math.cos(a);
      const s = Math.sin(a);
      kanatKutu.cx = mentese[0] + (c * L) / 2;
      kanatKutu.cz = mentese[1] + (s * L) / 2;
      kanatKutu.cos = c;
      kanatKutu.sin = s;
      kanatKutu.hiz!.w = (kanatAcisi(zaman + e) - kanatAcisi(zaman - e)) / (2 * e);
      durum.aci = a;
      durum.isikAcisi = isikAcisi(zaman);
    },
  };
  hareketli.kur(0);
  const dunya: Dunya = {
    kutular: [...parcalar.map((p) => p.kutu), kanatKutu],
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.3 && x > x0 - 0.5 && x < x1 + 0.5 && z > z0 - 0.5 && z < z1 + 0.5,
    pistte: (x, y, z) => y > -0.05 && x >= x0 - R && x <= x1 + R && z >= z0 && z <= z1,
    hareketli,
  };
  return { no: 18, par: 4, zorluk: 'enZor', dunya, parcalar, koseler: koseler(en, [x0, z1], [x1, z1], [x0, z0], [x1, z0]), baslangic: [0.15, R, 0], ...yer, kamera: [1.0, 3.6, 4.6], bakis: [0, 0, -3.4], kapak: durum };
}

// ---------- Adım 3 (8 Aralık): üç nefes deliği 5, 9, 12 (Oyun Tasarımcısı'nın planı, docs/plan/fener-turu-plani.md) ----------
// Üçü de kısa, düz, toprak pist; yeni engel öğretmez. Bayrak kuralı (Kemal): her yeşilde tek delik, tek bayrak, bayrak deliğin içinde.
// Ölçü, par, zorluk, duvarın yüksekliği ve sekmesi DENEME.

// Setin kuru taş duvarı (görünüşü taş): a'dan b'ye, zemin üstü y.
const setDuvari = (a: [number, number], b: [number, number], y: number): Parca => ({
  kutu: duvar(a, b, y, y + FENER_FIZIK.setDuvarYukseklik, FENER_FIZIK.setDuvarKalinlik, FENER_FIZIK.setDuvarSekme, FIZIK.duvarSurtunme),
  gorunus: 'tas',
});

// ---------- 5 · Yamaç: alt taş set (kolay, par 2; nefes) ----------
// Kısa, düz toprak pist setin düzlüğünde; arka kenarı setin kuru taş duvarı (pistten biraz geniş). Engel yok. Pist denize doğru
// (batı-güneybatı) uzanır, duvar setin denize bakan yanında. Yer: DUZLUKLER[0].
function delik5(): TaslakDelik {
  const en = 1.2; // DENEME
  const boy = 4.5; // DENEME
  const x0 = -en / 2;
  const x1 = en / 2;
  const z1 = 0.5;
  const z0 = z1 - boy;
  const t = FENER_FIZIK.setDuvarKalinlik;
  const delik = { x: 0, y: 0, z: z0 + 0.8, yaricap: 0.054, derinlik: FIZIK.delikDerinlik }; // DENEME: duvardan 0,8 m
  const toprak = zeminSurtunme('patikaToprak');
  const parcalar: Parca[] = [
    { kutu: zeminli('patikaToprak', kutu(x0, x1, z0, z1, -0.3, 0, FENER_FIZIK.toprakZeminSekme, toprak, true)), gorunus: 'toprak' },
    kenar([x0, z1], [x1, z1], 0),
    kenar([x0, z1], [x0, z0], 0),
    kenar([x1, z1], [x1, z0], 0),
    // Arka kenar: setin duvarı; iç yüzü pistin ucunda, iki yandan 0,4 m taşar (DENEME).
    setDuvari([x0 - 0.4, z0 - t / 2], [x1 + 0.4, z0 - t / 2], -0.05),
  ];
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.3 && x > x0 - 0.6 && x < x1 + 0.6 && z > z0 - 0.6 && z < z1 + 0.6,
    pistte: (x, y, z) => y > -0.05 && x >= x0 && x <= x1 && z >= z0 && z <= z1,
  };
  const aci = yoneAci(-6, 5); // haritadaki kaba çizginin doğrultusu: denize doğru
  const yer = yerlestir(0, 0, (z0 + z1) / 2, aci, 0.05);
  return { no: 5, par: 2, zorluk: 'kolay', dunya, parcalar, koseler: koseler(en, [x0, z1], [x1, z1]), baslangic: [0, R, 0], ...yer, kamera: [0.9, 3.0, 3.8], bakis: [0, 0, -2.2] };
}

// ---------- 9 · Yamaç: üst taş set (kolay, par 2; nefes) ----------
// Kısa toprak pist; ucu yarım daire, arkası setin kavisli kuru taş duvarı. Fazla güçle giden top yay boyunca sekip ortaya döner.
// 5'ten farkı arka kenarın biçimi. Kavisli duvar 16'daki kulenin duvarı gibi kısa duvar parçalarından. Yer: DUZLUKLER[1].
function delik9(): TaslakDelik {
  const en = 1.3; // DENEME
  const r = en / 2;
  const x0 = -r;
  const x1 = r;
  const z1 = 0.5;
  const zA = -4.5; // yarım dairenin merkezi (düz bölümün sonu); pistin boyu z1 − zA + r ≈ 5,65 m (DENEME)
  const t = FENER_FIZIK.setDuvarKalinlik;
  const delik = { x: 0, y: 0, z: zA + 0.2, yaricap: 0.054, derinlik: FIZIK.delikDerinlik }; // DENEME: yayın merkezinden 0,2 m önde
  const toprak = zeminSurtunme('patikaToprak');
  const ts = FENER_FIZIK.toprakZeminSekme;
  const parcalar: Parca[] = [
    // Fizikte tek kare döşeme (görünmez; yayın köşeleri duvarın dışında kalır), çizimde düz bölüm ve yarım daire.
    { kutu: zeminli('patikaToprak', kutu(x0, x1, zA - r - 0.1, z1, -0.3, 0, ts, toprak, true)), gorunus: 'gizli' },
    { kutu: zeminli('patikaToprak', kutu(x0, x1, zA, z1, -0.3, 0, ts, toprak)), gorunus: 'toprak', yalnizCizim: true },
    { kutu: zeminli('patikaToprak', silindir(0, zA, r, -0.3, -0.002, ts, toprak)), gorunus: 'toprak', yalnizCizim: true },
    kenar([x0, z1], [x1, z1], 0),
    kenar([x0, z1], [x0, zA], 0),
    kenar([x1, z1], [x1, zA], 0),
  ];
  // Kavisli duvar: iç yüzü kenarların iç yüzüyle aynı hizada (top ek yerinde takılmasın).
  // 24 parça (11 Aralık 2026; önce 12): her ekte duvar 7,5° döner. 12 parçada 15° dönüyordu; bu, kaymanın sığ değme sınırından
  // (FIZIK.kaymaOrani, ≈ 14°) büyük olduğu için duvar boyunca kayan top her ekte yeniden sekiyordu (titreme ölçümünde 43 / 1584 atış).
  const parca = 24;
  const ic = r - BE / 2;
  const rd = (ic + t / 2) / Math.cos(Math.PI / (2 * parca));
  for (let i = 0; i < parca; i++) {
    const a = Math.PI + (Math.PI * i) / parca;
    const b = Math.PI + (Math.PI * (i + 1)) / parca;
    parcalar.push(setDuvari([rd * Math.cos(a), zA + rd * Math.sin(a)], [rd * Math.cos(b), zA + rd * Math.sin(b)], -0.05));
  }
  const dunya: Dunya = {
    kutular: parcalar.filter((p) => !p.yalnizCizim).map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.3 && x > x0 - 0.6 && x < x1 + 0.6 && z > zA - r - 0.6 && z < z1 + 0.6,
    pistte: (x, y, z) => y > -0.05 && x >= x0 && x <= x1 && z >= zA - r && z <= z1,
  };
  const aci = yoneAci(-7, -7); // haritadaki kaba çizginin doğrultusu: denize doğru (kuzeybatı)
  const yer = yerlestir(1, 0, (zA - r + z1) / 2, aci, 0.05);
  return { no: 9, par: 2, zorluk: 'kolay', dunya, parcalar, koseler: koseler(en, [x0, z1], [x1, z1]), baslangic: [0, R, 0], ...yer, kamera: [0.9, 3.0, 3.8], bakis: [0, 0, -2.6] };
}

// ---------- 12 · Avlu: bekçi evinin önü (kolay, par 2; nefes) ----------
// 1'in eşi: kısa, düz toprak pist, dört yanı kiremit kenar, engel yok. Pist evin önünden (evle avlunun güney duvarı arasından)
// batıya, evin kapısına doğru uzanır; ev yalnız görünüş, içine girilmez. Yer modelden ölçüldü: evin önü (saçak dahil) kulenin
// ekseninden ≈ 2,5 m güneyde, avlunun güney duvarı ≈ 6,5 m'de; pistin ortası 4,6 m'de, iki yana ≈ 1,4 m boşluk kalır.
function delik12(): TaslakDelik {
  const en = 1.0; // DENEME
  const boy = 5.0; // DENEME
  const x0 = -en / 2;
  const x1 = en / 2;
  const z1 = 0.5;
  const z0 = z1 - boy;
  const delik = { x: 0, y: 0, z: z0 + 0.7, yaricap: 0.054, derinlik: FIZIK.delikDerinlik }; // DENEME: uçtan 0,7 m
  const toprak = zeminSurtunme('patikaToprak');
  const parcalar: Parca[] = [
    { kutu: zeminli('patikaToprak', kutu(x0, x1, z0, z1, -0.3, 0, FENER_FIZIK.toprakZeminSekme, toprak, true)), gorunus: 'toprak' },
    kenar([x0, z1], [x1, z1], 0),
    kenar([x0, z0], [x1, z0], 0),
    kenar([x0, z1], [x0, z0], 0),
    kenar([x1, z1], [x1, z0], 0),
  ];
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.3 && x > x0 - 0.6 && x < x1 + 0.6 && z > z0 - 0.6 && z < z1 + 0.6,
    pistte: (x, y, z) => y > -0.05 && x >= x0 && x <= x1 && z >= z0 && z <= z1,
  };
  // Başlangıç kulenin güneybatısında (2,5 m batı, 4,6 m güney), pist batıya. Kamera başta topun arkasında, biraz eve doğru
  // bakar (evin köşesi sağda görünür; dikey ekranda ev ve pist birlikte sığmıyor, parmakla çevrilir).
  const aci = yoneAci(-1, 0);
  return { no: 12, par: 2, zorluk: 'kolay', dunya, parcalar, koseler: koseler(en, [x0, z1], [x1, z1], [x0, z0], [x1, z0]), baslangic: [0, R, 0], konum: [-2.5, ARAZI.fenerY + 0.04, 4.6], aci, kamera: [0.2, 3.4, 4.0], bakis: [0.45, 0, -2.6] };
}

// ---------- Adım 4 (8 Aralık gece): turun başı 2, 3, 4 (Oyun Tasarımcısı'nın planı, docs/plan/fener-turu-plani.md) ----------
// Krokilerdeki biçim (docs/galeri/fener-plan/delik-02/03/04.svg); ölçüler kroki ölçeğinden okundu. Ölçü, eğim, par, zorluk DENEME.
// Bayrak kuralı (Kemal): her yeşilde tek delik, tek bayrak, bayrak deliğin içinde. Ad yok.

type Nokta = [number, number];
// a'dan b'ye uzanan döner (eksenlere paralel olmayan) döşeme; en: genişlik. Kutunun kendi z ekseni a → b yönünde.
function serit(a: Nokta, b: Nokta, en: number, y0: number, y1: number, sekme: number, surtunme: number, delikli = false): Kutu {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const boy = Math.hypot(dx, dz);
  const ux = dx / boy;
  const uz = dz / boy;
  const hx = en / 2;
  const hz = boy / 2;
  return { cx: (a[0] + b[0]) / 2, cz: (a[1] + b[1]) / 2, hx, hz, cos: uz, sin: -ux, y0, y1, sekme, surtunme, delikli, kap: Math.hypot(hx, hz) };
}
// Aynısı, üst yüzü eğik: a'da yA, b'de yB (rampa() gibi, ama döner).
function egikSerit(a: Nokta, b: Nokta, en: number, yA: number, yB: number, sekme: number, surtunme: number): Kutu {
  const k = serit(a, b, en, Math.min(yA, yB) - 0.3, (yA + yB) / 2, sekme, surtunme);
  k.egim = (yB - yA) / (2 * k.hz);
  return k;
}
// Eğik pistin altındaki dolgu (yalnız çizim): eğik döşeme 0,3 m kalın çizilir; altı arazi ya da avluya kadar basamaklı toprakla
// dolar (yan bakışta pist havada durmasın). Her basamağın üstü kendi parçasının alçak ucunun biraz altında.
function dolgu(a: Nokta, b: Nokta, en: number, yA: number, yB: number, alt: number): Parca[] {
  const n = Math.max(1, Math.ceil(Math.abs(yB - yA) / 0.22));
  const sonuc: Parca[] = [];
  for (let i = 0; i < n; i++) {
    const p = (t: number): Nokta => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const ust = Math.min(yA + ((yB - yA) * i) / n, yA + ((yB - yA) * (i + 1)) / n) - 0.03;
    if (ust <= alt) continue;
    sonuc.push({ kutu: serit(p(i / n), p((i + 1) / n), en - 0.02, alt, ust, 0, 0), gorunus: 'toprak', yalnizCizim: true });
  }
  return sonuc;
}
// Kenar boyunca pistin yüksekliği değişiyorsa (yokuş) kenar parça parça yükselir (8'deki gibi); y: noktadaki pist yüksekliği.
function egikKenar(a: Nokta, b: Nokta, y: (p: Nokta) => number, adim = 0.8): Parca[] {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / adim));
  const p = (t: number): Nokta => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  return Array.from({ length: n }, (_, i) => {
    const ya = y(p(i / n));
    const yb = y(p((i + 1) / n));
    return { kutu: duvar(p(i / n), p((i + 1) / n), Math.min(ya, yb), Math.max(ya, yb) + BY, BE, FIZIK.bordurSekme, FIZIK.duvarSurtunme), gorunus: 'bordur' as const, kenarY: [ya, yb] };
  });
}
// Nokta çokgenin içinde mi (pistte sayılır mı).
function icinde(cokgen: Nokta[], x: number, z: number): boolean {
  let ic = false;
  for (let i = 0, j = cokgen.length - 1; i < cokgen.length; j = i++) {
    const [xi, zi] = cokgen[i];
    const [xj, zj] = cokgen[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) ic = !ic;
  }
  return ic;
}
const arti = (a: Nokta, b: Nokta, k = 1): Nokta => [a[0] + b[0] * k, a[1] + b[1] * k];
// Yerel -z'ye göre sağa dönmüş birim yön (derece) ve onun sağı.
const yon = (derece: number): Nokta => [Math.sin((derece * Math.PI) / 180), -Math.cos((derece * Math.PI) / 180)];
const sagi = (u: Nokta): Nokta => [-u[1], u[0]];
// Düz kolun x'teki kenarı, S'den u yönüne giden kolun eksenden yan kadar uzaktaki kenarıyla nerede birleşir.
const bukumKosesi = (S: Nokta, u: Nokta, x: number, yan: number): Nokta => {
  const b = arti(S, sagi(u), yan);
  return arti(b, u, (x - b[0]) / u[0]);
};
// Yumuşak köşeler (yumusakKose.ts): pistin eninden yay boyu; bükümde yay, pistin büyüyen ucu kenarın altında kalacak kadar (en çok 3,5 cm).
const koseler = (en: number, ...k: Nokta[]): FenerKosesi[] => k.map((n) => ({ k: n, t: koseBoyu(en) }));
const bukum = (derece: number, ...k: Nokta[]): FenerKosesi[] => k.map((n) => ({ k: n, t: Math.min(YUMUSAK.pist, 0.035 / Math.tan((derece * Math.PI) / 720)) }));

// DENEME · 2, 3, 4'ün ölçüleri (krokilerden; Kemal onaylamadı).
export const BAS_DELIKLER = {
  // 2 · Avlunun güney duvarı modelden ölçüldü: dış yüzü kulenin ekseninden 7,03 m güneyde (iç yüzü 6,6 m), doğu ucu 7,03 m
  // doğuda, yüksekliği 1,1 m. Duvarın dışında modelin kayaları zeminden ≈ 0,32 m'ye kadar çıkıyor: pist avlunun zemininden
  // 0,4 m yüksek toprak yatak (kayalar yatağın içinde kalır). Kayalar batıya doğru yükseldiği için (x < 4,25'te 0,4–0,85 m)
  // ikinci kol (dış kenarı, köşe dahil) krokideki 6 m yerine 3,5 m kaldı; ucu kulenin ekseninden 4,23 m doğuda.
  iki: { en: 1.1, ilkKol: 5.6, ikinciKol: 3.5, uc: 0.4, yatak: 0.4 },
  // 3 · Düz başlangıç 2 m, iniş 3,66 m (%10, 8'deki yokuşun oranı), sonra 14° sağa kıvrım; kıvrımda maki öbeği.
  uc: { en: 1.1, ust: 0.37, makiYaricap: 0.3 },
  // 4 · İki iniş (%8: top yokuşta durmaz, düzlüğe iner), arada düz kıvrım (23° sağa); kıvrımın dış kenarı kuru ot şeridi.
  dort: { en: 1.24, egim: 0.08, govdeYaricap: 0.26, otEn: 0.3 },
} as const;

// ---------- 2 · Avlu duvarının dışı (orta, par 3) ----------
// L biçimli pist: avlunun yola bakan açık yanından güneye iner, duvarın ucunda sağa (batıya) döner, ikinci kol duvarın dışında
// batıya uzanır. Duvarın ucu köşede pistin içine 0,4 m taşar: düz çizgi kapalı; top ya ucun yanındaki 0,7 m'lik aralıktan ya da
// duvardan sekerek döner. İkinci kolun iç kenarı avlunun duvarı (modelde çizili; fizikte görünmez kutu). Delik kolun sonunda, duvara yakın.
// Yerel eksen: başlangıç (0, 0, 0), ilk kol -z (güney), sağ +x (batı).
function delik2(): TaslakDelik {
  const B = BAS_DELIKLER.iki;
  const x0 = -B.en / 2;
  const x1 = B.en / 2;
  const z1 = 0.5;
  const z0 = z1 - B.ilkKol; // ikinci kolun dış (güney) kenarı
  const duvarDis = z0 + B.en; // duvarın dış yüzü = ikinci kolun iç kenarı
  const duvarIc = duvarDis + 0.43; // duvarın iç yüzü (modelde 0,4 m kalın, taş başlığıyla 0,43)
  const ucX = x1 - B.uc; // duvarın doğu ucu
  const sonX = x0 + B.ikinciKol; // ikinci kolun boyu dış (güney) kenarından, köşe dahil (krokideki gibi)
  const delik = { x: sonX - 0.6, y: 0, z: duvarDis - 0.3, yaricap: 0.054, derinlik: FIZIK.delikDerinlik }; // DENEME
  const toprak = zeminSurtunme('patikaToprak');
  const ts = FENER_FIZIK.toprakZeminSekme;
  const alt = -B.yatak - 0.05;
  const parcalar: Parca[] = [
    { kutu: zeminli('patikaToprak', kutu(x0, x1, z0, z1, alt, 0, ts, toprak)), gorunus: 'toprak' },
    { kutu: zeminli('patikaToprak', kutu(x1, sonX, z0, duvarDis, alt, 0, ts, toprak, true)), gorunus: 'toprak' },
    // Avlunun duvarı (modelde çizili; fizikte yalnız pistin yanındaki parçası). Yatağın üstünden duvarın başlığına kadar.
    { kutu: kutu(ucX, sonX + 0.3, duvarDis, duvarIc, alt, 1.1 - B.yatak, FENER_FIZIK.setDuvarSekme, FIZIK.duvarSurtunme), gorunus: 'gizli' },
    kenar([x0, z1], [x1, z1], 0),
    kenar([x0, z1], [x0, z0], 0),
    kenar([x0, z0], [sonX, z0], 0),
    kenar([sonX, z0], [sonX, duvarDis], 0),
    kenar([x1, z1], [x1, duvarIc], 0),
  ];
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > alt - 0.2 && x > x0 - 0.6 && x < sonX + 0.6 && z > z0 - 0.6 && z < z1 + 0.6,
    pistte: (x, y, z) => y > -0.05 && ((x >= x0 && x <= x1 && z >= z0 && z <= z1) || (x >= x1 && x <= sonX && z >= z0 && z <= duvarDis)),
  };
  // Başlangıç avlunun açık yanında (kulenin ekseninden 7,18 m doğu, 3,03 m güney); ilk kol güneye. Kamera başta topun arkasında,
  // biraz doğudan; köşe ve duvarın ucu görünür.
  const aci = yoneAci(0, 1);
  return { no: 2, par: 3, zorluk: 'orta', dunya, parcalar, koseler: koseler(B.en, [x0, z1], [x1, z1], [x0, z0], [sonX, z0]), baslangic: [0, R, 0], konum: [7.18, ARAZI.fenerY + B.yatak, 3.03], aci, kamera: [-1.8, 7.0, 5.0], bakis: [0.6, 0, -2.2] };
}

// 3'ün başlangıcı (dünyada; kulenin ekseninden x doğu, z güney). DENEME.
const UC_BASI: Nokta = [-6.2, 14.3];

// ---------- 3 · Avludan yamaca iniş (orta, par 3) ----------
// Düz başlangıç (avlunun dışındaki düzlükte), sonra yokuş aşağı iniş; inişin sonunda hafif sağa kıvrım, kıvrımda bir maki öbeği
// düz çizgiyi keser. Hızlanan top fazla güçle kıvrımın arka kenarına çarpar; ölçülü vuruş ödüllenir. Delik kıvrımdan sonra.
function delik3(): TaslakDelik {
  const B = BAS_DELIKLER.uc;
  const x0 = -B.en / 2;
  const x1 = B.en / 2;
  const z1 = 0.6;
  const duzSon = -1.42;
  const inisSon = -5.08;
  const ust = B.ust;
  const S: Nokta = [0, -5.2]; // kıvrımın başı (eksen)
  const u = yon(14);
  const r = sagi(u);
  const E = arti(S, u, 4.91); // yeşilin ucu
  // Düz bölümün kenarları kıvrımın kenarlarıyla nerede birleşir (köşede aralık kalmasın; 10'daki gibi).
  const sagBas = bukumKosesi(S, u, x1, B.en / 2);
  const solBas = bukumKosesi(S, u, x0, -B.en / 2);
  const sagSon = arti(E, r, B.en / 2);
  const solSon = arti(E, r, -B.en / 2);
  const delik = { x: 1.12, y: 0, z: -8.92, yaricap: 0.054, derinlik: FIZIK.delikDerinlik }; // DENEME (krokideki yer)
  const toprak = zeminSurtunme('patikaToprak');
  const ts = FENER_FIZIK.toprakZeminSekme;
  const yuk = (p: Nokta) => (p[1] >= duzSon ? ust : p[1] <= inisSon ? 0 : (ust * (p[1] - inisSon)) / (duzSon - inisSon));
  const parcalar: Parca[] = [
    { kutu: zeminli('patikaToprak', kutu(x0, x1, duzSon, z1, -0.3, ust, ts, toprak)), gorunus: 'toprak' },
    { kutu: zeminli('patikaToprak', rampa(x0, x1, inisSon, duzSon, 0, ust, 0.3, ts, toprak)), gorunus: 'toprak' },
    ...dolgu([0, duzSon], [0, inisSon], B.en, ust, 0, -0.3),
    { kutu: zeminli('patikaToprak', kutu(x0, x1, -5.7, inisSon, -0.3, 0, ts, toprak)), gorunus: 'toprak' },
    { kutu: zeminli('patikaToprak', serit(arti(S, u, -0.15), E, B.en, -0.3, 0, ts, toprak, true)), gorunus: 'toprak' },
    // Maki öbeği (6'daki gibi; yeri krokiden, boyu DENEME)
    { kutu: silindir(0.65, -7.42, B.makiYaricap, 0, 0.5, FENER_FIZIK.makiSekme, 0.3), gorunus: 'maki' },
    kenar([x0, z1], [x1, z1], ust),
    ...egikKenar([x0, z1], [x0, solBas[1]], yuk),
    ...egikKenar([x1, z1], [x1, sagBas[1]], yuk),
    kenar(solBas, solSon, 0),
    kenar(sagBas, sagSon, 0),
    kenar(solSon, sagSon, 0),
  ];
  const cokgen: Nokta[] = [[x0, z1], [x1, z1], [x1, sagBas[1]], sagSon, solSon, [x0, solBas[1]]];
  const dunya: Dunya = {
    kutular: parcalar.filter((p) => !p.yalnizCizim).map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.6 && x > x0 - 0.6 && x < sagSon[0] + 0.6 && z > solSon[1] - 0.6 && z < z1 + 0.6,
    pistte: (x, y, z) => y > -0.05 && icinde(cokgen, x, z),
  };
  // Avlunun güneybatısından yamaca doğru (güneybatı). Başlangıç avlunun dışındaki düzlükte; iniş ve yeşil yamaçta, arazi pistin
  // altında yeni bir düzlükle (DUZLUKLER[6]) pistin yüksekliğine getirilir.
  const aci = yoneAci(-8, 9);
  return { no: 3, par: 3, zorluk: 'orta', dunya, parcalar, koseler: [...koseler(B.en, [x0, z1], [x1, z1], solSon, sagSon), ...bukum(14, solBas, sagBas)], baslangic: [0, ust + R, 0], konum: [UC_BASI[0], ARAZI.fenerY - 0.08 + 0.07 - ust, UC_BASI[1]], aci, kamera: [-0.6, ust + 7.0, 5.4], bakis: [0.3, ust - 0.4, -2.6] };
}

// ---------- 4 · Yamaç, zeytin ağaçları (zor, par 4) ----------
// Uzun iniş; yolun ortasında iki zeytin gövdesi sırayla solda ve sağda durur, top aralarından kıvrılarak geçer. İnişin sonunda
// düz bir kıvrım (sağa), ardından ikinci iniş; ikinci inişin dış (sol) kenarı kuru ot şeridi. Delik en alttaki düz yeşilde.
// Zeytinin tacı yalnız görünüş (engel değil). Yokuşlar %8: top yokuşta durmaz, düzlüğe ya da kuru ota iner.
function delik4(): TaslakDelik {
  const B = BAS_DELIKLER.dort;
  const x0 = -B.en / 2;
  const x1 = B.en / 2;
  const z1 = 0.7;
  const inis1Son = -5.4;
  const S: Nokta = [0, -6.1];
  const u = yon(22.7);
  const r = sagi(u);
  const boy = 6.6;
  const E = arti(S, u, boy);
  const t1 = 0.6; // ikinci inişin başı (kıvrım ekseninde)
  const t2 = 4.5; // ikinci inişin sonu, yeşilin başı
  const hKivrim = B.egim * (t2 - t1);
  const hBas = hKivrim + B.egim * -inis1Son;
  // Düz bölümün kenarları kıvrımın kenarlarıyla nerede birleşir (köşede aralık kalmasın; 10'daki gibi).
  const sagBas = bukumKosesi(S, u, x1, B.en / 2);
  const solBas = bukumKosesi(S, u, x0, -B.en / 2);
  const sagSon = arti(E, r, B.en / 2);
  const solSon = arti(E, r, -B.en / 2);
  const delik = { x: 2.2, y: 0, z: -11.2, yaricap: 0.054, derinlik: FIZIK.delikDerinlik }; // DENEME (krokideki yer)
  const toprak = zeminSurtunme('patikaToprak');
  const ot = zeminSurtunme('kuruOt');
  const ts = FENER_FIZIK.toprakZeminSekme;
  // Pistin yüksekliği: ilk kol z'ye, kıvrımdan sonrası eksen boyundaki uzaklığa (t) göre.
  const yukZ = (p: Nokta) => (p[1] >= 0 ? hBas : p[1] <= inis1Son ? hKivrim : hKivrim + (hBas - hKivrim) * (1 - p[1] / inis1Son));
  const yukT = (p: Nokta) => {
    const t = (p[0] - S[0]) * u[0] + (p[1] - S[1]) * u[1];
    return t <= t1 ? hKivrim : t >= t2 ? 0 : (hKivrim * (t2 - t)) / (t2 - t1);
  };
  const A1 = arti(S, u, -0.15);
  const A2 = arti(S, u, t1);
  const A3 = arti(S, u, t2);
  // Kıvrımdan sonra iki şerit: solda kuru ot, sağda toprak.
  const otKay = -(B.en - B.otEn) / 2;
  const topKay = B.otEn / 2;
  const tEn = B.en - B.otEn;
  const parcalar: Parca[] = [
    { kutu: zeminli('patikaToprak', kutu(x0, x1, 0, z1, -0.3, hBas, ts, toprak)), gorunus: 'toprak' },
    { kutu: zeminli('patikaToprak', rampa(x0, x1, inis1Son, 0, hKivrim, hBas, 0.3, ts, toprak)), gorunus: 'toprak' },
    ...dolgu([0, 0], [0, inis1Son], B.en, hBas, hKivrim, -0.3),
    { kutu: zeminli('patikaToprak', kutu(x0, x1, -6.34, inis1Son, -0.3, hKivrim, ts, toprak)), gorunus: 'toprak' },
    { kutu: zeminli('patikaToprak', serit(arti(A1, r, topKay), arti(A2, r, topKay), tEn, -0.3, hKivrim, ts, toprak)), gorunus: 'toprak' },
    { kutu: zeminli('kuruOt', serit(arti(A1, r, otKay), arti(A2, r, otKay), B.otEn, -0.3, hKivrim, ts, ot)), gorunus: 'kuruOt' },
    { kutu: zeminli('patikaToprak', egikSerit(arti(A2, r, topKay), arti(A3, r, topKay), tEn, hKivrim, 0, ts, toprak)), gorunus: 'toprak' },
    { kutu: zeminli('kuruOt', egikSerit(arti(A2, r, otKay), arti(A3, r, otKay), B.otEn, hKivrim, 0, ts, ot)), gorunus: 'kuruOt' },
    ...dolgu(A2, A3, B.en, hKivrim, 0, -0.3),
    { kutu: zeminli('patikaToprak', serit(A3, E, B.en, -0.3, 0, ts, toprak, true)), gorunus: 'toprak' },
    // İki zeytin gövdesi (yeri krokiden; yarıçap DENEME). Gövde pistin üstünde yükselir; taç yalnız çizim.
    { kutu: silindir(-0.34, -3.1, B.govdeYaricap, 0, hBas + 1.1, FIZIK.direkSekme, FIZIK.duvarSurtunme), gorunus: 'zeytin' },
    { kutu: silindir(0.4, -5.3, B.govdeYaricap, 0, hBas + 1.1, FIZIK.direkSekme, FIZIK.duvarSurtunme), gorunus: 'zeytin' },
    kenar([x0, z1], [x1, z1], hBas),
    ...egikKenar([x0, z1], [x0, solBas[1]], yukZ),
    ...egikKenar([x1, z1], [x1, sagBas[1]], yukZ),
    ...egikKenar(solBas, solSon, yukT),
    ...egikKenar(sagBas, sagSon, yukT),
    kenar(solSon, sagSon, 0),
  ];
  const cokgen: Nokta[] = [[x0, z1], [x1, z1], [x1, sagBas[1]], sagSon, solSon, [x0, solBas[1]]];
  const dunya: Dunya = {
    kutular: parcalar.filter((p) => !p.yalnizCizim).map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.6 && x > x0 - 0.6 && x < sagSon[0] + 0.6 && z > solSon[1] - 0.6 && z < z1 + 0.6,
    pistte: (x, y, z) => y > -0.05 && icinde(cokgen, x, z),
  };
  // Yamacın ortası, zeytinlerin arasında; ilk kol güneybatıya, kıvrımdan sonra batıya. Arazi pistin altında DUZLUKLER[7]'de düzlenir.
  const aci = yoneAci(-5, 4);
  const yer = yerlestir(7, 1.0, -5.9, aci, 0.05);
  return { no: 4, par: 4, zorluk: 'zor', dunya, parcalar, koseler: [...koseler(B.en, [x0, z1], [x1, z1], solSon, sagSon), ...bukum(22.7, solBas, sagBas)], baslangic: [0, hBas + R, 0.2], ...yer, kamera: [-1.2, hBas + 7.0, 5.4], bakis: [0.3, hBas - 0.4, -2.6] };
}

// ---------- Adım 5 (8 Aralık gece): 7 ve 10 (Oyun Tasarımcısı'nın planı, docs/plan/fener-turu-plani.md) ----------
// Krokilerdeki biçim (docs/galeri/fener-plan/delik-07.svg, delik-10.svg); ölçüler kroki ölçeğinden okundu. Ölçü, par, zorluk DENEME.
// 7'nin biçimi planın sorusu (belge 7. bölüm, "7: kıyı kayalığındaki delik nasıl olsun?"); Kemal cevaplamadı. Burada planın önerdiği (a)
// kuruldu (kısa yol ve uzun yol); Kemal (b) ya da (c) derse kaya dili ya da uzun yol çıkar. Ad yok.

// DENEME · 7 ve 10'un ölçüleri (krokilerden; Kemal onaylamadı).
export const DELIK_7_10 = {
  // 7 · Kara yanındaki kol (başlangıçtan kuzeydeki kenara) 9,06 m, en 0,9 m; seki 2 × 3,55 m; kaya dili 0,28 m eninde, ≈ 2,6 m.
  // Pist kayadan bir yatak: sekinin düzlüğünden 0,4 m yukarıda; aradaki girinti ve dış yanlar su (yalnız görünüş). Kenar yalnız kara
  // yanında, başlangıcın arkasında ve kuzeyde; öbür yanlar kenarsız, düşen top suya: dışarı (+1, son yerine).
  yedi: { en: 0.9, kol: 9.06, sekiEn: 2.0, sekiBoy: 3.55, dilEn: 0.28, yatak: 0.4, kopruKalinlik: 0.07 },
  // 10 · Geniş pist (2 m); düz bölüm ≈ 6,5 m, sonra 28,5° sağa kıvrım (5 m). İki kaya, aralarında 0,44 m kapı (18'in geçidi 0,42);
  // sağdaki kayanın yanında 0,56 m yan geçit, ardında kuru ot cebi (1,2 m). Kayalar 18'deki gibi 0,5 m yüksek, 0,9 m derin.
  on: { en: 2.0, kapi: 0.44, yanGecit: 0.56, sagKayaEn: 0.3, kayaZ: [-3.9, -3.0] as [number, number], kayaYukseklik: 0.5, otZ: [-5.2, -4.0] as [number, number], bukum: 28.5, kivrimBoy: 5.0 },
} as const;

// ---------- 7 · Kıyı kayalığı (zor, par 4; kısa yol mu uzun yol mu) ----------
// Başlangıç kara yanında; pist kıyı boyunca uzanır (sağı kara, kenarlı; solu girinti, kenarsız). Kolun ucunda sola dönen dar bir bant
// denize uzanan sekiye çıkar; delik sekinin üstünde. Uzun yol: kolun ucuna kadar gidip banttan sekiye dönmek (kuzeydeki kenar korur).
// Kısa yol: kolun ortasından girintinin ağzındaki dar tahta köprünün üstünden sekiye geçmek (iki yanı su; 9 Aralık 2026, Kemal: eskiden
// kaya dili). Zemin kaya, köprü tahta.
// Yerel eksen: başlangıç (0, 0, 0), kol -z (kıyı boyunca kuzey), sol -x (deniz). Yer: kıyı çizgisi, DUZLUKLER[2] (arazi.ts → KIYI_SEKISI).
function delik7(): TaslakDelik {
  const B = DELIK_7_10.yedi;
  const x0 = -B.en / 2;
  const x1 = B.en / 2;
  const z1 = 0.6;
  const zUst = z1 - B.kol; // kuzeydeki kenar
  const bantSon = zUst + B.en; // kuzeydeki bandın güney (su) kenarı
  const sekiSag = x0 - B.en - 1.1; // sekinin girintiye bakan (doğu) kenarı (krokide kolun batısından 2 m)
  const sekiSol = sekiSag - B.sekiEn;
  const sekiAlt = zUst + B.sekiBoy;
  const delik = { x: sekiSol + 0.87, y: 0, z: -6.92, yaricap: 0.054, derinlik: FIZIK.delikDerinlik }; // DENEME (krokideki yer)
  const kaya = zeminSurtunme('kaya');
  const ks = FENER_FIZIK.kayaZeminSekme;
  // Kaya yatağın görünen dibi: denizin dibine kadar iner (sudan çıkan kaya; altında boşluk görünmesin). Top oraya inmez (y < -0,25 dışarı).
  const dip = -B.yatak - 1.3;
  // Kısa yol (9 Aralık 2026, Kemal: "tahta köprü gibi olsun, böyle bir toprak şekli yok"): girintinin ağzında suyun üstünde dar tahta
  // köprü; kolun batı kenarından (z ≈ -3,5) sekinin güney kenarına, iki ucu kola ve sekiye biraz oturur. Yer, açı, en eskisiyle aynı.
  // Yanları kenarsız (krokide korkuluk yok); düşen top suya.
  const dilA: Nokta = [x0, -3.5];
  const dilB: Nokta = [sekiSag - 0.17, sekiAlt];
  const dilU: Nokta = [(dilB[0] - dilA[0]) / Math.hypot(dilB[0] - dilA[0], dilB[1] - dilA[1]), (dilB[1] - dilA[1]) / Math.hypot(dilB[0] - dilA[0], dilB[1] - dilA[1])];
  const kopruA = arti(dilA, dilU, -0.15);
  const kopruB = arti(dilB, dilU, 0.15);
  const dil = zeminli('tahta', serit(kopruA, kopruB, B.dilEn, -B.kopruKalinlik, 0, ks, kaya));
  const parcalar: Parca[] = [
    // Kara yanındaki kol, kuzeydeki bant ve seki (kaya yatak; deliğin olduğu parça delikli).
    { kutu: zeminli('kaya', kutu(x0, x1, zUst, z1, dip, 0, ks, kaya)), gorunus: 'kaya' },
    { kutu: zeminli('kaya', kutu(sekiSag, x0, zUst, bantSon, dip, 0, ks, kaya)), gorunus: 'kaya' },
    { kutu: zeminli('kaya', kutu(sekiSol, sekiSag, zUst, sekiAlt, dip, 0, ks, kaya, true)), gorunus: 'kaya' },
    { kutu: dil, gorunus: 'tahta' },
    // Köprünün iki ayağı (yalnız çizim): girintinin ortasında, köprünün altında sudan çıkan iki direk.
    ...[0.38, 0.68].flatMap((t): Parca[] => {
      const m = arti(kopruA, dilU, t * Math.hypot(kopruB[0] - kopruA[0], kopruB[1] - kopruA[1]));
      return [-1, 1].map((yan): Parca => {
        const p = arti(m, sagi(dilU), (yan * (B.dilEn - 0.06)) / 2);
        return { kutu: silindir(p[0], p[1], 0.035, dip, -B.kopruKalinlik, 0, 0), gorunus: 'tahta', yalnizCizim: true };
      });
    }),
    // Suyun kayaya değdiği yerde ince köpük (yalnız çizim): kolun deniz yanı, bant ve seki çevresi. Deniz y = 0 (yatağın 0,4 m altı).
    ...kopukSeritleri([
      [[x0, z1], [x0, bantSon]],
      [[x0, bantSon], [sekiSag, bantSon]],
      [[sekiSag, bantSon], [sekiSag, sekiAlt]],
      [[sekiSag, sekiAlt], [sekiSol, sekiAlt]],
      [[sekiSol, sekiAlt], [sekiSol, zUst]],
      [[sekiSol, zUst], [x0, zUst]],
    ], -B.yatak),
    // Kenarlar: kara yanı (doğu), başlangıcın arkası, kuzey (bant ve sekinin arkası).
    kenar([x1, z1], [x1, zUst], 0),
    kenar([x0, z1], [x1, z1], 0),
    kenar([sekiSol, zUst], [x1, zUst], 0),
  ];
  const dilCokgen: Nokta[] = [arti(kopruA, sagi(dilU), -B.dilEn / 2), arti(kopruA, sagi(dilU), B.dilEn / 2), arti(kopruB, sagi(dilU), B.dilEn / 2), arti(kopruB, sagi(dilU), -B.dilEn / 2)];
  const pistUstu = (x: number, z: number) =>
    (x >= x0 - R && x <= x1 && z >= zUst && z <= z1) ||
    (x >= sekiSag && x <= x0 && z >= zUst && z <= bantSon + R) ||
    (x >= sekiSol - R && x <= sekiSag + R && z >= zUst && z <= sekiAlt + R) ||
    icinde(dilCokgen, x, z);
  const dunya: Dunya = {
    kutular: parcalar.filter((p) => !p.yalnizCizim).map((p) => p.kutu),
    delik,
    topYaricap: R,
    // Pistten düşen top suya iner: pistin altına inince dışarı (6'daki gibi).
    icerde: (x, y, z) => y > -0.25 && x > sekiSol - 0.6 && x < x1 + 0.5 && z > zUst - 0.5 && z < z1 + 0.5,
    suda: (x) => x < x1, // kara yanı kenarlı; öbür yanlardan düşen top suya (suya düşme sesi, 9 Aralık 2026)
    pistte: (x, y, z) => y > -0.05 && pistUstu(x, z),
  };
  // 9 Aralık 2026: gerçek kıyıda (eskiden iç taraftaki bir düzlükteydi, deniz yoktu). Kolun deniz kenarı kıyı çizgisinin üstünde,
  // kol kıyı boyunca kuzeye; batısı (girinti, bant, seki) gerçek deniz. Pistin üstü denizden B.yatak yukarıda, arazinin sekisinden
  // 0,1 m yukarıda (arazi.ts → KIYI_SEKISI).
  const kiyi = kiyiYonu(DUZLUKLER[2].z);
  const aci = yoneAci(kiyi.kuzey[0], kiyi.kuzey[1]);
  const yer = yerlestir(2, x0, (zUst + z1) / 2, aci, B.yatak - DUZLUKLER[2].y!);
  return { no: 7, par: 4, zorluk: 'zor', dunya, parcalar, koseler: koseler(B.en, [x1, z1], [x1, zUst]), baslangic: [0, R, 0], ...yer, kamera: [1.8, 7.5, 7.5], bakis: [-1.5, 0, -2.6] };
}

// ---------- 10 · Avlunun dışındaki kayalar (orta, par 3; dar kapı) ----------
// Geniş toprak pist avlunun batı duvarının dışında kuzeye uzanır, üstte sağa kıvrılır; delik sonda. Yolun ortasında iki kaya, aralarında
// dar bir kapı: kapıdan geçen top kıvrıma düz gider. Sağdaki kayanın yanındaki yan geçit geniş ama ardındaki kuru ot cebi topu
// yavaşlatır. 18'deki geçidin sabit eşi (finali önceden öğretir). Eğim yok.
// Yerel eksen: başlangıç (0, 0, 0), pist -z (kuzey, biraz batı), sağ +x (duvara doğru).
function delik10(): TaslakDelik {
  const B = DELIK_7_10.on;
  const x0 = -B.en / 2;
  const x1 = B.en / 2;
  const z1 = 0.64;
  const S: Nokta = [0, -5.91]; // kıvrımın başı (eksen)
  const u = yon(B.bukum);
  const r = sagi(u);
  const E = arti(S, u, B.kivrimBoy); // yeşilin ucu (eksen)
  // Düz bölümün kenarları kıvrımın kenarlarıyla nerede birleşir (köşede aralık kalmasın).
  const solKose = bukumKosesi(S, u, x0, -B.en / 2);
  const sagKose = bukumKosesi(S, u, x1, B.en / 2);
  const solSon = arti(E, r, -B.en / 2);
  const sagSon = arti(E, r, B.en / 2);
  const kayaSagDis = x1 - B.yanGecit; // sağdaki kayanın yan geçide bakan yüzü
  const kayaSagIc = kayaSagDis - B.sagKayaEn;
  const kapiSol = kayaSagIc - B.kapi;
  const [kz0, kz1] = B.kayaZ;
  const [oz0, oz1] = B.otZ;
  const dc = arti(S, u, 3.93);
  const delik = { x: dc[0], y: 0, z: dc[1], yaricap: 0.054, derinlik: FIZIK.delikDerinlik }; // DENEME (krokideki yer)
  const toprak = zeminSurtunme('patikaToprak');
  const ot = zeminSurtunme('kuruOt');
  const ts = FENER_FIZIK.toprakZeminSekme;
  const kayaSekme = FENER_FIZIK.kayaZeminSekme + 0.2; // 18'in kayaları gibi
  const parcalar: Parca[] = [
    { kutu: zeminli('patikaToprak', kutu(x0, x1, oz1, z1, -0.3, 0, ts, toprak)), gorunus: 'toprak' },
    { kutu: zeminli('patikaToprak', kutu(x0, kayaSagDis, oz0, oz1, -0.3, 0, ts, toprak)), gorunus: 'toprak' },
    { kutu: zeminli('kuruOt', kutu(kayaSagDis, x1, oz0, oz1, -0.3, 0, ts, ot)), gorunus: 'kuruOt' },
    { kutu: zeminli('patikaToprak', kutu(x0, x1, solKose[1], oz0, -0.3, 0, ts, toprak)), gorunus: 'toprak' },
    { kutu: zeminli('patikaToprak', serit(arti(S, u, -0.3), E, B.en, -0.3, 0, ts, toprak, true)), gorunus: 'toprak' },
    // İki kaya: soldaki kenara dayalı, sağdaki ortada; arada kapı.
    { kutu: kutu(x0, kapiSol, kz0, kz1, 0, B.kayaYukseklik, kayaSekme, FIZIK.duvarSurtunme), gorunus: 'kayaEngel' },
    { kutu: kutu(kayaSagIc, kayaSagDis, kz0, kz1, 0, B.kayaYukseklik, kayaSekme, FIZIK.duvarSurtunme), gorunus: 'kayaEngel' },
    kenar([x0, z1], [x1, z1], 0),
    kenar([x0, z1], solKose, 0),
    kenar([x1, z1], sagKose, 0),
    kenar(solKose, solSon, 0),
    kenar(sagKose, sagSon, 0),
    kenar(solSon, sagSon, 0),
  ];
  const cokgen: Nokta[] = [[x0, z1], [x1, z1], sagKose, sagSon, solSon, solKose];
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.6 && x > x0 - 0.6 && x < sagSon[0] + 0.6 && z > solSon[1] - 0.6 && z < z1 + 0.6,
    pistte: (x, y, z) => y > -0.05 && icinde(cokgen, x, z),
  };
  // Avlunun batı duvarının (dış yüzü kulenin ekseninden 11,03 m batıda, modelden) dışında, duvardan 2,5–3,6 m açıkta; güneyden kuzeye.
  // Modelin duvar dibindeki kayaları (x > -12,5) pistle duvarın arasında kalır.
  const aci = yoneAci(-0.325, -1);
  return { no: 10, par: 3, zorluk: 'orta', dunya, parcalar, koseler: [...koseler(B.en, [x0, z1], [x1, z1], solSon, sagSon), ...bukum(B.bukum, solKose, sagKose)], baslangic: [0, R, 0], konum: [-14.7, ARAZI.fenerY + 0.04, 9.4], aci, kamera: [-1.0, 6.4, 6.4], bakis: [0.4, 0, -3.6] };
}

// ---------- Adım 6 (8 Aralık gece): 13 (Oyun Tasarımcısı'nın planı, docs/plan/fener-turu-plani.md) ----------
// Krokideki biçim (docs/galeri/fener-plan/delik-13.svg); ölçüler kroki ölçeğinden (60 piksel = 1 m) okundu. Ölçü, par, zorluk DENEME. Ad yok.

// DENEME · 13'ün ölçüleri (krokiden; Kemal onaylamadı).
export const DELIK_13 = {
  // Pist 1,2 m eninde: düz bölüm (başlangıçtan kıvrıma) ≈ 4,5 m, sonra 15° sola kıvrım (4,6 m). Yola bakan (sağ) yanı baştan sona
  // kenarsız; kenar yalnız başlangıcın arkasında, sol yanda ve uçta. İki çalı (6'daki maki gibi, yarıçap 0,27 m, 0,55 m yüksek)
  // sol kenara yakın: biri düz bölümde, biri kıvrımda; topu açık yana sıkıştırır. Delik açık kenardan ≈ 0,4 m.
  en: 1.2,
  kivrimZ: -3.9, // kıvrımın başı (eksen; başlangıç 0, arka kenar 0,6)
  bukum: -15, // sola
  kivrimBoy: 4.6,
  calilar: [[-0.27, -1.92], [-0.93, -6.08]] as [number, number][],
  caliYaricap: 0.27,
  caliBoy: 0.55,
  delik: [-0.77, -7.58] as [number, number],
} as const;

// ---------- 13 · Avlunun yola bakan yanı (orta, par 3; açık kenar ve çalılar) ----------
// Toprak pist avlunun doğusunda, Sahil Yolu'na bakan açık düzlükte kuzeye uzanır, üstte hafif sola kıvrılır; delik sonda. Yola bakan
// (doğu) yanı kenarsız: pistten çıkan top avluya düşer, dışarı (+1, son yerine). Sol yanda kiremit kenar; pistin içinde sol kenara
// yakın iki çalı topu açık yana doğru sıkıştırır. Eğim yok.
// Yerel eksen: başlangıç (0, 0, 0), pist -z (kuzey), sağ +x (doğu, yola doğru). Dünyada çevrilmez (açı 0).
function delik13(): TaslakDelik {
  const B = DELIK_13;
  const x0 = -B.en / 2;
  const x1 = B.en / 2;
  const z1 = 0.6;
  const S: Nokta = [0, B.kivrimZ];
  const u = yon(B.bukum);
  const r = sagi(u);
  const E = arti(S, u, B.kivrimBoy); // yeşilin ucu (eksen)
  // Düz bölümün kenarları kıvrımın kenarlarıyla nerede birleşir (köşede aralık kalmasın; 10'daki gibi).
  const solKose = bukumKosesi(S, u, x0, -B.en / 2);
  const sagKose = bukumKosesi(S, u, x1, B.en / 2);
  const solSon = arti(E, r, -B.en / 2);
  const sagSon = arti(E, r, B.en / 2);
  const delik = { x: B.delik[0], y: 0, z: B.delik[1], yaricap: 0.054, derinlik: FIZIK.delikDerinlik }; // DENEME (krokideki yer)
  const toprak = zeminSurtunme('patikaToprak');
  const ts = FENER_FIZIK.toprakZeminSekme;
  const parcalar: Parca[] = [
    { kutu: zeminli('patikaToprak', kutu(x0, x1, Math.min(solKose[1], sagKose[1]), z1, -0.3, 0, ts, toprak)), gorunus: 'toprak' },
    { kutu: zeminli('patikaToprak', serit(arti(S, u, -0.3), E, B.en, -0.3, 0, ts, toprak, true)), gorunus: 'toprak' },
    // İki çalı (maki öbeği gibi): top dibinden yumuşak seker.
    ...B.calilar.map(([cx, cz]): Parca => ({ kutu: silindir(cx, cz, B.caliYaricap, 0, B.caliBoy, FENER_FIZIK.makiSekme, 0.3), gorunus: 'maki' })),
    // Kenarlar: başlangıcın arkası, sol yan (iki parça) ve uç. Sağ (yola bakan) yan kenarsız.
    kenar([x0, z1], [x1, z1], 0),
    kenar([x0, z1], solKose, 0),
    kenar(solKose, solSon, 0),
    kenar(solSon, sagSon, 0),
  ];
  const cokgen: Nokta[] = [[x0, z1], [x1, z1], sagKose, sagSon, solSon, solKose];
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    // Açık yandan çıkan top pistin kenarından avluya düşer: pistin altına inince dışarı (6'daki gibi; dışarı sınırı pistin hemen yanı).
    icerde: (x, y, z) => y > -0.12 && x > solSon[0] - 0.6 && x < x1 + 0.6 && z > solSon[1] - 0.6 && z < z1 + 0.6,
    pistte: (x, y, z) => y > -0.05 && icinde(cokgen, x, z),
  };
  // Avlunun doğusunda (duvarlar modelde kulenin ekseninden 7 m doğuda biter, doğu yanı açık): modelin çalı öbekleri (x ≈ 9,4–11,7)
  // pistin solunda kalır, pist onların doğusunda. Başlangıç kulenin ekseninden 13 m doğu, 3,6 m güney; kuzeye.
  return { no: 13, par: 3, zorluk: 'orta', dunya, parcalar, koseler: [...koseler(B.en, [x0, z1], solSon), ...bukum(-B.bukum, solKose)], baslangic: [0, R, 0], konum: [13.0, ARAZI.fenerY + 0.04, 3.6], aci: 0, kamera: [0.6, 7.4, 6.8], bakis: [-0.3, 0, -3.2] };
}

// ---------- Adım 7 (9 Aralık): 11 (Oyun Tasarımcısı'nın planı, docs/plan/fener-turu-plani.md) ----------
// Krokideki biçim (docs/galeri/fener-plan/delik-11.svg; 80 piksel = 1 m). Kulenin dibindeki taş kaide modelde krokidekinden geniş ve
// sekizgen (krokide 2,85 m yarıçaplı daire; modelde köşeleri 3,4 m'de, yüzleri 3,14 m'de, 1,2 m yüksek, köşeler ±22,5°, ±67,5°, ±112,5°…).
// Pistin iç kenarı modelin kaidesi: kavis yerine üç düz yüz ve iki köşe. Ölçü, eğim, par, zorluk DENEME. Ad yok.

// DENEME · 11'in ölçüleri (krokiden ve modelden; Kemal onaylamadı).
export const DELIK_11 = {
  // Açılar derece, kulenin ekseninde x'ten (doğu) z'ye (güney); pist azalan açıyla kuzeye doğru dolanır. Kapı 0°'de (1'in pisti
  // kapının önünden doğuya gider), bekçi evinin doğu duvarı ≈ -110°'de; pist ikisinin arasında, kulenin kuzeydoğu yanında.
  kaide: 3.4, // modelin sekizgen taş kaidesinin köşesi (yerde): pistin iç kenarı, top yüzlerinden seker
  disYaricap: 4.7, // kaidenin köşesi + 1,3 m (krokideki en; yüzlerin ortasında en 1,56 m)
  bas: -12, // başlangıcın arkasındaki kenar
  son: -104, // ucun kenarı (92°; krokide ≈ 100°, ev yüzünden kısaldı)
  dilim: 4, // eğik döşemenin parçası (derece)
  egim: 0.04, // yan eğim: dışa doğru %4 (1,3 m'de 5,2 cm); top duvardan uzaklaşmak ister, durunca yerinde kalır (0,04 × 9,81 < 0,65)
  baslangic: [-18, 4.05] as [number, number], // [açı, yarıçap]: krokideki B (pistin ortası)
  delik: [-94, 3.49] as [number, number], // kulenin ardında, kaidenin yüzünden 0,34 m (krokideki gibi duvara yakın); başlangıçtan görünmez
} as const;

// ---------- 11 · Kulenin çevresi (zor, par 4; yan eğim ve kavisli duvardan sekme) ----------
// Toprak pist kulenin dibini kuzeydoğu yanda dolanır; iç kenarı kulenin sekizgen taş kaidesi (modelde çizili; fizikte görünmez duvar), dış kenarı
// kiremit kenar. Pist dışa doğru hafif eğik: top kuleden uzaklaşmak ister. Delik kulenin ardında, duvara yakın; başlangıçtan görünmez.
// Top kaideden sekerek ya da eğime karşı vurularak gider. Yerel eksen = kulenin ekseni (avlunun zemini), dünyada çevrilmez (açı 0).
function egikDilim(a0: number, a1: number, r0: number, r1: number, yDis: number, egim: number, sekme: number, surtunme: number, delikli = false): Kutu {
  // Kulenin çevresinde a0–a1 arasındaki dilimi kaplayan kutu; üstü yarıçap yönünde eğik (dışa doğru alçalır), dış kenarda yDis.
  // Kutunun yerel x'i dilimin teğeti, yerel z'si dışa doğru yarıçap (16'daki dilim() 90° çevrilmiş hâli).
  const yarim = derece(Math.abs(a1 - a0)) / 2;
  const am = derece((a0 + a1) / 2);
  const ic = r0 * Math.cos(yarim);
  const hz = (r1 - ic) / 2;
  const hx = r1 * Math.sin(yarim) + 0.004; // komşuyla 4 mm bindirme (16'daki gibi)
  const rc = (ic + r1) / 2;
  const yOrta = yDis + egim * (r1 - rc);
  return { cx: rc * Math.cos(am), cz: rc * Math.sin(am), hx, hz, cos: Math.sin(am), sin: -Math.cos(am), y0: yOrta - 0.3, y1: yOrta, sekme, surtunme, delikli, kap: Math.hypot(hx, hz), egim: -egim };
}
const kutupta = (aci: number, r: number): Nokta => [r * Math.cos(derece(aci)), r * Math.sin(derece(aci))];

function delik11(): TaslakDelik {
  const B = DELIK_11;
  const r0 = B.kaide * Math.cos(Math.PI / 8) - 0.1; // döşeme kaidenin yüzlerinin altına girer (köşelerde de aralık kalmasın)
  const r1 = B.disYaricap;
  const yuzey = (r: number) => B.egim * (r1 - r); // pistin yüzü (dış kenar 0)
  const toprak = zeminSurtunme('patikaToprak');
  const ts = FENER_FIZIK.toprakZeminSekme;
  const [dx, dz] = kutupta(B.delik[0], B.delik[1]);
  const delik = { x: dx, y: yuzey(B.delik[1]), z: dz, yaricap: 0.054, derinlik: FIZIK.delikDerinlik };
  const parcalar: Parca[] = [];
  // Eğik döşeme: dilim dilim (delik bir dilimin ortasında).
  for (let a = B.bas; a > B.son + 1e-6; a -= B.dilim) {
    const b = a - B.dilim;
    const delikBurada = B.delik[0] < a && B.delik[0] > b;
    parcalar.push({ kutu: zeminli('patikaToprak', egikDilim(b, a, r0, r1, 0, B.egim, ts, toprak, delikBurada)), gorunus: 'toprak' });
  }
  // Kulenin sekizgen kaidesi: top yüzlerinden seker (modelde çizili). Pistin önündeki üç yüz (köşeler 22,5°, -22,5°, -67,5°, -112,5°);
  // 0,2 m kalın duvarın dış yüzü kaidenin yüzünde; uçları köşeden taşmasın diye duvar kalınlığın yarısı kadar kısa.
  const kalin = 0.2;
  const rv = (B.kaide * Math.cos(Math.PI / 8) - kalin / 2) / Math.cos(Math.PI / 8);
  for (const a of [22.5, -22.5, -67.5]) {
    const p = kutupta(a, rv);
    const q = kutupta(a - 45, rv);
    const boy = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const u: Nokta = [(q[0] - p[0]) / boy, (q[1] - p[1]) / boy];
    parcalar.push({ kutu: duvar(arti(p, u, kalin / 2), arti(q, u, -kalin / 2), -0.3, 1.2, kalin, FIZIK.bordurSekme, FIZIK.duvarSurtunme), gorunus: 'gizli' });
  }
  // Dış kenar: yay boyunca kısa parçalar (kenarın iç yüzü dış yarıçapta).
  const rk = r1 + BE / 2;
  for (let a = B.bas; a > B.son + 1e-6; a -= B.dilim) {
    parcalar.push(kenar(kutupta(a, rk), kutupta(a - B.dilim, rk), 0));
  }
  // Baş ve uç kenarları: kaideden dış kenara, eğimle birlikte yükselir (tek parça, iç ucun yüksekliğinde).
  for (const a of [B.bas, B.son]) {
    // Kaidenin yüzü bu açıda kuleden ne kadar uzakta (en yakın yüzün ortası 45°'nin katı).
    const yuz = (B.kaide * Math.cos(Math.PI / 8)) / Math.cos(derece(a - Math.round(a / 45) * 45));
    parcalar.push({ kutu: duvar(kutupta(a, yuz - 0.05), kutupta(a, rk), 0, yuzey(yuz) + BY, BE, FIZIK.bordurSekme, FIZIK.duvarSurtunme), gorunus: 'bordur', kenarY: [yuzey(yuz), 0] });
  }
  const acida = (x: number, z: number) => {
    const a = (Math.atan2(z, x) * 180) / Math.PI;
    return a <= B.bas + 3 && a >= B.son - 3;
  };
  const dunya: Dunya = {
    kutular: parcalar.map((p) => p.kutu),
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.3 && Math.hypot(x, z) < r1 + 0.6 && acida(x, z),
    pistte: (x, y, z) => y > -0.05 && Math.hypot(x, z) <= r1 + R && acida(x, z),
  };
  const [bx, bz] = kutupta(B.baslangic[0], B.baslangic[1]);
  const by = yuzey(B.baslangic[1]) + R;
  // Kamera kulenin dışında, topun biraz gerisinde (16'daki kule kamerası): top kuleyi dolanırken kamera da onunla döner, kulenin ya da
  // evin içine girmez. Başta başlangıcın arkasında (doğu-güneydoğu), pistin kıvrıldığı yana bakar; delik kulenin ardında kalır.
  const kk = { uzaklik: 8.6, yukari: 5.2, onde: 0.5 };
  const ka = derece(B.baslangic[0]) + kk.onde;
  return {
    no: 11,
    par: 4,
    zorluk: 'zor',
    dunya,
    parcalar, koseler: [{ k: kutupta(B.bas, rk), t: 0.3 }, { k: kutupta(B.son, rk), t: 0.3 }],
    baslangic: [bx, by, bz],
    konum: [0, ARAZI.fenerY + 0.04, 0],
    aci: 0,
    kuleKamerasi: kk,
    kamera: [kk.uzaklik * Math.cos(ka), by + kk.yukari, kk.uzaklik * Math.sin(ka)],
    bakis: [bx, by - 0.6, bz],
  };
}

// ---------- Adım 8 (9 Aralık): 15 (Oyun Tasarımcısı'nın planı, docs/plan/fener-turu-plani.md) ----------
// Krokideki biçim (docs/galeri/fener-plan/delik-15.svg; 110 piksel = 1 m; krokinin kuzeyi yukarıdan 20° sola, açılar buraya +20° ile geçti).
// Fener odası modelden ölçüldü: odanın döşemesi camın altındaki kırmızı duvarın üstü (kulenin dibinden 18,2 m; galeri 17,3 m); camlı duvar
// 16 köşeli, köşeleri eksenden 1,75 m (yüzlerin ortası 1,716 m), 18,2–20,6 m; lamba 18,4–20 m'de, tabanı 0,70 m yarıçaplı. Modelde lambanın
// kaidesi yok: lamba döşemeden 0,2 m yukarıda durur. Kaide çizilmedi; lambanın altında yalnız kolun alçak göbeği var (minigolf parçası).
// Ölçü, par, zorluk ve kolun dönüşü DENEME. Ad yok.

// DENEME · 15'in ölçüleri (krokiden ve modelden; Kemal onaylamadı).
export const DELIK_15 = {
  dosemeY: 18.2, // odanın döşemesi (kulenin dibinden; modelde kırmızı duvarın üstü)
  camKose: 1.75, // camın köşeleri (16 köşe, ilki 11,25°'de; modelden)
  camKalinlik: 0.1,
  // DENEME · Fizikte camın köşelerindeki pah: köşeden her iki cama bu kadar (m). Görünüş değişmez (11 Aralık 2026; titreme).
  camPah: 0.06,
  // Kolun göbeği: lambanın tam altında (krokide "lamba", 0,55 m), lambanın altından geçmeyecek kadar alçak (lamba 0,2 m yukarıda).
  gobek: 0.55,
  gobekYukseklik: 0.15,
  // Kol: göbekten 1,6 m'ye (krokideki gibi); ucuyla cam arasında ≈ 0,12 m (topun çapının ≈ 2,7 katı) kalır, top orada sıkışmaz.
  kolDis: 1.6,
  kolKalinlik: 0.07,
  kolYukseklik: 0.12,
  // Kısa yolu kapatan kenar (krokideki kiremit çizgi): göbekten cama, 155°'de.
  kenarAci: 155,
  // Açılar derece, kulenin ekseninde x'ten (doğu) z'ye (güney). Top açı artan yönde (üç çeyrek) dolanır: başlangıç 200°'de, delik 100°'de (460°).
  baslangic: [200, 1.2] as [number, number], // [açı, yarıçap]: krokideki B
  delik: [100, 1.2] as [number, number],
  // Kolun gidip geldiği yay: 240°'den 420°'ye (60°) ve geri; başlangıca ve deliğe 40° kala durur (orada topu sıkıştırmaz).
  // Planın sorusu 1'in önerilen cevabı (a): fenerin ışığıyla aynı turda (8 sn); kol ışığın bir turunda bir kez gidip gelir, ileri giderken
  // yayın ortasında ışıkla aynı yöne bakar. Tam tur dönemez: kısa yolu kapatan kenara çarpar.
  kolYay: [240, 420] as [number, number],
} as const;

// ---------- 15 · Fenerin içi: fener odası (orta, par 3; dönen kol, turun ilk hareketlisi) ----------
// Halka pist lambanın altındaki göbeğin çevresinde; dış kenarı camlı duvar (top camdan seker). Başlangıçla deliğin arasındaki kısa yol bir
// kenarla kapalı; top halkayı uzun yoldan (üç çeyrek) dolanır. Göbekten çıkan kol halkanın üst yarısını süpürür: fenerin ışığıyla birlikte
// ileri gider, sonra geri döner. Oyuncu kol geçince vurur (ya da kolun ucuyla camın arasındaki dar aralıktan geçirir). Eğim yok.
// Yerel eksen = kulenin ekseni (odanın döşemesi y = 0), dünyada çevrilmez (açı 0).
function delik15(): TaslakDelik {
  const B = DELIK_15;
  const tas = zeminSurtunme('tas');
  const sk = FIZIK.betonZeminSekme;
  const [dx, dz] = kutupta(B.delik[0], B.delik[1]);
  const delik = { x: dx, y: 0, z: dz, yaricap: 0.054, derinlik: FIZIK.delikDerinlik };
  const parcalar: Parca[] = [
    // Döşeme: fizikte kare (camın dışı zaten kapalı). Çizimde camın içini dolduran yuvarlak taş pist: modelde camlı oda içi dolu bir
    // blok, tabanı kırmızı duvarın üstüyle aynı yükseklikte; pist 3 mm üstünde çizilir (iki yüz üst üste titremesin).
    { kutu: zeminli('tas', kutu(-1.9, 1.9, -1.9, 1.9, -0.3, 0, sk, tas, true)), gorunus: 'gizli' },
    { kutu: zeminli('tas', silindir(0, 0, B.camKose, -0.05, 0.003, sk, tas)), gorunus: 'tas', yalnizCizim: true },
    // Kolun göbeği (minigolf parçası; lambanın altında).
    { kutu: silindir(0, 0, B.gobek, 0, B.gobekYukseklik, FIZIK.direkSekme, FIZIK.duvarSurtunme), gorunus: 'gizli' },
  ];
  // Camlı duvar: 16 düz cam, iç yüzü camda (modelde çizili; fizikte görünmez duvar). Her köşede kısa bir pah (11 Aralık 2026): camlar
  // köşede 22,5° döner; bu, kaymanın sığ değme sınırından (FIZIK.kaymaOrani, ≈ 14°) büyük olduğu için cam boyunca giden top her köşede
  // yeniden sekiyordu (titreme ölçümünde 10 / 1584 atış; kısa yolu kapatan kenarın köşesinde art arda). Pah köşeyi iki 11,25°'lik
  // dönüşe böler, top cam boyunca kayar. Köşeden her iki cama camPah kadar; köşe en çok ≈ 1 cm içeri alınır (modeldeki cam aynı).
  const n = 16;
  const pah = B.camPah;
  const kose = (i: number): Nokta => kutupta(11.25 + 22.5 * i, B.camKose);
  const camParca = (a: Nokta, b: Nokta, aci: number) => {
    // İç yüzü a → b çizgisinde: duvarın ekseni yarım kalınlık dışarıda (aci yönünde).
    const ox = (Math.cos(derece(aci)) * B.camKalinlik) / 2;
    const oz = (Math.sin(derece(aci)) * B.camKalinlik) / 2;
    parcalar.push({ kutu: duvar([a[0] + ox, a[1] + oz], [b[0] + ox, b[1] + oz], -0.3, 2.4, B.camKalinlik, FENER_FIZIK.camSekme, FIZIK.duvarSurtunme), gorunus: 'gizli' });
  };
  const uzat = (a: Nokta, b: Nokta, m: number): Nokta => {
    const boy = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [a[0] + ((b[0] - a[0]) * m) / boy, a[1] + ((b[1] - a[1]) * m) / boy];
  };
  for (let i = 0; i < n; i++) {
    const [a, b, c] = [kose(i), kose(i + 1), kose(i + 2)];
    camParca(uzat(a, b, pah), uzat(b, a, pah), 22.5 * (i + 1)); // cam
    camParca(uzat(b, a, pah), uzat(b, c, pah), 11.25 + 22.5 * (i + 1)); // köşedeki pah
  }
  // Kısa yolu kapatan kiremit kenar: göbeğin içinden camın içine.
  parcalar.push(kenar(kutupta(B.kenarAci, B.gobek - 0.05), kutupta(B.kenarAci, B.camKose), 0));
  // Dönen kol: göbeğin ekseninde döner; kutusu kolun kendisi (x ekseni koldan dışa).
  const ic = B.gobek - 0.05;
  const L = B.kolDis - ic;
  const kolKutu: Kutu = { cx: 0, cz: 0, hx: L / 2, hz: B.kolKalinlik / 2, cos: 1, sin: 0, y0: 0, y1: B.kolYukseklik, sekme: FIZIK.esyaSekme, surtunme: FIZIK.duvarSurtunme, kap: Math.hypot(L / 2, B.kolKalinlik / 2), hiz: { vx: 0, vz: 0, w: 0, ox: 0, oz: 0 } };
  const durum: KolDurumu = { aci: 0, ic, dis: B.kolDis, kalinlik: B.kolKalinlik, yukseklik: B.kolYukseklik, gobek: B.gobek, gobekYukseklik: B.gobekYukseklik };
  // Kolun saati ışığınki: ileri giderken yayın ortasında (330°) ışıkla aynı yöne bakar. Işığın açısı zamanla 45°/sn artar (8 sn'de bir tur).
  const [y0, y1] = B.kolYay;
  const ortaAci = derece((y0 + y1) / 2);
  const isikHizi = (2 * Math.PI) / ISIK_TURU;
  const fark = (((ortaAci - isikAcisi(0)) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  const t0 = fark / isikHizi - ISIK_TURU / 4; // ileri gidişin başladığı an (ileri gidiş yarım tur sürer)
  const yumusak = (f: number) => f * f * (3 - 2 * f);
  const kolAcisi = (zaman: number) => {
    const p = ((((zaman - t0) % ISIK_TURU) + ISIK_TURU) % ISIK_TURU) / (ISIK_TURU / 2);
    const f = p < 1 ? yumusak(p) : 1 - yumusak(p - 1);
    return derece(y0 + (y1 - y0) * f);
  };
  const hareketli: Hareketli = {
    zaman: 0,
    kutular: [kolKutu],
    kur: (zaman) => {
      const a = kolAcisi(zaman);
      const e = 1e-3;
      const c = Math.cos(a);
      const s = Math.sin(a);
      kolKutu.cx = (c * (ic + B.kolDis)) / 2;
      kolKutu.cz = (s * (ic + B.kolDis)) / 2;
      kolKutu.cos = c;
      kolKutu.sin = s;
      kolKutu.hiz!.w = (kolAcisi(zaman + e) - kolAcisi(zaman - e)) / (2 * e);
      durum.aci = a;
    },
  };
  hareketli.kur(0);
  const r = (x: number, z: number) => Math.hypot(x, z);
  const dunya: Dunya = {
    kutular: [...parcalar.filter((p) => !p.yalnizCizim).map((p) => p.kutu), kolKutu],
    delik,
    topYaricap: R,
    icerde: (x, y, z) => y > -0.3 && r(x, z) < B.camKose + 0.1,
    // Kolun göbeği pist değil: üstüne sıçrayıp lambanın altında duran top dışarı sayılır (hata düzeltmesi, 24 Aralık 2026).
    pistte: (x, y, z) => y > -0.05 && r(x, z) < B.camKose && !(r(x, z) < B.gobek && y > B.gobekYukseklik),
    hareketli,
  };
  const [bx, bz] = kutupta(B.baslangic[0], B.baslangic[1]);
  // Kamera camın dışında, galerinin korkuluğunun üstünde; top lambayı dolanırken onunla döner (kulenin kamerası, 16 ve 11'deki gibi).
  // Oynanırken fener odasının kameraya bakan yarısı döşemenin üstünde kesilir (16'daki kesit gibi; FenerOnizleme.tsx).
  const kk = { uzaklik: 6.0, yukari: 6.0, onde: -0.3, merkeze: 0.5 };
  const ka = derece(B.baslangic[0]) + kk.onde;
  return {
    no: 15,
    par: 3,
    zorluk: 'orta',
    dunya,
    parcalar,
    baslangic: [bx, R, bz],
    konum: [0, ARAZI.fenerY + B.dosemeY, 0],
    aci: 0,
    icMekan: true,
    kuleKamerasi: kk,
    kamera: [kk.uzaklik * Math.cos(ka), R + kk.yukari, kk.uzaklik * Math.sin(ka)],
    bakis: [bx * (1 - kk.merkeze), R - 0.6, bz * (1 - kk.merkeze)],
    kol: durum,
  };
}

// ---------- Adım 9 (9 Aralık): 17 (Oyun Tasarımcısı'nın planı, docs/plan/fener-turu-plani.md) ----------
// Krokideki biçim (docs/galeri/fener-plan/delik-17.svg); ölçüler kroki ölçeğinden (50 piksel = 1 m) okundu. Ölçü, eğim, par, zorluk DENEME. Ad yok.

// DENEME · 17'nin ölçüleri (krokiden; Kemal onaylamadı).
export const DELIK_17 = {
  // Sırtın yarı genişliği üç yerde (krokide başlangıç ucu 1,4 m, ortası 0,92 m, delik ucu 1,52 m); arası düz çizgiyle daralır, açılır.
  // z: yerel (başlangıç 0, pist -z); başlangıç ucu +0,7 m'de, en dar yer -5,3 m'de, delik ucu -10,1 m'de.
  kenarZ: [0.7, -5.3, -10.1] as [number, number, number],
  yariEn: [0.7, 0.46, 0.76] as [number, number, number],
  // Yokuş: 8'deki oran (%10); başlangıcın düzlüğünden sonra 7 m'de 0,7 m çıkar, üstte düzlük (delik orada).
  yokusBas: -0.3,
  yokusSon: -7.3,
  ust: 0.7,
  // Kuru ot şeridi: sol (yerel -x) kenarda, yokuşun üstünde; sırtın kenarından pistin ortasına 0,2 m kalana kadar.
  otZ: [-4.1, -2.5] as [number, number],
  otIcX: -0.2,
  delik: [0, -9.3] as [number, number], // krokideki yer: delik ucundan 0,8 m
  // Sırt topraktan bir yatak: arazinin düzlüğünden 0,45 m yüksek (iki yanından düşen top dışarı; 7'deki kaya yatak gibi).
  yatak: 0.45,
  parca: 0.5, // eni değişen pist bu boyda dilimlere bölünür (her dilim kendi ortalama eninde; kenarda en çok 1 cm basamak)
} as const;

// ---------- 17 · Burnun sırtı (zor, par 4; iki yanı açık dar sırt, yokuş yukarı) ----------
// Sahil Yolu'nu geçen patikanın üstünde, tepeye doğru dar bir toprak sırt: iki yanı kenarsız, sırttan düşen top dışarı (+1, son yerine).
// Başlangıç düzlüğünden sonra yokuş (güç yetmezse top geri yuvarlanır, başlangıcın arka kenarında durur; 8'deki gibi), ortası en dar; yokuşun
// sol kenarında kısa bir kuru ot şeridi kenardan düşmeden önce topu yavaşlatır. Üstte düzlük, delik orada. Kenar yalnız baş ve sonda.
// Yerel eksen: başlangıç (0, 0, 0), pist -z (doğu-kuzeydoğu, tepeye doğru), sol -x (kuzey). Yer: patikanın 40/-13 çevresi, DUZLUKLER[8].
function delik17(): TaslakDelik {
  const B = DELIK_17;
  const [zA, zM, zU] = B.kenarZ;
  const [hA, hM, hU] = B.yariEn;
  const ts = FENER_FIZIK.toprakZeminSekme;
  const alt = -B.yatak - 0.05;
  // Bu z'de sırtın yarı genişliği ve pistin yüksekliği.
  const yariEn = (z: number) => (z >= zM ? hM + ((hA - hM) * (z - zM)) / (zA - zM) : hM + ((hU - hM) * (z - zM)) / (zU - zM));
  const yuk = (z: number) => (z >= B.yokusBas ? 0 : z <= B.yokusSon ? B.ust : (B.ust * (B.yokusBas - z)) / (B.yokusBas - B.yokusSon));
  // Dilim sınırları: yokuşun başı ve sonu, kuru otun iki ucu ve en dar yer her zaman sınır; arası en çok B.parca.
  const sabit = [zA, B.yokusBas, B.otZ[1], B.otZ[0], zM, B.yokusSon, zU];
  const sinir: number[] = [];
  for (let i = 0; i < sabit.length - 1; i++) {
    const n = Math.max(1, Math.ceil((sabit[i] - sabit[i + 1]) / B.parca - 1e-9));
    for (let k = 0; k < n; k++) sinir.push(sabit[i] + ((sabit[i + 1] - sabit[i]) * k) / n);
  }
  sinir.push(zU);
  const delik = { x: B.delik[0], y: B.ust, z: B.delik[1], yaricap: 0.054, derinlik: FIZIK.delikDerinlik };
  const parcalar: Parca[] = [];
  for (let i = 0; i < sinir.length - 1; i++) {
    const z1 = sinir[i];
    const z0 = sinir[i + 1];
    const h = (yariEn(z0) + yariEn(z1)) / 2;
    const y1 = yuk(z1);
    const y0 = yuk(z0);
    const egik = y0 !== y1;
    const otta = z0 >= B.otZ[0] - 1e-9 && z1 <= B.otZ[1] + 1e-9;
    const delikli = z0 <= B.delik[1] && z1 >= B.delik[1];
    const parca = (xa: number, xb: number, zemin: Zemin, gorunus: Gorunus): Parca => ({
      kutu: zeminli(zemin, egik ? rampa(xa, xb, z0, z1, y0, y1, 0.3, ts, zeminSurtunme(zemin)) : kutu(xa, xb, z0, z1, alt, y0, ts, zeminSurtunme(zemin), delikli)),
      gorunus,
    });
    if (otta) parcalar.push(parca(-h, B.otIcX, 'kuruOt', 'kuruOt'), parca(B.otIcX, h, 'patikaToprak', 'toprak'));
    else parcalar.push(parca(-h, h, 'patikaToprak', 'toprak'));
    // Yokuşun altı toprak dolgu (yalnız çizim; yandan bakınca sırt havada durmasın).
    if (egik) parcalar.push({ kutu: kutu(-h + 0.01, h - 0.01, z0, z1, alt, Math.min(y0, y1) - 0.03, 0, 0), gorunus: 'toprak', yalnizCizim: true });
  }
  parcalar.push(kenar([-hA, zA], [hA, zA], 0), kenar([-hU, zU], [hU, zU], B.ust));
  const cokgen: Nokta[] = [[-hA, zA], [hA, zA], [hM, zM], [hU, zU], [-hU, zU], [-hM, zM]];
  const dunya: Dunya = {
    kutular: parcalar.filter((p) => !p.yalnizCizim).map((p) => p.kutu),
    delik,
    topYaricap: R,
    // Sırttan düşen top yamaca iner: pistin altına inince dışarı (6 ve 7'deki gibi).
    icerde: (x, y, z) => y > -0.3 && x > -hU - 0.6 && x < hU + 0.6 && z > zU - 0.6 && z < zA + 0.6,
    pistte: (x, y, z) => y > -0.05 && icinde(cokgen, x, z),
  };
  // Patikanın doğrultusu (Sahil Yolu'ndan tepeye; arazi.ts PATIKA 40/-13 → 54/-20). Arazi pistin altında DUZLUKLER[8]'da düzlenir.
  const aci = yoneAci(14, -7);
  const yer = yerlestir(8, 0, (zA + zU) / 2, aci, 0.05 + B.yatak);
  return { no: 17, par: 4, zorluk: 'zor', dunya, parcalar, baslangic: [0, R, 0], ...yer, kamera: [0.3, 3.0, 4.0], bakis: [0, 0.3, -1.2] };
}

// Fener deliklerinin tek listesi (oynanabilir taslaklar); düğmelerin sırası deliğin numarasıyla. 8 Aralık: 5, 9, 12; gece 2, 3, 4, sonra 7, 10 eklendi;
// ardından 13; 9 Aralık 11, sonra 15, sonra 17 (18 deliğin hepsi).
export const TASLAK_DELIKLER: TaslakDelik[] = [delik1(), delik2(), delik3(), delik4(), delik5(), delik6(), delik7(), delik8(), delik9(), delik10(), delik11(), delik12(), delik13(), delik14(), delik15(), delik16(), delik17(), delik18()].map(koseleriYumusat);
export const taslakDelik = (no: number) => TASLAK_DELIKLER.find((d) => d.no === no);
