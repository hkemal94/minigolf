// FENER TURU: hazır delikler ve kaldığı yer (8 Aralık 2026). 3B koddan bağımsız: ana ekran bunun için 3B yüklemez.
// Turun bitişi ve yıldızı Stadyum'unkiyle aynı yerde (src/oyun/turlar.ts → "fener"), pulları src/pul/kazanma.ts'te (9 Aralık 2026).

// Oynanabilir taslağı olan delikler, tur sırasıyla. src/fener/deliklerTaslak.ts → TASLAK_DELIKLER ile aynı olmalı
// (yeni taslak delik eklenince buraya da yazılır; geliştirmede FenerTuru.tsx uyuşmazlığı uyarır). Öbürleri "yakında".
export const FENER_HAZIR: readonly number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
export const FENER_DELIK_SAYISI = 18;

// Kaldığı yer (sira delik sayısına eşitse bütün delikler bitti; açılınca tur sonu gelir): sıradaki deliğin sırası ve biten deliklerin vuruşu, yıldızı. Yarım delik saklanmaz (o delik baştan açılır).
export type FenerKaydi = { sira: number; vuruslar: number[]; yildizlar: number[] };
// Anahtarın adı taslak günlerinden; eski kayıtlar okunmaya devam etsin diye değişmedi.
const ANAHTAR = 'minigolf.fenerTaslakTur';

const dizi = (v: unknown): v is number[] => Array.isArray(v) && v.length === FENER_HAZIR.length && v.every((n) => typeof n === 'number' && Number.isFinite(n) && n >= 0);

export function fenerKaydiOku(): FenerKaydi | null {
  try {
    const v = JSON.parse(window.localStorage.getItem(ANAHTAR) ?? 'null') as (Partial<FenerKaydi> & { delikler?: unknown }) | null;
    if (!v || !Array.isArray(v.delikler) || v.delikler.join(',') !== FENER_HAZIR.join(',')) return null;
    if (typeof v.sira !== 'number' || v.sira <= 0 || v.sira > FENER_HAZIR.length) return null;
    if (!dizi(v.vuruslar) || !dizi(v.yildizlar)) return null;
    return { sira: v.sira, vuruslar: v.vuruslar, yildizlar: v.yildizlar };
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
