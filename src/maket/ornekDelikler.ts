import { cizgiyiYumusat, type YayliKose } from '../sahne/yumusak';
import type { MetinAnahtari } from '../metinler';
import { IFAB, WMF, MODEL, DENEME, KARAR, TOP_YARICAP } from './olculer';
import { ZORLUK } from '../oyun/ayarlar';

// YENİ DİLLE DELİKLER (öneri; Kemal, 18 Kasım 2026): önce üç örnek (3, 7, 14), sonra adım adım öbürleri
// (tasarım belgesi 4.9). Adım 1: 1, 2, 4, 5 (saha, çim). Adım 2: 6, 8, 9 (açık tribünün önü, köprü, koridor).
// Adım 3: 10, 11 (kulüp binasının sundurması, ışık direği). Adım 4: 12, 13, 15 (tünel, soyunma odası, kapı).
// Adım 5: 16, 17, 18 (kapalı tribün, bayrak direği, final). Pist gerçek minigolf ölçüsünde,
// zemin mekânın kendi zemini, sınır ince bordür; bulmacayı yerin şekli, eğimi ve eşyası kurar.
// Koordinatlar 3B modelin koordinatları (x, z; metre). Aynı veri hem 3B makette hem üstten şemada kullanılır.

export type N2 = [number, number]; // x, z
export type N3 = [number, number, number];
export type Kaynak = 'ifab' | 'wmf' | 'model' | 'deneme' | 'kemal';

export type Olcu = { a: N2; b: N2; kaydir: number; deger: number; kaynak: Kaynak };
export type Dikdortgen = { x0: number; x1: number; z0: number; z1: number };
// metre: değer metre olarak yazılır (6,25 m); yoksa sayı olduğu gibi.
export type Etiket = { n: N2; metin: MetinAnahtari; deger?: number; metre?: boolean; hiza?: 'sol' | 'sag' | 'orta' };

export type OrnekDelik = {
  no: number;
  zorluk: MetinAnahtari;
  eksen: 'x' | '-x' | 'z' | '-z'; // deliğin uzun ekseni ekranda dikey; başlangıç altta kalacak yön
  bordurler: { noktalar: N2[]; y: number }[];
  baslangic: N3;
  cukur: N3;
  // Şemada: çerçeve, zemin çizgileri, eşyalar
  cerceve: Dikdortgen;
  // cati: üstü kapalı yerin kenarı (10. delikte sundurmanın çatısı; şemada kesik çizgi).
  // kanat: 15. delikte yarı açık kapı kanadı (eğik; Kemal, 1 Aralık 2026). Şemada ve küçük planda kalın çizgi.
  cizgiler: { a: N2; b: N2; tur: 'saha' | 'basamak' | 'merdiven' | 'ag' | 'korkuluk' | 'cati' | 'kanat' }[];
  // Adım 3: sundurmaDirek (10; oyuna girince direk gibi seker, Kemal 22 Kasım), isikDirek (11), bina ve kapi (10).
  // Adım 4–5: tunelDuvar (12, 15), dolap ve soyunmaBank (13), kanat (15; kapı kanadı, sabit), catiDirek (16; üstte, engel
  // değil), blok (16, 18; kayan blok, sabit), kol (17, 18; dönen kol, sabit), bayrakDirek (17), kapiAyak (17).
  kutular: (Dikdortgen & {
    tur: 'direk' | 'koltuk' | 'koltukAcik' | 'bolme' | 'duvar' | 'tas' | 'merdivenTas' | 'ayak' | 'huni' | 'miniKaleDirek' | 'miniKaleAg' | 'topFilesi' | 'manken' | 'bank' | 'bankAyak' | 'sundurmaDirek' | 'isikDirek' | 'bina' | 'kapi'
      | 'tunelDuvar' | 'dolap' | 'soyunmaBank' | 'kanat' | 'catiDirek' | 'blok' | 'kol' | 'bayrakDirek' | 'kapiAyak' | 'kulube';
  })[];
  // Hareketli engelin bugünkü sabit hâli (tasarım belgesi 4.9: hareketliler en sona). Şemada "sabit; hareketli sonra" yazar.
  sabitHareketli?: boolean;
  // Şemada zeminin parçaları (çim, toprak, beton, köprü): çerçevenin rengi tek zemine yetmediğinde.
  alanlar?: (Dikdortgen & { renk: string })[];
  // Kenarı olmayan pist sınırı (köprünün yanları): şemada ve küçük planda kesik kiremit çizgi.
  acikKenarlar?: N2[][];
  // Deliğin dış çizgisi (yerleşim şemasında kiremit biçim); yoksa ilk bordür.
  dis?: N2[];
  birikinti?: { n: N2; r: number };
  // Kum (11. delik): direğin dibinde yuvarlak; topu yavaşlatır. Kum karar (Kemal, 29 Kasım 2026); ölçüsü ve yavaşlatması DENEME.
  kum?: { n: N2; r: number };
  // Yere boyanmış yuvarlak işaretler (penaltı noktası)
  noktalar?: { n: N2; r: number }[];
  // Önerilen yol (şemada kesik lacivert çizgi; oynanışta çizilmez). İkincisi varsa: başka bir örnek yol.
  yollar?: N2[][];
  // Öne çıkarılan kenar parçası (4. delikteki eğik sektirme kenarı): daha yüksek, üstü krem.
  vurguKenar?: [N2, N2];
  olculer: Olcu[];
  etiketler: Etiket[];
  // Atış maketi: topun yeri, nişan yönü (birim vektör), nişan boyu
  atis: { top: N3; yon: N2; boy: number };
};

// ---------- 3 · Kale (A ucu): zemin sahanın çimi ----------
const G = WMF.betonEn; // pist eni 1,25 m (beton norm pist)
const yk = MODEL.yakinDirekZ;
const uz = MODEL.uzakDirekZ;
const kaleBas = MODEL.kaleSahasiCizgisiZ - 0.6; // DENEME: başlangıcın arkasındaki pay
const koseBas = uz - 0.56; // 45° sektirme köşesinin başladığı yer (yarım pist eni kadar)

const kale: OrnekDelik = {
  no: 3,
  zorluk: 'maket.zorluk.orta',
  eksen: 'z',
  // Bordür: kalenin dışında kale çizgisinin iki yanı; kalenin içinde sınır ağın kendisi.
  bordurler: [
    {
      y: MODEL.cimUstu,
      noktalar: [
        [-G / 2, yk],
        [-G / 2, kaleBas],
        [G / 2, kaleBas],
        [G / 2, koseBas],
        [0, uz + 0.07],
      ],
    },
  ],
  baslangic: [0, MODEL.cizgiUstu, MODEL.kaleSahasiCizgisiZ],
  cukur: [-1.25, MODEL.cimUstu, uz - 0.3],
  cerceve: { x0: -3.9, x1: 3.9, z0: kaleBas - 1.3, z1: uz + 1.5 },
  cizgiler: [
    { a: [0, kaleBas - 1.3], b: [0, uz + 1.5], tur: 'saha' }, // kale çizgisi
    { a: [0, MODEL.kaleSahasiCizgisiZ], b: [3.9, MODEL.kaleSahasiCizgisiZ], tur: 'saha' }, // kale sahası çizgisi
    { a: [0, yk], b: [-MODEL.agDerinlik, yk], tur: 'ag' },
    { a: [-MODEL.agDerinlik, yk], b: [-MODEL.agDerinlik, uz], tur: 'ag' },
    { a: [-MODEL.agDerinlik, uz], b: [0, uz], tur: 'ag' },
  ],
  kutular: [
    { tur: 'direk', x0: -0.07, x1: 0.07, z0: yk - 0.07, z1: yk + 0.07 },
    { tur: 'direk', x0: -0.07, x1: 0.07, z0: uz - 0.07, z1: uz + 0.07 },
  ],
  olculer: [
    { a: [G / 2, MODEL.kaleSahasiCizgisiZ], b: [G / 2, yk], kaydir: -0.7, deger: IFAB.kaleSahasi, kaynak: 'ifab' },
    { a: [G / 2, yk], b: [G / 2, uz], kaydir: -0.7, deger: IFAB.kaleGenislik, kaynak: 'ifab' },
    { a: [-G / 2, kaleBas], b: [G / 2, kaleBas], kaydir: -0.5, deger: WMF.betonEn, kaynak: 'wmf' },
    { a: [-MODEL.agDerinlik, uz], b: [0, uz], kaydir: 0.55, deger: MODEL.agDerinlik, kaynak: 'model' },
    { a: [-MODEL.agDerinlik, kaleBas], b: [-MODEL.agDerinlik, uz + 0.07], kaydir: 0.75, deger: uz + 0.07 - kaleBas, kaynak: 'deneme' },
  ],
  etiketler: [
    { n: [-0.3, yk + 0.12], metin: 'maket.sema.yakinDirek', hiza: 'sol' },
    { n: [-0.25, uz + 0.95], metin: 'maket.sema.sektirme', hiza: 'sag' },
    { n: [-1.0, (yk + uz) / 2], metin: 'maket.sema.ag', hiza: 'orta' },
    { n: [-0.8, yk - 1.6], metin: 'maket.sema.yanAg', hiza: 'sol' },
  ],
  // Nişan: yakın direği sıyıran dar açı (yaklaşık 2°)
  atis: { top: [0, MODEL.cizgiUstu, MODEL.kaleSahasiCizgisiZ], yon: [0.035, 0.9994], boy: 1.3 },
};

// ---------- 7 · Açık tribün sıraları: zemin tribünün beton basamağı ----------
const D = MODEL.basamakDerinlik;
const H = MODEL.basamakYukseklik;
export const siraOn = (k: number) => MODEL.acikTribunOnZ - D * (k - 1); // sıranın sahaya bakan kenarı
export const siraArka = (k: number) => siraOn(k) - D;
export const siraY = (k: number) => H * k;
// Tribünün ortasındaki taş merdiven (modelde var): x 44,4–45,6, bütün sıraları keser. Koltuk yok.
export const MERDIVEN_X0 = 44.4;
export const MERDIVEN_X1 = 45.6;
export const TRIBUN_X0 = MERDIVEN_X1; // pist merdivenin doğu kenarından başlar
export const TRIBUN_X1 = TRIBUN_X0 + WMF.minyaturBoy; // pistin boyu 6,25 m (minyatür norm pist)
const X0 = TRIBUN_X0;
const X1 = TRIBUN_X1;
// Koltuklar (Kemal, 18 Kasım 2026: tahta yerine tek tek koltuk): her sırada, basamağın ön yanında dizilir.
// Koltuğun arkasında, bir üst basamağın dibinde 0,35 m'lik oluk kalır; pist bu oluktur.
export const OLUK = D - MODEL.tahtaOndenBosluk - MODEL.tahtaEn; // 0,35 m (model)
export const koltukZ = (k: number): [number, number] => [siraOn(k) - MODEL.tahtaOndenBosluk - MODEL.tahtaEn, siraOn(k) - MODEL.tahtaOndenBosluk];
const koltukBosluk = (DENEME.koltukAralik - DENEME.koltukEn) / 2;
// Merdivenin doğusundaki i. koltuğun x aralığı (i = 0 merdivenin yanı).
export const koltukX = (i: number): [number, number] => [X0 + koltukBosluk + i * DENEME.koltukAralik, X0 + koltukBosluk + i * DENEME.koltukAralik + DENEME.koltukEn];
export const KOLTUK_SAYISI = Math.ceil(WMF.minyaturBoy / DENEME.koltukAralik); // pist boyunca 14 koltuk
// Boş koltuklar: topun bir alt sıraya geçtiği yerler (sıra -> koltuk sırası).
export const BOS_KOLTUK: Record<number, number> = { 5: 8, 4: 4 };
const olukOrta = (k: number) => siraArka(k) + OLUK / 2;
// Boş koltuğun olduğu yerde olukta 45° köşe: topu boşluktan aşağı çevirir.
const kose = (k: number): N2[] => {
  const [b0, b1] = koltukX(BOS_KOLTUK[k]);
  return [
    [Math.min(b0 + OLUK, b1), siraArka(k)],
    [b0, siraArka(k) + OLUK],
  ];
};
const ucKapak = (k: number, x: number) => ({ y: siraY(k), noktalar: [[x, siraArka(k)], [x, siraArka(k) + OLUK]] as N2[] });

const tribun: OrnekDelik = {
  no: 7,
  zorluk: 'maket.zorluk.zor',
  eksen: '-x',
  bordurler: [
    ...[5, 4, 3].flatMap((k) => [ucKapak(k, X0), ucKapak(k, X1)]),
    { y: siraY(5), noktalar: kose(5) },
    { y: siraY(4), noktalar: kose(4) },
  ],
  baslangic: [X1 - 0.45, siraY(5), olukOrta(5)],
  cukur: [X0 + 0.7, siraY(3), olukOrta(3)],
  cerceve: { x0: X0 - 0.9, x1: X1 + 0.9, z0: siraArka(5) - 1.1, z1: siraOn(3) + 1.1 },
  cizgiler: [
    ...[3, 4, 5, 6].map((k) => ({ a: [X0 - 0.9, siraOn(k)] as N2, b: [X1 + 0.9, siraOn(k)] as N2, tur: 'basamak' as const })),
    { a: [X0, siraArka(5) - 1.1], b: [X0, siraOn(3) + 1.1], tur: 'merdiven' },
  ],
  kutular: [3, 4, 5].flatMap((k) =>
    Array.from({ length: KOLTUK_SAYISI }, (_, i) => i)
      .filter((i) => BOS_KOLTUK[k] !== i)
      .map((i) => ({ tur: (k === 5 ? 'koltukAcik' : 'koltuk') as 'koltuk' | 'koltukAcik', x0: koltukX(i)[0], x1: koltukX(i)[1], z0: koltukZ(k)[0], z1: koltukZ(k)[1] })),
  ),
  olculer: [
    { a: [X0, siraOn(3)], b: [X1, siraOn(3)], kaydir: 0.5, deger: WMF.minyaturBoy, kaynak: 'wmf' },
    { a: [X1, siraArka(5)], b: [X1, siraArka(5) + OLUK], kaydir: -0.3, deger: OLUK, kaynak: 'model' },
    { a: [X1, siraArka(3)], b: [X1, siraOn(3)], kaydir: -0.3, deger: MODEL.basamakDerinlik, kaynak: 'model' },
    { a: [koltukX(BOS_KOLTUK[4])[0], siraOn(4)], b: [koltukX(BOS_KOLTUK[4])[1], siraOn(4)], kaydir: 1.25, deger: DENEME.koltukEn, kaynak: 'deneme' },
  ],
  etiketler: [
    { n: [koltukX(BOS_KOLTUK[5])[0] + 0.2, siraOn(5) + 0.12], metin: 'maket.sema.bosKoltuk', hiza: 'sol' },
    { n: [koltukX(BOS_KOLTUK[4])[0] + 0.2, siraOn(4) + 0.12], metin: 'maket.sema.bosKoltuk', hiza: 'sol' },
    { n: [50.6, siraArka(5) - 0.12], metin: 'maket.sema.oluk', hiza: 'sag' },
    { n: [X1 + 0.75, siraOn(5) - D / 2], metin: 'maket.sema.sira', deger: 5, hiza: 'orta' },
    { n: [X1 + 0.75, siraOn(4) - D / 2], metin: 'maket.sema.sira', deger: 4, hiza: 'orta' },
    { n: [X1 + 0.75, siraOn(3) - D / 2], metin: 'maket.sema.sira', deger: 3, hiza: 'orta' },
    { n: [X0 - 0.55, siraOn(3) + 0.45], metin: 'maket.sema.merdiven', hiza: 'orta' },
    { n: [X0 - 0.25, siraOn(5)], metin: 'maket.sema.basamakYukseklik', deger: MODEL.basamakYukseklik, hiza: 'orta' },
  ],
  // Nişan: oluk boyunca, boş koltuğun önündeki köşeye
  atis: { top: [X1 - 0.45, siraY(5), olukOrta(5)], yon: [-1, 0], boy: 1.1 },
};

// ---------- 14 · Duşlar: zemin duşun karosu (oda modelde yok; kodla çizildi) ----------
export const DUS_BOY = WMF.minyaturBoy; // oda boyu = pist boyu 6,25 m
export const DUS_EN = DENEME.dusEn;
const B = DENEME.dusBolmeBoy;
const K = DENEME.dusBolmeKalinlik / 2;
export const DUS_BOLMELER = [
  { x: 1.5, z0: 0, z1: B },
  { x: 3.1, z0: DUS_EN - B, z1: DUS_EN },
  { x: 4.7, z0: 0, z1: B },
];

const dus: OrnekDelik = {
  no: 14,
  zorluk: 'maket.zorluk.zor',
  eksen: 'x',
  bordurler: [{ y: 0, noktalar: [[0, 0], [DUS_BOY, 0], [DUS_BOY, DUS_EN], [0, DUS_EN], [0, 0]] }],
  baslangic: [0.6, 0, 0.75],
  cukur: [5.6, 0, 0.75], // delik = yer süzgeci
  cerceve: { x0: -0.8, x1: DUS_BOY + 0.8, z0: -1.0, z1: DUS_EN + 1.0 },
  cizgiler: [],
  kutular: DUS_BOLMELER.map((b) => ({ tur: 'bolme' as const, x0: b.x - K, x1: b.x + K, z0: b.z0, z1: b.z1 })),
  birikinti: { n: [2.3, 2.05], r: DENEME.birikintiYaricap },
  olculer: [
    { a: [0, DUS_EN], b: [DUS_BOY, DUS_EN], kaydir: 0.5, deger: WMF.minyaturBoy, kaynak: 'wmf' },
    { a: [DUS_BOY, 0], b: [DUS_BOY, DUS_EN], kaydir: -0.4, deger: DENEME.dusEn, kaynak: 'deneme' },
    { a: [1.5, B], b: [1.5, DUS_EN], kaydir: -0.3, deger: DENEME.dusGecit, kaynak: 'deneme' },
    { a: [4.7, 0], b: [4.7, B], kaydir: 0.3, deger: DENEME.dusBolmeBoy, kaynak: 'deneme' },
  ],
  etiketler: [
    { n: [3.1, 1.75], metin: 'maket.sema.bolme', hiza: 'orta' },
    { n: [2.3, 2.05], metin: 'maket.sema.birikinti', hiza: 'orta' },
    { n: [5.6, 1.3], metin: 'maket.sema.suzgec', hiza: 'orta' },
    { n: [5.25, 2.0], metin: 'maket.sema.egim', hiza: 'orta' },
    { n: [-0.45, 0.75], metin: 'maket.sema.kapi', hiza: 'orta' },
  ],
  // Nişan: ilk bölmenin açık yanındaki geçide
  atis: { top: [0.6, 0, 0.75], yon: [0.6, 0.8], boy: 1.2 },
};

// =====================================================================================================
// ADIM 1 (tasarım belgesi 4.9): 1, 2, 4, 5. Yer: saha. Zemin: sahanın çimi. Hareketli engel yok.
// Sahanın çizgileri, köşe yayı, köşe bayrağı ve penaltı noktası modelden (IFAB ölçüleriyle; model 19 Kasım
// 2026'da düzeltildi, bunlar artık kodla çizilmez). Pist eni hepsinde 1,25 m (WMF beton pist).
// =====================================================================================================
const h = G / 2;
const yCim = MODEL.cimUstu;
const yCizgi = MODEL.cizgiUstu;
const parcala = (ns: N2[], tur: 'saha' | 'ag' = 'saha') => ns.slice(0, -1).map((a, i) => ({ a, b: ns[i + 1], tur }));

// ---------- 1 · Orta yuvarlak: pist yuvarlağın çizgisinin üstünde kıvrılır ----------
export const ORTA: N2 = [MODEL.sahaBoy / 2, -MODEL.sahaEn / 2]; // orta nokta (45, -29)
const R = IFAB.ortaYuvarlakYaricap; // 9,15 m
// Yuvarlağın üstünde nokta. Açı 0: orta çizginin açık tribün yanında yuvarlağı kestiği yer; açı arttıkça A ucuna.
const oy = (r: number, a: number): N2 => [ORTA[0] - r * Math.sin(a), ORTA[1] - r * Math.cos(a)];
const yay = (r: number, a0: number, a1: number, adim = 24): N2[] => Array.from({ length: adim + 1 }, (_, i) => oy(r, a0 + ((a1 - a0) * i) / adim));
const yayAci = (DENEME.ortaYuvarlakYayAcisi * Math.PI) / 180;
export const YAY_BOYU = R * yayAci; // 7,19 m (45°'lik yay); açı ve boy DENEME
const y0 = -DENEME.baslangicPayi / R;
const y1 = yayAci + DENEME.delikPayi / R;
const ortaBas = oy(R, 0);
const ortaCukur = oy(R, yayAci);
// Önerilen yol: top hunilerin dışından dış kenara gider (yayın 12,5°'sinde değer), sekip çizgiye geri
// döner; çizgiyi ikinci kez kestiği yer deliktir (45°). Sekme noktası yansıma hesabıyla bulundu.
const ortaSekme: N2 = [42.8865, -38.522];

// Antrenman hunileri (modelde ve künyede yok; DENEME, Kemal onaylamadı): çizginin üstünde, yayın başında üç huni.
// Çizgiyi izleyen top hunilere çarpar; önerilen yol hunilerin dışından, dış kenara yaslanarak dolanır.
export const HUNI_ACILARI = [7, 12, 17].map((d) => (d * Math.PI) / 180); // DENEME
// Zorluk (19 Kasım; DENEME): deliğin önünde, sekmeden sonraki yolun üstünde iki hunilik bir kapı (antrenmanda
// kurulan huni kapısı). Kapı yolun %60'ında, yola dik; iç aralığı 0,30 m. Sekmeden sonra top bu kapıdan geçmeli.
const kapi = ((): { orta: N2; huniler: N2[]; icKenar: N2[] } => {
  const dx = ortaCukur[0] - ortaSekme[0];
  const dz = ortaCukur[1] - ortaSekme[1];
  const b = Math.hypot(dx, dz);
  const orta: N2 = [ortaSekme[0] + dx * 0.6, ortaSekme[1] + dz * 0.6];
  const k = DENEME.huniKapiAraligi / 2 + DENEME.huniTaban / 2;
  const ic = DENEME.huniKapiAraligi / 2;
  return {
    orta,
    huniler: [1, -1].map((i): N2 => [orta[0] + (i * -dz * k) / b, orta[1] + (i * dx * k) / b]),
    icKenar: [1, -1].map((i): N2 => [orta[0] + (i * -dz * ic) / b, orta[1] + (i * dx * ic) / b]),
  };
})();
export const HUNI_KAPISI = kapi.orta;
export const HUNILER: N2[] = [...HUNI_ACILARI.map((a) => oy(R, a)), ...kapi.huniler];
const hy = DENEME.huniTaban / 2;

const ortaYuvarlak: OrnekDelik = {
  no: 1,
  zorluk: 'maket.zorluk.kolay',
  eksen: '-x',
  bordurler: [{ y: yCim, noktalar: [...yay(R + h, y0, y1), ...yay(R - h, y1, y0), oy(R + h, y0)] }],
  baslangic: [ortaBas[0], yCizgi, ortaBas[1]],
  cukur: [ortaCukur[0], yCizgi - 0.003, ortaCukur[1]],
  cerceve: { x0: 37.0, x1: 46.5, z0: -39.9, z1: -33.9 },
  cizgiler: [
    { a: [ORTA[0], -39.9], b: [ORTA[0], -33.9], tur: 'saha' }, // orta çizgi
    ...parcala(yay(R, -0.17, 0.99, 40)), // orta yuvarlak
  ],
  kutular: HUNILER.map((n) => ({ tur: 'huni' as const, x0: n[0] - hy, x1: n[0] + hy, z0: n[1] - hy, z1: n[1] + hy })),
  yollar: [[ortaBas, ortaSekme, ortaCukur]],
  olculer: [
    { a: oy(R - h, y1), b: oy(R + h, y1), kaydir: -0.4, deger: WMF.betonEn, kaynak: 'wmf' },
    { a: kapi.icKenar[0], b: kapi.icKenar[1], kaydir: -0.35, deger: DENEME.huniKapiAraligi, kaynak: 'deneme' },
  ],
  etiketler: [
    { n: [43.75, -35.6], metin: 'maket.sema.yayBoyu', deger: YAY_BOYU, metre: true, hiza: 'orta' },
    { n: [44.15, -35.6], metin: 'maket.sema.yaricap', deger: IFAB.ortaYuvarlakYaricap, metre: true, hiza: 'orta' },
    { n: [43.2, -37.15], metin: 'maket.sema.huni', hiza: 'sag' },
    { n: [HUNI_KAPISI[0] + 0.85, HUNI_KAPISI[1] + 0.1], metin: 'maket.sema.huniKapisi', hiza: 'sag' },
    { n: [ortaSekme[0] - 1.1, -39.1], metin: 'maket.sema.disKenar', hiza: 'orta' },
    { n: [ORTA[0] - 0.2, -35.0], metin: 'maket.sema.ortaCizgi', hiza: 'orta' },
    { n: [46.2, -37.75], metin: 'maket.sema.ortaYuvarlak', hiza: 'sag' },
  ],
  // Nişan: hunilerin dışından dış kenara (yaklaşık 10° dışa)
  atis: { top: [ortaBas[0], yCizgi, ortaBas[1]], yon: [-0.9849, -0.1733], boy: 1.3 },
};

// ---------- 2 · Kenar çizgisi: pist sahanın içinden taç çizgisine iner; ucu açık ----------
const X2 = MODEL.sahaBoy / 4; // A yarısının ortası (22,5); yeri DENEME
const zTac = MODEL.tacCizgisiZ;
const tacBas = zTac + WMF.minyaturBoy; // başlangıç taç çizgisinden 6,25 m içeride (minyatür norm pist boyu)

// Mini kale ve içi top dolu file (Kemal, 5 Aralık 2026 gece: "2. delikteki sulamalar çok fevri … başka bir şey düşün"; seçimi
// "mini kale ve top filesi"). Modelde ve künyede yok; ölçüler ve yerler DENEME (olculer.ts). Delik kalenin içinde: top iki direğin
// arasından girer, arka file topu yumuşakça tutar. Kalenin iki yanında pistle arasında dar boşluk kalır; oradan geçen top taç
// çizgisine gider (dışarı). Top filesi pistin ortasında düz yolu keser: tek yol yan kenardan sekip kalenin ağzına dönmek.
const kaleArka = zTac + DENEME.miniKaleArkaPay; // arka file: taç çizgisinin hemen içinde
const kaleAgiz = kaleArka + DENEME.miniKaleDerinlik; // ağzın (direklerin) hizası
const tacCukurZ = kaleAgiz - DENEME.miniKaleOnu; // delik kalenin içinde
const kd = DENEME.miniKaleDirek;
const kaleIc = DENEME.miniKaleEn / 2;
export const MINI_KALE = {
  x: X2,
  agiz: kaleAgiz,
  arka: kaleArka,
  direkler: [X2 - kaleIc - kd / 2, X2 + kaleIc + kd / 2],
  // Fizikte ve şemada fileler: iki yan, arka (ince kutu). Çatı filesi topun yetişmediği yükseklikte.
  agKalinlik: 0.02,
};
export const TOP_FILESI: { n: N2; r: number } = { n: [X2, kaleAgiz + DENEME.topFilesiOnde], r: DENEME.topFilesiYaricap };
const kaleKutulari = ((): OrnekDelik['kutular'] => {
  const a = MINI_KALE.agKalinlik;
  const [d0, d1] = MINI_KALE.direkler;
  return [
    ...MINI_KALE.direkler.map((x) => ({ tur: 'miniKaleDirek' as const, x0: x - kd / 2, x1: x + kd / 2, z0: kaleAgiz - kd / 2, z1: kaleAgiz + kd / 2 })),
    { tur: 'miniKaleAg' as const, x0: d0 - kd / 2, x1: d0 - kd / 2 + a, z0: kaleArka, z1: kaleAgiz - kd / 2 },
    { tur: 'miniKaleAg' as const, x0: d1 + kd / 2 - a, x1: d1 + kd / 2, z0: kaleArka, z1: kaleAgiz - kd / 2 },
    { tur: 'miniKaleAg' as const, x0: d0 - kd / 2, x1: d1 + kd / 2, z0: kaleArka - a, z1: kaleArka },
  ];
})();
const tf = TOP_FILESI.r;
// Önerilen yol: top filesinin hizasında sol kenardan sekip kalenin ağzına.
const tacSekme: N2 = [X2 - h + TOP_YARICAP, TOP_FILESI.n[1]];

const kenarCizgisi: OrnekDelik = {
  no: 2,
  zorluk: 'maket.zorluk.orta',
  eksen: '-z',
  // Kenar taç çizgisinde biter: uç açık, sınır çizginin kendisi (çizgiyi geçen top taca çıkar).
  bordurler: [
    {
      y: yCim,
      noktalar: [
        [X2 - h, zTac],
        [X2 - h, tacBas + DENEME.baslangicPayi],
        [X2 + h, tacBas + DENEME.baslangicPayi],
        [X2 + h, zTac],
      ],
    },
  ],
  baslangic: [X2, yCim, tacBas],
  cukur: [X2, yCim, tacCukurZ],
  cerceve: { x0: X2 - 3.2, x1: X2 + 3.2, z0: zTac - 1.6, z1: tacBas + 1.5 },
  cizgiler: [{ a: [X2 - 3.2, zTac + MODEL.cizgiEn / 2], b: [X2 + 3.2, zTac + MODEL.cizgiEn / 2], tur: 'saha' }],
  kutular: [...kaleKutulari, { tur: 'topFilesi' as const, x0: TOP_FILESI.n[0] - tf, x1: TOP_FILESI.n[0] + tf, z0: TOP_FILESI.n[1] - tf, z1: TOP_FILESI.n[1] + tf }],
  yollar: [[[X2, tacBas], tacSekme, [X2, tacCukurZ]]],
  olculer: [
    { a: [X2 + h, tacBas], b: [X2 + h, zTac], kaydir: 0.45, deger: WMF.minyaturBoy, kaynak: 'wmf' },
    { a: [X2 - h, tacBas + DENEME.baslangicPayi], b: [X2 + h, tacBas + DENEME.baslangicPayi], kaydir: 0.4, deger: WMF.betonEn, kaynak: 'wmf' },
    { a: [X2 - h, tacCukurZ], b: [X2 - h, zTac], kaydir: -0.45, deger: tacCukurZ - zTac, kaynak: 'deneme' },
    { a: [X2 - kaleIc, kaleAgiz], b: [X2 + kaleIc, kaleAgiz], kaydir: 0.3, deger: DENEME.miniKaleEn, kaynak: 'deneme' },
  ],
  etiketler: [
    { n: [X2 + 0.85, zTac - 0.2], metin: 'maket.sema.tacCizgisi', hiza: 'sol' },
    { n: [X2, zTac - 0.75], metin: 'maket.sema.acikUc', hiza: 'orta' },
    { n: [X2 + 0.8, TOP_FILESI.n[1] + 0.05], metin: 'maket.sema.topFilesi', hiza: 'sol' },
    { n: [X2 + 0.8, (kaleAgiz + kaleArka) / 2 + 0.05], metin: 'maket.sema.miniKale', hiza: 'sol' },
    { n: [X2 - 0.8, tacSekme[1] + 0.05], metin: 'maket.sema.sektirmeYan', hiza: 'sag' },
    { n: [X2 + 1.7, tacBas + 1.0], metin: 'maket.sema.sahaIci', hiza: 'orta' },
    { n: [X2 - 1.6, zTac - 1.2], metin: 'maket.sema.sahaDisi', hiza: 'orta' },
  ],
  // Atış anı: ikinci vuruş, top sol kenarda top filesinin hizasında; nişan kalenin ağzından deliğe
  atis: { top: [X2 - 0.45, yCim, TOP_FILESI.n[1]], yon: [0.3939, -0.9191], boy: 0.9 },
};

// ---------- 4 · Köşe (A ucu): L pist taç çizgisinden kale çizgisine döner; dönüşün ortasında köşe bayrağı ----------
export const KOSE: N2 = [MODEL.kaleCizgisiX, MODEL.tacCizgisiZ]; // sahanın köşesi (0, -58)
const KOL = WMF.minyaturBoy / 2; // iki kol eşit; yolun toplamı 6,25 m (minyatür norm pist boyu). Bölüşüm DENEME.
// Zorluk (19 Kasım): bu delikte pist minyatür norm pistin eninde, 0,90 m (WMF); eğik kenar ona göre 0,6 m (DENEME).
const h4 = WMF.minyaturEn / 2;
const pah = DENEME.kosePahDar;
const koseBasX = KOSE[0] + KOL;
const koseCukurZ = KOSE[1] + KOL;
// Önerilen yol: top direğin dışından geçer, 45° kenardan sekip kale çizgisi boyunca döner.
// (Deliğin 45° kenara göre aynası başlangıçla birleştirilince kenarı kestiği yer.)
const koseSekme = ((): N2 => {
  const c = KOSE[0] - h4 + pah + KOSE[1] - h4; // eğik kenarın doğrusu: x + z = c
  const d: N2 = [KOSE[0] + MODEL.cizgiEn / 2, koseCukurZ];
  const k = (d[0] + d[1] - c) / 2;
  const ayna: N2 = [d[0] - 2 * k, d[1] - 2 * k];
  const b: N2 = [koseBasX, KOSE[1] + MODEL.cizgiEn / 2];
  const t = (c - b[0] - b[1]) / (ayna[0] - b[0] + ayna[1] - b[1]);
  return [b[0] + (ayna[0] - b[0]) * t, b[1] + (ayna[1] - b[1]) * t];
})();
const atis4: N2 = [1.0, KOSE[1] - 0.17];
const yon4 = ((): N2 => {
  const dx = koseSekme[0] - atis4[0];
  const dz = koseSekme[1] - atis4[1];
  const b = Math.hypot(dx, dz);
  return [dx / b, dz / b];
})();

const koseDeligi: OrnekDelik = {
  no: 4,
  zorluk: 'maket.zorluk.zor',
  eksen: '-x',
  bordurler: [
    {
      y: yCim,
      noktalar: [
        [koseBasX + DENEME.baslangicPayi, KOSE[1] + h4],
        [koseBasX + DENEME.baslangicPayi, KOSE[1] - h4],
        [KOSE[0] - h4 + pah, KOSE[1] - h4],
        [KOSE[0] - h4, KOSE[1] - h4 + pah],
        [KOSE[0] - h4, koseCukurZ + DENEME.delikPayi],
        [KOSE[0] + h4, koseCukurZ + DENEME.delikPayi],
        [KOSE[0] + h4, KOSE[1] + h4],
        [koseBasX + DENEME.baslangicPayi, KOSE[1] + h4],
      ],
    },
  ],
  baslangic: [koseBasX, yCizgi, KOSE[1] + MODEL.cizgiEn / 2],
  cukur: [KOSE[0] + MODEL.cizgiEn / 2, yCizgi - 0.003, koseCukurZ],
  cerceve: { x0: -2.4, x1: 4.8, z0: -60.2, z1: -52.9 },
  cizgiler: [
    { a: [KOSE[0], KOSE[1] + MODEL.cizgiEn / 2], b: [4.8, KOSE[1] + MODEL.cizgiEn / 2], tur: 'saha' }, // taç çizgisi
    { a: [KOSE[0] + MODEL.cizgiEn / 2, KOSE[1]], b: [KOSE[0] + MODEL.cizgiEn / 2, -52.9], tur: 'saha' }, // kale çizgisi
    // köşe yayı (IFAB: köşe bayrağından 1 m, sahanın içine çeyrek daire)
    ...parcala(Array.from({ length: 13 }, (_, i): N2 => [KOSE[0] + IFAB.koseYayiYaricap * Math.cos((i * Math.PI) / 24), KOSE[1] + IFAB.koseYayiYaricap * Math.sin((i * Math.PI) / 24)])),
  ],
  kutular: [{ tur: 'direk', x0: KOSE[0] - MODEL.koseDirekEn / 2, x1: KOSE[0] + MODEL.koseDirekEn / 2, z0: KOSE[1] - MODEL.koseDirekEn / 2, z1: KOSE[1] + MODEL.koseDirekEn / 2 }],
  vurguKenar: [
    [KOSE[0] - h4 + pah, KOSE[1] - h4],
    [KOSE[0] - h4, KOSE[1] - h4 + pah],
  ],
  yollar: [[[koseBasX, KOSE[1]], koseSekme, [KOSE[0], koseCukurZ]]],
  olculer: [
    { a: [koseBasX, KOSE[1] - h4], b: [KOSE[0], KOSE[1] - h4], kaydir: 0.5, deger: KOL, kaynak: 'deneme' },
    { a: [KOSE[0] - h4, KOSE[1]], b: [KOSE[0] - h4, koseCukurZ], kaydir: 0.5, deger: KOL, kaynak: 'deneme' },
    { a: [koseBasX + DENEME.baslangicPayi, KOSE[1] - h4], b: [koseBasX + DENEME.baslangicPayi, KOSE[1] + h4], kaydir: -0.4, deger: WMF.minyaturEn, kaynak: 'wmf' },
  ],
  etiketler: [
    { n: [KOSE[0] + 0.05, KOSE[1] - 0.9], metin: 'maket.sema.koseBayragi', hiza: 'sol' },
    { n: [KOSE[0] - 0.95, KOSE[1] - 1.0], metin: 'maket.sema.sektirme', hiza: 'orta' },
    { n: [KOSE[0] + 1.3, KOSE[1] + 1.25], metin: 'maket.sema.koseYayi', deger: IFAB.koseYayiYaricap, metre: true, hiza: 'orta' },
    { n: [4.5, KOSE[1] + 0.3], metin: 'maket.sema.tacCizgisi', hiza: 'sag' },
    { n: [KOSE[0] - 0.2, -53.72], metin: 'maket.sema.kaleCizgisi', hiza: 'orta' },
    { n: [KOSE[0] + 2.6, KOSE[1] + 2.9], metin: 'maket.sema.yolBoyu', deger: WMF.minyaturBoy, metre: true, hiza: 'orta' },
  ],
  // Atış anı: ikinci vuruş, top dönüşün önünde; nişan direğin dışından 45° kenara
  atis: { top: [atis4[0], yCim, atis4[1]], yon: yon4, boy: 1.1 },
};

// ---------- 5 · Penaltı noktası (nefes): baraj mankenlerinin yanından, kavisli kenardan noktaya ----------
const zKale = -MODEL.sahaEn / 2; // iki direğin ortası (z = -29)
const penBas: N2 = [IFAB.cezaSahasi, zKale];
export const PENALTI: N2 = [IFAB.penaltiNoktasi, zKale];
// Pist oval (elips): odakları başlangıç işareti (ceza sahası çizgisinde) ile delik (penaltı noktası).
// Başlangıçtan çıkıp kenara bir kez değen her top deliğe döner (elipsin odak özelliği).
const eC = (penBas[0] - PENALTI[0]) / 2; // odak yarı aralığı 2,75 (IFAB: 16,5 − 11 = 5,5)
const eB = DENEME.ovalYariEn; // yarı en 1,25: iki pist eni (2,5 m)
const eA = Math.hypot(eC, eB); // büyük yarı eksen 3,02
const penOrta = (penBas[0] + PENALTI[0]) / 2;
const elips = (t: number): N2 => [penOrta - eA * Math.cos(t), zKale + eB * Math.sin(t)];
export const OVAL_BOY = 2 * eA; // 6,04 m
// Baraj mankenleri (antrenman eşyası; modelde ve künyede yok; DENEME, Kemal onaylamadı): başlangıçla
// deliğin tam ortasında, yan yana üç manken. Düz vuruşu keser; top yanından geçip kenardan döner.
export const MANKENLER: N2[] = [-1, 0, 1].map((i): N2 => [penOrta, zKale + i * DENEME.mankenAralik]);
const my = DENEME.mankenEn / 2;
const penSekme = 1.2693; // elips parametresi: başlangıçtan barajın 0,9 m yanından geçen yolun kenara değdiği yer

const penalti: OrnekDelik = {
  no: 5,
  zorluk: 'maket.zorluk.kolay',
  eksen: '-x',
  bordurler: [{ y: yCim, noktalar: Array.from({ length: 97 }, (_, i) => elips((2 * Math.PI * i) / 96)) }],
  baslangic: [penBas[0], yCizgi, penBas[1]],
  cukur: [PENALTI[0], MODEL.noktaUstu, PENALTI[1]],
  cerceve: { x0: 9.5, x1: 17.9, z0: zKale - 2.5, z1: zKale + 2.5 },
  cizgiler: [{ a: [IFAB.cezaSahasi, zKale - 2.5], b: [IFAB.cezaSahasi, zKale + 2.5], tur: 'saha' }],
  kutular: MANKENLER.map((n) => ({ tur: 'manken' as const, x0: n[0] - DENEME.mankenKalinlik / 2, x1: n[0] + DENEME.mankenKalinlik / 2, z0: n[1] - my, z1: n[1] + my })),
  noktalar: [{ n: PENALTI, r: MODEL.penaltiNoktasiCap / 2 }],
  yollar: [
    [penBas, elips(penSekme), PENALTI],
    [penBas, elips(-penSekme), PENALTI],
  ],
  olculer: [
    { a: [penBas[0], zKale + eB], b: [PENALTI[0], zKale + eB], kaydir: -0.35, deger: IFAB.cezaSahasi - IFAB.penaltiNoktasi, kaynak: 'ifab' },
    { a: [penOrta + eA, zKale - eB], b: [penOrta + eA, zKale + eB], kaydir: -0.35, deger: 2 * eB, kaynak: 'deneme' },
  ],
  etiketler: [
    { n: [PENALTI[0] - 0.42, zKale], metin: 'maket.sema.penaltiNoktasi', hiza: 'orta' },
    { n: [PENALTI[0] - 0.78, zKale], metin: 'maket.sema.kavis', hiza: 'orta' },
    { n: [penOrta - 0.3, zKale], metin: 'maket.sema.baraj', hiza: 'orta' },
    { n: [IFAB.cezaSahasi + 0.3, zKale - 1.9], metin: 'maket.sema.cezaCizgisi', hiza: 'orta' },
  ],
  // Nişan: barajın yanından, kavisli kenara (yaklaşık 18° yana)
  atis: { top: [penBas[0], yCizgi, penBas[1]], yon: [-0.9503, 0.311], boy: 1.4 },
};

// =====================================================================================================
// ADIM 2 (tasarım belgesi 4.9): 6, 8, 9. Yer: açık tribünün önü, köprü, duvar içi koridor.
// Zemin yerin kendisi: çim ve toprak (6), beton basamak ve köprü (8), toprak yol (9). Hareketli engel yok.
// Korkuluk, basamaklar, merdivenler, tribünün duvarları ve taş duvar modelde var (ölçüleri MODEL).
// Köprü modelde yok: yeri karar (Kemal: açık tribünün kulüp binası ucunda, tribünün arkasından taş duvara);
// biçimi, ölçüsü ve ayağı DENEME, Kemal onaylamadı. Kodla çizilir (OrnekDelik.tsx).
// =====================================================================================================
const zOn = MODEL.acikTribunOnZ; // tribünün ilk basamağının alnı (-63)
const zCimKenar = MODEL.cevreCimKenarZ; // çimin bittiği yer (-62)
const zKork = MODEL.korkulukZ;
const direkY = MODEL.korkulukDirekEn / 2;
// Korkuluk direkleri: x 28'den başlayıp her 2 m'de bir (model).
export const korkulukDirekleri = (x0: number, x1: number): number[] =>
  Array.from({ length: 18 }, (_, i) => MODEL.acikTribunX0 + i * MODEL.korkulukDirekAralik).filter((x) => x >= x0 && x <= x1);

// ---------- 6 · Açık tribünün önü: korkuluğun altından, ilk basamağın dibinden merdivenin ayağına ----------
const X6 = DENEME.korkulukPistX; // tribüne inen kolun ortası
const merdivenOrta = (MERDIVEN_X0 + MERDIVEN_X1) / 2; // 45
const seritOrta = (zOn + zCimKenar) / 2;
const kol2 = merdivenOrta - X6; // tribün boyunca kol: 4 m
const kol1 = WMF.minyaturBoy - kol2; // tribüne inen kol: 2,25 m (yolun toplamı 6,25 m; bölüşüm DENEME)
const bas6: N2 = [X6, seritOrta + kol1];
// Delik korkulukla ilk basamağın arasındaki dar yanda (0,36 m), merdivenin ayağında.
const darYanOrta = (zOn + zKork - direkY) / 2;
const cukur6: N2 = [merdivenOrta, darYanOrta];
// Zorluk (19 Kasım): kol direğin tam üstüne iner, 42'deki direk kolun ağzında durur. Önerilen yol: ilk vuruşta top
// direğin solundan geçip ilk basamağın dibindeki dar yana iner; ikinci vuruşta dar yan boyunca (0,36 m) iki direğin
// yanından merdivenin ayağına.
const ara6: N2 = [X6 - 0.25, darYanOrta];
const yon6: N2 = [1, 0];
const c6 = { x0: 39.6, x1: 46.4, z0: -66.0, z1: -57.4 };

const tribunOnu: OrnekDelik = {
  no: 6,
  zorluk: 'maket.zorluk.orta',
  eksen: '-z',
  // Tribün yanında kenar yok: sınır ilk basamağın alnı (0,42 m) ve merdivenin ilk basamağı.
  bordurler: [
    {
      y: 0,
      noktalar: [
        [MERDIVEN_X1, zOn],
        [MERDIVEN_X1, zCimKenar],
        [X6 + h, zCimKenar],
        [X6 + h, bas6[1] + DENEME.baslangicPayi],
        [X6 - h, bas6[1] + DENEME.baslangicPayi],
        [X6 - h, zOn],
      ],
    },
  ],
  baslangic: [bas6[0], 0, bas6[1]],
  cukur: [cukur6[0], 0, cukur6[1]],
  cerceve: c6,
  alanlar: [
    { renk: '#86A35C', x0: c6.x0, x1: c6.x1, z0: MODEL.tacCizgisiZ, z1: c6.z1 }, // saha
    { renk: '#7E9A55', x0: c6.x0, x1: c6.x1, z0: zCimKenar, z1: MODEL.tacCizgisiZ }, // sahayı saran çim
    { renk: '#BDB09A', x0: c6.x0, x1: c6.x1, z0: zOn, z1: zCimKenar }, // toprak
    { renk: '#C8C0AF', x0: c6.x0, x1: c6.x1, z0: c6.z0, z1: zOn }, // tribün (beton)
  ],
  cizgiler: [
    ...[1, 2, 3, 4].map((k) => ({ a: [c6.x0, siraOn(k)] as N2, b: [c6.x1, siraOn(k)] as N2, tur: 'basamak' as const })),
    { a: [c6.x0, MODEL.tacCizgisiZ + MODEL.cizgiEn / 2], b: [c6.x1, MODEL.tacCizgisiZ + MODEL.cizgiEn / 2], tur: 'saha' },
    { a: [c6.x0, zKork], b: [c6.x1, zKork], tur: 'korkuluk' },
  ],
  kutular: [
    { tur: 'merdivenTas', x0: MERDIVEN_X0, x1: MERDIVEN_X1, z0: c6.z0, z1: zOn },
    ...korkulukDirekleri(c6.x0, c6.x1).map((x) => ({ tur: 'direk' as const, x0: x - direkY, x1: x + direkY, z0: zKork - direkY, z1: zKork + direkY })),
  ],
  yollar: [[bas6, ara6, cukur6]],
  olculer: [
    { a: [X6 - h, bas6[1]], b: [X6 - h, seritOrta], kaydir: 0.4, deger: kol1, kaynak: 'deneme' },
    { a: [X6, zCimKenar], b: [merdivenOrta, zCimKenar], kaydir: 0.85, deger: kol2, kaynak: 'deneme' },
    { a: [X6 - h, bas6[1] + DENEME.baslangicPayi], b: [X6 + h, bas6[1] + DENEME.baslangicPayi], kaydir: 0.35, deger: WMF.betonEn, kaynak: 'wmf' },
    { a: [40.15, zOn], b: [40.15, zCimKenar], kaydir: 0.05, deger: zCimKenar - zOn, kaynak: 'model' },
    { a: [42, zKork], b: [44, zKork], kaydir: -1.55, deger: MODEL.korkulukDirekAralik, kaynak: 'model' },
  ],
  etiketler: [
    { n: [43.7, zCimKenar + 0.3], metin: 'maket.sema.korkuluk', hiza: 'orta' },
    { n: [X6 - 0.15, zOn - 0.3], metin: 'maket.sema.agizDirek', hiza: 'sag' },
    { n: [43.5, zOn - 0.3], metin: 'maket.sema.ilkBasamak', hiza: 'orta' },
    { n: [46.3, zOn - 2.3], metin: 'maket.sema.merdivenAyagi', hiza: 'sag' },
    { n: [45.9, -59.7], metin: 'maket.sema.cim', hiza: 'orta' },
    { n: [46.35, seritOrta + 0.07], metin: 'maket.sema.toprak', hiza: 'sag' },
    { n: [43.8, -60.35], metin: 'maket.sema.yolBoyu', deger: WMF.minyaturBoy, metre: true, hiza: 'orta' },
    { n: [46.3, MODEL.tacCizgisiZ + 0.42], metin: 'maket.sema.tacCizgisi', hiza: 'sag' },
    { n: [39.7, -65.75], metin: 'maket.yerlesim.acikTribun', hiza: 'sol' },
  ],
  // Atış anı: ikinci vuruş; top dar yanda, nişan dar yan boyunca direklerin yanından merdivenin ayağındaki deliğe
  atis: { top: [ara6[0], 0, ara6[1]], yon: yon6, boy: 1.2 },
};

// ---------- 8 · Koridor köprüsü: üst sıranın oluğundan köprüye, köprüden taş duvarın üstüne ----------
const UST = MODEL.acikTribunSira; // 6. (en üst) sıra
const zArkaIc = MODEL.arkaDuvarIcZ;
const zArkaDis = MODEL.arkaDuvarDisZ;
const zTasIc = MODEL.tasDuvarIcZ;
const zTasDis = MODEL.tasDuvarDisZ;
// Köprü B ucundaki merdivenin hemen batısında; arka duvarda köprünün eninde geçit açılır (modelde yok).
export const KOPRU = {
  x0: MODEL.bMerdivenX0 - KARAR.kopruEn,
  x1: MODEL.bMerdivenX0,
  y0: siraY(UST), // tribün yanı: üst sıranın düzeyi (2,52)
  y1: DENEME.kopruSahanlikY, // duvar yanı (2,40)
} as const;
const kopruOrta = (KOPRU.x0 + KOPRU.x1) / 2;
export const KOPRU_BOY = zArkaDis - zTasIc; // koridorun üstündeki açıklık: 3,1 m (model)
export const KOPRU_INIS = KOPRU.y0 - KOPRU.y1; // 0,12 m
// Köprünün üstünde yükseklik (z'ye göre): arka duvarın içinde düz, koridorun üstünde iner, taş duvarın üstünde düz.
export const kopruY = (z: number) => (z >= zArkaDis ? KOPRU.y0 : z <= zTasIc ? KOPRU.y1 : KOPRU.y0 - (KOPRU_INIS * (zArkaDis - z)) / KOPRU_BOY);
// Köprünün koridordaki iki ayağı (DENEME): açıklığın üçte birlerinde. 9. delikte taş duvar yanındaki ayak düz yolu keser.
export const KOPRU_AYAKLAR: N2[] = [1, 2].map((i): N2 => [kopruOrta, zTasIc + (i * (zArkaDis - zTasIc)) / 3]);
const KOPRU_AYAK = KOPRU_AYAKLAR[0];
const olukOrta8 = siraArka(UST) + OLUK / 2;
const bas8: N2 = [kopruOrta - DENEME.kopruOluk, olukOrta8];
const cukur8: N2 = [kopruOrta, (zTasIc + zTasDis) / 2];
const c8 = { x0: 54.9, x1: 62.4, z0: -73.0, z1: -66.2 };
// Üst iki sıranın koltukları (şemada): koltuk dizisi ortadaki merdivenden başlar, B ucundaki merdivende biter.
const koltuklar8 = [UST].flatMap((k) =>
  Array.from({ length: 34 }, (_, i) => koltukX(i))
    .filter(([a, b]) => a >= c8.x0 && b <= MODEL.bMerdivenX0)
    .map(([a, b]) => ({ tur: 'koltuk' as const, x0: a, x1: b, z0: koltukZ(k)[0], z1: koltukZ(k)[1] })),
);

const kopru: OrnekDelik = {
  no: 8,
  zorluk: 'maket.zorluk.zor',
  eksen: '-z',
  bordurler: [
    { y: KOPRU.y0, noktalar: [[bas8[0] - DENEME.baslangicPayi, zArkaIc], [bas8[0] - DENEME.baslangicPayi, zArkaIc + OLUK]] },
    // Köprünün ağzındaki 45° köşe: oluktan gelen topu köprüye çevirir.
    { y: KOPRU.y0, noktalar: [[kopruOrta - OLUK / 2, zArkaIc + OLUK], [kopruOrta + OLUK / 2, zArkaIc], [KOPRU.x1, zArkaIc]] },
    // Duvarın üstündeki sahanlık: üç yanı kenarlı (arkası zeytinlik). Zorluk ince ayarı (5 Aralık 2026; src/oyun/ayarlar.ts →
    // ZORLUK.delik8 'arkaKenarYok'): arka kenar yok, yalnız iki yanı kenarlı; sahanlığı aşan top duvarın arkasına düşer.
    ...(ZORLUK.delik8 === 'arkaKenarYok'
      ? [
          { y: KOPRU.y1, noktalar: [[KOPRU.x0, zTasIc], [KOPRU.x0, zTasDis]] as N2[] },
          { y: KOPRU.y1, noktalar: [[KOPRU.x1, zTasDis], [KOPRU.x1, zTasIc]] as N2[] },
        ]
      : [{ y: KOPRU.y1, noktalar: [[KOPRU.x0, zTasIc], [KOPRU.x0, zTasDis], [KOPRU.x1, zTasDis], [KOPRU.x1, zTasIc]] as N2[] }]),
  ],
  acikKenarlar: [
    [[KOPRU.x0, zArkaDis], [KOPRU.x0, zTasIc]],
    [[KOPRU.x1, zArkaDis], [KOPRU.x1, zTasIc]],
  ],
  dis: [
    [bas8[0] - DENEME.baslangicPayi, zArkaIc + OLUK],
    [KOPRU.x1, zArkaIc + OLUK],
    [KOPRU.x1, zTasDis],
    [KOPRU.x0, zTasDis],
    [KOPRU.x0, zArkaIc],
    [bas8[0] - DENEME.baslangicPayi, zArkaIc],
  ],
  baslangic: [bas8[0], KOPRU.y0, bas8[1]],
  cukur: [cukur8[0], KOPRU.y1, cukur8[1]],
  cerceve: c8,
  alanlar: [
    { renk: '#BDB09A', x0: c8.x0, x1: c8.x1, z0: c8.z0, z1: zArkaDis }, // toprak: koridor ve duvarın dışı
    { renk: '#C9C1B0', x0: KOPRU.x0, x1: KOPRU.x1, z0: zTasDis, z1: zArkaIc }, // köprü
  ],
  cizgiler: [UST].map((k) => ({ a: [c8.x0, siraOn(k)] as N2, b: [MODEL.yanDuvarX0, siraOn(k)] as N2, tur: 'basamak' as const })),
  kutular: [
    ...koltuklar8,
    { tur: 'merdivenTas', x0: MODEL.bMerdivenX0, x1: MODEL.yanDuvarX0, z0: zArkaIc, z1: c8.z1 },
    { tur: 'duvar', x0: c8.x0, x1: KOPRU.x0, z0: zArkaDis, z1: zArkaIc },
    { tur: 'duvar', x0: KOPRU.x1, x1: MODEL.yanDuvarX0, z0: zArkaDis, z1: zArkaIc },
    { tur: 'duvar', x0: MODEL.yanDuvarX0, x1: MODEL.yanDuvarX1, z0: zArkaIc, z1: c8.z1 },
    { tur: 'tas', x0: c8.x0, x1: KOPRU.x0, z0: zTasDis, z1: zTasIc },
    { tur: 'tas', x0: KOPRU.x1, x1: c8.x1, z0: zTasDis, z1: zTasIc },
  ],
  yollar: [[bas8, [kopruOrta, olukOrta8], cukur8]],
  olculer: [
    { a: [bas8[0], zArkaIc + OLUK], b: [kopruOrta, zArkaIc + OLUK], kaydir: 0.5, deger: DENEME.kopruOluk, kaynak: 'deneme' },
    { a: [KOPRU.x1, zArkaDis], b: [KOPRU.x1, zTasIc], kaydir: 0.45, deger: KOPRU_BOY, kaynak: 'model' },
    { a: [KOPRU.x0, zTasDis], b: [KOPRU.x1, zTasDis], kaydir: -0.4, deger: KARAR.kopruEn, kaynak: 'kemal' },
    { a: [KOPRU.x1, zTasIc], b: [KOPRU.x1, zTasDis], kaydir: 0.45, deger: zTasIc - zTasDis, kaynak: 'model' },
  ],
  etiketler: [
    { n: [kopruOrta - 0.25, zArkaIc + OLUK + 0.3], metin: 'maket.sema.sektirme', hiza: 'sag' },
    { n: [KOPRU.x0 - 0.15, -69.3], metin: 'maket.sema.kopru', hiza: 'sag' },
    { n: [KOPRU.x0 - 0.15, -69.65], metin: 'maket.sema.kopruInis', deger: KOPRU_INIS, metre: true, hiza: 'sag' },
    { n: [KOPRU.x0 - 0.15, -70.0], metin: 'maket.sema.kopruAcik', hiza: 'sag' },
    { n: [57.0, -70.9], metin: 'maket.sema.koridorAsagida', hiza: 'orta' },
    { n: [56.8, (zTasIc + zTasDis) / 2 + 0.07], metin: 'maket.sema.tasDuvar', hiza: 'orta' },
    { n: [57.4, (zArkaIc + zArkaDis) / 2 + 0.07], metin: 'maket.sema.arkaDuvar', hiza: 'orta' },
    { n: [KOPRU.x0 - 0.15, (zTasIc + zTasDis) / 2 + 0.07], metin: 'maket.sema.sahanlik', hiza: 'sag' },
    { n: [(MODEL.bMerdivenX0 + MODEL.yanDuvarX0) / 2, -67.3], metin: 'maket.sema.merdivenKisa', hiza: 'orta' },
  ],
  // Atış anı: ikinci vuruş, top köprünün üstünde; nişan dümdüz duvarın üstündeki deliğe
  atis: { top: [kopruOrta, kopruY(-70.4), -70.4], yon: [0, -1], boy: 1.0 },
};

// ---------- 9 · Duvar içi koridor (nefes): köprünün altından, taş duvardan sekip tribünün köşesini dön ----------
const kose9: N2 = [MODEL.yanDuvarX1, zArkaDis]; // tribünün B ucundaki arka köşesi
const bas9: N2 = [KOPRU_AYAK[0] - DENEME.koridorBaslangic, KOPRU_AYAK[1]];
const cepX1 = kose9[0] + DENEME.koridorCepBoy;
const cepZ1 = kose9[1] + DENEME.koridorCepDerinlik;
// Delik: tribün köşesinden ZORLUK.delik9Delik kadar ileride ve cebin içinde (19 Kasım [1,4; 0,8]; 5 Aralık gece [1,7; 1,0]).
const cukur9: N2 = [kose9[0] + ZORLUK.delik9Delik[0], kose9[1] + ZORLUK.delik9Delik[1]];
// Önerilen yol: taş duvardan tek sekme. Deliğin duvara göre aynası başlangıçla birleştirilince duvarı kestiği yer.
const zSek = zTasIc + TOP_YARICAP;
const sek9: N2 = [bas9[0] + ((cukur9[0] - bas9[0]) * (bas9[1] - zSek)) / (bas9[1] - zSek + (cukur9[1] - zSek)), zSek];
export const KORIDOR_EN = zArkaDis - zTasIc; // 3,1 m (model)
const ay = DENEME.kopruAyak / 2;
// Taş duvarın dibinde saha kenarı bankları (Kemal, 19 Kasım 2026: taş sırasının yerine). Sırtsız alüminyum oyuncu
// bankı; ölçüleri DENEME. Top oturağın altından geçer; uçlardaki ayaklar (yerde bütün derinlik boyunca taban) engeldir:
// ayağa gelen top duvara ulaşmaz. İki bankın arası açık (0,9 m, DENEME); önerilen sekme o aralıkta.
export type Bank = { x0: number; x1: number; ayaklar: number[] };
export const BANKLAR: Bank[] = ((): Bank[] => {
  const ilkBit = sek9[0] - DENEME.bankAralik / 2;
  const x0lar = [ilkBit - DENEME.bankBoy, ilkBit + DENEME.bankAralik, ilkBit + 2 * DENEME.bankAralik + DENEME.bankBoy];
  const p = DENEME.bankAyakPayi + DENEME.bankAyakEn / 2;
  return x0lar.map((x0) => ({ x0, x1: x0 + DENEME.bankBoy, ayaklar: [x0 + p, x0 + DENEME.bankBoy - p] }));
})();
const c9 = { x0: 57.6, x1: 65.4, z0: -72.6, z1: -66.0 };
// Atış anı: ilk vuruş; nişan iki bankın arasındaki açık yere, taş duvara.
const ara9: N2 = bas9;
const yon9 = ((): N2 => {
  const dx = sek9[0] - ara9[0];
  const dz = sek9[1] - ara9[1];
  const b = Math.hypot(dx, dz);
  return [dx / b, dz / b];
})();

const koridor: OrnekDelik = {
  no: 9,
  zorluk: 'maket.zorluk.kolay',
  eksen: 'x',
  // İki yan kenarsız: sınır tribünün arka duvarı ve taş duvarın kendisi. Kiremit kenar yalnız açık uçlarda.
  bordurler: [
    { y: 0, noktalar: [[bas9[0] - DENEME.baslangicPayi, zArkaDis], [bas9[0] - DENEME.baslangicPayi, zTasIc]] },
    { y: 0, noktalar: [[kose9[0], cepZ1], [cepX1, cepZ1], [cepX1, zTasIc]] },
  ],
  dis: [
    [bas9[0] - DENEME.baslangicPayi, zArkaDis],
    [kose9[0], zArkaDis],
    [kose9[0], cepZ1],
    [cepX1, cepZ1],
    [cepX1, zTasIc],
    [bas9[0] - DENEME.baslangicPayi, zTasIc],
  ],
  baslangic: [bas9[0], 0, bas9[1]],
  cukur: [cukur9[0], 0, cukur9[1]],
  cerceve: c9,
  alanlar: [{ renk: '#C8C0AF', x0: c9.x0, x1: MODEL.yanDuvarX0, z0: zArkaIc, z1: c9.z1 }], // tribün (beton)
  cizgiler: [],
  kutular: [
    { tur: 'duvar', x0: c9.x0, x1: KOPRU.x0, z0: zArkaDis, z1: zArkaIc },
    { tur: 'duvar', x0: KOPRU.x1, x1: MODEL.yanDuvarX0, z0: zArkaDis, z1: zArkaIc },
    { tur: 'duvar', x0: MODEL.yanDuvarX0, x1: MODEL.yanDuvarX1, z0: zArkaIc, z1: c9.z1 },
    { tur: 'tas', x0: c9.x0, x1: c9.x1, z0: zTasDis, z1: zTasIc },
    ...KOPRU_AYAKLAR.map((a) => ({ tur: 'ayak' as const, x0: a[0] - ay, x1: a[0] + ay, z0: a[1] - ay, z1: a[1] + ay })),
    ...BANKLAR.map((b) => ({ tur: 'bank' as const, x0: b.x0, x1: b.x1, z0: zTasIc, z1: zTasIc + DENEME.bankDerinlik })),
    ...BANKLAR.flatMap((b) => b.ayaklar.map((x) => ({ tur: 'bankAyak' as const, x0: x - DENEME.bankAyakEn / 2, x1: x + DENEME.bankAyakEn / 2, z0: zTasIc, z1: zTasIc + DENEME.bankDerinlik }))),
  ],
  // Köprü üstte: şemada iki kenarı kesik çizgiyle (top altından geçer).
  acikKenarlar: [
    [[KOPRU.x0, zArkaIc], [KOPRU.x0, zTasDis]],
    [[KOPRU.x1, zArkaIc], [KOPRU.x1, zTasDis]],
  ],
  yollar: [[bas9, sek9, cukur9]],
  olculer: [
    { a: [bas9[0] - DENEME.baslangicPayi, zArkaDis], b: [bas9[0] - DENEME.baslangicPayi, zTasIc], kaydir: -0.4, deger: KORIDOR_EN, kaynak: 'model' },
    { a: [bas9[0], zArkaDis], b: [KOPRU_AYAK[0], zArkaDis], kaydir: 0.75, deger: DENEME.koridorBaslangic, kaynak: 'deneme' },
    { a: [kose9[0], cepZ1], b: [cepX1, cepZ1], kaydir: 0.4, deger: DENEME.koridorCepBoy, kaynak: 'deneme' },
    { a: [cepX1, zArkaDis], b: [cepX1, cepZ1], kaydir: -0.4, deger: DENEME.koridorCepDerinlik, kaynak: 'deneme' },
    { a: [BANKLAR[1].x0, zTasIc + DENEME.bankDerinlik], b: [BANKLAR[1].x1, zTasIc + DENEME.bankDerinlik], kaydir: 0.35, deger: DENEME.bankBoy, kaynak: 'deneme' },
  ],
  etiketler: [
    { n: [61.6, (zTasIc + zTasDis) / 2 + 0.07], metin: 'maket.sema.tasDuvar', hiza: 'orta' },
    { n: [58.3, (zArkaIc + zArkaDis) / 2 + 0.07], metin: 'maket.sema.arkaDuvar', hiza: 'orta' },
    { n: [KOPRU_AYAK[0] - 0.5, -69.5], metin: 'maket.sema.kopruAyagi', hiza: 'orta' },
    { n: [sek9[0] - 0.25, zTasIc + 0.1], metin: 'maket.sema.bankArasi', hiza: 'sol' },
    { n: [62.6, zTasIc + 1.0], metin: 'maket.sema.banklar', hiza: 'orta' },
    { n: [KOPRU.x1 + 0.13, -69.3], metin: 'maket.sema.kopruUstte', hiza: 'orta' },
    { n: [kose9[0] - 0.25, zArkaDis + 0.75], metin: 'maket.sema.tribunKosesi', hiza: 'sag' },
    { n: [63.5, -70.2], metin: 'maket.sema.toprak', hiza: 'orta' },
  ],
  // Atış anı: ilk vuruş; nişan iki bankın arasından taş duvara
  atis: { top: [ara9[0], 0, ara9[1]], yon: yon9, boy: 1.2 },
};

// ---------- 10 · Kulüp binası: sundurmanın altında, direklerin hattında; binanın duvarından sekip direğin arkasına ----------
// Yer karar (Kemal, 19 Kasım 2026: sundurmanın altında). Direkler engel (Kemal, 22 Kasım 2026: top direğe çarpıp seker;
// oyuna girince sekme direkle aynı, 0,6, DENEME). Pistin eni, başlangıcın ve deliğin yeri DENEME.
// Bina, kapı, direkler ve çatı modelden; zemin modelden: direklerin altı çim, binanın dibinde 1 m toprak.
// Oyun yönü -z: binanın kuzey ucundan (köşedeki direğin yanından) güneye, sundurma boyunca.
export const SUNDURMA_DIREKLERI = MODEL.sundurmaDirekleriZ; // -61,8 · -57,9 · -54,1 · -50,2
const xDirek = (MODEL.sundurmaDirekX0 + MODEL.sundurmaDirekX1) / 2; // 93,1
const xDuvar = MODEL.binaOnX; // 95
const xDis10 = xDuvar - DENEME.sundurmaPistEn; // 92,5: pistin dış kenarı
const bas10: N2 = [xDirek, SUNDURMA_DIREKLERI[3] - DENEME.sundurmaBaslangicPayi]; // (93,1, -51)
const cukur10: N2 = [xDirek, SUNDURMA_DIREKLERI[1] - DENEME.sundurmaDelikArkasi]; // (93,1, -58,7)
const z10a = bas10[1] + DENEME.baslangicPayi; // başlangıç ucu (kuzey)
const z10b = cukur10[1] - DENEME.delikPayi; // delik ucu (güney)
// Önerilen yol: binanın duvarından tek sekme. Başlangıç ve delik aynı hatta: sekme tam ortada.
const xSek10 = xDuvar - TOP_YARICAP;
const sek10: N2 = [xSek10, (bas10[1] + cukur10[1]) / 2];
const c10 = { x0: 90.85, x1: 96.4, z0: -59.75, z1: -49.45 };
const yd = (MODEL.sundurmaDirekX1 - MODEL.sundurmaDirekX0) / 2;
const yon10 = ((): N2 => {
  const dx = sek10[0] - bas10[0];
  const dz = sek10[1] - bas10[1];
  const b = Math.hypot(dx, dz);
  return [dx / b, dz / b];
})();

const kulupBinasi: OrnekDelik = {
  no: 10,
  zorluk: 'maket.zorluk.orta',
  eksen: '-z',
  // Bir yanı binanın duvarı (yerin kendi duvarı: kenar konmaz); öbür üç yanda kiremit kenar.
  bordurler: [
    {
      y: 0,
      noktalar: [
        [xDuvar, z10a],
        [xDis10, z10a],
        [xDis10, z10b],
        [xDuvar, z10b],
      ],
    },
  ],
  baslangic: [bas10[0], 0, bas10[1]],
  cukur: [cukur10[0], 0, cukur10[1]],
  cerceve: c10,
  alanlar: [
    { renk: '#7E9A55', x0: c10.x0, x1: MODEL.cevreCimBUcuX, z0: c10.z0, z1: c10.z1 }, // çim
    { renk: '#BDB09A', x0: MODEL.cevreCimBUcuX, x1: c10.x1, z0: c10.z0, z1: c10.z1 }, // binanın dibinde toprak
  ],
  cizgiler: [
    { a: [MODEL.sundurmaCatiX, c10.z0], b: [MODEL.sundurmaCatiX, MODEL.sundurmaCatiZ1], tur: 'cati' },
    { a: [MODEL.sundurmaCatiX, MODEL.sundurmaCatiZ1], b: [xDuvar, MODEL.sundurmaCatiZ1], tur: 'cati' },
  ],
  kutular: [
    { tur: 'bina', x0: xDuvar, x1: c10.x1, z0: c10.z0, z1: MODEL.binaZ1 },
    { tur: 'kapi', x0: xDuvar - 0.03, x1: xDuvar + 0.09, z0: MODEL.kapiZ0, z1: MODEL.kapiZ1 },
    ...SUNDURMA_DIREKLERI.filter((z) => z > c10.z0 && z < c10.z1).map((z) => ({ tur: 'sundurmaDirek' as const, x0: MODEL.sundurmaDirekX0, x1: MODEL.sundurmaDirekX1, z0: z - yd, z1: z + yd })),
  ],
  yollar: [[bas10, sek10, cukur10]],
  olculer: [
    { a: [xDis10, z10b], b: [xDuvar, z10b], kaydir: -0.4, deger: DENEME.sundurmaPistEn, kaynak: 'deneme' },
    { a: [xDis10, z10b], b: [xDis10, z10a], kaydir: 0.45, deger: z10a - z10b, kaynak: 'deneme' },
    { a: [xDirek, SUNDURMA_DIREKLERI[1]], b: [xDirek, SUNDURMA_DIREKLERI[2]], kaydir: -1.05, deger: SUNDURMA_DIREKLERI[2] - SUNDURMA_DIREKLERI[1], kaynak: 'model' },
    { a: [MODEL.sundurmaDirekX1, SUNDURMA_DIREKLERI[2]], b: [xDuvar, SUNDURMA_DIREKLERI[2]], kaydir: 0.3, deger: xDuvar - MODEL.sundurmaDirekX1, kaynak: 'model' },
  ],
  etiketler: [
    { n: [95.7, -53.6], metin: 'maket.yerlesim.kulupBinasi', hiza: 'orta' },
    { n: [xDuvar + 0.2, (MODEL.kapiZ0 + MODEL.kapiZ1) / 2 + 0.07], metin: 'maket.sema.kapi', hiza: 'sol' },
    { n: [MODEL.sundurmaDirekX0 - 0.1, SUNDURMA_DIREKLERI[1] + 0.07], metin: 'maket.sema.sundurmaDiregi', hiza: 'sag' },
    { n: [xSek10 - 0.12, sek10[1] - 0.3], metin: 'maket.sema.duvardanSekme', hiza: 'sag' },
    { n: [xDirek - 0.15, cukur10[1] + 0.45], metin: 'maket.sema.direginArkasi', hiza: 'sag' },
    { n: [93.3, -49.6], metin: 'maket.sema.sundurmaCatisi', hiza: 'sol' },
    { n: [91.45, -51.6], metin: 'maket.sema.cim', hiza: 'orta' },
    { n: [94.5, -52.2], metin: 'maket.sema.toprak', hiza: 'orta' },
  ],
  // Atış anı: ilk vuruş; nişan direğin yanından binanın duvarına
  atis: { top: [bas10[0], 0, bas10[1]], yon: yon10, boy: 1.2 },
};

// ---------- 11 · Işık direği: dar pist direğin çevresinde genişler; dibinde kum, yan kenardan sekip dar çıkışa ----------
// Yer: B ucunda, kapalı tribün yanındaki köşenin ışık direği (model); zemin toprak. Kum kalır (karar: Kemal, 29 Kasım
// 2026); kumun yarıçapı, yavaşlatması ve pistin biçimi DENEME. Pistin dar yeri minyatür norm pistin eni (0,90 m, WMF).
export const ISIK_DIREGI: N2 = [MODEL.isikDirekleri[3][0], MODEL.isikDirekleri[3][1]]; // (97, 8)
const [xI, zI] = ISIK_DIREGI;
const yDar = WMF.minyaturEn / 2; // 0,45
const yGenis = DENEME.isikGenisEn / 2; // 1,25
const zGenis0 = zI - DENEME.isikGenisBoy / 2; // düz geniş kısmın başı
const zGenis1 = zI + DENEME.isikGenisBoy / 2;
const zBoyun0 = zGenis0 - (yGenis - yDar); // 45° genişleme
const zBoyun1 = zGenis1 + (yGenis - yDar);
const bas11: N2 = [xI, zI - WMF.minyaturBoy / 2]; // yolun boyu 6,25 m (minyatür norm pist)
const cukur11: N2 = [xI, zI + WMF.minyaturBoy / 2];
const z11a = bas11[1] - DENEME.baslangicPayi;
const z11b = cukur11[1] + DENEME.delikPayi;
// Önerilen yol: geniş yerin yan kenarından tek sekme (direğin yanından, kumun dışından).
const xSek11 = xI + yGenis - DENEME.bordurEn / 2 - TOP_YARICAP;
const sek11: N2 = [xSek11, zI];
const c11 = { x0: 95.15, x1: 98.85, z0: 3.75, z1: 12.15 };
const yi = MODEL.isikDirekEn / 2;
const yon11 = ((): N2 => {
  const dx = sek11[0] - bas11[0];
  const dz = sek11[1] - bas11[1];
  const b = Math.hypot(dx, dz);
  return [dx / b, dz / b];
})();
const kenar11 = (s: 1 | -1): N2[] => [
  [xI + s * yDar, z11a],
  [xI + s * yDar, zBoyun0],
  [xI + s * yGenis, zGenis0],
  [xI + s * yGenis, zGenis1],
  [xI + s * yDar, zBoyun1],
  [xI + s * yDar, z11b],
];

const isikDiregi: OrnekDelik = {
  no: 11,
  zorluk: 'maket.zorluk.orta',
  eksen: 'z',
  bordurler: [{ y: 0, noktalar: [...kenar11(-1), ...kenar11(1).reverse(), kenar11(-1)[0]] }],
  baslangic: [bas11[0], 0, bas11[1]],
  cukur: [cukur11[0], 0, cukur11[1]],
  cerceve: c11,
  cizgiler: [],
  kutular: [{ tur: 'isikDirek', x0: xI - yi, x1: xI + yi, z0: zI - yi, z1: zI + yi }],
  kum: { n: ISIK_DIREGI, r: DENEME.kumYaricap },
  yollar: [[bas11, sek11, cukur11]],
  olculer: [
    { a: [xI - yDar, z11a], b: [xI + yDar, z11a], kaydir: -0.4, deger: WMF.minyaturEn, kaynak: 'wmf' },
    { a: [xI - yGenis, zGenis1], b: [xI + yGenis, zGenis1], kaydir: -0.0, deger: DENEME.isikGenisEn, kaynak: 'deneme' },
    { a: [xI - yGenis, bas11[1]], b: [xI - yGenis, cukur11[1]], kaydir: 0.35, deger: WMF.minyaturBoy, kaynak: 'wmf' },
  ],
  etiketler: [
    { n: [xI, zI - yi - 0.2], metin: 'maket.sema.isikDiregi', hiza: 'orta' },
    { n: [xI, zI + DENEME.kumYaricap - 0.18], metin: 'maket.sema.kum', hiza: 'orta' },
    { n: [xSek11 - 0.05, zI + 0.55], metin: 'maket.sema.yanKenar', hiza: 'sol' },
    { n: [xI - 0.6, z11a + 0.8], metin: 'maket.sema.darAgiz', hiza: 'sol' },
    { n: [96.0, 11.6], metin: 'maket.sema.toprak', hiza: 'orta' },
  ],
  // Atış anı: ilk vuruş; nişan dar ağızdan geniş yerin yan kenarına
  atis: { top: [bas11[0], 0, bas11[1]], yon: yon11, boy: 1.2 },
};

// =====================================================================================================
// ADIM 4 (tasarım belgesi 4.9): 12, 13, 15. Yer: kapalı tribünün altı (Kemal, 16 Kasım 2026: soyunma odası ve duşlar
// kapalı tribünün altında; tünel oradan sahaya açılır). Bu yerler 3B modelde yok: kodla çizilir (model dosyası
// değişmedi). Tünel (12) stadın koordinatlarında, kapalı tribünün içinden kesilir; soyunma odası (13) ve kapı (15)
// 14'teki duşlar gibi kendi başına çizilen odalardır (stat çizilmez). Ölçülerin çoğu DENEME (olculer.ts).
// 15'teki kapı hareketli engeldir: bugün sabit (tam açık); hareketli hâli sonra (tasarım belgesi 4.9).
// =====================================================================================================
const birim = (a: N2, b: N2): N2 => {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const l = Math.hypot(dx, dz);
  return [dx / l, dz / l];
};

// ---------- 12 · Oyuncu tüneli (nefes): sahadan hafif bir kıvrımla tünele, kapalı tribünün altına ----------
// Tünel kapalı tribünün ortasında, orta çizginin hizasında; iki yedek kulübesinin (model) arasından sahaya açılır.
export const TUNEL = { x0: DENEME.tunelX0, x1: DENEME.tunelX1, z0: MODEL.kapaliTribunOnZ, z1: DENEME.tunelSonZ } as const;
const TD = DENEME.tunelDuvar;
const tOrta = (TUNEL.x0 + TUNEL.x1) / 2; // 40
const tYari = (TUNEL.x1 - TUNEL.x0) / 2; // 1,0
const tAci = (DENEME.tunelAgizAci * Math.PI) / 180;
const tYon: N2 = [Math.sin(tAci), Math.cos(tAci)]; // sahadan tünele: +z'den 30° batıdan gelir
const tDik: N2 = [Math.cos(tAci), -Math.sin(tAci)];
const tAgiz: N2 = [tOrta, MODEL.cevreCimKapaliZ]; // kolun bittiği yer: çimin kenarı (z 4)
const tArka: N2 = [tAgiz[0] - tYon[0] * DENEME.tunelAgizBoy, tAgiz[1] - tYon[1] * DENEME.tunelAgizBoy];
const tArkaSol: N2 = [tArka[0] - tDik[0] * tYari, tArka[1] - tDik[1] * tYari];
const tArkaSag: N2 = [tArka[0] + tDik[0] * tYari, tArka[1] + tDik[1] * tYari];
// Kolun iki kenarının tünel duvarlarının hizasını kestiği yer.
const kes = (bas: N2, x: number): N2 => [x, bas[1] + ((x - bas[0]) / tYon[0]) * tYon[1]];
const tSol = kes([tAgiz[0] - tDik[0] * tYari, tAgiz[1] - tDik[1] * tYari], TUNEL.x0);
const tSag = kes([tAgiz[0] + tDik[0] * tYari, tAgiz[1] + tDik[1] * tYari], TUNEL.x1);
const bas12: N2 = [tArka[0] + tYon[0] * DENEME.baslangicPayi, tArka[1] + tYon[1] * DENEME.baslangicPayi];
const cukur12: N2 = [tOrta, TUNEL.z1 - DENEME.tunelDelikPayi];
const ara12: N2 = [tOrta, TUNEL.z0 + 1.2]; // önerilen ilk vuruşun durduğu yer: tünelin içi, ağzından 1,2 m
const c12 = { x0: 40.6, x1: 47.6, z0: -0.7, z1: 12.4 };
// Kapalı tribünün basamakları (şemada): ön kenarlar.
export const kapaliSiraOn = (k: number) => MODEL.kapaliTribunOnZ + MODEL.basamakDerinlik * (k - 1);
export const kapaliSiraY = (k: number) => MODEL.basamakYukseklik * k;
// Tünelin geçtiği yerde tribünün basamakları, tahtaları ve önündeki korkuluk kesilir (model dosyası değişmedi).
export const TUNEL_KESIM = { x0: TUNEL.x0 - TD, x1: TUNEL.x1 + TD, z0: MODEL.kapaliKorkulukZ0 - 0.05, z1: TUNEL.z1 + 0.2 } as const;

const tunel: OrnekDelik = {
  no: 12,
  zorluk: 'maket.zorluk.kolay',
  eksen: 'z',
  // Kiremit kenar yalnız sahadaki kolda; tünelin içinde sınır tünelin duvarları (yerin kendi duvarı).
  bordurler: [{ y: 0, noktalar: [[TUNEL.x0, TUNEL.z0], tSol, tArkaSol, tArkaSag, tSag, [TUNEL.x1, TUNEL.z0]] }],
  dis: [[TUNEL.x0, TUNEL.z1], [TUNEL.x0, TUNEL.z0], tSol, tArkaSol, tArkaSag, tSag, [TUNEL.x1, TUNEL.z0], [TUNEL.x1, TUNEL.z1]],
  baslangic: [bas12[0], MODEL.cimUstu, bas12[1]],
  cukur: [cukur12[0], 0, cukur12[1]],
  cerceve: c12,
  alanlar: [
    { renk: '#7E9A55', x0: c12.x0, x1: c12.x1, z0: c12.z0, z1: MODEL.cevreCimKapaliZ }, // sahayı saran çim
    { renk: '#BDB09A', x0: c12.x0, x1: c12.x1, z0: MODEL.cevreCimKapaliZ, z1: MODEL.kapaliTribunOnZ }, // toprak
    { renk: '#B9B2A4', x0: c12.x0, x1: c12.x1, z0: MODEL.kapaliTribunOnZ, z1: c12.z1 }, // kapalı tribün
    { renk: '#C8C0AF', x0: TUNEL.x0, x1: TUNEL.x1, z0: TUNEL.z0, z1: TUNEL.z1 }, // tünelin zemini (beton)
  ],
  cizgiler: [
    ...[2, 3, 4, 5, 6, 7, 8, 9].flatMap((k) => [
      { a: [c12.x0, kapaliSiraOn(k)] as N2, b: [TUNEL.x0 - TD, kapaliSiraOn(k)] as N2, tur: 'basamak' as const },
      { a: [TUNEL.x1 + TD, kapaliSiraOn(k)] as N2, b: [c12.x1, kapaliSiraOn(k)] as N2, tur: 'basamak' as const },
    ]),
    { a: [c12.x0, (MODEL.kapaliKorkulukZ0 + MODEL.kapaliKorkulukZ1) / 2], b: [TUNEL.x0 - TD, (MODEL.kapaliKorkulukZ0 + MODEL.kapaliKorkulukZ1) / 2], tur: 'korkuluk' },
    { a: [TUNEL.x1 + TD, (MODEL.kapaliKorkulukZ0 + MODEL.kapaliKorkulukZ1) / 2], b: [c12.x1, (MODEL.kapaliKorkulukZ0 + MODEL.kapaliKorkulukZ1) / 2], tur: 'korkuluk' },
    { a: [c12.x0, 0], b: [c12.x1, 0], tur: 'saha' }, // taç çizgisi (sahanın kenarı)
  ],
  kutular: [
    { tur: 'tunelDuvar', x0: TUNEL.x0 - TD, x1: TUNEL.x0, z0: TUNEL.z0, z1: TUNEL.z1 + TD },
    { tur: 'tunelDuvar', x0: TUNEL.x1, x1: TUNEL.x1 + TD, z0: TUNEL.z0, z1: TUNEL.z1 + TD },
    { tur: 'tunelDuvar', x0: TUNEL.x0, x1: TUNEL.x1, z0: TUNEL.z1, z1: TUNEL.z1 + TD },
    { tur: 'kapi', x0: TUNEL.x0 - 0.06, x1: TUNEL.x0, z0: DENEME.tunelKapiZ0, z1: DENEME.tunelKapiZ1 },
    // Yedek kulübeleri (model): tünel ikisinin arasından çıkar.
    ...MODEL.yedekKulubeleri.map(([x0, x1]) => ({ tur: 'kulube' as const, x0, x1, z0: MODEL.yedekKulubeZ0, z1: MODEL.yedekKulubeZ1 })),
  ],
  yollar: [[bas12, ara12, cukur12]],
  olculer: [
    { a: [TUNEL.x0, 7], b: [TUNEL.x1, 7], kaydir: 0.0, deger: TUNEL.x1 - TUNEL.x0, kaynak: 'deneme' },
    { a: [TUNEL.x1 + TD, TUNEL.z0], b: [TUNEL.x1 + TD, TUNEL.z1], kaydir: -0.35, deger: TUNEL.z1 - TUNEL.z0, kaynak: 'deneme' },
    { a: tArkaSag, b: [tAgiz[0] + tDik[0] * tYari, tAgiz[1] + tDik[1] * tYari], kaydir: -0.35, deger: DENEME.tunelAgizBoy, kaynak: 'deneme' },
    { a: [c12.x0 + 0.3, MODEL.cevreCimKapaliZ], b: [c12.x0 + 0.3, MODEL.kapaliTribunOnZ], kaydir: 0, deger: MODEL.kapaliTribunOnZ - MODEL.cevreCimKapaliZ, kaynak: 'model' },
  ],
  etiketler: [
    { n: [tOrta, 8.6], metin: 'maket.sema.tunel', hiza: 'orta' },
    { n: [TUNEL.x0 - 0.35, (DENEME.tunelKapiZ0 + DENEME.tunelKapiZ1) / 2], metin: 'maket.sema.soyunmaKapisi', hiza: 'orta' },
    { n: [42.2, 7.4], metin: 'maket.yerlesim.kapaliTribun', hiza: 'orta' },
    { n: [42.4, 4.25], metin: 'maket.sema.korkulukAcik', hiza: 'orta' },
    { n: [46.9, 2.6], metin: 'maket.sema.cim', hiza: 'orta' },
    { n: [46.6, 0.4], metin: 'maket.sema.tacCizgisi', hiza: 'orta' },
    { n: [41.1, 2.2], metin: 'maket.sema.yedekKulubesi', hiza: 'orta' },
    { n: [tSol[0] - 0.25, tSol[1] - 0.7], metin: 'maket.sema.hafifKivrim', hiza: 'sag' },
    { n: [tOrta, 11.95], metin: 'maket.sema.tunelUcu', hiza: 'orta' },
  ],
  // Atış anı: ilk vuruş; nişan kolun boyunca tünelin içine
  atis: { top: [bas12[0], MODEL.cimUstu, bas12[1]], yon: birim(bas12, ara12), boy: 1.3 },
};

// ---------- 13 · Soyunma odası: dolapların arasında, banklar dağınık engel (altları açık) ----------
// Oda kendi başına çizilir (14 gibi): yerel x 0 … 6,25 (kapıdan duşlara doğru), z 0 … 4. Kapı x = 0'da (tünelden).
export const SOYUNMA_BOY = WMF.minyaturBoy;
export const SOYUNMA_EN = DENEME.soyunmaEn;
const DD = DENEME.dolapDerinlik;
export const SOYUNMA_KAPI: [number, number] = [(SOYUNMA_EN - DENEME.kapiEn) / 2, (SOYUNMA_EN + DENEME.kapiEn) / 2];
// Banklar (ahşap bank; yerleri ve ölçüleri DENEME): biri ortada odanın boyunca, ikisi deliğin önünde enine; aralarında dar geçit.
// Altları açık (Kemal, 1 Aralık 2026: 9. delikteki gibi): top oturağın altından geçer, yalnız uçlardaki ayaklar engel.
export const SOYUNMA_BANKLARI: Dikdortgen[] = [
  { x0: 1.3, x1: 3.3, z0: SOYUNMA_EN / 2 - 0.2, z1: SOYUNMA_EN / 2 + 0.2 },
  { x0: 4.2, x1: 4.2 + DENEME.soyunmaBankDerinlik, z0: 2.3, z1: SOYUNMA_EN - DD },
  { x0: 4.2, x1: 4.2 + DENEME.soyunmaBankDerinlik, z0: DD, z1: 1.6 },
];
// Bankların ayakları: uzun yanın iki ucunda, bütün derinlik boyunca (9. delikteki banklarla aynı ölçü; DENEME).
export const SOYUNMA_BANK_AYAKLARI: Dikdortgen[] = SOYUNMA_BANKLARI.flatMap((b) => {
  const p = DENEME.bankAyakPayi;
  const e = DENEME.bankAyakEn;
  return b.x1 - b.x0 >= b.z1 - b.z0
    ? [b.x0 + p, b.x1 - p - e].map((x) => ({ x0: x, x1: x + e, z0: b.z0, z1: b.z1 }))
    : [b.z0 + p, b.z1 - p - e].map((z) => ({ x0: b.x0, x1: b.x1, z0: z, z1: z + e }));
});
const bas13: N2 = [0.6, SOYUNMA_EN / 2];
const cukur13: N2 = [5.6, 1.95];
const sek13: N2 = [2.2, SOYUNMA_EN - DD - TOP_YARICAP];
const ara13: N2 = [3.85, 1.95];

const soyunma: OrnekDelik = {
  no: 13,
  zorluk: 'maket.zorluk.zor',
  eksen: 'x',
  // Kenar yok: dört yan odanın kendi duvarı ve dolapların önü.
  bordurler: [],
  dis: [[0, DD], [SOYUNMA_BOY, DD], [SOYUNMA_BOY, SOYUNMA_EN - DD], [0, SOYUNMA_EN - DD], [0, DD]],
  baslangic: [bas13[0], 0, bas13[1]],
  cukur: [cukur13[0], 0, cukur13[1]],
  cerceve: { x0: -0.8, x1: SOYUNMA_BOY + 0.8, z0: -1.0, z1: SOYUNMA_EN + 0.8 },
  alanlar: [{ renk: '#F4F1EA', x0: 0, x1: SOYUNMA_BOY, z0: 0, z1: SOYUNMA_EN }],
  cizgiler: [],
  kutular: [
    { tur: 'dolap', x0: 0, x1: SOYUNMA_BOY, z0: 0, z1: DD },
    { tur: 'dolap', x0: 0, x1: SOYUNMA_BOY, z0: SOYUNMA_EN - DD, z1: SOYUNMA_EN },
    ...SOYUNMA_BANKLARI.map((b) => ({ tur: 'soyunmaBank' as const, ...b })),
    ...SOYUNMA_BANK_AYAKLARI.map((b) => ({ tur: 'bankAyak' as const, ...b })),
    { tur: 'kapi', x0: -0.08, x1: 0, z0: SOYUNMA_KAPI[0], z1: SOYUNMA_KAPI[1] },
  ],
  yollar: [[bas13, sek13, ara13, cukur13]],
  olculer: [
    { a: [0, 0], b: [SOYUNMA_BOY, 0], kaydir: -0.3, deger: WMF.minyaturBoy, kaynak: 'wmf' },
    { a: [0.25, DD], b: [0.25, SOYUNMA_EN - DD], kaydir: 0, deger: SOYUNMA_EN - 2 * DD, kaynak: 'deneme' },
    { a: [SOYUNMA_BANKLARI[0].x0, SOYUNMA_BANKLARI[0].z0], b: [SOYUNMA_BANKLARI[0].x1, SOYUNMA_BANKLARI[0].z0], kaydir: -0.5, deger: SOYUNMA_BANKLARI[0].x1 - SOYUNMA_BANKLARI[0].x0, kaynak: 'deneme' },
    { a: [4.75, 1.6], b: [4.75, 2.3], kaydir: 0.15, deger: 0.7, kaynak: 'deneme' },
  ],
  etiketler: [
    { n: [3.1, 0.3], metin: 'maket.sema.dolaplar', hiza: 'orta' },
    { n: [3.1, SOYUNMA_EN - 0.2], metin: 'maket.sema.dolaplar', hiza: 'orta' },
    { n: [2.3, SOYUNMA_EN / 2 + 0.07], metin: 'maket.sema.bank', hiza: 'orta' },
    { n: [4.4, 2.95], metin: 'maket.sema.bank', hiza: 'orta' },
    { n: [4.4, 1.05], metin: 'maket.sema.bank', hiza: 'orta' },
    { n: [5.0, 1.95], metin: 'maket.sema.darGecit', hiza: 'orta' },
    { n: [-0.45, SOYUNMA_EN / 2], metin: 'maket.sema.kapiTunel', hiza: 'orta' },
    { n: [SOYUNMA_BOY + 0.45, SOYUNMA_EN / 2], metin: 'maket.sema.duslara', hiza: 'orta' },
  ],
  // Atış anı: ilk vuruş; nişan üstteki dolapların önüne (sektirme)
  atis: { top: [bas13[0], 0, bas13[1]], yon: birim(bas13, sek13), boy: 1.2 },
};

// ---------- 15 · Soyunma odasının kapısı (ilk hareketli; bugün sabit): tünelden kapıdan geçip kanadın arkasına ----------
// Kendi başına çizilir: yerel x 0 … 2 tünel (zemin beton), 2 … 2,2 tünelin duvarı ve kapı, 2,2 … 6,25 oda (karo).
// Kapı kanadı bugün yarı açık durur (sabit; Kemal, 1 Aralık 2026); açılıp kapanan kapı sonra (4.9). Delik kanadın arkasındaki köşede.
export const KAPI_BOY = WMF.minyaturBoy;
export const KAPI_EN = DENEME.kapiOdaEn;
const KX = DENEME.kapiDuvarX; // 2,0
const KX1 = KX + 0.2; // duvarın oda yüzü
export const KAPI_ACIKLIK: [number, number] = [0.8, 0.8 + DENEME.kapiEn]; // 0,8 … 1,7
export const KAPI_DUVARI = { x0: KX, x1: KX1 };
// Yarı açık kanat (Kemal, 1 Aralık 2026: hareketli kapı gelene kadar). Açı kapalı hâlden: 0 kapalı, 90 tam açık.
// Menteşe kasanın oda yanında, açıklığın kanat tarafındaki ucunda; kanat odaya, açıklığın önüne doğru açılır.
export const KAPI_ACISI = 45;
export const KAPI_KANAT: { a: N2; b: N2 } = (() => {
  const t = DENEME.kapiKanatKalinlik;
  const a: N2 = [KX1 + t / 2, KAPI_ACIKLIK[1] - t / 2];
  const r = (KAPI_ACISI * Math.PI) / 180;
  const boy = DENEME.kapiEn - t;
  return { a, b: [a[0] + boy * Math.sin(r), a[1] - boy * Math.cos(r)] };
})();
const bas15: N2 = [0.6, 1.25];
const cukur15: N2 = [2.65, 2.05];
const ara15: N2 = [3.6, 0.9]; // kanadın ucunun altından (yarı açık kanat, 1 Aralık)

const kapiDeligi: OrnekDelik = {
  no: 15,
  zorluk: 'maket.zorluk.orta',
  eksen: 'x',
  sabitHareketli: true,
  // Kiremit kenar açık yanlarda: tünel iki yana devam eder, oda kanadın tarafında devam eder.
  bordurler: [
    { y: 0, noktalar: [[0, 0], [KX, 0]] },
    { y: 0, noktalar: [[0, KAPI_EN], [KX, KAPI_EN]] },
    { y: 0, noktalar: [[KX1, KAPI_EN], [KAPI_BOY, KAPI_EN]] },
  ],
  dis: [[0, 0], [KAPI_BOY, 0], [KAPI_BOY, KAPI_EN], [0, KAPI_EN], [0, 0]],
  baslangic: [bas15[0], 0, bas15[1]],
  cukur: [cukur15[0], 0, cukur15[1]],
  cerceve: { x0: -0.7, x1: KAPI_BOY + 0.7, z0: -0.7, z1: KAPI_EN + 0.8 },
  alanlar: [
    { renk: '#C8C0AF', x0: 0, x1: KX, z0: 0, z1: KAPI_EN }, // tünelin zemini (beton)
    { renk: '#F4F1EA', x0: KX1, x1: KAPI_BOY, z0: 0, z1: KAPI_EN }, // odanın karosu
  ],
  cizgiler: [{ a: KAPI_KANAT.a, b: KAPI_KANAT.b, tur: 'kanat' }],
  kutular: [
    { tur: 'tunelDuvar', x0: KX, x1: KX1, z0: 0, z1: KAPI_ACIKLIK[0] },
    { tur: 'tunelDuvar', x0: KX, x1: KX1, z0: KAPI_ACIKLIK[1], z1: KAPI_EN },
    { tur: 'tunelDuvar', x0: -0.2, x1: 0, z0: 0, z1: KAPI_EN }, // tünelin öbür duvarı
  ],
  yollar: [[bas15, ara15, cukur15]],
  olculer: [
    { a: [0, 0], b: [KAPI_BOY, 0], kaydir: -0.4, deger: WMF.minyaturBoy, kaynak: 'wmf' },
    { a: [KX, KAPI_ACIKLIK[0]], b: [KX, KAPI_ACIKLIK[1]], kaydir: 0.35, deger: DENEME.kapiEn, kaynak: 'deneme' },
    { a: [0, KAPI_EN], b: [KX, KAPI_EN], kaydir: -0.35, deger: KX, kaynak: 'deneme' },
  ],
  etiketler: [
    { n: [1.0, 0.55], metin: 'maket.sema.tunel', hiza: 'orta' },
    { n: [4.6, 0.9], metin: 'maket.sema.soyunmaOdasi', hiza: 'orta' },
    { n: [(KAPI_KANAT.a[0] + KAPI_KANAT.b[0]) / 2, (KAPI_KANAT.a[1] + KAPI_KANAT.b[1]) / 2 - 0.12], metin: 'maket.sema.kanat', hiza: 'sag' },
    { n: [3.4, 2.0], metin: 'maket.sema.kanadinArkasi', hiza: 'orta' },
    { n: [KX + 0.1, 0.45], metin: 'maket.sema.tunelDuvari', hiza: 'orta' },
  ],
  // Atış anı: ilk vuruş; nişan kapının açıklığından odaya
  atis: { top: [bas15[0], 0, bas15[1]], yon: birim(bas15, ara15), boy: 1.2 },
};

// =====================================================================================================
// ADIM 5 (tasarım belgesi 4.9): 16, 17, 18. Yer: kapalı tribünün üst sırası, kompleksin A ucundaki bayrak direği, orta
// yuvarlak (final). Tribün, çatı, direkler, taş duvar, kapı ve bayrak direği modelde var (ölçüleri MODEL). Hareketli
// engeller (kayan blok, dönen kol) bugün sabit hâlleriyle durur; hareketli hâlleri sonra (4.9).
// =====================================================================================================

// ---------- 16 · Kapalı tribün: üst sıra, iki çatı direğinin arası; ortada kayan blok (sabit) ----------
const S16 = MODEL.kapaliTribunSira; // 10. (en üst) sıra
const z16a = kapaliSiraOn(S16); // 12,65: sıranın ön kenarı (alt sıraya düşülür)
const z16b = MODEL.kapaliArkaDuvarIcZ; // 13,5: arka duvar
const y16 = kapaliSiraY(S16); // 4,2
const be = DENEME.bordurEn / 2;
// Pist iki çatı direğinin arası (direklerin iç yüzleri; direkler arka duvarın üstünde, topun yolunda değil).
const x16a = 31 + MODEL.kapaliCatiDirekYariEn;
const x16b = 39 - MODEL.kapaliCatiDirekYariEn;
const z16o = (z16a + be * 2 + z16b) / 2; // pistin ortası (ön kenarın iç yüzü ile arka duvar arası)
export const BLOK16: Dikdortgen = { x0: 35 - DENEME.blokEn / 2, x1: 35 + DENEME.blokEn / 2, z0: z16o - DENEME.blokDerinlik / 2, z1: z16o + DENEME.blokDerinlik / 2 };
export const KAPALI_PIST = { x0: x16a, x1: x16b, z0: z16a, z1: z16b, y: y16 } as const;
const bas16: N2 = [x16a + be * 2 + DENEME.baslangicPayi, z16o];
const cukur16: N2 = [38.3, z16o];
// Önerilen yol: arka duvardan tek sekme; bloğun arkasındaki boşluktan geçer.
const zDuvar16 = z16b - TOP_YARICAP;
const sek16: N2 = [bas16[0] + ((cukur16[0] - bas16[0]) * (zDuvar16 - bas16[1])) / (2 * zDuvar16 - bas16[1] - cukur16[1]), zDuvar16];
const c16 = { x0: 30.3, x1: 39.7, z0: 11.3, z1: 14.3 };

const kapaliTribun: OrnekDelik = {
  no: 16,
  zorluk: 'maket.zorluk.zor',
  eksen: 'x',
  sabitHareketli: true,
  // Arkası tribünün arka duvarı (yerin duvarı); önü açık (alt sıraya düşülür) ve iki ucu kiremit kenar.
  bordurler: [{ y: y16, noktalar: [[x16a + be, z16b], [x16a + be, z16a + be], [x16b - be, z16a + be], [x16b - be, z16b]] }],
  baslangic: [bas16[0], y16, bas16[1]],
  cukur: [cukur16[0], y16, cukur16[1]],
  cerceve: c16,
  alanlar: [{ renk: '#C8C0AF', x0: c16.x0, x1: c16.x1, z0: c16.z0, z1: z16b }],
  cizgiler: [
    ...[8, 9, 10].map((k) => ({ a: [c16.x0, kapaliSiraOn(k)] as N2, b: [c16.x1, kapaliSiraOn(k)] as N2, tur: 'basamak' as const })),
  ],
  kutular: [
    { tur: 'duvar', x0: c16.x0, x1: c16.x1, z0: z16b, z1: MODEL.kapaliArkaDuvarDisZ },
    ...[31, 39].map((x) => ({ tur: 'catiDirek' as const, x0: x - MODEL.kapaliCatiDirekYariEn, x1: x + MODEL.kapaliCatiDirekYariEn, z0: MODEL.kapaliCatiDirekZ0, z1: MODEL.kapaliCatiDirekZ1 })),
    { tur: 'blok', ...BLOK16 },
  ],
  yollar: [[bas16, sek16, cukur16]],
  olculer: [
    { a: [x16a, z16a], b: [x16b, z16a], kaydir: -1.05, deger: x16b - x16a, kaynak: 'model' },
    { a: [x16b, z16a], b: [x16b, z16b], kaydir: -0.35, deger: z16b - z16a, kaynak: 'model' },
    { a: [BLOK16.x0, BLOK16.z0], b: [BLOK16.x1, BLOK16.z0], kaydir: -0.4, deger: DENEME.blokEn, kaynak: 'deneme' },
    { a: [BLOK16.x1, BLOK16.z1], b: [BLOK16.x1, z16b], kaydir: -0.25, deger: z16b - BLOK16.z1, kaynak: 'deneme' },
  ],
  etiketler: [
    { n: [35.7, 12.05], metin: 'maket.sema.kayanBlok', hiza: 'orta' },
    { n: [33.2, z16b + 0.22], metin: 'maket.sema.arkaDuvar', hiza: 'orta' },
    { n: [31, z16b + 0.62], metin: 'maket.sema.catiDiregi', hiza: 'orta' },
    { n: [39, z16b + 0.62], metin: 'maket.sema.catiDiregi', hiza: 'orta' },
    { n: [32.3, z16a - 0.1], metin: 'maket.sema.acikOn', hiza: 'sag' },
    { n: [36.9, z16a - 0.7], metin: 'maket.sema.sira', deger: 9, hiza: 'orta' },
    { n: [36.9, z16a + 0.12], metin: 'maket.sema.sira', deger: 10, hiza: 'orta' },
    { n: [sek16[0] - 0.55, 13.95], metin: 'maket.sema.duvardanSekme', hiza: 'orta' },
  ],
  // Atış anı: ilk vuruş; nişan arka duvara (bloğun arkasındaki boşluk)
  atis: { top: [bas16[0], y16, bas16[1]], yon: birim(bas16, sek16), boy: 1.2 },
};

// ---------- 17 · Bayrak direği (nefes): duvarın dibinde L pist; dönüş bayrak direğinin önünde, dönen kol (sabit) ----------
// Bayrak direkleri modelde duvarın dışında, kompleksin kapısının iki yanında. Duvarın dışı arka planda sokak ve evler
// (KKM haritası); pist bu yüzden duvarın içinde, doğudaki direğin tam önünde kurulur: direk duvarın ardından görünür.
// Dönen kol bugün sabit (kendi göbeğinde); hareketli kol sonra. Yer seçimi soru (tasarım belgesi 7. bölüm).
export const BAYRAK_DIREGI: N2 = [MODEL.bayrakDirekleri[1][0], MODEL.bayrakDirekleri[1][1]]; // (14,5; 19,2)
const h17 = WMF.betonEn / 2;
const xW17 = BAYRAK_DIREGI[0] - h17; // 13,875
const xE17 = BAYRAK_DIREGI[0] + h17; // 15,125
const zDuvar17 = MODEL.tasDuvarKapaliIcZ; // 17,5: taş duvarın iç yüzü
const zIc17 = zDuvar17 - WMF.betonEn; // 16,25: duvar boyunca giden kolun iç kenarı
const cukur17: N2 = [13.0, zDuvar17 - 0.35];
const xUc17 = MODEL.kapiAyagiDoguX1; // 12,6: kapının taş ayağı (kol orada biter)
// Yolun toplamı 6,25 m (minyatür norm pist): duvara çıkan kol + duvar boyunca kol (ortalarından).
const bas17: N2 = [BAYRAK_DIREGI[0], zDuvar17 - h17 - (WMF.minyaturBoy - (BAYRAK_DIREGI[0] - cukur17[0]))];
const zArka17 = bas17[1] - DENEME.baslangicPayi;
const pah17 = DENEME.bayrakPah;
const bd = MODEL.bayrakDirekEn / 2;
// Dönen kol (sabit hâli): göbeği dönüşün ortasında; kol batıya, duvara çıkan kolun batı yanını kapatır.
export const KOL17_GOBEK: N2 = [BAYRAK_DIREGI[0], zIc17 + 0.35];
export const KOL17: Dikdortgen = { x0: KOL17_GOBEK[0] - DENEME.kol17Boy, x1: KOL17_GOBEK[0], z0: KOL17_GOBEK[1] - DENEME.kolKalinlik / 2, z1: KOL17_GOBEK[1] + DENEME.kolKalinlik / 2 };
const sek17: N2 = [14.85, 32.025 - 14.85];
const c17 = { x0: 11.5, x1: 16.6, z0: 11.0, z1: 19.8 };

const bayrakDiregi: OrnekDelik = {
  no: 17,
  zorluk: 'maket.zorluk.orta',
  eksen: 'z',
  sabitHareketli: true,
  // Duvar yanı kenarsız (taş duvarın kendisi); dış köşede eğik kenar; kolun ucu kapının taş ayağında.
  bordurler: [{ y: 0, noktalar: [[xUc17, MODEL.kapiAyagiZ1 - 1.1], [xUc17, zIc17], [xW17, zIc17], [xW17, zArka17], [xE17, zArka17], [xE17, zDuvar17 - pah17], [xE17 - pah17, zDuvar17]] }],
  dis: [[xUc17, zDuvar17], [xUc17, zIc17], [xW17, zIc17], [xW17, zArka17], [xE17, zArka17], [xE17, zDuvar17 - pah17], [xE17 - pah17, zDuvar17], [xUc17, zDuvar17]],
  baslangic: [bas17[0], 0, bas17[1]],
  cukur: [cukur17[0], 0, cukur17[1]],
  cerceve: c17,
  alanlar: [
    { renk: '#BDB09A', x0: c17.x0, x1: c17.x1, z0: c17.z0, z1: zDuvar17 },
    { renk: '#D8C9A8', x0: c17.x0, x1: c17.x1, z0: MODEL.tasDuvarKapaliDisZ, z1: c17.z1 }, // duvarın dışı
  ],
  cizgiler: [],
  kutular: [
    { tur: 'tas', x0: c17.x0, x1: c17.x1, z0: zDuvar17, z1: MODEL.tasDuvarKapaliDisZ },
    { tur: 'kapiAyak', x0: MODEL.kapiAyagiDoguX0, x1: MODEL.kapiAyagiDoguX1, z0: 17.2, z1: MODEL.kapiAyagiZ1 },
    { tur: 'bayrakDirek', x0: BAYRAK_DIREGI[0] - bd, x1: BAYRAK_DIREGI[0] + bd, z0: BAYRAK_DIREGI[1] - 0.06, z1: BAYRAK_DIREGI[1] + 0.06 },
    { tur: 'kol', ...KOL17 },
  ],
  vurguKenar: [
    [xE17, zDuvar17 - pah17],
    [xE17 - pah17, zDuvar17],
  ],
  yollar: [[bas17, sek17, cukur17]],
  olculer: [
    { a: [xW17, zArka17], b: [xE17, zArka17], kaydir: -0.4, deger: WMF.betonEn, kaynak: 'wmf' },
    { a: [xW17, bas17[1]], b: [xW17, zIc17], kaydir: -0.35, deger: zIc17 - bas17[1], kaynak: 'deneme' },
    { a: [KOL17.x0, KOL17.z0], b: [KOL17.x1, KOL17.z0], kaydir: -0.3, deger: DENEME.kol17Boy, kaynak: 'deneme' },
    { a: [BAYRAK_DIREGI[0], MODEL.tasDuvarKapaliDisZ], b: [BAYRAK_DIREGI[0], BAYRAK_DIREGI[1]], kaydir: 0.3, deger: BAYRAK_DIREGI[1] - MODEL.tasDuvarKapaliDisZ, kaynak: 'model' },
  ],
  etiketler: [
    { n: [BAYRAK_DIREGI[0] + 0.2, BAYRAK_DIREGI[1] + 0.35], metin: 'maket.sema.bayrakDiregi', hiza: 'orta' },
    { n: [KOL17.x0 - 0.1, KOL17_GOBEK[1] - 0.25], metin: 'maket.sema.donenKol', hiza: 'sag' },
    { n: [15.9, 17.85], metin: 'maket.sema.tasDuvar', hiza: 'orta' },
    { n: [12.3, 18.6], metin: 'maket.sema.kompleksKapisi', hiza: 'orta' },
    { n: [xE17 + 0.1, zDuvar17 - 0.45], metin: 'maket.sema.sektirme', hiza: 'sag' },
    { n: [15.9, 19.5], metin: 'maket.sema.duvarinDisi', hiza: 'orta' },
    { n: [12.9, 13.0], metin: 'maket.sema.toprak', hiza: 'orta' },
  ],
  // Atış anı: ilk vuruş; nişan kolun doğusundan eğik kenara
  atis: { top: [bas17[0], 0, bas17[1]], yon: birim(bas17, sek17), boy: 1.3 },
};

// ---------- 18 · Final: orta yuvarlak. Pist yuvarlağın çizgisinden orta noktaya; ortada dönen kol, önde kayan blok (sabit) ----------
// Tur orta yuvarlakta başlar ve biter (Kemal, 16 Kasım 2026). Başlangıç yuvarlağın çizgisinin kapalı tribün yanında orta
// çizgiyi kestiği yer; delik orta noktanın kendisi (5'teki penaltı noktası gibi). Pistin eni ve engellerin yeri DENEME.
const h18 = DENEME.finalEn / 2;
const x18a = ORTA[0] - h18;
const x18b = ORTA[0] + h18;
const bas18: N2 = [ORTA[0], ORTA[1] + R]; // (45, -19,85)
const z18a = bas18[1] + DENEME.baslangicPayi;
const z18b = ORTA[1] - DENEME.delikPayi;
const zKol18 = bas18[1] - DENEME.kol18Uzaklik;
export const KOL18: Dikdortgen = { x0: ORTA[0] - DENEME.kol18Boy / 2, x1: ORTA[0] + DENEME.kol18Boy / 2, z0: zKol18 - DENEME.kolKalinlik / 2, z1: zKol18 + DENEME.kolKalinlik / 2 };
const zBlok18 = ORTA[1] + DENEME.blok18Uzaklik;
export const BLOK18: Dikdortgen = { x0: ORTA[0] - DENEME.blok18En / 2, x1: ORTA[0] + DENEME.blok18En / 2, z0: zBlok18 - DENEME.blok18Derinlik / 2, z1: zBlok18 + DENEME.blok18Derinlik / 2 };
const ara18a: N2 = [KOL18.x1 + 0.13, zKol18];
const ara18b: N2 = [45.75, -28.0];
const c18 = { x0: 41.7, x1: 48.3, z0: -30.0, z1: -18.9 };

const final: OrnekDelik = {
  no: 18,
  zorluk: 'maket.zorluk.zor',
  eksen: '-z',
  sabitHareketli: true,
  bordurler: [{ y: yCim, noktalar: [[x18a, z18a], [x18b, z18a], [x18b, z18b], [x18a, z18b], [x18a, z18a]] }],
  baslangic: [bas18[0], yCizgi, bas18[1]],
  cukur: [ORTA[0], MODEL.noktaUstu, ORTA[1]],
  cerceve: c18,
  noktalar: [{ n: ORTA, r: MODEL.penaltiNoktasiCap / 2 }],
  cizgiler: [
    { a: [ORTA[0], c18.z0], b: [ORTA[0], c18.z1], tur: 'saha' }, // orta çizgi
    ...parcala(yay(R, Math.PI - 0.42, Math.PI + 0.42, 24)), // orta yuvarlak
  ],
  kutular: [
    { tur: 'kol', ...KOL18 },
    { tur: 'blok', ...BLOK18 },
  ],
  yollar: [[bas18, ara18a, ara18b, ORTA]],
  olculer: [
    { a: [x18a, z18b], b: [x18b, z18b], kaydir: -0.35, deger: DENEME.finalEn, kaynak: 'deneme' },
    { a: [x18b, bas18[1]], b: [x18b, ORTA[1]], kaydir: 0.55, deger: R, kaynak: 'ifab' },
    { a: [KOL18.x0, zKol18], b: [KOL18.x1, zKol18], kaydir: -0.4, deger: DENEME.kol18Boy, kaynak: 'deneme' },
  ],
  etiketler: [
    { n: [ORTA[0], zKol18 + 0.25], metin: 'maket.sema.donenKol', hiza: 'orta' },
    { n: [ORTA[0], BLOK18.z1 + 0.25], metin: 'maket.sema.kayanBlok', hiza: 'orta' },
    { n: [ORTA[0] - 0.2, ORTA[1] - 0.6], metin: 'maket.sema.ortaNokta', hiza: 'orta' },
    { n: [ORTA[0] + 2.2, bas18[1] + 0.25], metin: 'maket.sema.ortaYuvarlak', hiza: 'orta' },
    { n: [ORTA[0] - 0.35, -21.3], metin: 'maket.sema.ortaCizgi', hiza: 'sag' },
    { n: [ORTA[0] + 2.0, (zKol18 + bas18[1]) / 2], metin: 'maket.sema.birinciBolum', hiza: 'orta' },
    { n: [ORTA[0] + 2.0, (zKol18 + ORTA[1]) / 2], metin: 'maket.sema.ikinciBolum', hiza: 'orta' },
  ],
  // Atış anı: ilk vuruş; nişan kolun yanındaki boşluğa
  atis: { top: [bas18[0], yCizgi, bas18[1]], yon: birim(bas18, ara18a), boy: 1.3 },
};

// Tur sırasıyla. 18 deliğin hepsi yeni dille (29 Kasım 2026: adım 4 ve 5).
const KOSELI_DELIKLER: OrnekDelik[] = [
  ortaYuvarlak,
  kenarCizgisi,
  kale,
  koseDeligi,
  penalti,
  tribunOnu,
  tribun,
  kopru,
  koridor,
  kulupBinasi,
  isikDiregi,
  tunel,
  soyunma,
  dus,
  kapiDeligi,
  kapaliTribun,
  bayrakDiregi,
  final,
];
// Yumuşak köşeler (Kemal, 22 Aralık 2026: "kırmızı sınırlı bütün köşeler yumuşak geçişli olsun"; kural src/sahne/yumusak.ts). Yukarıdaki
// planlar köşeli yazılır; kiremit kenarın her köşesi burada, tek yerde yaya döner. Oyun, fizik, şema ve küçük plan aynı çizgiyi okur.
// Taş duvar, tribün, bina gibi yerin kendi köşeleri değişmez. Bir delikte yay oyunu belirgin değiştirirse boyu burada kısalır (m):
// 3, 4, 9, 11 ve 17'de kuralın boyu (en çok 45 cm) deliği belirgin kolaylaştırıyor ya da zorlaştırıyordu; bunlar eski zorluğa en yakın kalan
// boylar (ölçüm: tasarım belgesi 4.4). egik: 60 dereceden az dönen köşe (eğik sektirme kenarının uçları). Par değişmedi. DENEME.
const KOSE_YAYI: Record<number, { dik: number; egik: number }> = {
  3: { dik: 0.2, egik: 0.2 },
  4: { dik: 0.3, egik: 0.05 },
  9: { dik: 0.3, egik: 0.3 },
  11: { dik: 0.2, egik: 0.2 },
  17: { dik: 0.3, egik: 0.05 },
};
function yumusakKoseli(d: OrnekDelik): OrnekDelik {
  const kose: YayliKose[] = [];
  const bordurler = d.bordurler.map((b) => {
    const boy = KOSE_YAYI[d.no];
    const s = cizgiyiYumusat(b.noktalar, boy && ((donus) => (donus < Math.PI / 3 ? boy.egik : boy.dik)));
    kose.push(...s.koseler);
    return { ...b, noktalar: s.n };
  });
  if (!kose.length) return d;
  const bul = (p: N2) => kose.find((q) => Math.hypot(q.k[0] - p[0], q.k[1] - p[1]) < 1e-6);
  // Dış çizgi (yerleşim şeması): aynı köşeler aynı yayla.
  const dis = d.dis?.flatMap((p, i, n): N2[] => {
    const q = bul(p);
    const once = n[i - 1] ?? n[n.length - 1];
    if (!q) return [p];
    return Math.hypot(q.yay[0][0] - once[0], q.yay[0][1] - once[1]) < Math.hypot(q.yay[q.yay.length - 1][0] - once[0], q.yay[q.yay.length - 1][1] - once[1]) ? q.yay : [...q.yay].reverse();
  });
  // Öne çıkan kenar: yayların arasında kalan düz parça.
  const uc = (p: N2, o: N2): N2 => {
    const y = bul(p)?.yay;
    if (!y) return p;
    const [a, b] = [y[0], y[y.length - 1]];
    return Math.hypot(a[0] - o[0], a[1] - o[1]) < Math.hypot(b[0] - o[0], b[1] - o[1]) ? a : b;
  };
  const vurguKenar: [N2, N2] | undefined = d.vurguKenar && [uc(d.vurguKenar[0], d.vurguKenar[1]), uc(d.vurguKenar[1], d.vurguKenar[0])];
  return { ...d, bordurler, ...(dis && { dis }), ...(vurguKenar && { vurguKenar }) };
}

export const ORNEK_DELIKLER: OrnekDelik[] = KOSELI_DELIKLER.map(yumusakKoseli);
export const KALAN_DELIK_SAYISI = 18 - ORNEK_DELIKLER.length;
export const ornekDelik = (no: number): OrnekDelik => ORNEK_DELIKLER.find((d) => d.no === no) ?? kale;
