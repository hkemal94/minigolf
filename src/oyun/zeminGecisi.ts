import {
  BufferGeometry,
  Color,
  DataTexture,
  Float32BufferAttribute,
  LinearFilter,
  Mesh,
  MeshLambertMaterial,
  RGBAFormat,
  UnsignedByteType,
  Vector3,
  type Material,
  type MeshStandardMaterial,
  type Object3D,
} from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GORUNUS, ORTAM } from './ayarlar';
import type { Dokular } from './dokular';
import { DENEME, sahneRengi } from './gorunumDenemesi';
import { RUZGAR } from './Ortam';

// ZEMİN GEÇİŞ DENEMESİ (9 Aralık 2026; Kemal 16 Aralık'taki görünüm kararında bakacak, nihai değil). Yalnız adresle açılır:
//   ?gorunum=yeni&zemin=gecis  (zemin=gecis tek başına da açılır). Adres yoksa oyun bugünkü gibi; bu dosya hiç çalışmaz.
// Kemal Merkez Meydanı'nın resimli harita denemesinde zemini beğendi: "taş, toprak ve çimen kesik geometrik çizgilerle
// ayrılmıyor, geçişli". Oradaki teknik (mesai/harita/merkez-meydani-denemesi/sablon.html → zeminCiz) 3B'ye uyarlandı:
//   1. Stadın zemini (çim, çimin açık şeritleri, toprak): malzemeler keskin kenarlı ayrı yüzeyler değil; aynı yerde iki kat
//      (toprak taban, çim onun üstünde yarı saydam kat). Hangisinin nerede olduğu yukarıdan bakılmış bir haritadan (maske)
//      okunur; maske yumuşatılır, kenarı gürültüyle titretilir. Üstüne çok saydam büyük toprak ve yeşil lekeler, küçük ton
//      farkı, toprakta serpiştirilmiş küçük noktalar ve ince kâğıt dokusu.
//   2. Stadın çevresindeki arazi (tepeler, setler; arka plan): köşeli yüzler yumuşak gölgelenir, keskin kenarlar biraz
//      yuvarlanır, renkler komşularına karışır; aynı lekeler ve kâğıt dokusu.
// Topun yuvarlandığı yüzey değişmez: fizik dosyalarına dokunulmadı, yalnız görüntü. Saha çizgileri, bordür ve tribün aynı.
// Bütün değerler DENEME (aşağıda ZEMIN_GECIS).

export const ZEMIN_GECIS = {
  // Maskenin bir pikseli (m) ve kapladığı alan (stat modelinin zemini: x -24…114, z -82…26).
  maskeAdim: 0.2,
  maskeX0: -24,
  maskeZ0: -82,
  maskeEn: 138,
  maskeBoy: 108,
  // Çim ile toprak arasındaki geçişin genişliği (m; maske bu kadar yumuşatılır). DENEME.
  gecisCim: 0.9,
  // Çimin açık ve koyu şeritleri arasındaki geçiş (m). DENEME.
  gecisSerit: 0.7,
  // Kenarın titremesi (m): büyük ve küçük dalga. DENEME.
  titremeBuyuk: 0.7,
  titremeKucuk: 0.35,
  // Büyük lekelerin boyu (m) ve saydamlığı (0 görünmez, 1 tam renk). Haritada 0,06; 3B'de biraz daha görünür. DENEME.
  lekeBoyu: 9,
  lekeToprak: 0.16,
  lekeYesil: 0.14,
  // Ton farkı: küçük hücrelerin (m) parlaklık farkı (±). DENEME.
  tonHucre: 1.6,
  tonFark: 0.035,
  // Toprakta serpiştirilmiş noktalar: sıklık (metrede), görünen payı, koyuluğu. DENEME.
  noktaSiklik: 5,
  noktaPay: 0.28,
  noktaKoyu: 0.3,
  // Kâğıt dokusu: çok ince tanecik (metrede) ve gücü (±). DENEME.
  kagitSiklik: 34,
  kagitGuc: 0.03,
  // Arka plan arazisi: yuvarlama turu ve gücü; bir köşenin en çok yer değiştirmesi (m). DENEME.
  araziTur: 4,
  araziGuc: 0.5,
  araziEnCokKayma: 1.2,
  // Bundan dik açılı komşu yüzler arasında gölge birleştirilmez (derece). DENEME.
  araziKirisAci: 55,
  // Renk kaç tur komşularına karışır (0: yalnız aynı yerdeki köşeler; büyük üçgenler rengini korur). DENEME.
  araziRenkTur: 0,
  // Köşenin rengi: 0 kendi yüzünün rengi (keskin), 1 komşu yüzlerle ortası (tam geçişli). DENEME.
  araziRenkKarisim: 0.5,
  // Arka planın lekeleri ve kâğıt dokusu (yakın arazi için; uzak arazi pusta kalır). DENEME.
  araziLekeBoyu: 22,
  araziLeke: 0.12,
} as const;

const sayi = (v: number) => v.toFixed(4);

// ---------- Ortak gürültü (GLSL): değer gürültüsü, katmanlı gürültü ----------
const GURULTU = /* glsl */ `
float zgHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float zgGurultu(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(zgHash(i), zgHash(i + vec2(1.0, 0.0)), f.x), mix(zgHash(i + vec2(0.0, 1.0)), zgHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float zgKatman(vec2 p) { return 0.5 * zgGurultu(p) + 0.3 * zgGurultu(p * 2.03 + 7.1) + 0.2 * zgGurultu(p * 4.11 + 3.7); }
`;

// Lekeler, ton farkı, noktalar ve kâğıt dokusu: verilen renge uygulanır. p: dünyadaki yer (m), toprakPay: noktaların payı.
const BOYA = /* glsl */ `
vec3 zgBoya(vec3 renk, vec2 p, float cimlik, vec3 toprakRenk, vec3 yesilRenk, float lekeBoyu, float lekeT, float lekeY, float noktaPayi) {
  // Uzakta ince dokular titremesin: ekrandaki bir pikselin kapladığı yer büyüdükçe söner.
  float piksel = length(fwidth(p));
  float a = zgKatman(p / lekeBoyu);
  float b = zgKatman(p / (lekeBoyu * 1.3) + 31.0);
  renk = mix(renk, toprakRenk, lekeT * smoothstep(0.52, 0.78, a) * cimlik);
  renk = mix(renk, yesilRenk, lekeY * smoothstep(0.52, 0.78, b) * (1.0 - 0.6 * cimlik));
  renk *= 1.0 + ${sayi(ZEMIN_GECIS.tonFark)} * (2.0 * zgGurultu(p / ${sayi(ZEMIN_GECIS.tonHucre)}) - 1.0);
  // Serpiştirilmiş küçük noktalar (ayrı çizgi yok).
  vec2 h = p * ${sayi(ZEMIN_GECIS.noktaSiklik)};
  vec2 hc = floor(h);
  vec2 merkez = hc + 0.2 + 0.6 * vec2(zgHash(hc + 1.7), zgHash(hc + 9.3));
  float nokta = smoothstep(0.2, 0.08, length(h - merkez)) * step(1.0 - ${sayi(ZEMIN_GECIS.noktaPay)}, zgHash(hc + 4.1));
  float noktaSon = 1.0 - smoothstep(0.03, 0.09, piksel);
  renk *= 1.0 - ${sayi(ZEMIN_GECIS.noktaKoyu)} * nokta * noktaPayi * noktaSon;
  // İnce kâğıt dokusu.
  float kagitSon = 1.0 - smoothstep(0.01, 0.04, piksel);
  renk *= 1.0 + ${sayi(ZEMIN_GECIS.kagitGuc)} * (2.0 * zgGurultu(p * ${sayi(ZEMIN_GECIS.kagitSiklik)}) - 1.0) * kagitSon;
  return renk;
}
`;

// ---------- 1. Stadın zemini: maske ----------
// Stat modelinin yatay zemin yüzleri (y ≈ 0) yukarıdan bir haritaya çizilir: K kanalı çim (cim ya da cim2), Y kanalı açık şerit
// (cim2). Toprak (zemin) çimin olmadığı yer. Sonra iki kanal ayrı yumuşatılır. Bir kez hesaplanır (yalnız bu adreste).
const GECIS_ADLARI = new Set(['cim', 'cim2', 'zemin']);
export const zeminGecisMi = (ad: string) => DENEME.zemin && GECIS_ADLARI.has(ad);

function kutuBulaniklastir(v: Float32Array, en: number, boy: number, r: number) {
  const tmp = new Float32Array(v.length);
  const gec = (kay: Float32Array, hed: Float32Array, n: number, adim: number, say: number, sat: number) => {
    for (let s = 0; s < say; s++) {
      const o = s * sat;
      let top = 0;
      for (let i = -r; i <= r; i++) top += kay[o + Math.min(n - 1, Math.max(0, i)) * adim];
      for (let i = 0; i < n; i++) {
        hed[o + i * adim] = top / (2 * r + 1);
        top += kay[o + Math.min(n - 1, i + r + 1) * adim] - kay[o + Math.max(0, i - r) * adim];
      }
    }
  };
  for (let k = 0; k < 3; k++) {
    gec(v, tmp, en, 1, boy, en); // satırlar
    gec(tmp, v, boy, en, en, 1); // sütunlar
  }
}

function maskeYap(model: Object3D): DataTexture {
  const G = ZEMIN_GECIS;
  const en = Math.round(G.maskeEn / G.maskeAdim);
  const boy = Math.round(G.maskeBoy / G.maskeAdim);
  const cim = new Float32Array(en * boy);
  const serit = new Float32Array(en * boy);
  const a = new Vector3();
  const b = new Vector3();
  const c = new Vector3();
  model.updateMatrixWorld(true);
  model.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    const ad = (o.material as Material).name;
    if (ad !== 'cim' && ad !== 'cim2') return;
    const g = o.geometry as BufferGeometry;
    const p = g.getAttribute('position');
    const idx = g.index;
    const n = idx ? idx.count : p.count;
    for (let i = 0; i + 2 < n; i += 3) {
      const k = [0, 1, 2].map((j) => (idx ? idx.getX(i + j) : i + j));
      a.fromBufferAttribute(p, k[0]).applyMatrix4(o.matrixWorld);
      b.fromBufferAttribute(p, k[1]).applyMatrix4(o.matrixWorld);
      c.fromBufferAttribute(p, k[2]).applyMatrix4(o.matrixWorld);
      if (Math.max(a.y, b.y, c.y) > 0.05) continue; // yalnız yerdeki yüzler
      // Üçgen piksellere: pikselin ortası üçgenin içindeyse dolu.
      const px = (v: Vector3) => (v.x - G.maskeX0) / G.maskeAdim;
      const pz = (v: Vector3) => (v.z - G.maskeZ0) / G.maskeAdim;
      const [x0, y0, x1, y1, x2, y2] = [px(a), pz(a), px(b), pz(b), px(c), pz(c)];
      const alan = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
      if (Math.abs(alan) < 1e-9) continue;
      const i0 = Math.max(0, Math.floor(Math.min(x0, x1, x2)));
      const i1 = Math.min(en - 1, Math.ceil(Math.max(x0, x1, x2)));
      const j0 = Math.max(0, Math.floor(Math.min(y0, y1, y2)));
      const j1 = Math.min(boy - 1, Math.ceil(Math.max(y0, y1, y2)));
      for (let j = j0; j <= j1; j++) {
        const y = j + 0.5;
        for (let ii = i0; ii <= i1; ii++) {
          const x = ii + 0.5;
          const w0 = ((x1 - x) * (y2 - y) - (x2 - x) * (y1 - y)) / alan;
          const w1 = ((x2 - x) * (y0 - y) - (x0 - x) * (y2 - y)) / alan;
          if (w0 < 0 || w1 < 0 || 1 - w0 - w1 < 0) continue;
          cim[j * en + ii] = 1;
          if (ad === 'cim2') serit[j * en + ii] = 1;
        }
      }
    }
  });
  kutuBulaniklastir(cim, en, boy, Math.max(1, Math.round(G.gecisCim / G.maskeAdim / 3)));
  kutuBulaniklastir(serit, en, boy, Math.max(1, Math.round(G.gecisSerit / G.maskeAdim / 3)));
  const veri = new Uint8Array(en * boy * 4);
  for (let i = 0; i < en * boy; i++) {
    veri[i * 4] = Math.round(cim[i] * 255);
    veri[i * 4 + 1] = Math.round(serit[i] * 255);
    veri[i * 4 + 3] = 255;
  }
  const t = new DataTexture(veri, en, boy, RGBAFormat, UnsignedByteType);
  t.magFilter = LinearFilter;
  t.minFilter = LinearFilter;
  t.needsUpdate = true;
  return t;
}

// Malzemelerin rengi (doğrusal) ve dokusunun ortalamasına bölünmüş çarpanı (dokular.ts → dokuluMalzeme ile aynı hesap).
const carpan = (hedef: Color, ort: readonly number[]) => new Vector3(hedef.r / ort[0], hedef.g / ort[1], hedef.b / ort[2]);
const vek = (c: Color) => new Vector3(c.r, c.g, c.b);

// Bir model ve doku takımı için üç zemin malzemesi (cim, cim2, zemin). Üçü de aynı hesabı yapar: aynı yerde aynı renk,
// böylece malzemelerin birleştiği kenar görünmez. Kalan her şey (kabartı, pürüz) malzemenin kendisinden.
type Takim = { maske: DataTexture; renkler: Map<string, Color>; malzemeler: WeakMap<Dokular, Map<string, Material>> };
const depo = new WeakMap<Object3D, Takim>();
// model: yüklenen stat modelinin kendisi (kopyası değil; malzemeleri ve rengi asıl hâlinde).
export function zeminGecisMalzemesi(model: Object3D, dokular: Dokular, ad: string, temel: MeshStandardMaterial): Material {
  let d = depo.get(model);
  if (!d) {
    const renkler = new Map<string, Color>();
    model.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      const mz = o.material as MeshStandardMaterial;
      if (GECIS_ADLARI.has(mz.name) && !renkler.has(mz.name)) renkler.set(mz.name, mz.color.clone());
    });
    depo.set(model, (d = { maske: maskeYap(model), renkler, malzemeler: new WeakMap() }));
  }
  let liste = d.malzemeler.get(dokular);
  if (!liste) d.malzemeler.set(dokular, (liste = new Map()));
  const hazir = liste.get(ad);
  if (hazir) return hazir;
  const { maske, renkler } = d;
  const cimR = renkler.get('cim') ?? new Color('#7e9a55');
  const cim2R = renkler.get('cim2') ?? cimR;
  const toprakR = renkler.get('zemin') ?? new Color('#bdb09a');
  const yeni = temel.clone();
  yeni.name = ad;
  if (ad === 'zemin') {
    // Toprak taban ile çim üst üste titremesin (Sahne.tsx'teki gibi).
    yeni.polygonOffset = true;
    yeni.polygonOffsetFactor = 2;
    yeni.polygonOffsetUnits = 8;
  }
  const G = ZEMIN_GECIS;
  const k = (2 * Math.PI) / ORTAM.cimDalgaBoyu;
  const h = k * ORTAM.cimHiz;
  yeni.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, {
      uZgMaske: { value: maske },
      uZgCimDoku: { value: dokular.cim.renk },
      uZgToprakDoku: { value: dokular.toprak.renk },
      uZgCim: { value: carpan(cimR, GORUNUS.dokuOrtalama.cim) },
      uZgCim2: { value: carpan(cim2R, GORUNUS.dokuOrtalama.cim) },
      uZgToprak: { value: carpan(toprakR, GORUNUS.dokuOrtalama.toprak) },
      uZgCimOrt: { value: vek(cimR) },
      uZgToprakOrt: { value: vek(toprakR) },
      uZaman: RUZGAR.zaman,
      uCim: RUZGAR.cim,
      uEsinti: RUZGAR.esinti,
    });
    s.vertexShader =
      'varying vec3 vZgDunya;\n' +
      s.vertexShader.replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vZgDunya = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
      );
    s.fragmentShader =
      `varying vec3 vZgDunya;
      uniform sampler2D uZgMaske; uniform sampler2D uZgCimDoku; uniform sampler2D uZgToprakDoku;
      uniform vec3 uZgCim; uniform vec3 uZgCim2; uniform vec3 uZgToprak; uniform vec3 uZgCimOrt; uniform vec3 uZgToprakOrt;
      uniform float uZaman; uniform float uCim; uniform float uEsinti;
      ${GURULTU}
      ${BOYA}
      ` +
      s.fragmentShader.replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        {
          vec2 p = vZgDunya.xz;
          // Kenarın titremesi: maskeye bakılan yer gürültüyle kaydırılır (büyük ve küçük dalga).
          vec2 kay = (vec2(zgGurultu(p * 0.55), zgGurultu(p * 0.55 + 17.3)) - 0.5) * ${sayi(2 * G.titremeBuyuk)}
                   + (vec2(zgGurultu(p * 2.6 + 5.1), zgGurultu(p * 2.6 + 41.7)) - 0.5) * ${sayi(2 * G.titremeKucuk)};
          vec2 q = (p + kay - vec2(${sayi(G.maskeX0)}, ${sayi(G.maskeZ0)})) / vec2(${sayi(G.maskeEn)}, ${sayi(G.maskeBoy)});
          vec4 mk = texture2D(uZgMaske, q);
          float cimlik = smoothstep(0.3, 0.7, mk.r);
          float serit = clamp(mk.g / max(mk.r, 0.02), 0.0, 1.0);
          // İki kat: toprak taban, çim üstünde yarı saydam kat. İkisinin dokusu da dünyadaki yerinden.
          vec3 toprak = texture2D(uZgToprakDoku, p / ${sayi(GORUNUS.dokuBoyu.toprak)}).rgb * uZgToprak;
          vec3 cim = texture2D(uZgCimDoku, p / ${sayi(GORUNUS.dokuBoyu.cim)}).rgb * mix(uZgCim, uZgCim2, serit);
          vec3 renk = mix(toprak, cim, cimlik);
          // Çimin üstünden geçen esinti (Ortam.tsx → cimeRuzgar ile aynı; yalnız çim katında).
          float ruzgarBant = 0.65 * sin(dot(p, vec2(0.87, 0.5)) * ${sayi(k)} - uZaman * ${sayi(h)})
            + 0.35 * sin(dot(p, vec2(0.6, -0.8)) * ${sayi(k * 2.7)} - uZaman * ${sayi(h * 1.6)});
          renk *= 1.0 + cimlik * uCim * (0.5 + uEsinti) * ruzgarBant;
          renk = zgBoya(renk, p, cimlik, uZgToprakOrt, uZgCimOrt, ${sayi(G.lekeBoyu)}, ${sayi(G.lekeToprak)}, ${sayi(G.lekeYesil)}, 1.0 - cimlik);
          diffuseColor.rgb = renk;
        }`,
      );
  };
  yeni.customProgramCacheKey = () => `zemin-gecis-${ad}`;
  liste.set(ad, yeni);
  return yeni;
}

// ---------- 2. Stadın çevresindeki arazi (arka plan) ----------
// Arka planın zemini köşe renkli, düz gölgeli üçgenler. Aynı yerdeki köşeler birleştirilir; köşe birkaç tur komşularının
// ortasına doğru çekilir (sırt ve set kenarları yuvarlanır; Taubin yöntemi: arazi küçülmez), renk komşulara karışır,
// gölgelendirme pürüzsüz olur. Kenardaki köşeler (stadın terasıyla birleşen yer) yerinde kalır. Bir köşe en çok
// ZEMIN_GECIS.araziEnCokKayma kadar kayar. Arka plan engel değildir; topun dünyası değişmez.
// olcek: parçanın kendi ölçeği (dosyada köşeler sıkıştırılmış; bir birim olcek metre).
export function araziyiYumusat(g: BufferGeometry, olcek: number): BufferGeometry {
  const p = g.getAttribute('position');
  const renk = g.getAttribute('color');
  const n = p.count;
  // Aynı yerdeki köşeler (≈ 1 cm) tek köşe olur.
  const hassas = olcek / 0.01;
  const anahtar = new Map<string, number>();
  const tek: number[] = []; // köşe → birleşik köşe
  const yer: number[] = [];
  const rToplam: number[] = [];
  const sayac: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = `${Math.round(p.getX(i) * hassas)},${Math.round(p.getY(i) * hassas)},${Math.round(p.getZ(i) * hassas)}`;
    let t = anahtar.get(a);
    if (t === undefined) {
      t = yer.length / 3;
      anahtar.set(a, t);
      yer.push(p.getX(i), p.getY(i), p.getZ(i));
      rToplam.push(0, 0, 0);
      sayac.push(0);
    }
    tek.push(t);
    if (renk) {
      rToplam[t * 3] += renk.getX(i);
      rToplam[t * 3 + 1] += renk.getY(i);
      rToplam[t * 3 + 2] += renk.getZ(i);
    }
    sayac[t]++;
  }
  const m = yer.length / 3;
  // Kenarlar: yalnız bir üçgende geçen kenar sınırdır.
  const kenar = new Map<string, number>();
  const komsu: Set<number>[] = Array.from({ length: m }, () => new Set<number>());
  const idx = g.index;
  const say = idx ? idx.count : n;
  const ki = (i: number) => tek[idx ? idx.getX(i) : i];
  for (let i = 0; i + 2 < say; i += 3) {
    const u = [ki(i), ki(i + 1), ki(i + 2)];
    for (let e = 0; e < 3; e++) {
      const a = u[e];
      const b = u[(e + 1) % 3];
      if (a === b) continue;
      komsu[a].add(b);
      komsu[b].add(a);
      const s = a < b ? `${a}_${b}` : `${b}_${a}`;
      kenar.set(s, (kenar.get(s) ?? 0) + 1);
    }
  }
  const sabit = new Uint8Array(m);
  for (const [s, c] of kenar) {
    if (c !== 1) continue;
    const [a, b] = s.split('_').map(Number);
    sabit[a] = sabit[b] = 1;
  }
  // Taubin: önce λ ile düzle, sonra μ ile geri şişir (hacim korunur).
  const ilk = Float32Array.from(yer);
  const cur = Float32Array.from(yer);
  const tmp = new Float32Array(cur.length);
  const adim = (f: number) => {
    tmp.set(cur);
    for (let v = 0; v < m; v++) {
      if (sabit[v] || komsu[v].size === 0) continue;
      let x = 0, y = 0, z = 0;
      for (const w of komsu[v]) {
        x += cur[w * 3];
        y += cur[w * 3 + 1];
        z += cur[w * 3 + 2];
      }
      const k = komsu[v].size;
      tmp[v * 3] = cur[v * 3] + f * (x / k - cur[v * 3]);
      tmp[v * 3 + 1] = cur[v * 3 + 1] + f * (y / k - cur[v * 3 + 1]);
      tmp[v * 3 + 2] = cur[v * 3 + 2] + f * (z / k - cur[v * 3 + 2]);
    }
    cur.set(tmp);
  };
  for (let t = 0; t < ZEMIN_GECIS.araziTur; t++) {
    adim(ZEMIN_GECIS.araziGuc);
    adim(-ZEMIN_GECIS.araziGuc - 0.03);
  }
  const L = ZEMIN_GECIS.araziEnCokKayma / olcek;
  for (let v = 0; v < m; v++) {
    const dx = cur[v * 3] - ilk[v * 3], dy = cur[v * 3 + 1] - ilk[v * 3 + 1], dz = cur[v * 3 + 2] - ilk[v * 3 + 2];
    const d = Math.hypot(dx, dy, dz);
    if (d > L) {
      cur[v * 3] = ilk[v * 3] + (dx * L) / d;
      cur[v * 3 + 1] = ilk[v * 3 + 1] + (dy * L) / d;
      cur[v * 3 + 2] = ilk[v * 3 + 2] + (dz * L) / d;
    }
  }
  // Renk: aynı yerdeki köşelerin ortalaması (komşu yüzlerin rengi kenarda birleşir, geçişli); istenirse komşularla karışım.
  let rk = new Float32Array(m * 3);
  for (let v = 0; v < m; v++) for (let c = 0; c < 3; c++) rk[v * 3 + c] = rToplam[v * 3 + c] / sayac[v];
  for (let t = 0; t < ZEMIN_GECIS.araziRenkTur; t++) {
    const yeniR = new Float32Array(rk.length);
    for (let v = 0; v < m; v++) {
      const k = komsu[v].size;
      for (let c = 0; c < 3; c++) {
        let top = 0;
        for (const w of komsu[v]) top += rk[w * 3 + c];
        yeniR[v * 3 + c] = k ? 0.5 * rk[v * 3 + c] + (0.5 * top) / k : rk[v * 3 + c];
      }
    }
    rk = yeniR;
  }
  // Yeni geometri: her üçgen kendi köşeleriyle (köşenin rengi kendi yüzünün rengiyle komşularının ortası arasında; büyük
  // yüzler rengini korur, kenarlar geçişli), yerler yumuşatılmış hâlden, pürüzsüz yön.
  const K = ZEMIN_GECIS.araziRenkKarisim;
  const yer2: number[] = [];
  const renk2: number[] = [];
  for (let i = 0; i + 2 < say; i += 3) {
    const asil = [0, 1, 2].map((j) => (idx ? idx.getX(i + j) : i + j));
    const u = asil.map((j) => tek[j]);
    if (u[0] === u[1] || u[1] === u[2] || u[0] === u[2]) continue;
    // Aşağı bakan yüz (dosyada ters dizilmiş üçgen) yukarı çevrilir; düz gölgede fark etmiyordu, pürüzsüzde kararır.
    const [a, b, c] = u.map((v) => [cur[v * 3], cur[v * 3 + 1], cur[v * 3 + 2]]);
    const ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
    const sira = ny < 0 ? [0, 2, 1] : [0, 1, 2];
    for (const j of sira) {
      const v = u[j];
      yer2.push(cur[v * 3], cur[v * 3 + 1], cur[v * 3 + 2]);
      if (renk) {
        const o = asil[j];
        renk2.push(
          renk.getX(o) * (1 - K) + rk[v * 3] * K,
          renk.getY(o) * (1 - K) + rk[v * 3 + 1] * K,
          renk.getZ(o) * (1 - K) + rk[v * 3 + 2] * K,
        );
      }
    }
  }
  const yeni = new BufferGeometry();
  yeni.setAttribute('position', new Float32BufferAttribute(yer2, 3));
  if (renk) yeni.setAttribute('color', new Float32BufferAttribute(renk2, 3));
  // Pürüzsüz gölge; ama dik duvar (set) ile üstündeki düzlük arasında açı büyükse kenar korunur, duvar kararmaz.
  return toCreasedNormals(yeni, (ZEMIN_GECIS.araziKirisAci * Math.PI) / 180);
}

// Arka planın zemin malzemesi: pürüzsüz gölgeli; lekeler, ton farkı, kâğıt dokusu (noktalar yok: arazi uzakta).
export function araziMalzemesi(): MeshLambertMaterial {
  const m = new MeshLambertMaterial({ vertexColors: true, flatShading: false });
  const toprak = new Color(sahneRengi('toprak', '#B48C62'));
  const yesil = new Color(sahneRengi('maki', '#6E7B46'));
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uZgToprakOrt: { value: vek(toprak) }, uZgCimOrt: { value: vek(yesil) } });
    s.vertexShader =
      'varying vec3 vZgDunya;\n' +
      s.vertexShader.replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vZgDunya = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
      );
    s.fragmentShader =
      `varying vec3 vZgDunya; uniform vec3 uZgToprakOrt; uniform vec3 uZgCimOrt;
      ${GURULTU}
      ${BOYA}
      ` +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        diffuseColor.rgb = zgBoya(diffuseColor.rgb, vZgDunya.xz, 0.5, uZgToprakOrt, uZgCimOrt, ${sayi(ZEMIN_GECIS.araziLekeBoyu)},
          ${sayi(ZEMIN_GECIS.araziLeke)}, ${sayi(ZEMIN_GECIS.araziLeke)}, 0.0);`,
      );
  };
  m.customProgramCacheKey = () => 'zemin-gecis-arazi';
  return m;
}
