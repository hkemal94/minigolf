// FENER · yumuşak köşeler (Kemal, 22 Aralık 2026: "kırmızı sınırlı bütün köşeler yumuşak geçişli olsun"; kural src/sahne/yumusak.ts).
// Yalnız iki kiremit kenarın buluştuğu köşeler yayla döner. Kaya, yar, su kenarı ve taş duvar olduğu gibi kalır (doğal kırık).
// Delik kurulduktan sonra çalışır: köşedeki iki kenarı kısaltır, araya yayı koyar; kenar, zemin çizimi ve fizik aynı yayı kullanır.
import { DENEME as OLCU } from '../maket/olculer';
import { FIZIK } from '../oyun/ayarlar';
import { duvar, rampa, type Kutu } from '../oyun/fizik';
import { zeminli, zeminSurtunme } from '../oyun/zeminler';
import { YUMUSAK, pistIcinde, yumusat } from '../sahne/yumusak';
import type { Parca, TaslakDelik } from './deliklerTaslak';

type Nokta = [number, number];
const BE = OLCU.bordurEn;

// k: köşe (yerel). t: yayın köşeden uzaklığı. ic: içe bakan köşe; pist köşenin dışına biraz büyür, yama o büyüyen yerin zemini
// (yukari: noktadaki yükseklik; yokuşta yan zeminin düzlemi sürer). Köşe hafif bir büküm ise (ek zemin kenarın altında kalır) yama gerekmez.
export type FenerKosesi = { k: Nokta; t: number; yama?: { yukseklik: (z: number) => number } };

// Dar pistte iki köşenin arasında düz bir arka kenar kalsın (sektirme çalışsın): yay pistin eninin %38'ini geçmez.
export const koseBoyu = (en: number) => Math.min(YUMUSAK.pist, en * 0.38);

const uclari = (k: Kutu): [Nokta, Nokta] => {
  const u = k.hx - BE / 2;
  return [[k.cx - k.cos * u, k.cz - k.sin * u], [k.cx + k.cos * u, k.cz + k.sin * u]];
};
const uzak = (a: Nokta, b: Nokta) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const kenarParcasi = (a: Nokta, b: Nokta, o: Kutu, ya: number, yb: number): Parca => ({ kutu: duvar(a, b, o.y0, o.y1, BE, FIZIK.bordurSekme, FIZIK.duvarSurtunme), gorunus: 'bordur', kenarY: [ya, yb] });
// Kenarın iki ucunda pistin yüzü.
const uctaY = (p: Parca): [number, number] => p.kenarY ?? [p.kutu.y0, p.kutu.y0];

// Kutunun üstten köşeleri (sırayla).
const kutuCokgeni = (k: Kutu): Nokta[] =>
  ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([i, j]): Nokta => [k.cx + i * k.hx * k.cos - j * k.hz * k.sin, k.cz + i * k.hx * k.sin + j * k.hz * k.cos]);

export function koseleriYumusat(d: TaslakDelik): TaslakDelik {
  if (!d.koseler?.length) return d;
  const eskiKutular = new Set(d.parcalar.map((p) => p.kutu));
  const ekKutular = d.dunya.kutular.filter((k) => !eskiKutular.has(k)); // hareketli parçalar
  const parcalar = [...d.parcalar];
  const disinda: ((x: number, z: number) => boolean)[] = [];
  for (const { k, t, yama } of d.koseler) {
    const kollar = parcalar.flatMap((p, i) => {
      if (p.gorunus !== 'bordur') return [];
      const [a, b] = uclari(p.kutu);
      if (uzak(a, k) < 0.02) return [{ i, p, uc: b, y: uctaY(p)[1], yk: uctaY(p)[0] }];
      return uzak(b, k) < 0.02 ? [{ i, p, uc: a, y: uctaY(p)[0], yk: uctaY(p)[1] }] : [];
    });
    if (kollar.length !== 2) throw new Error(`Fener ${d.no}: (${k}) köşesinde ${kollar.length} kenar var`);
    const [A, B] = kollar;
    const yay = yumusat([A.uc, k, B.uc], [k], t, false).slice(1, -1);
    // Yayın başında ve sonunda pistin yüzü; arada düz geçer.
    const yA = A.yk + ((A.y - A.yk) * t) / uzak(A.uc, k);
    const yB = B.yk + ((B.y - B.yk) * t) / uzak(B.uc, k);
    const yi = (i: number) => yA + ((yB - yA) * i) / (yay.length - 1);
    parcalar[A.i] = kenarParcasi(A.uc, yay[0], A.p.kutu, A.y, yA);
    parcalar[B.i] = kenarParcasi(yay[yay.length - 1], B.uc, B.p.kutu, yB, B.y);
    const orta = (yay.length - 1) / 2;
    for (let i = 0; i + 1 < yay.length; i++) parcalar.push(kenarParcasi(yay[i], yay[i + 1], i + 0.5 < orta ? A.p.kutu : B.p.kutu, yi(i), yi(i + 1)));

    const parca: Nokta[] = [k, ...yay]; // köşe ile yayın arası
    if (yama) {
      const [xs, zs] = [parca.map((n) => n[0]), parca.map((n) => n[1])];
      const [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
      const komsu = parcalar.find((p) => p.gorunus === 'toprak' && p.kutu.zemin !== undefined)!.kutu;
      parcalar.push({ kutu: zeminli(komsu.zemin!, rampa(x0, x1, z0, z1, yama.yukseklik(z0), yama.yukseklik(z1), 0.3, komsu.sekme, zeminSurtunme(komsu.zemin!))), gorunus: 'toprak', cokgen: parca });
      const ic = pistIcinde(parca, 0.06);
      disinda.push((x, z) => x > x0 && x < x1 && z > z0 && z < z1 && !ic(x, z));
      continue;
    }
    // Dışa bakan köşe: zeminin çizimi yaydan kesilir; yayın dışında kalan üçgene düşen top dışarıdadır.
    parcalar.forEach((p, i) => {
      if (p.gorunus === 'bordur' || p.kutu.silindir || (p.kutu.zemin === undefined && !p.yalnizCizim)) return;
      const c = p.cokgen ?? kutuCokgeni(p.kutu);
      const v = c.findIndex((n) => uzak(n, k) < 0.08);
      if (v < 0) return;
      const once = c[(v - 1 + c.length) % c.length];
      const dizi = uzak(once, yay[0]) < uzak(once, yay[yay.length - 1]) ? yay : [...yay].reverse();
      parcalar[i] = { ...p, cokgen: [...c.slice(0, v), ...dizi, ...c.slice(v + 1)] };
    });
    const kose = pistIcinde(parca, 0);
    const yayda = yay.slice(1).map((b, i): [Nokta, Nokta] => [yay[i], b]);
    disinda.push((x, z) => kose(x, z) && yayda.every(([a, b]) => {
      const [dx, dz] = [b[0] - a[0], b[1] - a[1]];
      const s = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
      return Math.hypot(x - a[0] - s * dx, z - a[1] - s * dz) > 0.06;
    }));
  }
  const { icerde } = d.dunya;
  const delik = d.dunya.delik;
  return {
    ...d,
    parcalar,
    dunya: {
      ...d.dunya,
      kutular: [...parcalar.filter((p) => !p.yalnizCizim).map((p) => p.kutu), ...ekKutular],
      icerde: (x, y, z) => icerde(x, y, z) && (Math.hypot(x - delik.x, z - delik.z) < delik.yaricap || !disinda.some((f) => f(x, z))),
    },
  };
}

// Çizim: uç uca değen kenar parçaları tek çizgi olur; yokuşta pistle birlikte yükselir (kesintisiz yuvarlak kenar). y: noktalarda pistin yüzü.
export type KenarZinciri = { n: Nokta[]; y: number[]; kapali: boolean };
export function kenarZincirleri(parcalar: Parca[]): KenarZinciri[] {
  const kalan = parcalar.filter((p) => p.gorunus === 'bordur').map((p) => ({ u: uclari(p.kutu), y: uctaY(p) }));
  const ayni = (a: Nokta, ya: number, b: Nokta, yb: number) => uzak(a, b) < 0.004 && Math.abs(ya - yb) < 0.02;
  const sonuc: KenarZinciri[] = [];
  while (kalan.length) {
    const ilk = kalan.shift()!;
    const n: Nokta[] = [...ilk.u];
    const y: number[] = [...ilk.y];
    for (let buldu = true; buldu; ) {
      buldu = false;
      for (let i = 0; i < kalan.length; i++) {
        const { u: [a, b], y: [ya, yb] } = kalan[i];
        const s = n.length - 1;
        if (ayni(n[s], y[s], a, ya)) n.push(b), y.push(yb);
        else if (ayni(n[s], y[s], b, yb)) n.push(a), y.push(ya);
        else if (ayni(n[0], y[0], a, ya)) n.unshift(b), y.unshift(yb);
        else if (ayni(n[0], y[0], b, yb)) n.unshift(a), y.unshift(ya);
        else continue;
        kalan.splice(i, 1);
        buldu = true;
        break;
      }
    }
    const kapali = n.length > 3 && uzak(n[0], n[n.length - 1]) < 0.004;
    if (kapali) n[n.length - 1] = n[0];
    sonuc.push({ n, y, kapali });
  }
  return sonuc;
}
