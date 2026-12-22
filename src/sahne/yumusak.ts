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
