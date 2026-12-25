// FENER TURU · BURUN ARAZİSİ (ilk hâl, önizleme; Kemal görmeden oyuna girmez). Yalnız ?fenerOnizleme=1 sayfası kullanır.
// Arazi kodla çizilir (Three.js), dış model ya da paket yok; fener ajansın kendi modeli (public/modeller/deniz-feneri.glb).
//
// Eksenler: x doğu, z güney (Three.js'te kuzey -z), y deniz seviyesinden yükseklik (metre). Fenerin kulesi (0, 0).
// Kaynaklar:
// - Künye (KKM docs/03-duzada-kunyesi.md): Fener Burnu 118 m, burun, Liman Mahallesi; yamacında Deniz Feneri; Sahil Yolu'nun
//   üstünde Deniz Feneri; adanın doğası zeytinlik, maki, çıplak kayalık; liman kuzeybatıda.
// - Çıkarım (künyede yok; KKM tek haritasının dosyalarından, public/harita/): fenerin rakımı ≈ 108 m (vikide de 108 m), burnun
//   tepesi fenerin ≈ 95 m doğusunda ve ≈ 40 m kuzeyinde, Sahil Yolu fenerle tepenin arasından kuzey-güney geçer, deniz kıyısı
//   fenerin ≈ 185 m batısında. Yön ve uzaklık buradan alındı; arazinin biçimi (yar, kıyı kayalığı, taş setler) önerdir.
// Bütün ölçüler DENEME (Kemal onaylamadı).

export const DENEME = {
  // Arazinin kapladığı alan (m): batıda denize, doğuda tepenin ardına kadar.
  xMin: -240,
  xMax: 132,
  zMin: -120,
  zMax: 111,
  // Izgara aralığı (m). Low-poly: her kare iki üçgen, yüzey düz renkli.
  aralik: 3,
  // Fenerin avlusunun düzlüğü (modelin zemini bu yükseklikte durur).
  fenerY: 108,
  fenerDuzYaricap: 17,
  fenerGecis: 12,
  // Burnun tepesi (künye: 118 m). Yeri çıkarım (harita).
  tepe: { x: 95, z: -40, y: 118 },
  // Tepeden uzaklaştıkça iç arazi alçalır (m / m).
  tepeEgimi: 0.1,
  icAraziEnAlcak: 80,
  // Kıyı çizgisi: x = kiyiX0 + kiyiEgim · z (haritadaki kıyıdan); burnun ucu kıyıdan denize doğru çıkıntı.
  kiyiX0: -183.6,
  kiyiEgim: 0.211,
  burunUcuZ: 5,
  burunUcuCikinti: 24,
  burunUcuGenislik: 32,
  // Yar: kıyıdan içeri ilk metrelerde dik kaya duvarı; sonra yamaç.
  yarGenislik: 7,
  yarPayi: 0.2, // yarın üstü, iç arazinin yüksekliğinin bu kadarı
  yamacBaslangic: 9,
  yamacBitis: 175,
  // Hafif pürüz (m), low-poly görünüş için.
  puruz: 1.4,
} as const;

// Düzlükler: arazi burada verilen yüksekliğe yaslanır (taş setler, kıyı kayalığının alçak sekisi, tepenin kubbesi).
// r içinde tam düz, r + gecis içinde yumuşak geçiş. Hepsi DENEME (yerleri öneri).
// sonra: avlunun düzlüğünden sonra uygulanır (avlunun yanındaki düzlük; 3. delik, 8 Aralık gece).
export type Duzluk = { x: number; z: number; r: number; gecis: number; y?: number; sonra?: boolean; kiyi?: KiyiSekisi };
// Kıyı sekisi (9 Aralık 2026): kuzey / güney: çapadan kıyı boyunca tam düz uzunluk (m); sekiDuz: kara yanındaki düz kayanın eni (m).
export type KiyiSekisi = { kuzey: number; guney: number; sekiDuz: number };
export const DUZLUKLER: Duzluk[] = [
  // Alt taş set (5. delik) ve üst taş set (9. delik): yamaçta kuru taş duvarla tutulmuş düz setler (viki çiziminden; künyede yok).
  { x: -95, z: 52, r: 9, gecis: 10 },
  { x: -66, z: -26, r: 9, gecis: 10 },
  // Kıyı kayalığının alçak sekisi (7. delik): kıyı çizgisinin üstünde, denizin hemen üstünde (9 Aralık 2026, Kemal: delik iç taraftaki
  // bir düzlüğe konmuştu, deniz yoktu). Daire değil: kıyı boyunca dar bir kaya sekisi; karaya bakan yanı düz, denize bakan yanı deniz
  // dibine iner (KIYI_SEKISI). x, z: kıyı çizgisindeki çapa (z = -24'te kıyı; pistin kara yanındaki kolun deniz kenarının ortası); y: sekinin üstü.
  { x: -199.22, z: -24, r: 0, gecis: 0, y: 0.3, kiyi: { kuzey: 5.5, guney: 6, sekiDuz: 2.2 } },
  // Oynanabilir taslak deliklerin pist yeri (5 Aralık akşam; src/fener/deliklerTaslak.ts): arazi pistin altında düzlenir.
  // 6: burnun ucu, yarın kenarına yakın; 8: yamaç patikası (yokuşu pistin kendisi verir).
  // 6 (9 Aralık 2026): burnun ucunda gerçek yarın kenarı (eskiden kıyıdan ≈ 14 m içerideki bir düzlükteydi, deniz görünmüyordu).
  // Kıyı sekisi gibi: deniz yanı dik iner (yar), sekinin üstü denizden 4 m yukarıda (DENEME). Çapa yarın kenarında (z = 10'da kıyı).
  { x: -204.91, z: 10, r: 0, gecis: 0, y: 4, kiyi: { kuzey: 6, guney: 6, sekiDuz: 2.6 } },
  { x: -147.5, z: -38.2, r: 8.5, gecis: 6 },
  // 18 (6 Aralık): burnun tepesi, delik tam tepede; kubbenin üstü pist boyunca 118 m'de düzlenir.
  { x: 95, z: -40, r: 9.5, gecis: 9, y: 118 },
  // 3 ve 4 (8 Aralık gece). 3: avludan yamaca inişin altı ve kıvrımın yeşili; avlunun düzlüğüne yakın olduğu için ondan sonra
  // uygulanır, yüksekliği pistin yeşilinin hemen altı (avlunun 0,37 m altı). 4: yamacın ortası, zeytinlerin arası.
  { x: -11.6, z: 19.5, r: 2.8, gecis: 5, y: DENEME.fenerY - 0.08 - 0.37, sonra: true },
  { x: -46, z: 40, r: 8, gecis: 8 },
  // 17 (9 Aralık): burnun sırtı, Sahil Yolu'nun doğusunda patikanın üstünde; yokuşu pistin kendisi verir (8'deki gibi). Yola değmez
  // (r + gecis = 10 m; yolun orta çizgisi ≈ 16 m uzakta).
  { x: 41.4, z: -12.7, r: 6.5, gecis: 3.5 },
];

const ss = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Tekrarlanabilir pürüz (rastgele değil; her açılışta aynı arazi). Geçişli zemin denemesi de kullanır (zeminGecisi.ts).
function karma(ix: number, iz: number): number {
  const s = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
export function puruz(x: number, z: number, olcek: number): number {
  const fx = x / olcek;
  const fz = z / olcek;
  const ix = Math.floor(fx);
  const iz = Math.floor(fz);
  const tx = fx - ix;
  const tz = fz - iz;
  const a = karma(ix, iz);
  const b = karma(ix + 1, iz);
  const c = karma(ix, iz + 1);
  const d = karma(ix + 1, iz + 1);
  const ux = tx * tx * (3 - 2 * tx);
  const uz = tz * tz * (3 - 2 * tz);
  return (a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz) * 2 - 1;
}

// Kıyı çizgisinin bu z'deki x'i (burnun ucu dahil).
export function kiyiX(z: number): number {
  const D = DENEME;
  return D.kiyiX0 + D.kiyiEgim * z - D.burunUcuCikinti * Math.exp(-(((z - D.burunUcuZ) / D.burunUcuGenislik) ** 2));
}

// Kıyıdan içeri uzaklık (m; denizde eksi).
export const kiyidanUzaklik = (x: number, z: number) => x - kiyiX(z);

// Taş setlerin kendi yüksekliği yoksa, set olmadan oradaki arazinin yüksekliği alınır.
function hamYukseklik(x: number, z: number): number {
  const D = DENEME;
  const d = kiyidanUzaklik(x, z);
  const tepeUzak = Math.hypot(x - D.tepe.x, z - D.tepe.z);
  const ic = Math.max(D.icAraziEnAlcak, D.tepe.y - D.tepeEgimi * tepeUzak);
  if (d < 0) return Math.max(-14, -1 + 0.35 * d); // deniz dibi (deniz yüzeyi y = 0)
  // Yamaç: düz eğimle yumuşak eğimin ortası (ne tek düze ne de ortası uçurum).
  const dogru = Math.min(1, Math.max(0, (d - D.yamacBaslangic) / (D.yamacBitis - D.yamacBaslangic)));
  const g = D.yarPayi * ss(0, D.yarGenislik, d) + (1 - D.yarPayi) * (0.55 * dogru + 0.45 * ss(D.yamacBaslangic, D.yamacBitis, d));
  const p = D.puruz * puruz(x, z, 17) * ss(2, 20, d) + 0.5 * puruz(x, z, 6);
  return ic * g + p;
}

function yaslan(h: number, x: number, z: number, merkezX: number, merkezZ: number, r: number, gecis: number, y: number) {
  const u = Math.hypot(x - merkezX, z - merkezZ);
  const t = 1 - ss(r, r + gecis, u);
  return h + (y - h) * t;
}

// DENEME · 6. ve 7. deliğin kıyı sekisi (9 Aralık 2026). Kıyı çizgisinin çapadaki yönü boyunca (yön kıyıdan hesaplanır, delik de bunu
// okur): kara yanında sekiDuz metre düz kaya, sonra gecis metrede doğal yara karışır; deniz yanı en az denizDibi derinliğinde (su
// görünsün). Kıyı boyunca kuzey / güney metre tam, uclar metrede söner. Ölçüler kroki ölçeğinden (docs/galeri/fener-plan/delik-07.svg); Kemal onaylamadı.
// yali: alçak sekide (7) kaya denize dik bir basamakla değil, bu kadar metrede iner (25 Aralık 2026; basamak arazinin karelerinde testere
// dişi gibi görünüyordu). Yüksek yarda (6) yok.
export const KIYI_SEKISI = { gecis: 4, denizDibi: -1.2, uclar: 5, yali: 1.5 } as const;
// Çapadaki kıyı yönü (kuzeye giden birim vektör; x, z) ve karaya bakan yan (doğu yanı).
export function kiyiYonu(z: number): { kuzey: [number, number]; kara: [number, number] } {
  const e = 0.01;
  const dx = (kiyiX(z - e) - kiyiX(z + e)) / (2 * e); // z azaldıkça (kuzeye) x'in değişimi
  const u = Math.hypot(dx, 1);
  return { kuzey: [dx / u, -1 / u], kara: [1 / u, dx / u] };
}
function kiyiSekisi(h: number, x: number, z: number, s: Duzluk): number {
  const K = KIYI_SEKISI;
  const { kuzey, kara } = kiyiYonu(s.z);
  const rx = x - s.x;
  const rz = z - s.z;
  const yan = rx * kara[0] + rz * kara[1]; // karaya doğru (+), denize doğru (-)
  const boy = rx * kuzey[0] + rz * kuzey[1]; // kuzeye doğru (+)
  const k = s.kiyi!;
  const disari = Math.max(0, boy - k.kuzey, -k.guney - boy);
  const w = 1 - ss(0, K.uclar, disari);
  if (w <= 0) return h;
  const sekiY = s.y ?? 0;
  let hedef: number;
  if (yan < 0) {
    hedef = Math.min(h, K.denizDibi);
    if (sekiY < 1) hedef = sekiY + (hedef - sekiY) * Math.min(1, -yan / K.yali);
  }
  else if (yan <= k.sekiDuz) hedef = sekiY;
  else hedef = sekiY + (Math.max(h, sekiY) - sekiY) * ss(k.sekiDuz, k.sekiDuz + K.gecis, yan);
  return h + (hedef - h) * w;
}
// Yüksek sekinin (6) yar kenarının z satırındaki x'i; bu satırda yar yoksa null. Çizilen arazinin köşeleri bu çizgiye oturur
// (zeminGecisi.ts → araziIzgarasi; 25 Aralık 2026).
export function yarKenariX(z: number): number | null {
  for (const s of DUZLUKLER) {
    if (!s.kiyi || (s.y ?? 0) < 1) continue;
    const { kuzey } = kiyiYonu(s.z);
    const boy = (z - s.z) / kuzey[1];
    if (boy <= s.kiyi.kuzey + KIYI_SEKISI.uclar && boy >= -s.kiyi.guney - KIYI_SEKISI.uclar) return s.x + kuzey[0] * boy;
  }
  return null;
}
// Kıyı sekisinin kapladığı dikdörtgen (dünyada; geçişli arazinin ızgarası orada daha sık: zeminGecisi.ts → kiyiAralik).
export function kiyiSekisiAlani(): [number, number, number, number][] {
  return DUZLUKLER.filter((s) => s.kiyi).map((s) => {
    const K = KIYI_SEKISI;
    const { kuzey, kara } = kiyiYonu(s.z);
    const xs: number[] = [];
    const zs: number[] = [];
    for (const b of [-s.kiyi!.guney - K.uclar, s.kiyi!.kuzey + K.uclar])
      for (const y of [-8, s.kiyi!.sekiDuz + K.gecis + 2]) {
        xs.push(s.x + kuzey[0] * b + kara[0] * y);
        zs.push(s.z + kuzey[1] * b + kara[1] * y);
      }
    return [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)] as [number, number, number, number];
  });
}

const setYukseklikleri = DUZLUKLER.map((s) => s.y ?? hamYukseklik(s.x, s.z));
// Düzlüğün yüksekliği (m): taslak deliklerin pisti bunun üstüne oturur.
export const duzlukY = (i: number) => setYukseklikleri[i];

// Arazinin bu noktadaki yüksekliği (m).
export function yukseklik(x: number, z: number): number {
  const D = DENEME;
  let h = hamYukseklik(x, z);
  DUZLUKLER.forEach((s, i) => {
    if (s.kiyi) h = kiyiSekisi(h, x, z, s);
    else if (!s.sonra) h = yaslan(h, x, z, s.x, s.z, s.r, s.gecis, setYukseklikleri[i]);
  });
  // Fenerin avlusu düz; modelin zemini (y = 0) bunun üstüne oturur.
  h = yaslan(h, x, z, 0, 0, D.fenerDuzYaricap, D.fenerGecis, D.fenerY - 0.08);
  DUZLUKLER.forEach((s, i) => {
    if (s.sonra) h = yaslan(h, x, z, s.x, s.z, s.r, s.gecis, setYukseklikleri[i]);
  });
  // Tepenin kubbesi: en yüksek nokta tam 118 m.
  h = yaslan(h, x, z, D.tepe.x, D.tepe.z, 2, 14, D.tepe.y);
  return h;
}

// Yüzey türü (renk için; zeminGecisi.ts → paylar).
export type Yuzey = 'kaya' | 'kuruOt' | 'toprak' | 'maki';

// Sahil Yolu'nun orta çizgisi (çıkarım: KKM haritasından; fenerin doğusundan kuzey-güney geçer). Arazinin üstüne yatırılır.
export const SAHIL_YOLU: [number, number][] = [
  [-2.6, -120],
  [-1, -86],
  [27, -7],
  [56, 73],
  [73.2, 111],
];
// Yoldan tepeye çıkan patika (çıkarım: haritada var; künyede yok). 6 Aralık: 18'in pisti patikanın son parçasında durduğu için
// patika pistin başlangıcında biter (eskiden tepeye, 95 / -40'a kadar çiziliyordu).
export const PATIKA: [number, number][] = [
  [27, -7],
  [40, -13],
  [54, -20],
  [74, -29],
  [86.3, -34.9],
];
