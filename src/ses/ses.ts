// SES VE TİTREŞİM (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 5.1). Tek yer: iki kanal (müzik ve efekt), ortak ses
// seviyesi, titreşim. Kanal kapalıysa ya da seviye 0'sa hiçbir şey çalmaz. Oyunda henüz ses dosyası yok: aşağıdaki
// listeler boş, bu yüzden oyun sessizdir. Gerçek sesler gelince yalnız SES_DOSYALARI ve MUZIK_DOSYALARI doldurulur
// (kaynağı Kemal'e sorulur, docs/lisanslar.md'ye girer). Titreşim telefonda navigator.vibrate varsa çalışır (web'de
// iPhone Safari desteklemez; desenler aşağıda TITRESIM, Kemal 8 Aralık). Ayarlar telefonda hatırlanır (minigolf.ses). Ekrandan ve 3B koddan ayrı.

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

// TİTREŞİM DESENLERİ (Kemal, 8 Aralık 2026; onaylı, DENEME değil). Değerler yalnız burada; milisaniye.
// - Çarpma (duvar, engel, kenar): şiddete göre hafif ya da orta, çok kısa. Art arda hızlı çarpmalarda araya bekleme girer,
//   titreşimler üst üste binmez. Çok yumuşak değmeler (duvar boyunca sürtünme) titretmez.
// - Deliğe giriş: ayrı, belirgin ama abartısız desen (titreşim, ara, titreşim).
// - Vuruş anında titreşim yok (Kemal saymadı).
// Hepsi Ayarlar → Titreşim'e bağlı (varsayılan açık); "Animasyonları azalt" açıkken de çalışır.
// Web'de iPhone Safari desteklemez; Android'de ve ileride telefon uygulamasında çalışır.
export const TITRESIM = {
  carpmaHafif: 8, // ms
  carpmaOrta: 18, // ms
  ortaHiz: 2.5, // m/sn: bu hızdan sert çarpma "orta"
  enAzHiz: 0.6, // m/sn: bundan yumuşak değme titretmez
  carpmaBekleme: 90, // ms: iki çarpma titreşimi arasında en az bu kadar
  delik: [25, 50, 45] as number[], // ms: titreşim, ara, titreşim
} as const;

// Çarpmanın titreşimi: hıza göre süre; çok yumuşaksa null
export const carpmaDeseni = (hiz: number): number | null => (hiz < TITRESIM.enAzHiz ? null : hiz >= TITRESIM.ortaHiz ? TITRESIM.carpmaOrta : TITRESIM.carpmaHafif);

let sonCarpma = -Infinity;
// Top duvara, engele, kenara çarptı (Sahne her karede en sert çarpmanın hızını verir): efekt sesi ve kısa titreşim.
export function carpma(hiz: number, simdi: number = performance.now()): void {
  const desen = carpmaDeseni(hiz);
  if (desen === null || simdi - sonCarpma < TITRESIM.carpmaBekleme) return;
  sonCarpma = simdi;
  efekt('carpma');
  titret(desen);
}

// Top deliğe girdi: efekt sesi ve deliğe giriş titreşimi.
export function deligeGirdi(): void {
  efekt('delik');
  titret(TITRESIM.delik);
}

// Ses dosyası var mı (Ayarlar'daki "Sesler yakında" notu bunu okur)
export const sesDosyasiVar = () => MUZIK_DOSYALARI.length > 0 || Object.values(SES_DOSYALARI).some((l) => l.length > 0);
