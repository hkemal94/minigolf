// SES VE TİTREŞİM (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 5.1). Tek yer: iki kanal (müzik ve efekt), ortak ses
// seviyesi, titreşim. Kanal kapalıysa ya da seviye 0'sa hiçbir şey çalmaz. Oyunda henüz ses dosyası yok: aşağıdaki
// listeler boş, bu yüzden oyun sessizdir. Gerçek sesler gelince yalnız SES_DOSYALARI ve MUZIK_DOSYALARI doldurulur
// (kaynağı Kemal'e sorulur, docs/lisanslar.md'ye girer). Titreşim telefonda navigator.vibrate varsa çalışır (web'de
// iPhone Safari desteklemez). Ayarlar telefonda hatırlanır (minigolf.ses). Ekrandan ve 3B koddan ayrı.

export type SesOlayi = 'vurus' | 'carpma' | 'delik';

// DENEME: dosya yolları boş (ses yok). Ör. delik: ['./sesler/delik.mp3'] gibi dolar; birden çoksa sırayla değişir.
export const SES_DOSYALARI: Record<SesOlayi, string[]> = {
  vurus: [],
  carpma: [],
  delik: [],
};
// DENEME: müzik (ortam) dosyası yok
export const MUZIK_DOSYALARI: string[] = [];

export interface SesAyari {
  muzik: boolean;
  efekt: boolean;
  seviye: number; // 0-100, iki kanala ortak
  titresim: boolean;
}

export const VARSAYILAN_SES: SesAyari = { muzik: true, efekt: true, seviye: 100, titresim: true };
const ANAHTAR = 'minigolf.ses';

export function sesAyariOku(): SesAyari {
  try {
    const v = JSON.parse(window.localStorage.getItem(ANAHTAR) ?? 'null') as Partial<SesAyari> | null;
    if (!v || typeof v !== 'object') return { ...VARSAYILAN_SES };
    const evet = (k: 'muzik' | 'efekt' | 'titresim') => (typeof v[k] === 'boolean' ? (v[k] as boolean) : VARSAYILAN_SES[k]);
    const seviye = typeof v.seviye === 'number' && v.seviye >= 0 && v.seviye <= 100 ? Math.round(v.seviye) : VARSAYILAN_SES.seviye;
    return { muzik: evet('muzik'), efekt: evet('efekt'), seviye, titresim: evet('titresim') };
  } catch {
    return { ...VARSAYILAN_SES };
  }
}

let ayar: SesAyari = typeof window === 'undefined' ? { ...VARSAYILAN_SES } : sesAyariOku();
let muzikCalar: HTMLAudioElement | null = null;
const sira: Record<SesOlayi, number> = { vurus: 0, carpma: 0, delik: 0 };

// Ayar değişince Ayarlar çağırır: hemen geçerli olur ve telefonda saklanır.
export function sesAyarla(yeni: SesAyari): void {
  ayar = { ...yeni };
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify(ayar));
  } catch {
    // Saklanamazsa ayar yalnız bu açılışta geçerli.
  }
  muzikGuncelle();
}

export const sesAyari = (): SesAyari => ayar;

// Kanalın gerçek ses düzeyi (0-1); kapalıysa 0
export function kanalDuzeyi(a: SesAyari, kanal: 'muzik' | 'efekt'): number {
  if (!a[kanal]) return 0;
  return Math.max(0, Math.min(100, a.seviye)) / 100;
}

export const titresimVarMi = () => typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';

// Titreşim: ayar kapalıysa ya da telefon desteklemiyorsa hiçbir şey olmaz.
export function titret(desen: number | number[]): void {
  if (!ayar.titresim || !titresimVarMi()) return;
  try {
    navigator.vibrate(desen);
  } catch {
    // Titreşim yoksa geçilir
  }
}

// Oyun olayının efekt sesi (dosya yoksa sessiz).
export function efekt(o: SesOlayi): void {
  const liste = SES_DOSYALARI[o];
  const duzey = kanalDuzeyi(ayar, 'efekt');
  if (duzey === 0 || liste.length === 0 || typeof Audio !== 'function') return;
  try {
    const a = new Audio(liste[sira[o]++ % liste.length]);
    a.volume = duzey;
    void a.play().catch(() => {});
  } catch {
    // Ses çalınamazsa oyun sessiz sürer
  }
}

// Müzik kanalı: dosya varsa döngüde çalar; kapalıysa durur. Tarayıcı ilk dokunuştan önce çalmaya izin vermeyebilir.
function muzikGuncelle(): void {
  const duzey = kanalDuzeyi(ayar, 'muzik');
  if (duzey === 0 || MUZIK_DOSYALARI.length === 0 || typeof Audio !== 'function') {
    muzikCalar?.pause();
    return;
  }
  try {
    if (!muzikCalar) {
      muzikCalar = new Audio(MUZIK_DOSYALARI[0]);
      muzikCalar.loop = true;
    }
    muzikCalar.volume = duzey;
    void muzikCalar.play().catch(() => {});
  } catch {
    // Müzik çalınamazsa oyun sessiz sürer
  }
}

// Ses dosyası var mı (Ayarlar'daki "Sesler yakında" notu bunu okur)
export const sesDosyasiVar = () => MUZIK_DOSYALARI.length > 0 || Object.values(SES_DOSYALARI).some((l) => l.length > 0);
