// SES VE TİTREŞİM (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 5.1). Tek yer: üç kanal (müzik, efekt ve ortam; ortam
// sesi src/ses/ortam.ts, kendi seviyesiyle), ortak ses
// seviyesi, titreşim. Kanal kapalıysa ya da seviye 0'sa hiçbir şey çalmaz. Efektler (9 Aralık 2026, Kemal: CC0 sesler)
// public/sesler/efekt/ altında, OGG ve MP3; kaynak ve lisans docs/lisanslar.md. Efekt sesi ortam sesiyle aynı ses bağlamından
// (Web Audio) çalar: iPhone'da da seviyesi uyar, ilk dokunuştan önce çalmaz. Topun yuvarlanma sesi ayrı: src/ses/yuvarlanma.ts.
// Titreşim telefonda navigator.vibrate varsa çalışır (web'de
// iPhone Safari desteklemez; desenler aşağıda TITRESIM, Kemal 8 Aralık). Ayarlar telefonda hatırlanır (minigolf.ses). Ekrandan ve 3B koddan ayrı.

import type { Zemin } from '../oyun/zeminler';
import { turunDosyalari, turunSesi, type SesTuru, type TurOlayi } from './turSesleri';
import { calanBaglam, ortamDuzeyiAyarla, ortamKis, sesBaglami, sesDosyasiYukle } from './ortam';

export type SesOlayi = 'vurus' | 'carpma' | 'delik' | 'su' | 'basari' | 'turSonu' | 'menu';

// Tura göre değişen dört ses (vuruş, çarpma, delik, su): eşleme src/ses/turSesleri.ts (Kemal, 22 Aralık 2026). Çalan tur delik ekranı açılınca
// seçilir (sesTuruAyarla). Bütün turlarda aynı kalanlar burada (public/sesler/efekt/<ad>.ogg|mp3; 9 Aralık 2026).
type OrtakOlay = Exclude<SesOlayi, TurOlayi>;
export const ORTAK_SESLER: Record<OrtakOlay, string[]> = {
  basari: ['basari'], // delik par altında bitti (deliğe giriş sesinden hemen sonra)
  turSonu: ['tur-sonu'], // turun son deliği bitip tur sonu açılınca; bütün turlarda tek ses (Kemal, 22 Aralık 2026)
  menu: [], // menü tık dosya değil, kodla üretilir (menuTiki, aşağıda; Kemal 9 Aralık)
};
let sesTuru: SesTuru = 'stadyum';
export const sesTuruAyarla = (t: SesTuru): void => {
  sesTuru = t;
};
const dosyalar = (o: SesOlayi, zemin: Zemin | null): string[] => (o in ORTAK_SESLER ? ORTAK_SESLER[o as OrtakOlay] : turunSesi(sesTuru, o as TurOlayi, zemin));
const EFEKT_KLASORU = `${import.meta.env.BASE_URL}sesler/efekt/`;
// Karar (Kemal, 9 Aralık 2026): delikte müzik yok; yalnız ortam sesi ve efektler. Müzik dosyası eklenmez.
export const MUZIK_DOSYALARI: string[] = [];

export interface SesAyari {
  muzik: boolean;
  efekt: boolean;
  seviye: number; // 0-100, bütün kanallara ortak
  titresim: boolean;
  ortam: boolean; // ortam sesi (rüzgâr, dalga, kuşlar; 8 Aralık 2026)
  ortamSeviye: number; // 0-100, ortam kanalının kendi seviyesi
}

// İlk açılıştaki değerler (kayıtlı tercihi olan oyuncunun seçimi korunur; sesAyariOku telefondakini okur):
// - Ses seviyesi: Karar (Kemal, 9 Aralık 2026) "orta" (eskiden en yüksek, 100). Orta = 50.
// - Ortam sesi: açık; seviyesi Karar (Kemal, 9 Aralık 2026) "daha kısık" (eskiden %35). Yeni değer DENEME: %20.
export const VARSAYILAN_SES: SesAyari = { muzik: true, efekt: true, seviye: 50, titresim: true, ortam: true, ortamSeviye: 20 /* DENEME */ };
const ANAHTAR = 'minigolf.ses';

export function sesAyariOku(): SesAyari {
  try {
    const v = JSON.parse(window.localStorage.getItem(ANAHTAR) ?? 'null') as Partial<SesAyari> | null;
    if (!v || typeof v !== 'object') return { ...VARSAYILAN_SES };
    const evet = (k: 'muzik' | 'efekt' | 'titresim' | 'ortam') => (typeof v[k] === 'boolean' ? (v[k] as boolean) : VARSAYILAN_SES[k]);
    const yuzde = (k: 'seviye' | 'ortamSeviye') => (typeof v[k] === 'number' && (v[k] as number) >= 0 && (v[k] as number) <= 100 ? Math.round(v[k] as number) : VARSAYILAN_SES[k]);
    return { muzik: evet('muzik'), efekt: evet('efekt'), seviye: yuzde('seviye'), titresim: evet('titresim'), ortam: evet('ortam'), ortamSeviye: yuzde('ortamSeviye') };
  } catch {
    return { ...VARSAYILAN_SES };
  }
}

let ayar: SesAyari = typeof window === 'undefined' ? { ...VARSAYILAN_SES } : sesAyariOku();
let muzikCalar: HTMLAudioElement | null = null;
const sira: Record<SesOlayi, number> = { vurus: 0, carpma: 0, delik: 0, su: 0, basari: 0, turSonu: 0, menu: 0 };

// Ayar değişince Ayarlar çağırır: hemen geçerli olur ve telefonda saklanır.
export function sesAyarla(yeni: SesAyari): void {
  ayar = { ...yeni };
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify(ayar));
  } catch {
    // Saklanamazsa ayar yalnız bu açılışta geçerli.
  }
  muzikGuncelle();
  ortamDuzeyiAyarla(kanalDuzeyi(ayar, 'ortam'));
}

export const sesAyari = (): SesAyari => ayar;

// Kanalın gerçek ses düzeyi (0-1); kapalıysa 0. Ortam: ortak seviye × ortamın kendi seviyesi.
export function kanalDuzeyi(a: SesAyari, kanal: 'muzik' | 'efekt' | 'ortam'): number {
  if (!a[kanal]) return 0;
  const ortak = Math.max(0, Math.min(100, a.seviye)) / 100;
  return kanal === 'ortam' ? (ortak * Math.max(0, Math.min(100, a.ortamSeviye))) / 100 : ortak;
}
ortamDuzeyiAyarla(kanalDuzeyi(ayar, 'ortam'));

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

// Efektlerin kendi seviyeleri (1 = dosyanın seviyesi); sonra Ayarlar'daki seviyeyle çarpılır. DENEME (kulakla denenmedi).
export const EFEKT_SEVIYESI: Record<SesOlayi, number> = { vurus: 1, carpma: 0.7, delik: 1, su: 0.8, basari: 0.6, turSonu: 0.6, menu: 0.5 };

const hazirlanan = new Set<SesTuru>();
// Çalan turun efekt dosyalarını önden indirir (ilk çarpma gecikmesin); her tur için bir kez.
function efektleriHazirla(b: AudioContext): void {
  if (hazirlanan.has(sesTuru)) return;
  hazirlanan.add(sesTuru);
  for (const ad of [...turunDosyalari(sesTuru), ...Object.values(ORTAK_SESLER).flat()]) void sesDosyasiYukle(b, EFEKT_KLASORU, ad);
}

// Oyun olayının efekt sesi (dosya yoksa sessiz). kat: bu çalışın seviyesi (çarpmada hıza göre; 0-1).
// zemin: vuruşta topun durduğu zemin (turSesleri.ts).
export function efekt(o: SesOlayi, kat = 1, zemin: Zemin | null = null): void {
  const liste = dosyalar(o, zemin);
  const duzey = kanalDuzeyi(ayar, 'efekt') * EFEKT_SEVIYESI[o] * kat;
  if (duzey <= 0 || liste.length === 0) return;
  const b = calanBaglam();
  if (!b) return;
  efektleriHazirla(b);
  const ad = liste[sira[o]++ % liste.length];
  void sesDosyasiYukle(b, EFEKT_KLASORU, ad).then((t) => {
    if (!t || b.state !== 'running') return;
    try {
      const k = b.createBufferSource();
      k.buffer = t;
      const g = b.createGain();
      g.gain.value = duzey;
      k.connect(g);
      g.connect(b.destination);
      k.onended = () => {
        k.disconnect();
        g.disconnect();
      };
      ortamKis(); // ortam sesi kısa süre hafifçe kısılır
      k.start();
    } catch {
      // Ses çalınamazsa oyun sessiz sürer
    }
  });
}

// Efekt ve yuvarlanma dosyalarını önden indirir (delik ekranı açılınca çağrılır; ilk dokunuştan önce de çözülebilir).
export function efektleriOndenYukle(): void {
  const b = sesBaglami();
  if (!b) return;
  efektleriHazirla(b);
  for (const z of ['tahta', 'tas', 'cim', 'kum']) void sesDosyasiYukle(b, EFEKT_KLASORU, `yuvarlanma-${z}`);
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
  efekt('carpma', carpmaSesi(hiz));
  titret(desen);
}

// Çarpma sesinin seviyesi hıza göre (DENEME, kulakla denenmedi): titreşim eşiğinde (enAzHiz) %30, tamHiz ve üstünde %100.
export const CARPMA_SESI = { enAz: 0.3, tamHiz: 5 } as const; // tamHiz: m/sn
export const carpmaSesi = (hiz: number): number =>
  CARPMA_SESI.enAz + (1 - CARPMA_SESI.enAz) * Math.min(1, Math.max(0, (hiz - TITRESIM.enAzHiz) / (CARPMA_SESI.tamHiz - TITRESIM.enAzHiz)));

// Top deliğe girdi: efekt sesi ve deliğe giriş titreşimi. parAlti: delik par altında bitti (başarı ezgisi de çalar).
export function deligeGirdi(parAlti = false): void {
  efekt('delik');
  titret(TITRESIM.delik);
  if (parAlti) window.setTimeout(() => efekt('basari'), BASARI_GECIKME * 1000);
}
// Başarı ezgisi deliğe giriş sesinden bu kadar saniye sonra (DENEME).
export const BASARI_GECIKME = 0.35;

// Top suya düştü (14'teki birikinti, Fener'de deniz).
export const suyaDustu = (): void => efekt('su');

// Efekt ya da müzik dosyası var mı (Ayarlar'daki "efekt sesleri ve müzik yakında" notu bunu okur; ortam sesi sayılmaz)
export const sesDosyasiVar = () => MUZIK_DOSYALARI.length > 0 || turunDosyalari(sesTuru).length > 0;

// MENÜ TIKI (Kemal, 9 Aralık 2026): dosya yok, kodla üretilir. Kısa, yumuşak "tahta blok" tıkı: tahta tınısında kısa bir ton
// ve çok kısa bir gürültü vuruşu, birkaç milisaniyede söner. Efekt sesi ayarına uyar. Değerler DENEME (kulakla denenmedi).
export const MENU_TIKI = {
  seviye: 0.12, // efekt düzeyinin bu katı (düşük)
  ton: 1250, // Hz: tahta bloğun tınısı
  sure: 0.045, // sn: sönme
  vurus: 0.006, // sn: baştaki gürültü vuruşu
} as const;
let gurultu: AudioBuffer | null = null;
export function menuTiki(): void {
  const duzey = kanalDuzeyi(ayar, 'efekt') * MENU_TIKI.seviye;
  if (duzey <= 0) return;
  const b = calanBaglam();
  if (!b) return;
  try {
    const s = b.currentTime;
    const cikis = b.createGain();
    cikis.gain.value = duzey;
    cikis.connect(b.destination);
    // Tını: hızla sönen kısa ton (perdesi biraz iner)
    const o = b.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(MENU_TIKI.ton, s);
    o.frequency.exponentialRampToValueAtTime(MENU_TIKI.ton * 0.85, s + MENU_TIKI.sure);
    const og = b.createGain();
    og.gain.setValueAtTime(0.0001, s);
    og.gain.exponentialRampToValueAtTime(1, s + 0.001);
    og.gain.exponentialRampToValueAtTime(0.0001, s + MENU_TIKI.sure);
    o.connect(og);
    og.connect(cikis);
    // Vuruş: süzgeçten geçmiş çok kısa gürültü (tahtaya değme)
    if (!gurultu) {
      gurultu = b.createBuffer(1, Math.ceil(b.sampleRate * MENU_TIKI.vurus), b.sampleRate);
      const v = gurultu.getChannelData(0);
      for (let i = 0; i < v.length; i++) v[i] = (Math.random() * 2 - 1) * (1 - i / v.length);
    }
    const n = b.createBufferSource();
    n.buffer = gurultu;
    const bp = b.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = MENU_TIKI.ton * 2;
    bp.Q.value = 2;
    const ng = b.createGain();
    ng.gain.value = 0.5;
    n.connect(bp);
    bp.connect(ng);
    ng.connect(cikis);
    o.start(s);
    o.stop(s + MENU_TIKI.sure + 0.01);
    n.start(s);
    o.onended = () => {
      o.disconnect();
      og.disconnect();
      n.disconnect();
      bp.disconnect();
      ng.disconnect();
      cikis.disconnect();
    };
  } catch {
    // Ses çalınamazsa sessiz
  }
}

// Menü düğmelerine tık sesi: sayfadaki her düğme (oyun alanının kendisi hariç; vuruş orada). Bir kez bağlanır (src/main.tsx).
let tikBagli = false;
export function menuTikiniBagla(): void {
  if (tikBagli || typeof document === 'undefined') return;
  tikBagli = true;
  document.addEventListener(
    'click',
    (e) => {
      const hedef = e.target instanceof Element ? e.target.closest('button, [role="button"], [role="switch"]') : null;
      if (!hedef || (hedef as HTMLButtonElement).disabled || hedef.closest('.oy-alan')) return;
      menuTiki();
    },
    true,
  );
}
