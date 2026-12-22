// THE IMPERIAL KEMSKÖY · TASLAK TUR · 17. deliğin planı (Kemal, 22 Aralık 2026: ilk deneme deliği 17, avlu, cam asansörün yanı).
//
// Bu dosya deliğin TEK kaynağıdır: oyundaki pist (delik.ts, ImperialTuru.tsx) ve kroki (scripts/imperial-kroki.mjs →
// docs/galeri/imperial/delik-17.svg) ikisi de buradan çizilir. Krokiden oyuna aktarım birebir (CLAUDE.md): taş taş, çim çim, cam cam;
// renkler krokinin lejantıyla aynı (RENK).
//
// Otelin ölçüleri ve biçimi: Kemal'in 4 Kasım giriş katı planı (avlu 24 × 36 m, avlu cephesine dışarıdan takılı 2 cam asansör) ve ajansın
// 3B otel modeli (Kems-Ajans araclar/blender_imperial.py → imperial_48). Giriş katında avluya bakan duvarlar boydan cam ve dikmeli
// (Kemal, 30 Kasım, The Imperial Kemskoy docs/maket-sorulari.md D3). Çeşme ve demir kapı yalnız oyunda (Kemal, 22 Aralık); künyeye girmez.
//
// Saf veri: three ve React yok (kroki betiği Node'da okur). Birim metre. Eksen: x sağa, z geriye (avlunun açık ucuna doğru); z = 0 ana
// bloğun avlu cephesi, pist başlangıçtan -z yönüne (asansöre) gider. Planda ön (deniz) aşağıdadır; burada ana blok yukarıda, yani plan
// yarım tur döndürülmüş: x = -(plandaki x). PİSTİN bütün ölçüleri, par ve zorluk DENEME (Kemal onaylamadı). Tur ve delik adı [Kemal].

import { TARZ } from '../sahne/tarz';
import { yumusat } from '../sahne/yumusak';

export type Nokta = [number, number]; // [x, z]
export type ZeminTuru = 'cim' | 'tas';

// Kroki ve oyun aynı değeri kullanır. Otelin renkleri 3B modelden; pist, çatı ve doğrama ortak tarzdan (src/sahne/tarz.ts). DENEME.
export const RENK = {
  tas: TARZ.tasDoseme, // pistin taşı (hızlı)
  cim: TARZ.cim, // pistin çimi
  kenar: TARZ.kenar,
  cam: '#9EC3C8', // cam asansör ve boydan cam duvar
  demir: '#5E5A50', // asansörün demir kayıtları, avlunun kapısı
  avluCim: '#A3B07C', // avlunun çimi (oynanmaz; pistin çiminden soluk)
  yol: TARZ.avlu, // avlunun taş yolu (oynanmaz)
  kesme: '#DCCDAE', // kesme taş duvar
  silme: '#E6DAC0', // kat silmesi, söve, saçak
  cati: TARZ.cati,
  camUst: '#5B6F78', // üst kat pencereleri
  saksi: '#C9BCA2', // taş saksı
  cali: '#5F7F4A', // saksıdaki budanmış çalı, serviler
  su: '#7FB2B8',
  ahsap: TARZ.tahta, // asansör kabini, bank
  delik: '#141414',
} as const;

export const PIST = { en: 1.0, kenarYukseklik: 0.1, kenarEn: 0.06, kalinlik: 0.13 } as const; // en ve kalınlık (standın yüksekliği) DENEME; kenarın eni öbür turlardaki
// gibi, boyu 2 cm fazla (DENEME): deliğin ağzına hızlı çarpıp zıplayan top arkadaki kenarı daha az aşar

// ---------- Otel (yalnız görünüş; asansörün pistin yanındaki camı fiziğe girer) ----------
export const AVLU = { x0: -12, x1: 12, z0: 0, z1: 36 } as const;
export const OTEL = { girisKat: 4.6, kat: 3.7, ustKat: 4, kol: 12, onBlok: 12, kuleYaricap: 4, kuleEk: 3.6 } as const;
export const SACAK = OTEL.girisKat + OTEL.ustKat * OTEL.kat; // çatının başladığı yükseklik
// İki cam asansör ve aralarındaki taş gövde (plan ve model: 7,2 m en, 2,6 m derin).
export const ASANSOR = { x0: -3.6, x1: 3.6, orta: 1.0, derin: 2.6, ust: SACAK + 1.2 } as const;

// ---------- Pist ----------
// Taş yol avludan gelir, asansöre doğru döner; sonunda asansörün yan camıyla ana bloğun cephesi arasındaki köşe.
const EGIM: Nokta = [0.574, 0.819]; // eğik ayağın yönü (asansörden dışarı)
const X_SOL = ASANSOR.x1; // asansörün yan camı
const KOSE_X = 5.6; // köşenin sağ kenarı
const KOSE_Z = 0.5; // köşenin arka kenarı (cephenin önünde)
const AYAK: Nokta = [7.0, 8.0]; // ilk ayağın sol ve sağ kenarı (x)
const BAS_Z = 11.0; // başlangıcın yuvarlak ucunun merkezi
const solBukum: Nokta = [AYAK[0], ASANSOR.derin + ((AYAK[0] - X_SOL) / EGIM[0]) * EGIM[1]];
const sagBas: Nokta = [X_SOL + EGIM[1] * PIST.en, ASANSOR.derin - EGIM[0] * PIST.en]; // eğik ayağın sağ kenarının başı
const sagda = (x: number): Nokta => [x, sagBas[1] + ((x - sagBas[0]) / EGIM[0]) * EGIM[1]];

const yarimDaire = (m: Nokta, r: number, adim = 10): Nokta[] => Array.from({ length: 180 / adim + 1 }, (_, i) => [m[0] - r * Math.cos((i * adim * Math.PI) / 180), m[1] + r * Math.sin((i * adim * Math.PI) / 180)] as Nokta);

// Pistin köşeleri yayla döner (yumusak.ts); kenar, zemin bölgeleri ve fizik aynı yayı kullanır.
const KOSELER: Nokta[] = [solBukum, sagda(AYAK[1]), sagda(KOSE_X), [KOSE_X, KOSE_Z]];
const yum = (n: Nokta[], kapali = true) => yumusat(n, KOSELER, undefined, kapali);

// Kiremit kenar: asansörün köşesinden başlar, pisti dolanır, camın arka ucunda biter. Arada kenar yok: orada duvar camın kendisi.
export const KENAR: Nokta[] = yum([
  [X_SOL, ASANSOR.derin],
  solBukum,
  ...yarimDaire([(AYAK[0] + AYAK[1]) / 2, BAS_Z], PIST.en / 2),
  sagda(AYAK[1]),
  sagda(KOSE_X),
  [KOSE_X, KOSE_Z],
  [X_SOL, KOSE_Z],
], false);
// Topun sekeceği cam (asansörün yan yüzü).
export const CAM: [Nokta, Nokta] = [
  [X_SOL, KOSE_Z],
  [X_SOL, ASANSOR.derin],
];

const CIM_BASI = 10.0; // başlangıçtaki çim
const CIM_KOSE = 1.45; // köşedeki (deliğin çevresindeki) çim
export const BOLGELER: { tur: ZeminTuru; cokgen: Nokta[] }[] = [
  { tur: 'cim', cokgen: [[AYAK[0], CIM_BASI], ...yarimDaire([(AYAK[0] + AYAK[1]) / 2, BAS_Z], PIST.en / 2), [AYAK[1], CIM_BASI]] },
  { tur: 'tas', cokgen: yum([[AYAK[1], CIM_BASI], sagda(AYAK[1]), sagda(KOSE_X), [KOSE_X, CIM_KOSE], [X_SOL, CIM_KOSE], [X_SOL, ASANSOR.derin], solBukum, [AYAK[0], CIM_BASI]]) },
  { tur: 'cim', cokgen: yum([[X_SOL, KOSE_Z], [X_SOL, CIM_KOSE], [KOSE_X, CIM_KOSE], [KOSE_X, KOSE_Z]]) },
];

// Fizikteki zemin kutuları: dikdörtgenler ve eğik ayak (orta çizgisi iki nokta arasında, eni pistin eninden).
export const ZEMIN_KUTULARI: { tur: ZeminTuru; x0: number; x1: number; z0: number; z1: number; delikli?: boolean }[] = [
  { tur: 'cim', x0: AYAK[0], x1: AYAK[1], z0: CIM_BASI, z1: BAS_Z + PIST.en / 2 },
  { tur: 'tas', x0: AYAK[0] - 0.2, x1: AYAK[1], z0: 6.8, z1: CIM_BASI },
  { tur: 'tas', x0: X_SOL, x1: KOSE_X + 0.2, z0: CIM_KOSE, z1: 4.2 },
  { tur: 'cim', x0: X_SOL, x1: KOSE_X, z0: KOSE_Z, z1: CIM_KOSE, delikli: true },
];
export const EGIK_AYAK: [Nokta, Nokta] = [
  [(X_SOL + sagBas[0]) / 2, (ASANSOR.derin + sagBas[1]) / 2],
  [(AYAK[0] + AYAK[1]) / 2, (solBukum[1] + sagda(AYAK[1])[1]) / 2],
];

// Engel: taş saksı (içinde budanmış çalı). Düz yolu kapatır; top solundan camdan sekerek ya da sağındaki dar aralıktan geçer.
export const SAKSI = { x: 5.1, z: 2.15, yari: 0.28, boy: 0.34, cali: 0.7 } as const;

export const BASLANGIC: Nokta = [7.5, 11.0];
export const DELIK: Nokta = [4.75, 0.95];
export const PAR = 3; // DENEME (3.3'teki kural: orta 3)
export const ZORLUK = 'orta' as const; // DENEME
// Önerilen yol (krokide kesik çizgi): bükülme, camda sekme, delik. Camdaki nokta deliğin camdaki yansımasından hesaplanır.
const BUKUM: Nokta = [7.3, 7.0];
const yansima = 2 * X_SOL - DELIK[0];
const oran = (BUKUM[0] - X_SOL) / (BUKUM[0] - yansima);
export const YOL: Nokta[] = [BASLANGIC, BUKUM, [X_SOL, BUKUM[1] + (DELIK[1] - BUKUM[1]) * oran], DELIK];

// ---------- Avlunun eşyası (yalnız görünüş; yerleri 3B modelden) ----------
export const YOLLAR = [
  { x0: -12, x1: 12, z0: 0, z1: 3 }, // cephenin önü
  { x0: -1, x1: 1, z0: 3, z1: 36 },
  { x0: -12, x1: 12, z0: 18.5, z1: 20.5 },
] as const;
export const CESME = { x: 0, z: 19.5, yaricap: 2.4, boy: 0.55 } as const;
export const SERVILER: Nokta[] = [[-10.5, 4.5], [10.5, 4.5], [-10.5, 34.5], [10.5, 34.5]];
export const PALMIYE: Nokta = [-9.5, 22.0];
export const BANKLAR: Nokta[] = [[-3, 17.3], [3, 17.3]];
// Cephenin önündeki taş saksılar (3B modeldeki gibi; yerleri öneri) ve avlunun köşesindeki alçak şimşir tarhları.
export const SAKSILAR: Nokta[] = [[7.6, 0.75], [10.2, 0.75], [-5.4, 0.75], [-8.0, 0.75], [-10.4, 0.75], [1.5, 3.7], [-1.5, 3.7]];
export const TARHLAR = [
  { x0: 9.3, x1: 9.75, z0: 3.7, z1: 13.2 },
  { x0: 4.2, x1: 4.65, z0: 7.6, z1: 13.2 },
  { x0: 1.5, x1: 1.95, z0: 5.2, z1: 13.2 },
  { x0: -1.95, x1: -1.5, z0: 5.2, z1: 13.2 },
] as const;
export const IC_DERINLIK = 3; // boydan camın ardında görünen koridorun derinliği (planda 3 m)
export const KAPI = { yari: 1.6, duvarBoy: 1.4, boy: 2.4 } as const; // avlunun açık ucundaki alçak duvar ve demir kapı
