// GİZLİ DENEME ANAHTARI (Kemal, 5 Aralık 2026: "deneme sürecinde bana tüm bölümler açık olsun, ben olduğumu anla";
// seçim "gizli deneme anahtarı", dört oyunda aynı). Ayarlar'daki Sürüm satırına 7 kez art arda dokununca kod penceresi
// açılır; doğru kod girilince bu telefon "deneme" olur ve telefonda hatırlanır. Deneme modunda turların yıldız kilidi
// açık; yıldız, tur sonucu, pul normal işler (kilit açmak ilerlemeyi doldurmaz). Delikleri henüz olmayan tur yine
// oynanmaz. Kod: src/oyun/ayarlar.ts → DENEME_KODU. Mağaza sürümünden önce kalkar.
import { DENEME_KODU } from './ayarlar';

const ANAHTAR = 'minigolf.denemeModu';

function oku(): boolean {
  try {
    return window.localStorage.getItem(ANAHTAR) === '1';
  } catch {
    return false;
  }
}

let acik = typeof window !== 'undefined' ? oku() : false;

export const denemeAcikMi = (): boolean => acik;

export function denemeAyarla(ac: boolean): void {
  acik = ac;
  try {
    if (ac) window.localStorage.setItem(ANAHTAR, '1');
    else window.localStorage.removeItem(ANAHTAR);
  } catch {
    // Saklanamazsa yalnız bu açılışta geçerli.
  }
}

// Kod doğruysa deneme modunu açar.
export function denemeKoduDene(kod: string): boolean {
  if (kod.trim() !== DENEME_KODU) return false;
  denemeAyarla(true);
  return true;
}

// Sürüm satırına art arda dokunuş: dokunuşlar arası en çok 1,5 sn; yedincide true döner.
const GEREKEN_DOKUNUS = 7;
const DOKUNUS_ARASI = 1500;
let sayac = 0;
let son = 0;
export function surumDokunusu(simdi = Date.now()): boolean {
  sayac = simdi - son <= DOKUNUS_ARASI ? sayac + 1 : 1;
  son = simdi;
  if (sayac < GEREKEN_DOKUNUS) return false;
  sayac = 0;
  return true;
}
