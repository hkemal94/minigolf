import { FIZIK, VURUS } from './ayarlar';
import { adimAt, vur, yeniTop, zamaniIlerlet, type Dunya, type Top } from './fizik';

// OYNANABİLİR PROTOTİP · vuruşun hızı ve kolay moddaki tahmin (Kemal, 19 Kasım 2026).

// Güçten (0–1) topun hızı (m/s). Oyundaki vuruş ve tahmin aynı yoldan geçer.
export const vurusHizi = (guc: number): number => VURUS.enCokHiz * Math.pow(guc, VURUS.us);

// yol: kolay moddaki sekme çizgisi için topun yolu (x, y, z sırayla; VURUS.sekmeNoktaAraligi arayla). Karar (Kemal, 9 Aralık
// 2026): nişan oku sekmeyi yalnız kolay modda gösterir; yol ilk sekmeden VURUS.sekmeSonrasi sonra biter. sekme: ilk sekmenin
// yoldaki nokta sırası (sekme yoksa -1).
export type Tahmin = { x: number; y: number; z: number; delikte: boolean; disarida: boolean; yol: number[]; sekme: number };

// Topun duracağı yer: oyunun kendi fizik koduyla, aynı adımlarla (sekmeler, düşme, delik dahil).
// Top dışarı çıkıyorsa çıktığı yer verilir. Hareketli engellerin zamanı hesaptan sonra yerine döner (fizik.ts → durana gibi).
export function tahminEt(dunya: Dunya, top: Pick<Top, 'x' | 'y' | 'z'>, yonX: number, yonZ: number, guc: number, sinir = 40): Tahmin {
  const t = yeniTop(top.x, top.y, top.z);
  vur(t, yonX, yonZ, vurusHizi(guc));
  const yol: number[] = [t.x, t.y, t.z];
  let sekme = -1;
  let sonX = t.x;
  let sonZ = t.z;
  let sekmedenSonra = 0;
  let yolBitti = false;
  const n = Math.ceil(sinir / FIZIK.adim);
  const h = dunya.hareketli;
  const z0 = h ? h.zaman : 0;
  for (let i = 0; i < n && !t.duruyor && !t.disarida; i++) {
    if (h) zamaniIlerlet(dunya);
    const carpmaOnce = t.carpma;
    adimAt(t, dunya);
    if (yolBitti) continue;
    const adim = Math.hypot(t.x - sonX, t.z - sonZ);
    if (sekme >= 0) sekmedenSonra += adim;
    if (t.carpma > carpmaOnce && sekme < 0) {
      // İlk sekme: noktası yola girer, buradan sonra yol kısa bir süre daha sürer.
      yol.push(t.x, t.y, t.z);
      sekme = yol.length / 3 - 1;
      sonX = t.x;
      sonZ = t.z;
    } else if (adim >= VURUS.sekmeNoktaAraligi) {
      yol.push(t.x, t.y, t.z);
      sonX = t.x;
      sonZ = t.z;
    }
    if ((sekme >= 0 && sekmedenSonra >= VURUS.sekmeSonrasi) || yol.length / 3 >= VURUS.sekmeNoktaSayisi) yolBitti = true;
  }
  if (h) {
    h.zaman = z0;
    h.kur(z0);
  }
  return { x: t.x, y: t.y, z: t.z, delikte: t.delikte, disarida: t.disarida, yol, sekme };
}
