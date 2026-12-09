// GÖRÜNÜM (çıkışa hazırlık, 8 Aralık 2026): yazı boyu ve animasyonları azalt. Telefonda hatırlanır
// (minigolf.yaziBoyu, minigolf.animasyon). Seçim sayfanın köküne işaret olarak yazılır (data-yazi, data-hareket);
// stiller bunu okur. 3B kod hareketAzMi() ile sorar. Renk körlüğü modu da burada (data-renk; 9 Aralık 2026).
// Yazı boyu "Büyük": menü ve bilgi yazıları büyür; oyun alanı (3B saha) değişmez.
// Animasyonları azalt: "sistem" telefonun "hareketi azalt" ayarını izler (bugüne kadarki davranış), "acik" hep azaltır,
// "kapali" telefon ayarı açık olsa da hareketleri oynatır.

export type YaziBoyu = 'normal' | 'buyuk';
export const YAZI_BOYLARI: readonly YaziBoyu[] = ['normal', 'buyuk'];
export type Animasyon = 'sistem' | 'acik' | 'kapali';
export const ANIMASYONLAR: readonly Animasyon[] = ['sistem', 'acik', 'kapali'];

const YAZI_ANAHTARI = 'minigolf.yaziBoyu';
const ANIMASYON_ANAHTARI = 'minigolf.animasyon';

function oku<T extends string>(anahtar: string, secenekler: readonly T[], varsayilan: T): T {
  try {
    const v = window.localStorage.getItem(anahtar);
    return (secenekler as readonly string[]).includes(v ?? '') ? (v as T) : varsayilan;
  } catch {
    return varsayilan;
  }
}
function yaz(anahtar: string, deger: string): void {
  try {
    window.localStorage.setItem(anahtar, deger);
  } catch {
    // Saklanamazsa seçim yalnız bu açılışta geçerli.
  }
}

export const yaziBoyuOku = () => oku(YAZI_ANAHTARI, YAZI_BOYLARI, 'normal');
export const animasyonOku = () => oku(ANIMASYON_ANAHTARI, ANIMASYONLAR, 'sistem');

// Hareket azaltılsın mı: seçim ve telefonun ayarı
export const hareketAzaltilir = (a: Animasyon, sistemAz: boolean): boolean => (a === 'sistem' ? sistemAz : a === 'acik');

const sistemSorgusu = () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null);
let azMi = false;
export const hareketAzMi = () => azMi;

function uygula(): void {
  const kok = document.documentElement;
  kok.dataset.yazi = yaziBoyuOku();
  azMi = hareketAzaltilir(animasyonOku(), sistemSorgusu()?.matches ?? false);
  kok.dataset.hareket = azMi ? 'az' : 'tam';
  kok.dataset.renk = renkKorluguOku() ? 'rk' : 'normal';
}

// Açılışta bir kez (src/main.tsx): işaretleri yazar, telefonun ayarı değişirse günceller.
export function gorunumuBaslat(): void {
  uygula();
  sistemSorgusu()?.addEventListener?.('change', uygula);
}

export function yaziBoyuYaz(y: YaziBoyu): void {
  yaz(YAZI_ANAHTARI, y);
  uygula();
}
// RENK KÖRLÜĞÜ MODU (Karar: Kemal, 9 Aralık 2026). Ayarlar → Görünüm'de anahtar; kapalı başlar, telefonda hatırlanır
// (minigolf.renkKorlugu). Açıkken sayfanın köküne data-renk="rk" yazılır (menü ve oyun stilleri okur); 3B sahne
// renkKorluguOku() ile sorar. Renkler ayarlar.ts → RENK_KORLUGU.
const RENK_ANAHTARI = 'minigolf.renkKorlugu';
export function renkKorluguOku(): boolean {
  try {
    return window.localStorage.getItem(RENK_ANAHTARI) === '1';
  } catch {
    return false;
  }
}
export function renkKorluguYaz(acik: boolean): void {
  yaz(RENK_ANAHTARI, acik ? '1' : '0');
  uygula();
}

export function animasyonYaz(a: Animasyon): void {
  yaz(ANIMASYON_ANAHTARI, a);
  uygula();
}
