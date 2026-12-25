// FENER TURU: hazır delikler ve kaldığı yer (8 Aralık 2026). 3B koddan bağımsız: ana ekran bunun için 3B yüklemez.
// Turun bitişi ve yıldızı Stadyum'unkiyle aynı yerde (src/oyun/turlar.ts → "fener"), pulları src/pul/kazanma.ts'te (9 Aralık 2026).

// Oynanabilir taslağı olan delikler, tur sırasıyla. src/fener/deliklerTaslak.ts → TASLAK_DELIKLER ile aynı olmalı
// (yeni taslak delik eklenince buraya da yazılır; geliştirmede FenerTuru.tsx uyuşmazlığı uyarır). Öbürleri "yakında".
export const FENER_HAZIR: readonly number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
export const FENER_DELIK_SAYISI = 18;

// Kaldığı yer (sira delik sayısına eşitse bütün delikler bitti; açılınca tur sonu gelir): sıradaki deliğin sırası ve biten deliklerin vuruşu, yıldızı.
// yarim: oynanan delikte vuruş yapıldıysa vuruş sayısı (cezalar içinde) ve topun yeri. 24 Aralık 2026'ya kadar saklanmıyordu: sayfa yenilenince
// delik sıfır vuruşla baştan açılıyor, ceza siliniyordu. Stadyum'daki gibi (src/oyun/kayit.ts) aynı vuruşla aynı yerden sürer.
export type YarimDelik = { vurus: number; top: [number, number, number] };
export type FenerKaydi = { sira: number; vuruslar: number[]; yildizlar: number[]; yarim?: YarimDelik | null; sinirda?: boolean[] };
// sinirda: vuruş sınırına gelip biten delikler (25 Aralık 2026; eski kayıtta yok, hepsi hayır sayılır).
// Anahtarın adı taslak günlerinden; eski kayıtlar okunmaya devam etsin diye değişmedi.
const ANAHTAR = 'minigolf.fenerTaslakTur';

const dizi = (v: unknown): v is number[] => Array.isArray(v) && v.length === FENER_HAZIR.length && v.every((n) => typeof n === 'number' && Number.isFinite(n) && n >= 0);

// Eski kayıtta yok; bozuksa yok sayılır (delik baştan açılır).
function yarimOku(v: unknown): YarimDelik | null {
  const y = v as Partial<YarimDelik> | null | undefined;
  if (!y || typeof y.vurus !== 'number' || !Number.isInteger(y.vurus) || y.vurus <= 0) return null;
  if (!Array.isArray(y.top) || y.top.length !== 3 || !y.top.every((n) => typeof n === 'number' && Number.isFinite(n))) return null;
  return { vurus: y.vurus, top: y.top };
}

export function fenerKaydiOku(): FenerKaydi | null {
  try {
    const v = JSON.parse(window.localStorage.getItem(ANAHTAR) ?? 'null') as (Partial<FenerKaydi> & { delikler?: unknown }) | null;
    if (!v || !Array.isArray(v.delikler) || v.delikler.join(',') !== FENER_HAZIR.join(',')) return null;
    if (typeof v.sira !== 'number' || v.sira < 0 || v.sira > FENER_HAZIR.length) return null;
    if (!dizi(v.vuruslar) || !dizi(v.yildizlar)) return null;
    const yarim = v.sira < FENER_HAZIR.length ? yarimOku(v.yarim) : null;
    // İlk delikte hiç vuruş yapılmadıysa devam edilecek bir şey yok.
    if (v.sira === 0 && !yarim) return null;
    return { sira: v.sira, vuruslar: v.vuruslar, yildizlar: v.yildizlar, yarim, sinirda: FENER_HAZIR.map((_, i) => Array.isArray(v.sinirda) && v.sinirda[i] === true) };
  } catch {
    return null;
  }
}

export function fenerKaydiYaz(k: FenerKaydi): void {
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify({ ...k, delikler: FENER_HAZIR }));
  } catch {
    // Saklanamazsa yalnız bu açılışta sürer.
  }
}

export function fenerKaydiSil(): void {
  try {
    window.localStorage.removeItem(ANAHTAR);
  } catch {
    // yok
  }
}
