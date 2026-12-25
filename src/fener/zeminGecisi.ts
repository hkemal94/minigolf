import { BufferGeometry, Color, Float32BufferAttribute, MeshStandardMaterial, Uint32BufferAttribute, Vector2, Vector3 } from 'three';
import { GORUNUS } from '../oyun/ayarlar';
import type { Dokular } from '../oyun/dokular';
import { DENEME as ARAZI, DUZLUKLER, kiyiSekisiAlani, kiyidanUzaklik, puruz, yarKenariX, yukseklik, type Yuzey } from './arazi';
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
// Yar (6): deniz yanı dik iner. Kareler yarı çaprazlama kesince kenar testere dişi gibi basamaklanıyordu; şimdi her satırda bir köşe tam
// yarın kenarına oturur, denize doğru sonraki ikisi yarın yüzüne ve dibine kayar, karelerin köşegeni de kenar boyunca gider (25 Aralık
// 2026). Köşe sayısı aynı. xs, zs: ızgaranın düz çizgileri; kx: köşelerin gerçek x'i. Yalnız çizim; aşağıdaki sayılar DENEME.
// Yüz: kenardan uzaklık (m) ve yüksekliğin kaçta kaçında; dip: kenardan uzaklık (m). Satırdan satıra değişir, köşeli kaya yüzü olur.
const YAR = { yuz: [0.5, 0.95], yuzBoy: [0.82, 0.92], dip: [1.1, 1.7], enAz: 0.08 } as const;
type Izgara = { xs: number[]; zs: number[]; kx: Float64Array; h: Float32Array; yarli: Uint8Array };
let izgaraHazir: Izgara | null = null;
function araziIzgarasi(): Izgara {
  if (izgaraHazir) return izgaraHazir;
  const D = ARAZI;
  const alanlar = kiyiSekisiAlani();
  const xs = cizgiler(D.xMin, D.xMax, alanlar.map((k) => [k[0], k[1]]));
  const zs = cizgiler(D.zMin, D.zMax, alanlar.map((k) => [k[2], k[3]]));
  const s = zs.length;
  const kx = new Float64Array(xs.length * s);
  xs.forEach((x, i) => kx.fill(x, i * s, (i + 1) * s));
  const yarli = new Uint8Array(s);
  const arada = (a: readonly [number, number], x: number, z: number) => a[0] + (a[1] - a[0]) * (0.5 + 0.5 * puruz(x, z, 1.2));
  const ust: number[] = []; // her satırda kenara oturan çizgi
  let onceki = -1;
  zs.forEach((z, j) => {
    const kenar = yarKenariX(z);
    if (kenar === null) return;
    yarli[j] = 1;
    let i = 2;
    while (xs[i + 1] - kenar < kenar - xs[i]) i++;
    // Komşu satırda en çok bir çizgi kayar: kenar köşegenle kesintisiz sürer.
    if (onceki >= 0) i = Math.max(onceki - 1, Math.min(onceki + 1, i));
    ust[j] = onceki = i;
    kx[i * s + j] = kenar + 0.001; // kenarın kara yanı: sekinin üstü
    kx[(i - 1) * s + j] = kenar - arada(YAR.yuz, z, 3);
    kx[(i - 2) * s + j] = kenar - arada(YAR.dip, z, 7);
    // Öbür çizgiler sırada kalsın.
    for (let k = i - 3; k >= 0; k--) kx[k * s + j] = Math.min(kx[k * s + j], kx[(k + 1) * s + j] - YAR.enAz);
    for (let k = i + 1; k < xs.length; k++) kx[k * s + j] = Math.max(kx[k * s + j], kx[(k - 1) * s + j] + YAR.enAz);
  });
  const h = new Float32Array(xs.length * s);
  xs.forEach((_, i) => zs.forEach((z, j) => (h[i * s + j] = gorunenYukseklik(kx[i * s + j], z))));
  ust.forEach((i, j) => {
    const [y, dip] = [h[i * s + j], h[(i - 2) * s + j]];
    h[(i - 1) * s + j] = dip + (y - dip) * arada(YAR.yuzBoy, zs[j], 11);
  });
  return (izgaraHazir = { xs, zs, kx, h, yarli });
}

// Karenin köşegeni (0,0)-(1,1) mi: sırayla değişir (düz ızgara görünmesin); yar satırlarında yükseklik farkı az olan köşegen.
function duzKosegen({ zs, h, yarli }: Izgara, i: number, j: number): boolean {
  const s = zs.length;
  if (yarli[j] && yarli[j + 1]) {
    const fark = Math.abs(h[i * s + j] - h[(i + 1) * s + j + 1]) - Math.abs(h[i * s + j + 1] - h[(i + 1) * s + j]);
    if (Math.abs(fark) > 0.3) return fark < 0;
  }
  return (i + j) % 2 === 0;
}

// Çizilen üçgenlerin bu noktadaki yüksekliği (m). gorunenYukseklik köşelerin arasında bundan ayrılır: kıyıda su onu okuyunca arazinin
// bittiği yerle suyun başladığı yer tutmuyor, arada geniş beyaz köpük lekeleri kalıyordu (25 Aralık 2026; kiyiSuyu.ts bunu okur).
export function cizilenYukseklik(x: number, z: number): number {
  const izgara = araziIzgarasi();
  const { xs, zs, kx, h } = izgara;
  const hucre = (c: number[], v: number) => {
    let [a, b] = [0, c.length - 1];
    while (b - a > 1) {
      const o = (a + b) >> 1;
      if (c[o] <= v) a = o;
      else b = o;
    }
    return a;
  };
  const s = zs.length;
  const j = hucre(zs, z);
  const v = Math.min(1, Math.max(0, (z - zs[j]) / (zs[j + 1] - zs[j])));
  const cizgi = (i: number) => kx[i * s + j] * (1 - v) + kx[i * s + j + 1] * v; // i. çizginin bu z'deki x'i
  let i = hucre(xs, x);
  while (i > 0 && x < cizgi(i)) i--;
  while (i < xs.length - 2 && x >= cizgi(i + 1)) i++;
  const sol = cizgi(i);
  const u = Math.min(1, Math.max(0, (x - sol) / (cizgi(i + 1) - sol))) * (cizgi(i + 1) - sol) + sol; // ızgaranın dışı kenarda kalır
  const n = [i * s + j, i * s + j + 1, (i + 1) * s + j + 1, (i + 1) * s + j]; // (0,0) (0,1) (1,1) (1,0)
  const [a, b, c, d] = n.map((k) => h[k]);
  // Üçgenler geometridekiyle aynı. Üçgenin düzleminde: v satırında köşegenin x'i ve yüksekliği, sonra o yanda doğrusal.
  const [e0, e1, kX, kY] = duzKosegen(izgara, i, j)
    ? [a + (b - a) * v, d + (c - d) * v, kx[n[0]] * (1 - v) + kx[n[2]] * v, a + (c - a) * v]
    : [a + (b - a) * v, d + (c - d) * v, kx[n[3]] * (1 - v) + kx[n[1]] * v, d + (b - d) * v];
  if (u <= kX) return kX - sol < 1e-9 ? kY : e0 + ((kY - e0) * (u - sol)) / (kX - sol);
  return kY + ((e1 - kY) * (u - kX)) / (cizgi(i + 1) - kX);
}

// Üç parça: arazi (sudan yukarısı), kiyi (suya değen ve sığdaki kareler; aynı boya, sudan önce çizilir), dip.
// Suyun bu kadar (m) altındaki kareler ayrı: üstündeki su neredeyse opak (kiyiSuyu.ts → saydamSon), arazinin pahalı boyası orada
// görünmez. dip: yalnız konum; tek renk çizilir (FenerOnizleme.tsx → Arazi).
export const DIP_Y = -0.7;
export function gecisliAraziGeometrisi(): { arazi: BufferGeometry; kiyi: BufferGeometry; dip: BufferGeometry } {
  const izgara = araziIzgarasi();
  const { xs, zs, kx, h } = izgara;
  const nx = xs.length - 1;
  const nz = zs.length - 1;
  const H = (i: number, j: number) => h[Math.min(nx, Math.max(0, i)) * (nz + 1) + Math.min(nz, Math.max(0, j))];
  const X = (i: number, j: number) => kx[Math.min(nx, Math.max(0, i)) * (nz + 1) + j];
  const Zc = (j: number) => zs[Math.min(nz, Math.max(0, j))];
  const konum: number[] = [];
  const uv: number[] = [];
  const payA: number[] = [];
  const payB: number[] = [];
  const dokuBoyu = GORUNUS.dokuBoyu.kuruot;
  for (let i = 0; i <= nx; i++) {
    for (let j = 0; j <= nz; j++) {
      const x = X(i, j);
      const z = zs[j];
      const y = H(i, j);
      const egim = Math.hypot((H(i + 1, j) - H(i - 1, j)) / (X(i + 1, j) - X(i - 1, j) || 1), (H(i, j + 1) - H(i, j - 1)) / (Zc(j + 1) - Zc(j - 1) || 1));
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
      // Yüzler yukarı bakar.
      if (duzKosegen(izgara, i, j)) sira.push(no(i, j), no(i, j + 1), no(i + 1, j + 1), no(i, j), no(i + 1, j + 1), no(i + 1, j));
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
          // Payı görünmeyecek kadar küçük olan tür ve yön okunmaz (kare süresi, 25 Aralık 2026). Yerler daldan önce hesaplanır.
          vec2 uKuru = p / ${sayi(B.kuruot)}; vec2 uToprak = p / ${sayi(B.toprak)}; vec2 uKiyi = p / ${sayi(B.toprak * 0.6)} + 0.21;
          vec2 uX = vZgDunya.zy / ${sayi(B.kaya)}; vec2 uX2 = vZgDunya.zy / ${sayi(B.kaya * 2.7)} + 0.43;
          vec2 uY = p / ${sayi(B.kaya)}; vec2 uY2 = p / ${sayi(B.kaya * 2.7)} + 0.43;
          vec2 uZ = vZgDunya.xy / ${sayi(B.kaya)}; vec2 uZ2 = vZgDunya.xy / ${sayi(B.kaya * 2.7)} + 0.43;
          vec3 kuru = w.x > 0.003 ? texture2D(uZgKuruDoku, uKuru).rgb : vec3(0.0);
          vec3 maki = w.z > 0.003 ? texture2D(uZgKuruDoku, uKuru + 0.37).rgb : vec3(0.0);
          vec3 toprak = w.y > 0.003 ? texture2D(uZgToprakDoku, uToprak).rgb : vec3(0.0);
          vec3 yon = abs(normalize(vZgYon));
          yon = pow(yon, vec3(4.0)); yon /= (yon.x + yon.y + yon.z);
          // İki ölçek karışır: aynı kaya dokusu yarda sıra sıra tekrar görünmesin.
          vec3 kaya = vec3(0.0);
          if (w.w > 0.003) {
            if (yon.x > 0.003) kaya += (texture2D(uZgKayaDoku, uX).rgb + texture2D(uZgKayaDoku, uX2).rgb) * 0.5 * yon.x;
            if (yon.y > 0.003) kaya += (texture2D(uZgKayaDoku, uY).rgb + texture2D(uZgKayaDoku, uY2).rgb) * 0.5 * yon.y;
            if (yon.z > 0.003) kaya += (texture2D(uZgKayaDoku, uZ).rgb + texture2D(uZgKayaDoku, uZ2).rgb) * 0.5 * yon.z;
          }
          // Kaya yüzü sade ve köşeli (14 Aralık 2026; onaylı Antigravity Fener görselleri: kum-bej low-poly kaya): dokunun koyu
          // damarları yarıya iner (yarda tahta gibi çizgili görünmesin), yüzey aşağıda köşeli gölgelenir.
          // 2. tur (14 Aralık 2026): dik yüzde (yar) doku daha da sade; dikey çizgiler kalmasın.
          kaya = mix(kaya, uZgKayaDokuOrt, 0.55 + 0.3 * (1.0 - yon.y));
          zgKayaPay = w.w;
          // Güneşe arkası dönük kaya yüzü (7'nin kara yanı, 6'nın yarı) gölgede koyu kahverengi görünüyordu ("düz kahverengi yar"):
          // denizden ve açık kayadan yansıyan ışık gibi hafif aydınlanır, kum-bej kalır (yalnız görünüş; DENEME).
          zgGeriIsik = ${sayi(Z.geriIsik)} * w.w * (1.0 - smoothstep(-0.1, 0.55, dot(normalize(vZgYon), uZgGunes)));
          vec3 kiyi = wk > 0.003 ? texture2D(uZgToprakDoku, uKiyi).rgb : vec3(0.0);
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
  m.customProgramCacheKey = () => 'fener-zemin-gecis-4';
  return m;
}
