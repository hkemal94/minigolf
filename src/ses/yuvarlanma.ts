// TOPUN YUVARLANMA SESİ (Kemal, 9 Aralık 2026). Tek kayıttan her zemin için tonu ayarlanmış dört hâl
// (public/sesler/efekt/yuvarlanma-<zemin>.ogg|mp3; kaynak ve işleme docs/lisanslar.md):
// - tahta: kaydın kendisi (golf topu boyuna tizleştirilmiş)
// - tas: biraz daha sert ve parlak (pes kısıldı, tiz açıldı); beton, karo, taş, kaya bunu çalar
// - cim: boğuk ve kısık (alçak geçiren süzgeç, düşük ses); çim, toprak ve kuru ot bunu çalar
// - kum: hışırtılı (üstüne tiz gürültü katmanı)
// Bugün oyunda tahta zemin yok; tahta hâli hazır, tahta zemin gelince zeminSesi'ne eklenir.
// Hıza göre ses düzeyi ve tonu değişir (YUVARLANMA). Top havadayken, dururken, delikteyken susar. Efekt kanalına bağlı
// (Ayarlar → Efektler ve ses seviyesi). Ortam sesiyle aynı ses bağlamından çalar (src/ses/ortam.ts). Ekrandan ve 3B koddan ayrı.

import { calanBaglam, sesDosyasiYukle } from './ortam';
import { kanalDuzeyi, sesAyari } from './ses';
import type { Zemin } from '../oyun/zeminler';

export type ZeminSesi = 'tahta' | 'tas' | 'cim' | 'kum';

// DENEME (kulakla denenmedi): değerler telefonda dinlenip ayarlanır.
export const YUVARLANMA = {
  enAzHiz: 0.06, // m/sn: bundan yavaş top sessiz
  tamHiz: 4, // m/sn: bu hızda ve üstünde tam ses
  egri: 0.7, // ses düzeyi (hız / tamHiz) ^ egri ile artar (yavaş topta da duyulsun)
  ton: [0.7, 1.3] as [number, number], // çalma hızı (ton): en yavaşta 0,7, tamHiz'de 1,3 kat
  kazanc: { tahta: 0.9, tas: 0.9, cim: 1, kum: 1 } as Record<ZeminSesi, number>, // zeminlerin payı (dosyalar zaten ayarlı)
  yumusatma: 0.06, // sn: ses düzeyi ve ton bu sürede yumuşakça değişir (tıkırtı olmasın)
  zeminGecis: 0.1, // sn: zemin değişince eski ses bu sürede söner, yenisi açılır
} as const;

// Zeminin sesi, topun değdiği zeminin türünden (src/oyun/zeminler.ts; 9 Aralık 2026'dan beri sürtünmeden değil: sert zeminler çim
// kadar yavaşlatır, ses yine sert). Kum hışırtılı; beton, karo, taş, kaya sert; çim, toprak, kuru ot boğuk. Bilinmeyen zemin: çim.
const ZEMIN_SESI: Record<Zemin, ZeminSesi> = {
  cim: 'cim', sahaToprak: 'cim', patikaToprak: 'cim', kuruOt: 'cim', kum: 'kum', beton: 'tas', karo: 'tas', tas: 'tas', kaya: 'tas',
};
export function zeminSesi(zemin: Zemin | null): ZeminSesi {
  return zemin ? ZEMIN_SESI[zemin] : 'cim';
}

const KLASOR = `${import.meta.env.BASE_URL}sesler/efekt/`;
const ZEMINLER: ZeminSesi[] = ['tahta', 'tas', 'cim', 'kum'];

type Katman = { kaynak: AudioBufferSourceNode; kazanc: GainNode };
let katmanlar: Partial<Record<ZeminSesi, Katman>> = {};
let kuruluyor = false;
let calisiyor = false;
let baglamim: AudioContext | null = null;

// Dört zeminin döngüsü bir kez kurulur, sessiz çalar; hangi zemin çalacaksa onun düzeyi açılır.
function kur(b: AudioContext): void {
  if (kuruluyor) return;
  kuruluyor = true;
  baglamim = b;
  for (const z of ZEMINLER) {
    void sesDosyasiYukle(b, KLASOR, `yuvarlanma-${z}`).then((t) => {
      if (!t || !calisiyor || baglamim !== b) return;
      const kaynak = b.createBufferSource();
      kaynak.buffer = t;
      kaynak.loop = true;
      const kazanc = b.createGain();
      kazanc.gain.value = 0;
      kaynak.connect(kazanc);
      kazanc.connect(b.destination);
      // Dört döngü aynı yerden başlamasın (zemin değişince aynı tıkırtı duyulmasın)
      kaynak.start(b.currentTime + 0.02, Math.random() * t.duration);
      katmanlar[z] = { kaynak, kazanc };
    });
  }
}

// Her karede çağrılır: topun yatay hızı (m/sn; duran, havadaki, delikteki top için 0) ve altındaki zemin.
export function yuvarlanma(hiz: number, zemin: ZeminSesi): void {
  const duzey = kanalDuzeyi(sesAyari(), 'efekt');
  const b = calanBaglam();
  if (!b) return;
  if (!calisiyor) {
    if (duzey === 0 || hiz < YUVARLANMA.enAzHiz) return; // gerekmedikçe kurulmaz
    calisiyor = true;
  }
  kur(b);
  const oran = hiz < YUVARLANMA.enAzHiz ? 0 : Math.min(1, hiz / YUVARLANMA.tamHiz);
  const ses = duzey * Math.pow(oran, YUVARLANMA.egri);
  const ton = YUVARLANMA.ton[0] + (YUVARLANMA.ton[1] - YUVARLANMA.ton[0]) * oran;
  const s = b.currentTime;
  for (const z of ZEMINLER) {
    const k = katmanlar[z];
    if (!k) continue;
    const hedef = z === zemin ? ses * YUVARLANMA.kazanc[z] : 0;
    k.kazanc.gain.setTargetAtTime(hedef, s, z === zemin ? YUVARLANMA.yumusatma : YUVARLANMA.zeminGecis / 3);
    k.kaynak.playbackRate.setTargetAtTime(ton, s, YUVARLANMA.yumusatma);
  }
}

// Delik ekranı kapanınca: döngüler durur (sonraki delikte yeniden kurulur).
export function yuvarlanmaDur(): void {
  calisiyor = false;
  kuruluyor = false;
  for (const k of Object.values(katmanlar)) {
    try {
      k.kaynak.stop();
    } catch {
      // zaten durmuş
    }
    k.kaynak.disconnect();
    k.kazanc.disconnect();
  }
  katmanlar = {};
  baglamim = null;
}
