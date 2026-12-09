import { CILA } from './ayarlar';

// KALDIĞI YERDEN DEVAM (Kemal, 15 Kasım 2026: yardımcılar arasında "kaldığı yerden devam"; tasarım belgesi 2 ve 9).
// Yarıda bırakılan tur telefonda saklanır: hangi delik, her deliğin vuruşu ve cezası, top duruyorsa yeri. Ana ekrandaki
// "Devam et" aynı delikten, aynı vuruş sayısıyla açar. Yalnız tur (tek delik oyunu saklanmaz). 3B koddan bağımsız:
// ana ekran bunun için 3B yüklemez. Kapatmak için ayarlar.ts → CILA.kaldigiYerdenDevam = false.

export type YarimTur = {
  surum: 1;
  turKimlik: string;
  delikler: number[]; // turun delik sırası (değişirse kayıt okunmaz)
  sira: number; // oynanan deliğin sırası; delikler.length ise bütün delikler bitti, açılınca tur sonu gelir
  vuruslar: number[];
  cezalar: number[];
  top: [number, number, number] | null; // top bu delikte duruyorsa yeri; yoksa deliğin başı
  sinirda?: boolean[]; // vuruş sınırına gelip biten delikler (9 Aralık 2026; eski kayıtta yok)
};

const ANAHTAR = 'minigolf.yarimTur';

const sayiDizisi = (v: unknown, boy: number): v is number[] => Array.isArray(v) && v.length === boy && v.every((n) => typeof n === 'number' && Number.isFinite(n) && n >= 0);

// Kayıtlı yarım turu okur. Tur ya da delik sırası değiştiyse, kayıt bozuksa ya da özellik kapalıysa yok sayılır.
export function yarimTurOku(turKimlik: string, delikler: number[]): YarimTur | null {
  if (!CILA.kaldigiYerdenDevam) return null;
  try {
    const v = JSON.parse(window.localStorage.getItem(ANAHTAR) ?? 'null') as Partial<YarimTur> | null;
    if (!v || v.surum !== 1 || v.turKimlik !== turKimlik) return null;
    if (!Array.isArray(v.delikler) || v.delikler.join(',') !== delikler.join(',')) return null;
    if (typeof v.sira !== 'number' || v.sira < 0 || v.sira > delikler.length) return null;
    if (!sayiDizisi(v.vuruslar, delikler.length) || !sayiDizisi(v.cezalar, delikler.length)) return null;
    const top = Array.isArray(v.top) && v.top.length === 3 && v.top.every((n) => typeof n === 'number' && Number.isFinite(n)) ? (v.top as [number, number, number]) : null;
    // Hiç vuruş yapılmamış ve ilk delikteyse devam edilecek bir şey yok.
    if (v.sira === 0 && v.vuruslar.every((n) => n === 0)) return null;
    const sinirda = Array.isArray(v.sinirda) && v.sinirda.length === delikler.length ? v.sinirda.map((b) => b === true) : delikler.map(() => false);
    return { surum: 1, turKimlik, delikler, sira: v.sira, vuruslar: v.vuruslar, cezalar: v.cezalar, top: v.sira < delikler.length ? top : null, sinirda };
  } catch {
    return null;
  }
}

export function yarimTurYaz(k: YarimTur): void {
  if (!CILA.kaldigiYerdenDevam) return;
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify(k));
  } catch {
    // Saklanamazsa tur yalnız bu açılışta sürer.
  }
}

export function yarimTurSil(): void {
  try {
    window.localStorage.removeItem(ANAHTAR);
  } catch {
    // yok
  }
}
