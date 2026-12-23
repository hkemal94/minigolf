import { useEffect } from 'react';

// ORTAM SESİ (Kemal, 8 Aralık 2026: adayları dinledi, "çok beğendi"; tasarım belgesi 5.1.1). Müzik değil: turun yerinin
// arka plan sesi. İki katman:
// - ZEMİN: rüzgâr, dalga, cırcır, uzak kalabalık. Her zemin iki ayrı dosyadan (farklı yerden kesilmiş, farklı uzunlukta)
//   iki katman çalar. Her katman dosyanın rastgele bir yerinden rastgele uzunlukta parçalar çalar; parçalar birbirine
//   yumuşak çapraz geçişle (ZEMIN_GECIS) bağlanır. Böylece aynı yer aynı sırayla tekrar gelmez (Kemal: Stadyum'da
//   "döngü kısa, kuşlar hep aynı çalıyor, baş ağrıtır").
// - SEYREK: kuş, martı, köpek, kedi, çocuk sesi, yaprak. Kuşlar zeminden çıktı; her biri ayrı kısa kesit. Her tür kendi
//   rastgele aralığıyla çalar; art arda aynı kesit gelmez; seviye ±3 dB, sağ-sol konumu ±0,6, hız ±%4 oynar; aynı anda
//   en çok 2 seyrek ses.
// Ana ekran ve menülerde ortam sesi yok (yalnız delikte; menü sade kalır, ayar değiştirirken arkada ses dolaşmaz).
// Seviye: Ayarlar → Ses → Ortam sesi (varsayılan açık, %20 DENEME, 9 Aralık 2026; src/ses/ses.ts). Efekt çalınca ortam kısa süre kısılır (ortamKis).
// Web Audio ile çalar: iPhone'da ilk dokunuştan önce ses başlamaz (tarayıcı kuralı), ilk dokunuşta açılır. Sekme arka plana
// gidince durur, dönünce sürer. Dosyalar public/sesler/ortam/ (OGG; çalamayan tarayıcıda aynı sesin MP3'ü). Kaynak ve
// lisans: docs/lisanslar.md (hepsi CC0, OpenGameArt). Ekrandan ve 3B koddan ayrı.

export type OrtamTuru = 'stadyum' | 'fener';
type Kategori = 'kus' | 'marti' | 'kopek' | 'kedi' | 'cocuk' | 'yaprak';

// Seyrek seslerin kesitleri (public/sesler/ortam/<ad>.ogg|mp3)
export const SEYREK_ORNEKLER: Record<Kategori, string[]> = {
  kus: ['kus-1', 'kus-2', 'kus-3', 'kus-4', 'kus-5', 'kus-6'],
  marti: ['marti-1', 'marti-2', 'marti-3', 'marti-4'],
  kopek: ['kopek-1', 'kopek-2'],
  kedi: ['kedi-1', 'kedi-2', 'kedi-3'],
  cocuk: ['cocuk-1', 'cocuk-2', 'cocuk-3'],
  yaprak: ['yaprak-1', 'yaprak-2', 'yaprak-3'],
};

type Zemin = { dosya: string; kazanc: number };
type Seyrek = { tur: Kategori; aralik: [number, number]; kazanc: number }; // aralik: saniye, en az / en çok
type Karisim = { zemin: Zemin[]; seyrek: Seyrek[] };

// TUR KARIŞIMLARI (8 Aralık 2026). kazanc: katmanın payı (1 = dosyanın kendi seviyesi); hepsi sonra Ayarlar'daki ortam
// seviyesiyle çarpılır. Aralıklar saniye: bir türün iki sesi arasında en az / en çok.
export const KARISIMLAR: Record<OrtamTuru, Karisim> = {
  // Stadyum (gündüz, zeytinlik içindeki stat): hafif rüzgâr + çok kısık uzak kalabalık; arada kuş, çocuk, köpek, kedi, yaprak.
  stadyum: {
    zemin: [
      { dosya: 'ruzgar-hafif-a', kazanc: 0.8 },
      { dosya: 'ruzgar-hafif-b', kazanc: 0.6 },
      { dosya: 'kalabalik-uzak-a', kazanc: 0.22 },
      { dosya: 'kalabalik-uzak-b', kazanc: 0.16 },
    ],
    seyrek: [
      { tur: 'kus', aralik: [15, 60], kazanc: 0.7 },
      { tur: 'cocuk', aralik: [40, 120], kazanc: 0.45 },
      { tur: 'kopek', aralik: [45, 150], kazanc: 0.4 },
      { tur: 'kedi', aralik: [45, 150], kazanc: 0.45 },
      { tur: 'yaprak', aralik: [25, 80], kazanc: 0.5 },
    ],
  },
  // Fener (Fener Burnu): kıyıya vuran dalga + açık alanda rüzgâr + çok hafif cırcır; arada martı, kedi, köpek.
  // Köpek burada daha seyrek (60–180 sn): burun ıssız, köpek uzaktan ve az duyulsun.
  // 14 Aralık 2026 (Kemal; tur gün ışığında): "cırcır böceği kısılsın, deniz ve rüzgâr öne çıksın". Önce: dalga 0,85 + 0,6,
  // rüzgâr 0,5 + 0,38, cırcır 0,35 + 0,25. Değerler DENEME.
  fener: {
    zemin: [
      { dosya: 'dalga-kiyi-a', kazanc: 1.0 },
      { dosya: 'dalga-kiyi-b', kazanc: 0.75 },
      { dosya: 'ruzgar-acik-alan-a', kazanc: 0.65 },
      { dosya: 'ruzgar-acik-alan-b', kazanc: 0.5 },
      { dosya: 'circir-aksam-a', kazanc: 0.08 },
      { dosya: 'circir-aksam-b', kazanc: 0.05 },
    ],
    seyrek: [
      { tur: 'marti', aralik: [20, 70], kazanc: 0.6 },
      { tur: 'kedi', aralik: [45, 150], kazanc: 0.4 },
      { tur: 'kopek', aralik: [60, 180], kazanc: 0.3 },
    ],
  },
};

export const ORTAM = {
  giris: 1.5, // sn: delik başlayınca yumuşak giriş
  cikis: 1.5, // sn: delikten çıkınca yumuşak çıkış
  zeminGecis: 1.8, // sn: zemin parçaları arasındaki çapraz geçiş
  zeminParca: [7, 16] as [number, number], // sn: bir zemin parçasının uzunluğu (dosya kısaysa dosya kadar)
  enCokSeyrek: 2, // aynı anda en çok seyrek ses
  seviyeOynama: 3, // dB: seyrek sesin seviyesi ± bu kadar
  konum: 0.6, // sağ-sol: −0,6 … +0,6
  hizOynama: 0.04, // ±%4 hız (perde)
  doluyBekle: [2, 5] as [number, number], // sn: iki seyrek ses çalarken sıradaki bu kadar sonra yeniden dener
  kisma: 0.6, // efekt çalınca ortam bu kata iner (≈ −4,4 dB) …
  kismaSure: 0.25, // … bu kadar saniye
} as const;

// ---------- Deneme (yalnız ?bot=1): ?ortamHiz=N aralıkları N kat kısaltır; günlük window.__ortam'da.
type Kayit = { sn: number; olay: string; tur?: string; ornek?: string; aktif?: number; db?: number; konum?: number; hiz?: number };
const adres = typeof window === 'undefined' ? null : new URLSearchParams(window.location.search);
const BOT = adres?.has('bot') ?? false;
const HIZ = BOT ? Math.max(1, Number(adres?.get('ortamHiz')) || 1) : 1;
const gunluk: Kayit[] = [];
const acilis = typeof performance === 'undefined' ? 0 : performance.now();
// Günlükteki zaman: oyunun saniyesi (hızlandırılmışsa hızlandırılmış saniye)
const simdiSn = () => ((performance.now() - acilis) / 1000) * HIZ;
function yaz(k: Omit<Kayit, 'sn'>) {
  if (!BOT) return;
  gunluk.push({ sn: Math.round(simdiSn() * 100) / 100, ...k });
}
if (BOT && typeof window !== 'undefined') (window as unknown as { __ortam: unknown }).__ortam = { gunluk, durum: () => ({ baglam: baglam?.state ?? 'yok', tur: oturum?.tur ?? null, duzey, seyrekAktif: oturum?.aktif ?? 0 }) };

// ---------- Ses bağlamı: ilk dokunuşta açılır (iPhone kuralı)
type Pencere = typeof window & { webkitAudioContext?: typeof AudioContext };
let baglam: AudioContext | null = null;
let ana: GainNode | null = null; // Ayarlar'daki ortam düzeyi
let kis: GainNode | null = null; // efekt çalınca kısma
let duzey = 0; // 0-1 (src/ses/ses.ts verir)

function baglamKur(): AudioContext | null {
  if (baglam) return baglam;
  const S = typeof window === 'undefined' ? undefined : window.AudioContext ?? (window as Pencere).webkitAudioContext;
  if (!S) return null;
  try {
    // iPhone: ortam sesi telefonun sessiz anahtarına uyar, kullanıcının çaldığı müziği kesmez.
    const oturumu = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
    if (oturumu) oturumu.type = 'ambient';
  } catch {
    // desteklemeyen tarayıcı
  }
  try {
    baglam = new S();
  } catch {
    return null;
  }
  kis = baglam.createGain();
  ana = baglam.createGain();
  ana.gain.value = duzey;
  ana.connect(kis);
  kis.connect(baglam.destination);
  return baglam;
}

// Ses bir kez açıldı mı: arka plandan dönünce yeniden açılır (23 Aralık 2026: eskiden yalnız ortam sesi çalarken açılıyordu; menüdeyken
// ya da ortam sesi kapalıyken başka uygulamaya gidip dönünce oyun kapatılana kadar bütünüyle sessiz kalıyordu).
let acilmisti = false;

// Her dokunuşta bakılır: ses duraklamışsa (telefon görüşmesi, arka plan) açılır; çalışıyorsa bir şey yapmaz.
function kilidiAc() {
  const b = baglamKur();
  if (!b) return;
  const acildi = () => {
    if (b.state !== 'running') return;
    acilmisti = true;
    if (istenen && duzey > 0 && !oturum) oturumAc(istenen);
  };
  if (b.state !== 'running' && !document.hidden) void b.resume().then(acildi, () => {});
  else acildi();
}
if (typeof window !== 'undefined') {
  for (const o of ['pointerdown', 'touchend', 'keydown']) window.addEventListener(o, kilidiAc, true);
  document.addEventListener('visibilitychange', () => {
    if (!baglam) return;
    if (document.hidden) {
      void baglam.suspend().catch(() => {});
      yaz({ olay: 'arka-plan' });
    } else if (acilmisti) {
      kilidiAc();
      yaz({ olay: 'on-plan' });
    }
  });
}

// ---------- Dosyalar: OGG çalabilen tarayıcıda OGG, öbüründe MP3; bir kez yüklenir
const TABAN = `${import.meta.env.BASE_URL}sesler/ortam/`;
let uzanti: 'ogg' | 'mp3' | null = null;
function uzantiSec(): 'ogg' | 'mp3' {
  if (uzanti) return uzanti;
  try {
    uzanti = typeof Audio === 'function' && new Audio().canPlayType('audio/ogg; codecs="vorbis"') !== '' ? 'ogg' : 'mp3';
  } catch {
    uzanti = 'mp3';
  }
  return uzanti;
}
const tampon = new Map<string, Promise<AudioBuffer | null>>(); // anahtar: klasör + ad
async function coz(b: AudioContext, yol: string): Promise<AudioBuffer> {
  const veri = await (await fetch(yol)).arrayBuffer();
  return await new Promise<AudioBuffer>((tamam, hata) => {
    // Eski Safari yalnız geri çağırmalı biçimi bilir
    const p = b.decodeAudioData(veri, tamam, hata) as Promise<AudioBuffer> | undefined;
    p?.then(tamam, hata);
  });
}
// Bir ses dosyasını (klasör + ad, uzantısız) bir kez indirip çözer. Efektler ve yuvarlanma da kullanır (src/ses/ses.ts,
// src/ses/yuvarlanma.ts; klasörleri public/sesler/efekt/).
export function sesDosyasiYukle(b: AudioContext, klasor: string, ad: string): Promise<AudioBuffer | null> {
  let p = tampon.get(klasor + ad);
  if (!p) {
    const u = uzantiSec();
    p = coz(b, `${klasor}${ad}.${u}`)
      .catch(() => (u === 'ogg' ? coz(b, `${klasor}${ad}.mp3`) : Promise.reject(new Error(ad))))
      .catch(() => {
        tampon.delete(klasor + ad); // inemedi (internet yok): o an sessiz, bir sonraki çalışta yeniden denenir
        return null;
      });
    tampon.set(klasor + ad, p);
  }
  return p;
}
const yukle = (b: AudioContext, ad: string) => sesDosyasiYukle(b, TABAN, ad);

// Ses bağlamı (açılmamış olabilir: dosyalar yine de önden indirilip çözülür).
export const sesBaglami = (): AudioContext | null => baglamKur();

// Ortak ses bağlamı (efektler ve yuvarlanma da buradan çalar). İlk dokunuştan önce ya da sekme arka plandayken null.
export function calanBaglam(): AudioContext | null {
  const b = baglamKur();
  return b && b.state === 'running' ? b : null;
}

const rastgele = (a: number, b: number) => a + Math.random() * (b - a);
const dbKat = (db: number) => Math.pow(10, db / 20);

// Eşit güçlü geçiş eğrileri (gürültü gibi seslerde ortada çukur olmaz)
const EGRI = 64;
const girisEgrisi = new Float32Array(EGRI).map((_, i) => Math.sin(((i / (EGRI - 1)) * Math.PI) / 2));
const cikisEgrisi = new Float32Array(EGRI).map((_, i) => Math.cos(((i / (EGRI - 1)) * Math.PI) / 2));

// ---------- Bir turun çalan ortamı
type Oturum = {
  tur: OrtamTuru;
  veri: GainNode; // turun ortak düğümü (giriş / çıkış)
  kaynaklar: Set<AudioScheduledSourceNode>;
  zamanlayicilar: Set<number>;
  aktif: number; // çalan seyrek ses
  son: Partial<Record<Kategori, string>>; // türün son kesiti
  sonCalan: string | null; // en son çalan seyrek kesit (hangi türden olursa olsun)
  kapanis: number | null;
  bitti: boolean;
};
let oturum: Oturum | null = null;
let istenen: OrtamTuru | null = null;

function zamanla(o: Oturum, sn: number, is: () => void) {
  const z = window.setTimeout(() => {
    o.zamanlayicilar.delete(z);
    if (!o.bitti) is();
  }, sn * 1000);
  o.zamanlayicilar.add(z);
}

// Zemin katmanı: dosyanın rastgele yerinden rastgele uzunlukta parça; bir sonraki parça bu bitmeden ZEMIN_GECIS önce başlar.
function zeminKatmani(o: Oturum, b: AudioContext, t: AudioBuffer, kazanc: number, ad: string) {
  const g = b.createGain();
  g.gain.value = kazanc;
  g.connect(o.veri);
  const gecis = Math.min(ORTAM.zeminGecis, t.duration / 4);
  const kenar = 0.05; // dosyanın uçlarına (MP3 dolgusu) değmez
  let sonraki = b.currentTime + 0.05;
  let ilk = true;
  const parca = () => {
    if (o.bitti) return;
    const kullanilir = t.duration - 2 * kenar;
    const uzun = Math.min(kullanilir, rastgele(ORTAM.zeminParca[0], ORTAM.zeminParca[1]));
    const bas = kenar + Math.random() * Math.max(0, kullanilir - uzun);
    const k = b.createBufferSource();
    k.buffer = t;
    const p = b.createGain();
    k.connect(p);
    p.connect(g);
    const s = Math.max(sonraki, b.currentTime + 0.02);
    if (ilk) p.gain.setValueAtTime(1, s);
    else p.gain.setValueCurveAtTime(girisEgrisi, s, gecis);
    p.gain.setValueCurveAtTime(cikisEgrisi, s + uzun - gecis, gecis);
    k.start(s, bas, uzun);
    o.kaynaklar.add(k);
    k.onended = () => {
      o.kaynaklar.delete(k);
      k.disconnect();
      p.disconnect();
    };
    yaz({ olay: 'zemin', ornek: ad, hiz: Math.round(uzun * 10) / 10 });
    ilk = false;
    sonraki = s + uzun - gecis;
    // Bir sonraki parçayı başlamadan ~2 sn önce kur (bağlam duraklarsa saat de durur, zamanlayıcı yeniden bakar)
    const bak = () => {
      if (o.bitti) return;
      if (sonraki - b.currentTime > 2.5) zamanla(o, 1, bak);
      else parca();
    };
    zamanla(o, Math.max(0.5, sonraki - b.currentTime - 2.5), bak);
  };
  parca();
}

// Seyrek ses: türün sıradaki çalışı. Doluysa (2 ses çalıyorsa) birkaç saniye sonra yeniden dener.
function seyrekZamanla(o: Oturum, b: AudioContext, s: Seyrek, gecikme: number) {
  zamanla(o, gecikme / HIZ, () => {
    if (document.hidden || b.state !== 'running' || o.aktif >= ORTAM.enCokSeyrek) {
      yaz({ olay: 'bekle', tur: s.tur, aktif: o.aktif });
      seyrekZamanla(o, b, s, rastgele(ORTAM.doluyBekle[0], ORTAM.doluyBekle[1]));
      return;
    }
    void seyrekCal(o, b, s);
    seyrekZamanla(o, b, s, rastgele(s.aralik[0], s.aralik[1]));
  });
}

async function seyrekCal(o: Oturum, b: AudioContext, s: Seyrek) {
  const liste = SEYREK_ORNEKLER[s.tur];
  // Art arda aynı kesit gelmez: türün son kesiti ve en son çalan kesit seçilmez
  const adaylar = liste.filter((a) => a !== o.son[s.tur] && a !== o.sonCalan);
  const ad = (adaylar.length ? adaylar : liste)[Math.floor(Math.random() * (adaylar.length || liste.length))];
  o.son[s.tur] = ad;
  o.sonCalan = ad;
  o.aktif++;
  const birak = () => {
    o.aktif = Math.max(0, o.aktif - 1);
  };
  const t = await yukle(b, ad);
  if (!t || o.bitti) return birak();
  const k = b.createBufferSource();
  k.buffer = t;
  const hiz = 1 + rastgele(-ORTAM.hizOynama, ORTAM.hizOynama);
  k.playbackRate.value = hiz;
  const oynama = rastgele(-ORTAM.seviyeOynama, ORTAM.seviyeOynama);
  const g = b.createGain();
  g.gain.value = s.kazanc * dbKat(oynama);
  const konum = rastgele(-ORTAM.konum, ORTAM.konum);
  k.connect(g);
  let son: AudioNode = g;
  if (typeof b.createStereoPanner === 'function') {
    const p = b.createStereoPanner();
    p.pan.value = konum;
    g.connect(p);
    son = p;
  }
  son.connect(o.veri);
  k.onended = () => {
    o.kaynaklar.delete(k);
    k.disconnect();
    son.disconnect();
    birak();
    yaz({ olay: 'seyrek-bitti', tur: s.tur, ornek: ad, aktif: o.aktif });
  };
  o.kaynaklar.add(k);
  k.start();
  yaz({ olay: 'seyrek', tur: s.tur, ornek: ad, aktif: o.aktif, db: Math.round(oynama * 10) / 10, konum: Math.round(konum * 100) / 100, hiz: Math.round(hiz * 1000) / 1000 });
}

function oturumAc(tur: OrtamTuru) {
  const b = baglamKur();
  if (!b || !ana || b.state !== 'running') return; // ilk dokunuş bekleniyor (kilidiAc yeniden çağırır)
  const veri = b.createGain();
  veri.gain.setValueAtTime(0, b.currentTime);
  veri.gain.linearRampToValueAtTime(1, b.currentTime + ORTAM.giris);
  veri.connect(ana);
  const o: Oturum = { tur, veri, kaynaklar: new Set(), zamanlayicilar: new Set(), aktif: 0, son: {}, sonCalan: null, kapanis: null, bitti: false };
  oturum = o;
  yaz({ olay: 'basla', tur });
  const k = KARISIMLAR[tur];
  for (const z of k.zemin) {
    void yukle(b, z.dosya).then((t) => {
      if (t && !o.bitti) zeminKatmani(o, b, t, z.kazanc, z.dosya);
    });
  }
  // Seyrek seslerin dosyaları önden yüklenir; ilk çalış aralığın başında daha erken gelebilir.
  for (const s of k.seyrek) for (const a of SEYREK_ORNEKLER[s.tur]) void yukle(b, a);
  for (const s of k.seyrek) seyrekZamanla(o, b, s, rastgele(s.aralik[0] / 3, s.aralik[1] / 2));
}

function oturumKapat(o: Oturum, hemen = false) {
  if (o.bitti || (o.kapanis !== null && !hemen)) return;
  const b = baglam;
  const bitir = () => {
    o.bitti = true;
    for (const z of o.zamanlayicilar) window.clearTimeout(z);
    o.zamanlayicilar.clear();
    for (const k of o.kaynaklar) {
      try {
        k.stop();
      } catch {
        // zaten durmuş
      }
    }
    o.kaynaklar.clear();
    o.veri.disconnect();
    if (oturum === o) oturum = null;
    yaz({ olay: 'bitti', tur: o.tur });
  };
  if (hemen || !b) return bitir();
  const g = o.veri.gain;
  g.cancelScheduledValues(b.currentTime);
  g.setValueAtTime(g.value, b.currentTime);
  g.linearRampToValueAtTime(0, b.currentTime + ORTAM.cikis);
  o.kapanis = window.setTimeout(bitir, ORTAM.cikis * 1000 + 100);
  yaz({ olay: 'cikis', tur: o.tur });
}

// Delik başlayınca: o turun ortamı yumuşakça girer. Aynı tur kapanırken yeniden istenirse kapanış iptal olur.
export function ortamBaslat(tur: OrtamTuru): void {
  istenen = tur;
  if (oturum && oturum.tur === tur && !oturum.bitti) {
    if (oturum.kapanis !== null && baglam) {
      window.clearTimeout(oturum.kapanis);
      oturum.kapanis = null;
      const g = oturum.veri.gain;
      g.cancelScheduledValues(baglam.currentTime);
      g.setValueAtTime(g.value, baglam.currentTime);
      g.linearRampToValueAtTime(1, baglam.currentTime + ORTAM.giris);
    }
    return;
  }
  if (oturum) oturumKapat(oturum, true);
  if (duzey > 0) oturumAc(tur);
}

// Delikten çıkınca (ana ekran): yumuşak çıkış.
export function ortamDurdur(): void {
  istenen = null;
  if (oturum) oturumKapat(oturum);
}

// Ayarlar'daki düzey (0-1; kapalıysa 0). Sıfırsa ortam tamamen durur (dosya da inmez); açılınca istenen tur yeniden başlar.
export function ortamDuzeyiAyarla(yeni: number): void {
  duzey = yeni;
  if (ana && baglam) ana.gain.setTargetAtTime(yeni, baglam.currentTime, 0.05);
  if (yeni === 0 && oturum) oturumKapat(oturum, true);
  else if (yeni > 0 && istenen && !oturum) oturumAc(istenen);
}

// Efekt çalınca ortam kısa süre hafifçe kısılır (vuruş ve çarpma öne çıksın).
export function ortamKis(): void {
  if (!kis || !baglam || !oturum) return;
  const s = baglam.currentTime;
  kis.gain.cancelScheduledValues(s);
  kis.gain.setTargetAtTime(ORTAM.kisma, s, 0.02);
  kis.gain.setTargetAtTime(1, s + ORTAM.kismaSure, 0.08);
}

// Turun ortamı: verilen tur için (null: ortam yok) delik açıkken çalar, ekran kapanınca yumuşakça susar.
export function useOrtamSesi(tur: OrtamTuru | null): void {
  useEffect(() => {
    if (!tur) return;
    ortamBaslat(tur);
    return () => ortamDurdur();
  }, [tur]);
}
