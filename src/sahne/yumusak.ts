// YUMUŞAK KÖŞELER · turların ortak kuralı (Kemal, 22 Aralık 2026: "Stand köşeleri yumuşak olsun, köşeli halleri içime sinmedi").
// Yeni delik de buradan geçer: pistin köşesi yayla döner (yumusat), kenarın üstü yuvarlak kesitlidir (yumusakGeo.ts → kenarGeolari), kütlelerin
// (banko, bar, saksı, basamak, masa) kenarları pahlıdır (yumusakGeo.ts → yumusakKutuGeo, yumusakGovdeGeo). Kroki, çizim ve fizik AYNI noktaları kullanır, bu
// yüzden top da köşede yaydan döner. Değerler DENEME. Önce Imperial'de; Kemal "Güzel görünüyor" dedi, öbür turlara tur tur gelir (22 Aralık).
// Saf veri: three ve React yok (kroki betikleri Node'da okur).
import type { Kutu } from '../oyun/fizik';
import { kutu, silindir } from '../oyun/fizik';

type Nokta = [number, number];

// Kiremit kenarın eni ve boyu (src/maket/olculer.ts → bordurEn, bordurYukseklik). Imperial'de boy 0,10 (plan.ts → PIST).
export const KENAR_OLCUSU = { en: 0.06, boy: 0.08 } as const;

export const YUMUSAK = {
  pist: 0.45, // yay köşeden bu kadar önce başlar (m); dik köşede yarıçap da bu, geniş açıda yay kendiliğinden büyür
  adim: 9, // yayın parçaları (derece); 45 cm'lik yayda gerçek daireden 1,5 mm'den az sapar, her parça fizikte bir kutu
  kenarUst: 0.024, // kiremit kenarın üstündeki yuvarlaklık (m; kenarın yarı eni 0,03)
  tezgah: 0.14, // banko ve bar tezgâhının köşeleri (üstten bakınca)
  dudak: 0.035, // kenarın pistin yanından aşağı sarkan yuvarlak dudağı (m); pist kurulmuş bir stand gibi durur
  buyuk: 0.07, // saksı, dolap, bölme
  kucuk: 0.03, // tezgâh üstü, basamak, masa, koltuk
} as const;

const ayni = (a: Nokta, b: Nokta) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6;

// Çizginin verilen köşelerini yayla döndürür; öbür noktalar olduğu gibi kalır. kapali: son nokta ilkine bağlı (çokgen). Aynı köşe kenarda,
// pistte ve zemin bölgesinde aynı yayı verir; yön fark etmez. t: köşeden yayın başına uzaklık.
export function yumusat(n: Nokta[], koseler: Nokta[], t: number = YUMUSAK.pist, kapali = true): Nokta[] {
  const sonuc: Nokta[] = [];
  n.forEach((p, i) => {
    const a = kapali ? n[(i - 1 + n.length) % n.length] : n[i - 1];
    const b = kapali ? n[(i + 1) % n.length] : n[i + 1];
    if (!a || !b || !koseler.some((k) => ayni(k, p))) {
      sonuc.push(p);
      return;
    }
    const ua = Math.hypot(a[0] - p[0], a[1] - p[1]);
    const ub = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const da: Nokta = [(a[0] - p[0]) / ua, (a[1] - p[1]) / ua];
    const db: Nokta = [(b[0] - p[0]) / ub, (b[1] - p[1]) / ub];
    const yarim = Math.acos(Math.max(-1, Math.min(1, da[0] * db[0] + da[1] * db[1]))) / 2; // iki kenarın arasındaki açının yarısı
    const r = t * Math.tan(yarim);
    if (t > ua + 1e-9 || t > ub + 1e-9) throw new Error(`yumusat: köşe (${p}) için ${t} m fazla`);
    const orta: Nokta = [da[0] + db[0], da[1] + db[1]];
    const uo = Math.hypot(orta[0], orta[1]);
    const m: Nokta = [p[0] + (orta[0] / uo) * (r / Math.sin(yarim)), p[1] + (orta[1] / uo) * (r / Math.sin(yarim))];
    const a0 = Math.atan2(p[1] + da[1] * t - m[1], p[0] + da[0] * t - m[0]);
    let fark = Math.atan2(p[1] + db[1] * t - m[1], p[0] + db[0] * t - m[0]) - a0;
    while (fark > Math.PI) fark -= 2 * Math.PI;
    while (fark < -Math.PI) fark += 2 * Math.PI;
    const adet = Math.max(4, Math.ceil(((Math.abs(fark) * 180) / Math.PI) / YUMUSAK.adim));
    for (let k = 0; k <= adet; k++) sonuc.push([m[0] + r * Math.cos(a0 + (fark * k) / adet), m[1] + r * Math.sin(a0 + (fark * k) / adet)]);
  });
  return sonuc;
}

// Bütün çizginin köşelerini kendiliğinden bulup yaylandırır (Stadyum). Köşe: çizginin 15 dereceden çok döndüğü nokta; yayla çizilmiş
// parçaların küçük dönüşleri köşe sayılmaz. Yay en çok t (ya da köşenin açısına göre t), iki köşe arasındaki boyun en çok %38'i: arada düz kenar kalır, sektirme çalışır.
export type YayliKose = { k: Nokta; yay: Nokta[] };
export function cizgiyiYumusat(n: Nokta[], t: number | ((donus: number) => number) = YUMUSAK.pist): { n: Nokta[]; koseler: YayliKose[] } {
  const kapali = n.length > 3 && ayni(n[0], n[n.length - 1]);
  let c = kapali ? n.slice(0, -1) : n;
  const adet = c.length;
  // Çizginin bu noktada döndüğü açı (radyan).
  const donus = (i: number) => {
    const a = kapali ? c[(i - 1 + adet) % adet] : c[i - 1];
    const b = kapali ? c[(i + 1) % adet] : c[i + 1];
    if (!a || !b) return 0;
    const [ux, uz, vx, vz] = [c[i][0] - a[0], c[i][1] - a[1], b[0] - c[i][0], b[1] - c[i][1]];
    return Math.abs(Math.atan2(ux * vz - uz * vx, ux * vx + uz * vz));
  };
  let koseler = c.map((_, i) => i).filter((i) => donus(i) > Math.PI / 12);
  if (!koseler.length) return { n, koseler: [] };
  const acilar = koseler.map(donus);
  if (kapali) {
    c = [...c.slice(koseler[0]), ...c.slice(0, koseler[0]), c[koseler[0]]]; // bir köşeden başlasın, aynı köşede bitsin
    koseler = [...koseler.map((i) => i - koseler[0]), c.length - 1];
  }
  // Köşeler arasındaki parçalar; her birinin iki ucu yayın başına kadar kısalır.
  const sinir = kapali ? koseler : [0, ...koseler, c.length - 1];
  const kollar = sinir.slice(1).map((b, i) => c.slice(sinir[i], b + 1));
  const boy = (p: Nokta[]) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
  const kes = (p: Nokta[], m: number): Nokta[] => {
    for (let i = 0; i + 1 < p.length; i++) {
      const u = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]);
      if (m < u) return [[p[i][0] + ((p[i + 1][0] - p[i][0]) * m) / u, p[i][1] + ((p[i + 1][1] - p[i][1]) * m) / u], ...p.slice(i + 1)];
      m -= u;
    }
    return p.slice(-1);
  };
  const sayi = kollar.length;
  const koseNo = kollar.map((_, i) => i).filter((i) => kapali || i + 1 < sayi); // i. kol ile sonrakinin arasındaki köşe
  // i. kolun sonundaki köşe: kapalı çizgide kollar ilk köşeden başlar (sıra bir kayar), açıkta ilk kol uçtan başlar.
  const pay = koseNo.map((i) => Math.min(typeof t === 'number' ? t : t(acilar[kapali ? (i + 1) % sayi : i]), 0.38 * Math.min(boy(kollar[i]), boy(kollar[(i + 1) % sayi]))));
  const kisa = kollar.map((p, i) => {
    const bas = kapali ? pay[(i - 1 + sayi) % sayi] : i > 0 ? pay[i - 1] : 0;
    const son = kapali || i + 1 < sayi ? pay[i] : 0;
    return kes(kes(p, bas).reverse(), son).reverse();
  });
  const yaylar = koseNo.map((i): YayliKose => {
    const k = kollar[i][kollar[i].length - 1];
    const a = kisa[i][kisa[i].length - 1];
    const b = kisa[(i + 1) % sayi][0];
    return { k, yay: yumusat([a, k, b], [k], Math.min(Math.hypot(a[0] - k[0], a[1] - k[1]), Math.hypot(b[0] - k[0], b[1] - k[1])), false) };
  });
  const sonuc: Nokta[] = [];
  const ekle = (p: Nokta) => { if (!sonuc.length || Math.hypot(p[0] - sonuc[sonuc.length - 1][0], p[1] - sonuc[sonuc.length - 1][1]) > 1e-4) sonuc.push(p); };
  kisa.forEach((p, i) => {
    p.forEach(ekle);
    yaylar[i]?.yay.forEach(ekle);
  });
  if (kapali) sonuc[sonuc.length - 1] = sonuc[0];
  return { n: sonuc, koseler: yaylar };
}

// Dört köşesi yaylı dikdörtgen (banko, tezgâh üstü, masa; üstten).
export function yumusakDortgen(x0: number, x1: number, z0: number, z1: number, t: number): Nokta[] {
  const k: Nokta[] = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  return yumusat(k, k, t);
}

// Fizikte dört dik kenarı yuvarlak kutu: iki kutu ve köşelerde dört silindir (çizimdeki pahla aynı yarıçap).
export function yumusakEngel(x0: number, x1: number, z0: number, z1: number, y0: number, y1: number, r: number, sekme: number, surtunme: number): Kutu[] {
  return [
    kutu(x0 + r, x1 - r, z0, z1, y0, y1, sekme, surtunme),
    kutu(x0, x1, z0 + r, z1 - r, y0, y1, sekme, surtunme),
    ...[x0 + r, x1 - r].flatMap((x) => [z0 + r, z1 - r].map((z) => silindir(x, z, r, y0, y1, sekme, surtunme))),
  ];
}

// Nokta pistin çizgisinin içinde mi; pay: çizginin dışında hâlâ içeride sayılan uzaklık (kenarın üstündeki top).
// Fizik her adımda sorar: önce ucuz iç/dış sayımı, yalnız dışarıdaysa kenara uzaklık (kök ve bölme yok).
export function pistIcinde(c: Nokta[], pay: number): (x: number, z: number) => boolean {
  const n = c.length;
  const pay2 = pay * pay;
  // Parça başına: a noktası, fark, eğim (x / z), 1 / uzunluk².
  const p = new Float64Array(n * 6);
  let [x0, x1, z0, z1] = [Infinity, -Infinity, Infinity, -Infinity];
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const [ax, az] = c[i];
    const [dx, dz] = [c[j][0] - ax, c[j][1] - az];
    const u2 = dx * dx + dz * dz;
    p.set([ax, az, dx, dz, dz ? dx / dz : 0, u2 ? 1 / u2 : 0], i * 6);
    [x0, x1, z0, z1] = [Math.min(x0, ax), Math.max(x1, ax), Math.min(z0, az), Math.max(z1, az)];
  }
  return (x, z) => {
    if (x < x0 - pay || x > x1 + pay || z < z0 - pay || z > z1 + pay) return false;
    let ic = false;
    for (let i = 0; i < p.length; i += 6) {
      const az = p[i + 1];
      if (az > z !== az + p[i + 3] > z && x < p[i + 4] * (z - az) + p[i]) ic = !ic;
    }
    if (ic) return true;
    for (let i = 0; i < p.length; i += 6) {
      const ex = x - p[i];
      const ez = z - p[i + 1];
      let t = (ex * p[i + 2] + ez * p[i + 3]) * p[i + 5];
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const kx = ex - t * p[i + 2];
      const kz = ez - t * p[i + 3];
      if (kx * kx + kz * kz < pay2) return true;
    }
    return false;
  };
}
