import { DENEME, TOP_YARICAP } from '../maket/olculer';
import { BLOK16, BLOK18, KAPALI_PIST, KAPI_KANAT, KOL17, KOL17_GOBEK, KOL18 } from '../maket/ornekDelikler';
import { CILA, FIZIK, HAREKETLI } from './ayarlar';
import type { Hareketli, Kutu } from './fizik';

// HAREKETLİ ENGELLER (Kemal, 16 Kasım 2026: "hareketli engeller en son deliklerde"; 1 Aralık: sırası 15, 16, 17, 18;
// 5 Aralık: Stadyum cilasında "hepsi"). Tasarım belgesi 3.2: yavaş, düzenli, tahmin edilir; oyuncu bekleyip zamanlar.
// Engellerin yeri ve ölçüsü maketin verisinden (sabit hâlleri); burada yalnız zamana göre nasıl döndükleri ve kaydıkları.
// Süreler ve açılar ayarlar.ts → HAREKETLI (DENEME). Bir delik ayarlar.ts → CILA.hareketli'den kapatılınca o delikte
// engel bugünkü gibi sabit durur.

export type ParcaAdi = 'kapi' | 'blok16' | 'kol17' | 'kol18' | 'blok18';
// Parçanın o anki yeri: dönme ya da kayma noktası (x, z) ve dönüşü (radyan; x'ten z'ye). Çizim bunu okur.
export type Poz = { x: number; z: number; aci: number };
export type HareketliDelik = Hareketli & { parcalar: { ad: ParcaAdi; poz: Poz }[] };

// Parçanın kendi eksenindeki bir kutusu: merkez (lx, lz), yarı ölçüler, alt ve üst, sekme ve sürtünme.
type Yerel = { lx: number; lz: number; hx: number; hz: number; y0: number; y1: number; sekme: number; surtunme: number };
type Tanim = { ad: ParcaAdi; poz: (zaman: number) => Poz; kutular: Yerel[] };

export const hareketliMi = (no: number): boolean => CILA.hareketli[no] === true && (no === 15 || no === 16 || no === 17 || no === 18);

// Yumuşak geçiş (başında ve sonunda hız sıfır): engel birden kalkıp birden durmaz.
const yumusak = (f: number) => f * f * (3 - 2 * f);
const derece = (d: number) => (d * Math.PI) / 180;
const R = TOP_YARICAP;

// 15 · Kapı kanadı: menteşesi kasanın oda yanında (bugünkü yarı açık kanadın menteşesi). Döngü: açık bekler, kapanır,
// kapalı bekler, açılır. Açı kapalı hâlden ölçülür (maketteki KAPI_ACISI gibi).
function kapi(): Tanim {
  const H = HAREKETLI.kapi;
  const t = DENEME.kapiKanatKalinlik;
  const boy = DENEME.kapiEn - t;
  const dongu = H.acikBekleme + H.gecis + H.kapaliBekleme + H.gecis;
  const acisi = (zaman: number) => {
    let p = zaman % dongu;
    if (p < H.acikBekleme) return H.acikAci;
    p -= H.acikBekleme;
    if (p < H.gecis) return H.acikAci + (H.kapaliAci - H.acikAci) * yumusak(p / H.gecis);
    p -= H.gecis;
    if (p < H.kapaliBekleme) return H.kapaliAci;
    p -= H.kapaliBekleme;
    return H.kapaliAci + (H.acikAci - H.kapaliAci) * yumusak(p / H.gecis);
  };
  // Kapalı hâlde (0) kanat menteşeden -z yönüne uzanır: dönüş = açı − 90°.
  return {
    ad: 'kapi',
    poz: (zaman) => ({ x: KAPI_KANAT.a[0], z: KAPI_KANAT.a[1], aci: derece(acisi(zaman)) - Math.PI / 2 }),
    kutular: [{ lx: boy / 2, lz: 0, hx: boy / 2 + t / 2, hz: t / 2, y0: 0, y1: 2, sekme: FIZIK.esyaSekme, surtunme: FIZIK.duvarSurtunme }],
  };
}

// 16 · Üst sıradaki blok: pistin enine gidip gelir (önde kiremit kenar, arkada tribünün duvarı). En dar boşluk top çapının
// HAREKETLI.blok16.enDarBosluk katı kalır.
function blok16(): Tanim {
  const H = HAREKETLI.blok16;
  const merkez: [number, number] = [(BLOK16.x0 + BLOK16.x1) / 2, (BLOK16.z0 + BLOK16.z1) / 2];
  const on = BLOK16.z0 - (KAPALI_PIST.z0 + DENEME.bordurEn);
  const arka = KAPALI_PIST.z1 - BLOK16.z1;
  const genlik = Math.max(0, Math.min(on, arka) - H.enDarBosluk * 2 * R);
  return {
    ad: 'blok16',
    poz: (zaman) => ({ x: merkez[0], z: merkez[1] + genlik * Math.sin((2 * Math.PI * zaman) / H.tur), aci: 0 }),
    kutular: [{ lx: 0, lz: 0, hx: (BLOK16.x1 - BLOK16.x0) / 2, hz: (BLOK16.z1 - BLOK16.z0) / 2, y0: KAPALI_PIST.y, y1: KAPALI_PIST.y + DENEME.blokYukseklik, sekme: FIZIK.bordurSekme, surtunme: FIZIK.duvarSurtunme }],
  };
}

// 17 · Dönen kol: göbeğin çevresinde çeyrek tur döner, bekler. Başta bugünkü sabit hâli (batıya).
function kol17(): Tanim {
  const H = HAREKETLI.kol17;
  const dongu = H.bekleme + H.donus;
  const boy = KOL17.x1 - KOL17.x0;
  return {
    ad: 'kol17',
    poz: (zaman) => {
      const k = Math.floor(zaman / dongu);
      const p = zaman - k * dongu;
      const ceyrek = p < H.bekleme ? 0 : yumusak((p - H.bekleme) / H.donus);
      return { x: KOL17_GOBEK[0], z: KOL17_GOBEK[1], aci: ((k + ceyrek) * Math.PI) / 2 };
    },
    kutular: [{ lx: -boy / 2, lz: 0, hx: boy / 2, hz: (KOL17.z1 - KOL17.z0) / 2, y0: DENEME.kolAlt, y1: DENEME.kolUst, sekme: FIZIK.direkSekme, surtunme: FIZIK.duvarSurtunme }],
  };
}

// 18 · Final: iki kanatlı kol ortasından durmadan döner (yavaş).
function kol18(): Tanim {
  const H = HAREKETLI.kol18;
  const merkez: [number, number] = [(KOL18.x0 + KOL18.x1) / 2, (KOL18.z0 + KOL18.z1) / 2];
  return {
    ad: 'kol18',
    poz: (zaman) => ({ x: merkez[0], z: merkez[1], aci: (2 * Math.PI * zaman) / H.tur }),
    kutular: [{ lx: 0, lz: 0, hx: (KOL18.x1 - KOL18.x0) / 2, hz: (KOL18.z1 - KOL18.z0) / 2, y0: DENEME.kolAlt, y1: DENEME.kolUst, sekme: FIZIK.direkSekme, surtunme: FIZIK.duvarSurtunme }],
  };
}

// 18 · Deliğin önündeki blok: pistin enine, sağa sola gidip gelir; kenara top çapının HAREKETLI.blok18.enDarBosluk katı kalır.
function blok18(): Tanim {
  const H = HAREKETLI.blok18;
  const merkez: [number, number] = [(BLOK18.x0 + BLOK18.x1) / 2, (BLOK18.z0 + BLOK18.z1) / 2];
  const yari = (BLOK18.x1 - BLOK18.x0) / 2;
  const genlik = Math.max(0, DENEME.finalEn / 2 - DENEME.bordurEn / 2 - yari - H.enDarBosluk * 2 * R);
  return {
    ad: 'blok18',
    poz: (zaman) => ({ x: merkez[0] + genlik * Math.sin((2 * Math.PI * zaman) / H.tur), z: merkez[1], aci: 0 }),
    kutular: [{ lx: 0, lz: 0, hx: yari, hz: (BLOK18.z1 - BLOK18.z0) / 2, y0: 0, y1: DENEME.blokYukseklik, sekme: FIZIK.bordurSekme, surtunme: FIZIK.duvarSurtunme }],
  };
}

const TANIMLAR: Record<number, () => Tanim[]> = {
  15: () => [kapi()],
  16: () => [blok16()],
  17: () => [kol17()],
  18: () => [kol18(), blok18()],
};

// Deliğin hareketli engellerini kurar (kapalıysa ya da delikte yoksa undefined). Kutular dünyanın listesine eklenir.
export function hareketliKur(no: number, kutular: Kutu[]): HareketliDelik | undefined {
  if (!hareketliMi(no)) return undefined;
  const tanimlar = TANIMLAR[no]();
  const parcalar = tanimlar.map((t) => ({ ad: t.ad, poz: t.poz(0) }));
  const eslesme: { tanim: Tanim; parca: (typeof parcalar)[number]; yerel: Yerel; kutu: Kutu }[] = [];
  tanimlar.forEach((t, i) => {
    for (const y of t.kutular) {
      const k: Kutu = { cx: 0, cz: 0, hx: y.hx, hz: y.hz, cos: 1, sin: 0, y0: y.y0, y1: y.y1, sekme: y.sekme, surtunme: y.surtunme, kap: Math.hypot(y.hx, y.hz), hiz: { vx: 0, vz: 0, w: 0, ox: 0, oz: 0 } };
      kutular.push(k);
      eslesme.push({ tanim: t, parca: parcalar[i], yerel: y, kutu: k });
    }
  });
  const e = 1e-3; // hız için küçük zaman farkı (sn)
  const kur = (zaman: number) => {
    for (const p of parcalar) p.poz = tanimlar[parcalar.indexOf(p)].poz(zaman);
    for (const { tanim, parca, yerel, kutu } of eslesme) {
      const { x, z, aci } = parca.poz;
      const c = Math.cos(aci);
      const s = Math.sin(aci);
      kutu.cx = x + yerel.lx * c - yerel.lz * s;
      kutu.cz = z + yerel.lx * s + yerel.lz * c;
      kutu.cos = c;
      kutu.sin = s;
      const a = tanim.poz(zaman - e);
      const b = tanim.poz(zaman + e);
      const h = kutu.hiz!;
      h.vx = (b.x - a.x) / (2 * e);
      h.vz = (b.z - a.z) / (2 * e);
      h.w = (b.aci - a.aci) / (2 * e);
      h.ox = x;
      h.oz = z;
    }
  };
  const hareketli: HareketliDelik = { zaman: 0, kutular: eslesme.map((m) => m.kutu), kur, parcalar };
  kur(0);
  return hareketli;
}
