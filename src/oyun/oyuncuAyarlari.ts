import { HALKA_RENKLERI, OYUNCU, type HalkaRengi } from './ayarlar';

// Oyuncunun telefonunda hatırlanan iki ayar (Kemal, 19 Kasım 2026): kolay mod ve halkanın rengi. Oyunun içindeki küçük
// ayar menüsü ve ana ekrandaki Ayarlar aynı yeri okur ve yazar. 3B koddan bağımsız (ana ekran bunun için 3B yüklemez).
const KOLAY_ANAHTARI = 'minigolf.kolayMod';
const HALKA_ANAHTARI = 'minigolf.halkaRengi';

export function kolayOku(): boolean {
  try {
    const v = window.localStorage.getItem(KOLAY_ANAHTARI);
    return v === null ? OYUNCU.kolayMod : v === '1';
  } catch {
    return OYUNCU.kolayMod;
  }
}

export function kolayYaz(acik: boolean): void {
  try {
    window.localStorage.setItem(KOLAY_ANAHTARI, acik ? '1' : '0');
  } catch {
    // Tarayıcı saklamaya izin vermiyorsa ayar yalnız bu açılışta geçerli.
  }
}

export function halkaOku(): HalkaRengi {
  try {
    const v = window.localStorage.getItem(HALKA_ANAHTARI);
    return (HALKA_RENKLERI as readonly string[]).includes(v ?? '') ? (v as HalkaRengi) : OYUNCU.halkaRengi;
  } catch {
    return OYUNCU.halkaRengi;
  }
}

export function halkaYaz(r: HalkaRengi): void {
  try {
    window.localStorage.setItem(HALKA_ANAHTARI, r);
  } catch {
    // Saklanamazsa seçim yalnız bu açılışta geçerli.
  }
}
