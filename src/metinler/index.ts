import tr from './tr.json' with { type: 'json' };
import enHam from './en.json' with { type: 'json' };

// Ekrandaki bütün yazılar buradan gelir; koda yazı gömülmez.
// İki dil: Türkçe ve İngilizce. Yeni yazı iki dosyaya birden eklenir.
// İngilizcede eksik ya da fazla anahtar olursa derleme hata verir.
export type MetinAnahtari = keyof typeof tr;
const en: Record<MetinAnahtari, string> = enHam;
// Fazla anahtar denetimi: İngilizcede Türkçede olmayan bir anahtar varsa burada hata çıkar.
const _fazlaYok: Record<keyof typeof enHam, string> = tr;
void _fazlaYok;

export type Dil = 'tr' | 'en';
const SOZLUKLER: Record<Dil, Record<MetinAnahtari, string>> = { tr, en };

// Seçili dil (Kemal, 5 Aralık 2026: "Minigolf'e dil seçimi ekle"). Oyuncu Ayarlar'dan seçer, seçim telefonda
// hatırlanır; ilk açılış Türkçe.
export const DILLER: readonly Dil[] = ['tr', 'en'];
const DIL_ANAHTARI = 'minigolf.dil';

function kayitliDil(): Dil {
  try {
    const v = window.localStorage.getItem(DIL_ANAHTARI);
    return v === 'en' ? 'en' : 'tr';
  } catch {
    return 'tr';
  }
}

let dil: Dil = typeof window === 'undefined' ? 'tr' : kayitliDil();
if (typeof document !== 'undefined') document.documentElement.lang = dil;

// Dili değiştirir ve telefonda saklar. Ekranın yeniden çizilmesi çağıranın işi (Ayarlar).
export function dilSec(yeni: Dil): void {
  dil = yeni;
  if (typeof document !== 'undefined') document.documentElement.lang = yeni;
  try {
    window.localStorage.setItem(DIL_ANAHTARI, yeni);
  } catch {
    // Tarayıcı saklamaya izin vermiyorsa seçim yalnız bu açılışta geçerli.
  }
}

export const seciliDil = (): Dil => dil;

// Metni seçili dilde verir; {0}, {1} yerine verilen değerler gelir. {0|tekil|çoğul}: değer 1 ise tekil, değilse (ya da değer
// verilmediyse) çoğul yazılır (İngilizce: 1 stroke, 2 strokes; Türkçede sayıdan sonra çoğul yok).
export function m(anahtar: MetinAnahtari, ...degerler: (string | number)[]): string {
  let s = SOZLUKLER[dil][anahtar].replace(/\{(\d+)\|([^|{}]*)\|([^|{}]*)\}/g, (_, i, tekil, cogul) => (Number(degerler[i]) === 1 ? tekil : cogul));
  degerler.forEach((d, i) => {
    s = s.replace(`{${i}}`, String(d));
  });
  return s;
}
