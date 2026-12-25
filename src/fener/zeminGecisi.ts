import { BufferGeometry, Color, Float32BufferAttribute, MeshStandardMaterial, Uint32BufferAttribute, Vector2, Vector3 } from 'three';
import { GORUNUS } from '../oyun/ayarlar';
import type { Dokular } from '../oyun/dokular';
import { DENEME as ARAZI, DUZLUKLER, kiyiSekisiAlani, kiyidanUzaklik, puruz, yukseklik, type Yuzey } from './arazi';
import { TASLAK_DELIKLER, dunyaya } from './deliklerTaslak';

// FENER · GEÇİŞLİ ZEMİN VE YUMUŞAK RAKIM (9 Aralık 2026). İlk önce ?zemin=gecis adresiyle denendi (#67); Kemal 9 Aralık'ta onayladı
// (kıyıdaki kum şeridi dahil): Fener her açılışta bununla gelir, eski köşeli arazi ve adres kalktı.
// Kemal (9 Aralık): "Stadyum zeminleri zaten okeydi, onlara dokunma. Yenilenmesi gereken doğa zeminleri: Fener tarafı." Yöntem Merkez
// Meydanı'nın resimli harita denemesinden (mesai/harita/merkez-meydani-denemesi/sablon.html → zeminCiz; Kemal yalnız oradaki zemini beğendi):
//   1. Zemin türleri (kuru ot, toprak, maki, kaya, kıyı şeridi) ayrı keskin üçgenler değil; her noktada her türün bir payı var, paylar
//      yumuşak geçer ve sınır gürültüyle titrer. Üstüne çok saydam toprak ve yeşil lekeler, küçük ton farkı, toprakta serpiştirilmiş küçük
//      noktalar, ince kâğıt dokusu. Su kenarında kaya ıslak (koyu), suyun değdiği yerde ince açık çizgi.
//   2. Yumuşak rakım: arazinin yüksekliği yakın çevresinin ortalamasına doğru çekilir (yar, sırt, düzlüklerin kenarı yuvarlanır), gölge
//      pürüzsüz. Pistlerin, taş setlerin ve fenerin avlusunun altı olduğu gibi kalır (pist araziye gömülmesin, boşlukta kalmasın).
// Topun yuvarlandığı yüzey değişmez: Fener'de top yalnız pistin üstünde yuvarlanır (src/fener/deliklerTaslak.ts), arazi fiziğe girmez.
// Renkler aynı (sıcak Ege paleti; FenerOnizleme.tsx → ARAZI_RENGI). Bütün değerler DENEME (aşağıda ZEMIN_GECIS).

export const ZEMIN_GECIS = {
  // Arazinin ızgarası (m). Eski arazide 3 m idi; yumuşak eğim için her yerde 1,5 m. DENEME.
  aralik: 1.5,
  // Kıyı sekilerinde (6 ve 7; arazi.ts → kiyiSekisiAlani) ızgara daha sık (m): 1,5 m'lik karede kıyı çizgisi pistin altına kayıyordu
  // (9 Aralık 2026, mühendislik taraması). Sıklık o bölgenin satır ve sütunlarına uygulanır. DENEME.
  kiyiAralik: 0.75,
  // Yumuşak rakım: ortalamanın yarıçapı (m), bir noktanın en çok yer değiştirmesi (m). DENEME.
  yumusakYaricap: 3,
  enCokKayma: 0.9,
  // Pistin, setin, avlunun çevresinde dokunulmayan pay (m) ve yumuşamanın tam güce ulaştığı geçiş (m). DENEME.
  korumaPay: 1.5,
  korumaGecis: 3,
  // Türlerin geçişi: kaya kıyıdan bu uzaklıklar (m) arasında söner; dik yer kaya (eğim, m / m). DENEME.
  kayaKiyi: [8, 16],
  kayaEgim: [0.6, 1.0],
  // Kıyı şeridi (çakıl, kum): deniz seviyesinden bu yükseklikler (m) arasında söner, kıyıdan en çok bu kadar (m) içeride. DENEME.
  kiyiYukseklik: [1.0, 3.2],
  kiyiUzaklik: [14, 22],
  // Sınırın titremesi: gürültünün boyu (m) ve gücü (0 titremez). DENEME.
  titremeBoyu: 2.6,
  titremeGuc: 1.25,
  // Su kenarı: kaya bu yüksekliğe (m) kadar ıslak, ıslaklığın koyuluğu; suyun değdiği çizginin kalınlığı (m) ve açıklığı. DENEME.
  // 14 Aralık 2026 (2. tur): ıslak bant 0,9 → 0,25 m, koyuluk 0,28 → 0,2. 7'nin kıyı sekisi (denizden 0,3 m) baştan sona ıslak, koyu
  // kahverengi görünüyordu ("düz kahverengi yar"); şimdi yalnız suyun değdiği şerit koyu, gerisi kum-bej kaya.
  islakYukseklik: 0.25,
  // Güneşe arkası dönük kaya yüzünün yansıyan ışığı (renginin bu kadarı ışık gibi eklenir; 14 Aralık 2026, 2. tur). DENEME.
  geriIsik: 0.38,
  islakKoyu: 0.2,
  kopukKalinlik: 0.22,
  kopukAciklik: 0.35,
  // Büyük lekelerin boyu (m) ve saydamlığı (0 görünmez, 1 tam renk). DENEME.
  lekeBoyu: 9,
  lekeToprak: 0.14,
  lekeYesil: 0.12,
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
} as const;

const Z = ZEMIN_GECIS;
const ss = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// ---------- Yumuşak rakım ----------
// Dokunulmayan yerler: pistlerin dünyada kapladığı dikdörtgenler (iç mekân delikleri hariç), düzlükler (taş setler, pist yerleri), avlu.
type Dikdortgen = [number, number, number, number];
const PIST_KUTULARI: Dikdortgen[] = TASLAK_DELIKLER.filter((d) => !d.icMekan).map((d) => {
  const xs: number[] = [];
  const zs: number[] = [];
  for (const k of d.dunya.kutular) {
    for (const [lx, lz] of [[k.cx - k.kap, k.cz - k.kap], [k.cx + k.kap, k.cz - k.kap], [k.cx - k.kap, k.cz + k.kap], [k.cx + k.kap, k.cz + k.kap]]) {
      const [wx, , wz] = dunyaya(d, lx, 0, lz);
      xs.push(wx);
      zs.push(wz);
    }
  }
  return [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
});
const DAIRELER: [number, number, number][] = [...DUZLUKLER.map((s): [number, number, number] => [s.x, s.z, s.r]), [0, 0, ARAZI.fenerDuzYaricap]];

// 0: olduğu gibi kalır, 1: tam yumuşar.
function yumusamaPayi(x: number, z: number): number {
  let u = Infinity;
  for (const [x0, x1, z0, z1] of PIST_KUTULARI) {
    const dx = Math.max(x0 - x, 0, x - x1);
    const dz = Math.max(z0 - z, 0, z - z1);
    u = Math.min(u, Math.hypot(dx, dz));
  }
  for (const [cx, cz, r] of DAIRELER) u = Math.min(u, Math.hypot(x - cx, z - cz) - r);
  return ss(Z.korumaPay, Z.korumaPay + Z.korumaGecis, u);
}

// Ortalama: merkez ve iki halka (yarıçapın yarısı ve tamamı), ağırlıklar çan eğrisine yakın.
const HALKA = 8;
const ORNEKLER: [number, number, number][] = [[0, 0, 1]];
for (let k = 0; k < HALKA; k++) {
  const a = (k / HALKA) * Math.PI * 2;
  ORNEKLER.push([Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0.6], [Math.cos(a + Math.PI / HALKA), Math.sin(a + Math.PI / HALKA), 0.25]);
}
const AGIRLIK_TOPLAMI = ORNEKLER.reduce((t, o) => t + o[2], 0);

const onbellek = new Map<number, number>();
// Ekranda görünen yükseklik (m), yumuşak. Arazi, bitkiler, kayalar, yol aynı yüksekliğe oturur.
export function gorunenYukseklik(x: number, z: number): number {
  const h = yukseklik(x, z);
  const anahtar = Math.round(x * 100) * 1e6 + Math.round(z * 100);
  const hazir = onbellek.get(anahtar);
  if (hazir !== undefined) return hazir;
  const p = yumusamaPayi(x, z);
  let sonuc = h;
  if (p > 0) {
    let top = 0;
    for (const [ox, oz, w] of ORNEKLER) top += w * yukseklik(x + ox * Z.yumusakYaricap, z + oz * Z.yumusakYaricap);
    const fark = Math.max(-Z.enCokKayma, Math.min(Z.enCokKayma, top / AGIRLIK_TOPLAMI - h));
    sonuc = h + fark * p;
  }
  if (onbellek.size > 400000) onbellek.clear();
  onbellek.set(anahtar, sonuc);
  return sonuc;
}

// ---------- Türlerin payları (her köşede) ----------
// Eski köşeli arazinin sınırları yumuşak eşiklerle: aynı yerde aynı tür ağır basar, sınır keskin değil.
// Sıra: kuru ot, toprak, maki, kaya; ayrıca kıyı şeridi.
function paylar(x: number, z: number, y: number, egim: number): [number, number, number, number, number] {
  const d = kiyidanUzaklik(x, z);
  const tepeUzak = Math.hypot(x - ARAZI.tepe.x, z - ARAZI.tepe.z);
  const kaya = Math.max(
    1 - ss(Z.kayaKiyi[0], Z.kayaKiyi[1], d),
    ss(Z.kayaEgim[0], Z.kayaEgim[1], egim),
    ss(0.62, 0.82, puruz(x - 200, z + 90, 13)) * (1 - ss(100, 120, d)),
    (1 - ss(18, 26, tepeUzak)) * ss(-0.35, -0.05, puruz(x, z, 7)),
  );
  const kiyi = (1 - ss(Z.kiyiYukseklik[0], Z.kiyiYukseklik[1], y)) * (1 - ss(Z.kiyiUzaklik[0], Z.kiyiUzaklik[1], d)) * ss(-0.5, 0.2, y);
  const n = puruz(x + 500, z - 300, 15) * 0.7 + puruz(x - 40, z + 70, 6) * 0.3;
  const maki = ss(0.3, 0.54, n);
  const toprak = 1 - ss(-0.72, -0.48, n);
  const kuru = Math.max(0, 1 - maki - toprak);
  const kalan = (1 - kaya) * (1 - kiyi);
  return [kuru * kalan, toprak * kalan, maki * kalan, kaya * (1 - kiyi), kiyi];
}

// ---------- Geometri: tek parça, köşeleri paylaşılan ızgara (pürüzsüz gölge) ----------
// Izgaranın çizgileri: her yerde aralik, kıyı sekilerinin aralığında kiyiAralik.
function cizgiler(bas: number, son: number, araliklar: [number, number][]): number[] {
  const c = new Set<number>();
  const n = Math.round((son - bas) / Z.aralik);
  for (let i = 0; i <= n; i++) c.add(+(bas + i * Z.aralik).toFixed(4));
  for (const [a0, a1] of araliklar) for (let v = Math.max(bas, a0); v <= Math.min(son, a1); v += Z.kiyiAralik) c.add(+v.toFixed(4));
  return [...c].sort((p, q) => p - q);
}

// Arazinin çizilen ızgarası (bir kez hesaplanır): çizgiler ve köşelerin yüksekliği.
let izgaraHazir: { xs: number[]; zs: number[]; h: Float32Array } | null = null;
function araziIzgarasi() {
  if (izgaraHazir) return izgaraHazir;
  const D = ARAZI;
  const alanlar = kiyiSekisiAlani();
  const xs = cizgiler(D.xMin, D.xMax, alanlar.map((k) => [k[0], k[1]]));
  const zs = cizgiler(D.zMin, D.zMax, alanlar.map((k) => [k[2], k[3]]));
  const h = new Float32Array(xs.length * zs.length);
  xs.forEach((x, i) => zs.forEach((z, j) => (h[i * zs.length + j] = gorunenYukseklik(x, z))));
  return (izgaraHazir = { xs, zs, h });
}

// Çizilen üçgenlerin bu noktadaki yüksekliği (m). gorunenYukseklik köşelerin arasında bundan ayrılır: kıyıda su onu okuyunca arazinin
// bittiği yerle suyun başladığı yer tutmuyor, arada geniş beyaz köpük lekeleri kalıyordu (25 Aralık 2026; kiyiSuyu.ts bunu okur).
export function cizilenYukseklik(x: number, z: number): number {
  const { xs, zs, h } = araziIzgarasi();
  const hucre = (c: number[], v: number) => {
    let [a, b] = [0, c.length - 1];
    while (b - a > 1) {
      const o = (a + b) >> 1;
      if (c[o] <= v) a = o;
      else b = o;
    }
    return a;
  };
  const i = hucre(xs, x);
  const j = hucre(zs, z);
  const u = Math.min(1, Math.max(0, (x - xs[i]) / (xs[i + 1] - xs[i])));
  const v = Math.min(1, Math.max(0, (z - zs[j]) / (zs[j + 1] - zs[j])));
  const s = zs.length;
  const [a, b, c, d] = [h[i * s + j], h[i * s + j + 1], h[(i + 1) * s + j + 1], h[(i + 1) * s + j]]; // (0,0) (0,1) (1,1) (1,0)
  // Köşegen aşağıdaki geometridekiyle aynı.
  if ((i + j) % 2 === 0) return v > u ? a + (b - a) * v + (c - b) * u : a + (d - a) * u + (c - d) * v;
  return u + v <= 1 ? a + (d - a) * u + (b - a) * v : c + (b - c) * (1 - u) + (d - c) * (1 - v);
}

// Üç parça: arazi (sudan yukarısı), kiyi (suya değen ve sığdaki kareler; aynı boya, sudan önce çizilir), dip.
// Suyun bu kadar (m) altındaki kareler ayrı: üstündeki su neredeyse opak (kiyiSuyu.ts → saydamSon), arazinin pahalı boyası orada
// görünmez. dip: yalnız konum; tek renk çizilir (FenerOnizleme.tsx → Arazi).
export const DIP_Y = -0.7;
export function gecisliAraziGeometrisi(): { arazi: BufferGeometry; kiyi: BufferGeometry; dip: BufferGeometry } {
  const { xs, zs, h } = araziIzgarasi();
  const nx = xs.length - 1;
  const nz = zs.length - 1;
  const H = (i: number, j: number) => h[Math.min(nx, Math.max(0, i)) * (nz + 1) + Math.min(nz, Math.max(0, j))];
  const X = (i: number) => xs[Math.min(nx, Math.max(0, i))];
  const Zc = (j: number) => zs[Math.min(nz, Math.max(0, j))];
  const konum: number[] = [];
  const uv: number[] = [];
  const payA: number[] = [];
  const payB: number[] = [];
  const dokuBoyu = GORUNUS.dokuBoyu.kuruot;
  for (let i = 0; i <= nx; i++) {
    for (let j = 0; j <= nz; j++) {
      const x = xs[i];
      const z = zs[j];
      const y = H(i, j);
      const egim = Math.hypot((H(i + 1, j) - H(i - 1, j)) / (X(i + 1) - X(i - 1) || 1), (H(i, j + 1) - H(i, j - 1)) / (Zc(j + 1) - Zc(j - 1) || 1));
      const [k, t, m, ky, ki] = paylar(x, z, y, egim);
      konum.push(x, y, z);
      uv.push(x / dokuBoyu, z / dokuBoyu);
      payA.push(k, t, m, ky);
      payB.push(ki);
    }
  }
  const araziSira: number[] = [];
  const kiyiSira: number[] = [];
  const dipSira: number[] = [];
  const no = (i: number, j: number) => i * (nz + 1) + j;
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < nz; j++) {
      const dortY = [H(i, j), H(i, j + 1), H(i + 1, j), H(i + 1, j + 1)];
      const sira = Math.max(...dortY) < DIP_Y ? dipSira : Math.min(...dortY) < 0 ? kiyiSira : araziSira;
      // Köşegen yönü sırayla değişir (düz ızgara görünmesin); yüzler yukarı bakar.
      if ((i + j) % 2 === 0) sira.push(no(i, j), no(i, j + 1), no(i + 1, j + 1), no(i, j), no(i + 1, j + 1), no(i + 1, j));
      else sira.push(no(i, j), no(i, j + 1), no(i + 1, j), no(i + 1, j), no(i, j + 1), no(i + 1, j + 1));
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(konum, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setAttribute('aZgPay', new Float32BufferAttribute(payA, 4));
  g.setAttribute('aZgKiyi', new Float32BufferAttribute(payB, 1));
  // Köşe yönleri bütün araziden hesaplanır (parçaların arasında gölge çizgisi olmasın), sonra parçalar ayrılır.
  g.setIndex(new Uint32BufferAttribute([...araziSira, ...kiyiSira, ...dipSira], 1));
  g.computeVertexNormals();
  g.setIndex(new Uint32BufferAttribute(araziSira, 1));
  const kiyi = new BufferGeometry();
  for (const ad of Object.keys(g.attributes)) kiyi.setAttribute(ad, g.getAttribute(ad));
  kiyi.setIndex(new Uint32BufferAttribute(kiyiSira, 1));
  const dip = new BufferGeometry();
  dip.setAttribute('position', new Float32BufferAttribute(dipSira.flatMap((n) => konum.slice(n * 3, n * 3 + 3)), 3));
  return { arazi: g, kiyi, dip };
}

// ---------- Malzeme ----------
const sayi = (v: number) => v.toFixed(4);

// Ortak gürültü (GLSL): değer gürültüsü, katmanlı gürültü.
export const GURULTU = /* glsl */ `
float zgHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float zgGurultu(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(zgHash(i), zgHash(i + vec2(1.0, 0.0)), f.x), mix(zgHash(i + vec2(0.0, 1.0)), zgHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float zgKatman(vec2 p) { return 0.5 * zgGurultu(p) + 0.3 * zgGurultu(p * 2.03 + 7.1) + 0.2 * zgGurultu(p * 4.11 + 3.7); }
`;

// Lekeler, ton farkı, noktalar, kâğıt dokusu (Merkez Meydanı denemesindeki suluboya lekeleri ve kâğıt; 3B'de uzakta titremesin diye söner).
const BOYA = /* glsl */ `
vec3 zgBoya(vec3 renk, vec2 p, float otluk, vec3 toprakRenk, vec3 yesilRenk, float noktaPayi) {
  float piksel = length(fwidth(p));
  float a = zgKatman(p / ${sayi(Z.lekeBoyu)});
  float b = zgKatman(p / ${sayi(Z.lekeBoyu * 1.3)} + 31.0);
  renk = mix(renk, toprakRenk, ${sayi(Z.lekeToprak)} * smoothstep(0.52, 0.78, a) * otluk);
  renk = mix(renk, yesilRenk, ${sayi(Z.lekeYesil)} * smoothstep(0.52, 0.78, b) * (1.0 - 0.6 * otluk));
  renk *= 1.0 + ${sayi(Z.tonFark)} * (2.0 * zgGurultu(p / ${sayi(Z.tonHucre)}) - 1.0);
  vec2 h = p * ${sayi(Z.noktaSiklik)};
  vec2 hc = floor(h);
  vec2 merkez = hc + 0.2 + 0.6 * vec2(zgHash(hc + 1.7), zgHash(hc + 9.3));
  float nokta = smoothstep(0.2, 0.08, length(h - merkez)) * step(1.0 - ${sayi(Z.noktaPay)}, zgHash(hc + 4.1));
  float noktaSon = 1.0 - smoothstep(0.03, 0.09, piksel);
  renk *= 1.0 - ${sayi(Z.noktaKoyu)} * nokta * noktaPayi * noktaSon;
  float kagitSon = 1.0 - smoothstep(0.01, 0.04, piksel);
  renk *= 1.0 + ${sayi(Z.kagitGuc)} * (2.0 * zgGurultu(p * ${sayi(Z.kagitSiklik)}) - 1.0) * kagitSon;
  return renk;
}
`;

const dogrusal = (c: Color) => new Vector3(c.r, c.g, c.b);
// Doku kendi ortalamasına bölünür: uzaktan verilen renk, yakından dokulu (dokular.ts → dokuluMalzeme ile aynı hesap).
const carpan = (c: Color, ort: readonly number[]) => new Vector3(c.r / ort[0], c.g / ort[1], c.b / ort[2]);

// renkler: arazinin bugünkü renkleri (paletten). Kıyı şeridi yeni renk değil: kuru ot ile kayanın ortası, biraz açık.
export function gecisliAraziMalzemesi(dokular: Dokular, renkler: Record<Yuzey, string>): MeshStandardMaterial {
  const R = (t: Yuzey) => new Color(renkler[t]);
  const kiyi = R('kuruOt').lerp(R('kaya'), 0.45).multiplyScalar(1.08);
  const krem = new Color('#F3EFE8');
  const m = new MeshStandardMaterial({
    map: dokular.kuruot.renk,
    normalMap: dokular.kuruot.normal,
    normalScale: new Vector2(GORUNUS.kabarti.kuruot, GORUNUS.kabarti.kuruot),
    roughness: 1,
    metalness: 0,
  });
  const B = GORUNUS.dokuBoyu;
  const O = GORUNUS.dokuOrtalama;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, {
      uZgKuruDoku: { value: dokular.kuruot.renk },
      uZgToprakDoku: { value: dokular.toprak.renk },
      uZgKayaDoku: { value: dokular.kaya.renk },
      uZgKuru: { value: carpan(R('kuruOt'), O.kuruot) },
      uZgMaki: { value: carpan(R('maki'), O.kuruot) },
      uZgToprak: { value: carpan(R('toprak'), O.toprak) },
      uZgKaya: { value: carpan(R('kaya'), O.kaya) },
      uZgKayaDokuOrt: { value: new Vector3(O.kaya[0], O.kaya[1], O.kaya[2]) },
      uZgGunes: { value: new Vector3(...GORUNUS.gunesYon).normalize() },
      uZgKiyi: { value: carpan(kiyi, O.toprak) },
      uZgToprakOrt: { value: dogrusal(R('toprak')) },
      uZgYesilOrt: { value: dogrusal(R('maki')) },
      uZgKrem: { value: dogrusal(krem) },
    });
    s.vertexShader =
      'attribute vec4 aZgPay; attribute float aZgKiyi; varying vec4 vZgPay; varying float vZgKiyi; varying vec3 vZgDunya; varying vec3 vZgYon;\n' +
      s.vertexShader.replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vZgDunya = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vZgYon = normalize(mat3(modelMatrix) * objectNormal);
        vZgPay = aZgPay; vZgKiyi = aZgKiyi;`,
      );
    s.fragmentShader =
      `varying vec4 vZgPay; varying float vZgKiyi; varying vec3 vZgDunya; varying vec3 vZgYon;
      uniform sampler2D uZgKuruDoku; uniform sampler2D uZgToprakDoku; uniform sampler2D uZgKayaDoku;
      uniform vec3 uZgKuru; uniform vec3 uZgMaki; uniform vec3 uZgToprak; uniform vec3 uZgKaya; uniform vec3 uZgKiyi;
      uniform vec3 uZgToprakOrt; uniform vec3 uZgYesilOrt; uniform vec3 uZgKrem; uniform vec3 uZgKayaDokuOrt; uniform vec3 uZgGunes;
      float zgKayaPay = 0.0; float zgGeriIsik = 0.0;
      ${GURULTU}
      ${BOYA}
      ` +
      s.fragmentShader.replace(
        '#include <map_fragment>',
        `{
          vec2 p = vZgDunya.xz;
          // Sınırın titremesi: her türün payı kendi gürültüsüyle büyür ya da küçülür, sonra paylar yeniden bölüşülür.
          vec2 q = p / ${sayi(Z.titremeBoyu)};
          vec4 g = vec4(zgKatman(q), zgKatman(q + 19.1), zgKatman(q + 43.7), zgKatman(q + 71.3));
          float gk = zgKatman(q + 97.9);
          // Çarpan sıfıra inmez: tek türün olduğu yerde renk kararmasın.
          vec4 w = vZgPay * max(vec4(0.1), 1.0 + ${sayi(Z.titremeGuc)} * (g - 0.5) * 2.0);
          float wk = vZgKiyi * max(0.1, 1.0 + ${sayi(Z.titremeGuc)} * (gk - 0.5) * 2.0);
          w = w * w * w; wk = wk * wk * wk;
          float top = max(w.x + w.y + w.z + w.w + wk, 1e-6);
          w /= top; wk /= top;
          // Dokular dünyadaki yerinden; kaya dik yerde (yar) yandan da okunur, uzamasın.
          vec3 kuru = texture2D(uZgKuruDoku, p / ${sayi(B.kuruot)}).rgb;
          vec3 maki = texture2D(uZgKuruDoku, p / ${sayi(B.kuruot)} + 0.37).rgb;
          vec3 toprak = texture2D(uZgToprakDoku, p / ${sayi(B.toprak)}).rgb;
          vec3 yon = abs(normalize(vZgYon));
          yon = pow(yon, vec3(4.0)); yon /= (yon.x + yon.y + yon.z);
          // İki ölçek karışır: aynı kaya dokusu yarda sıra sıra tekrar görünmesin.
          vec3 kaya = (texture2D(uZgKayaDoku, vZgDunya.zy / ${sayi(B.kaya)}).rgb + texture2D(uZgKayaDoku, vZgDunya.zy / ${sayi(B.kaya * 2.7)} + 0.43).rgb) * 0.5 * yon.x
                    + (texture2D(uZgKayaDoku, p / ${sayi(B.kaya)}).rgb + texture2D(uZgKayaDoku, p / ${sayi(B.kaya * 2.7)} + 0.43).rgb) * 0.5 * yon.y
                    + (texture2D(uZgKayaDoku, vZgDunya.xy / ${sayi(B.kaya)}).rgb + texture2D(uZgKayaDoku, vZgDunya.xy / ${sayi(B.kaya * 2.7)} + 0.43).rgb) * 0.5 * yon.z;
          // Kaya yüzü sade ve köşeli (14 Aralık 2026; onaylı Antigravity Fener görselleri: kum-bej low-poly kaya): dokunun koyu
          // damarları yarıya iner (yarda tahta gibi çizgili görünmesin), yüzey aşağıda köşeli gölgelenir.
          // 2. tur (14 Aralık 2026): dik yüzde (yar) doku daha da sade; dikey çizgiler kalmasın.
          kaya = mix(kaya, uZgKayaDokuOrt, 0.55 + 0.3 * (1.0 - yon.y));
          zgKayaPay = w.w;
          // Güneşe arkası dönük kaya yüzü (7'nin kara yanı, 6'nın yarı) gölgede koyu kahverengi görünüyordu ("düz kahverengi yar"):
          // denizden ve açık kayadan yansıyan ışık gibi hafif aydınlanır, kum-bej kalır (yalnız görünüş; DENEME).
          zgGeriIsik = ${sayi(Z.geriIsik)} * w.w * (1.0 - smoothstep(-0.1, 0.55, dot(normalize(vZgYon), uZgGunes)));
          vec3 kiyi = texture2D(uZgToprakDoku, p / ${sayi(B.toprak * 0.6)} + 0.21).rgb;
          vec3 renk = kuru * uZgKuru * w.x + toprak * uZgToprak * w.y + maki * uZgMaki * w.z + kaya * uZgKaya * w.w + kiyi * uZgKiyi * wk;
          // Su kenarı: deniz seviyesinin (y = 0) hemen üstü ıslak; suyun değdiği yerde ince, titrek açık çizgi.
          float y = vZgDunya.y;
          float sn = zgGurultu(p * 0.7);
          float islak = 1.0 - smoothstep(0.0, ${sayi(Z.islakYukseklik)} * (0.7 + 0.6 * sn), y);
          renk *= 1.0 - ${sayi(Z.islakKoyu)} * islak;
          float kopuk = 1.0 - smoothstep(0.0, ${sayi(Z.kopukKalinlik)}, abs(y - 0.06 - 0.1 * sn));
          renk = mix(renk, uZgKrem, ${sayi(Z.kopukAciklik)} * kopuk * (0.6 + 0.4 * zgGurultu(p * 3.1)));
          renk = zgBoya(renk, p, w.x + w.z, uZgToprakOrt, uZgYesilOrt, w.y + wk);
          diffuseColor.rgb *= renk;
        }`,
      ).replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * zgGeriIsik;`,
      ).replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        {
          // Kayalık yerde yüzey köşeli: her üçgen düz gölgelenir (low-poly), geçiş kaya payıyla yumuşak.
          vec3 zgDuz = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
          normal = normalize(mix(normal, zgDuz, smoothstep(0.3, 0.75, zgKayaPay)));
        }`,
      );
  };
  m.customProgramCacheKey = () => 'fener-zemin-gecis-3';
  return m;
}
