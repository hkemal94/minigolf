import { Suspense, createContext, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  BackSide,
  Box3,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  ConeGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  FogExp2,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  TextureLoader,
  type Material,
} from 'three';
import { meshoptBagla } from '../sahne/meshopt';
import { m, type MetinAnahtari } from '../metinler';
import { renk } from '../sahne/renkler';
import { GORUNUS } from '../oyun/ayarlar';
import { dokuDosyalari, dokulariHazirla, dokuluMalzeme, dunyaYerlesimi, modelDokusu, modelMalzemesi, modelYerlesimi, type DokuAdi, type Dokular } from '../oyun/dokular';
import VERI from './merkezVerisi.json' with { type: 'json' };
import '../fener/fener.css';

// ?merkezOnizleme=1 · Merkez turu Adım 0: meydanın ve çevresinin 3B önizlemesi (öneri; Kemal görecek). Delik yok, top yok; turlar ana ekranda
// açılmaz. Oyunun kendi ekranlarına bağlı değil, ayrı yüklenir (Fener'in ?fenerOnizleme=1'i gibi).
// Yer, yollar, yapılar ve ağaçlar KKM tek haritasından (scripts/merkez-veri.py → merkezVerisi.json; KKM verisi de taslak). Modeller KKM'nin
// (public/modeller/merkez/, değiştirilmeden kopyalandı; docs/lisanslar.md). Sahne ölçüsü metre: x doğu, z güney, y yukarı; başlangıç meydanın
// ortası, yükseklik meydanın ortasına göre.

// ---------- DENEME: Kemal'in cevabı bekleniyor (tasarım belgesi 7. bölüm, Merkez sorusu 1) ----------
// Uzak manzara: planın önerisi (a) karakol ve cami görünür; Dondurmacı Kızlar (≈ 4,8 km) ve Çiftlik'in hayvanları (≈ 2 km) görünmez.
// Cevap (c) "yalnız karakol" gelirse cami: false. (b) gelirse Dondurmacı Kızlar ve hayvanlar için ayrı çizim gerekir (bu önizlemede yok).
const UZAK_MANZARA = { karakol: true, cami: true } as const; // DENEME

// Çeşme ve çınarın yeri (öneri; künyede "meydanda eski taş çeşme ve yaşlı bir çınar", yeri yok). Planın krokisindeki yer: çeşme meydanın
// ortasında, çınar kuzeydoğusunda ≈ 22 m. KKM haritasında çınar meydanın tam ortasında (duzada-agaclar.bin); çeşme haritada yok.
// 'harita' seçilirse çınar KKM'deki yerine geçer, çeşme onun güneybatısına kayar. DENEME.
const CINAR_YERI: 'plan' | 'harita' = 'plan'; // DENEME
const CESME = CINAR_YERI === 'plan' ? { x: 0, z: 0 } : { x: -9, z: 9 };
const CINAR = CINAR_YERI === 'plan' ? { x: 16, z: -16, olcek: 1.15 } : (() => {
  const a = VERI.agaclar.find((t) => t.grup === 'meydan' && t.tur === 'cinar')!;
  return { x: a.x, z: a.z, olcek: a.olcek };
})();

const MODEL_KOK = `${import.meta.env.BASE_URL}modeller/merkez/`;
const TABANA_UYAR = new Set(['ev', 'dukkanli', 'ciftlik', 'yazlik', 'depo']);
const sinirla = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

type Yapi = (typeof VERI.yapilar)[number] & { rol?: string };
const YAPILAR = (VERI.yapilar as Yapi[]).filter((y) => !(y.rol && !UZAK_MANZARA[y.rol as keyof typeof UZAK_MANZARA]));
const AGACLAR = VERI.agaclar.filter((a) => !(a.grup === 'meydan' && a.tur === 'cinar'));

// ---------- Zemin: KKM'nin 10 m'lik ızgarası; her kare iki üçgen (çizilen yüzeyle aynı yükseklik) ----------
const Z = VERI.zemin;
function zeminY(x: number, z: number): number {
  const fi = (x - Z.x0) / Z.hucre;
  const fj = (z - Z.z0) / Z.hucre;
  const i = sinirla(Math.floor(fi), 0, Z.nx - 2);
  const j = sinirla(Math.floor(fj), 0, Z.nz - 2);
  const u = sinirla(fi - i, 0, 1);
  const w = sinirla(fj - j, 0, 1);
  const h = (a: number, b: number) => Z.h[(j + b) * Z.nx + i + a];
  if (u >= w) return h(0, 0) + u * (h(1, 0) - h(0, 0)) + w * (h(1, 1) - h(1, 0));
  return h(0, 0) + w * (h(0, 1) - h(0, 0)) + u * (h(1, 1) - h(0, 1));
}

// ---------- Dokular (Stadyum ve Fener'le aynı kaynak: src/oyun/dokular.ts; docs/lisanslar.md) ----------
const MERKEZ_DOKULARI: DokuAdi[] = ['cim', 'toprak', 'beton', 'tas', 'ahsap'];
const DokuBaglami = createContext<Dokular | null>(null);
const useDokular = () => useContext(DokuBaglami)!;
function DokuluSahne({ children }: { children: ReactNode }) {
  const gl = useThree((s) => s.gl);
  const yuklenen = useLoader(TextureLoader, dokuDosyalari(MERKEZ_DOKULARI));
  const dokular = useMemo(() => dokulariHazirla(yuklenen, gl, MERKEZ_DOKULARI), [yuklenen, gl]);
  return <DokuBaglami.Provider value={dokular}>{children}</DokuBaglami.Provider>;
}

// İlkbahar: bahçe ve boş arsalar taze yeşil (çim dokusu, sararmış değil). Renkler DENEME (yalnız görünüş).
const ZEMIN_RENGI = '#7E8F4E';
const MEYDAN_RENGI = '#C9BDA6';
const BORDUR_RENGI = '#A89C88';
const YOL_RENGI: Record<string, { doku: DokuAdi; renk: string }> = {
  asfalt: { doku: 'beton', renk: '#8E8A84' },
  'taş': { doku: 'tas', renk: '#B5A88F' },
  toprak: { doku: 'toprak', renk: '#A68B66' },
};

function Zemin() {
  const dokular = useDokular();
  const geo = useMemo(() => {
    const konum: number[] = [];
    const renkler: number[] = [];
    const p = (i: number, j: number) => [Z.x0 + i * Z.hucre, Z.h[j * Z.nx + i], Z.z0 + j * Z.hucre] as const;
    for (let j = 0; j < Z.nz - 1; j++) {
      for (let i = 0; i < Z.nx - 1; i++) {
        const a = p(i, j);
        const b = p(i + 1, j);
        const c = p(i + 1, j + 1);
        const d = p(i, j + 1);
        // Köşegen a–c (zeminY ile aynı bölme). Üçgenler yukarı baksın: a, c, b ve a, d, c.
        for (const t of [a, c, b, a, d, c]) konum.push(t[0], t[1], t[2]);
        const s = Math.sin((i * 131 + j * 71) * 12.9898) * 43758.5453;
        const k = 1 + ((s - Math.floor(s)) - 0.5) * 0.1;
        for (let n = 0; n < 6; n++) renkler.push(k, k, k);
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(konum, 3));
    g.setAttribute('color', new Float32BufferAttribute(renkler, 3));
    const sonuc = dunyaYerlesimi(g, null, GORUNUS.dokuBoyu.cim * 2);
    sonuc.computeVertexNormals();
    return sonuc;
  }, []);
  const malzeme = useMemo(() => {
    const mz = dokuluMalzeme(dokular, 'cim', new Color(ZEMIN_RENGI), 1);
    mz.vertexColors = true;
    return mz;
  }, [dokular]);
  return <mesh geometry={geo} material={malzeme} receiveShadow />;
}

// Zemine yatırılmış şerit (yol, bordür). Noktalar 2 m'de bir örneklenir.
function seritGeometrisi(yol: number[][], genislik: number, yukari: number, boy: number): BufferGeometry {
  const noktalar: [number, number][] = [];
  for (let i = 0; i < yol.length - 1; i++) {
    const [ax, az] = yol[i];
    const [bx, bz] = yol[i + 1];
    const n = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / 2));
    for (let k = 0; k < n; k++) noktalar.push([ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n]);
  }
  noktalar.push([yol[yol.length - 1][0], yol[yol.length - 1][1]]);
  const konum: number[] = [];
  const k = (x: number, z: number) => [x, zeminY(x, z) + yukari, z];
  for (let i = 0; i < noktalar.length - 1; i++) {
    const [ax, az] = noktalar[i];
    const [bx, bz] = noktalar[i + 1];
    // Uçlarda dikme komşu parçaların ortalaması (dönemeçte şerit kopmasın).
    const yon = (p: number) => {
      const [px, pz] = noktalar[Math.max(0, p - 1)];
      const [qx, qz] = noktalar[Math.min(noktalar.length - 1, p + 1)];
      const u = Math.hypot(qx - px, qz - pz) || 1;
      return [(-(qz - pz) / u) * (genislik / 2), ((qx - px) / u) * (genislik / 2)];
    };
    const [aox, aoz] = yon(i);
    const [box, boz] = yon(i + 1);
    const a1 = k(ax + aox, az + aoz);
    const a2 = k(ax - aox, az - aoz);
    const b1 = k(bx + box, bz + boz);
    const b2 = k(bx - box, bz - boz);
    konum.push(...a1, ...b1, ...a2, ...b1, ...b2, ...a2);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(konum, 3));
  const sonuc = dunyaYerlesimi(g, null, boy);
  sonuc.computeVertexNormals();
  return sonuc;
}
function ortukMalzeme(mz: MeshStandardMaterial, kat: number): MeshStandardMaterial {
  mz.side = DoubleSide;
  mz.polygonOffset = true;
  mz.polygonOffsetFactor = -2 * kat;
  mz.polygonOffsetUnits = -4 * kat;
  return mz;
}

function Yollar() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    return VERI.yollar.map((y) => {
      const t = YOL_RENGI[y.tur] ?? YOL_RENGI['taş'];
      return { geo: seritGeometrisi(y.nokta, y.genislik, 0.12, GORUNUS.dokuBoyu[t.doku]), tur: y.tur };
    });
  }, []);
  const malzemeler = useMemo(() => {
    const s: Record<string, MeshStandardMaterial> = {};
    for (const [tur, t] of Object.entries(YOL_RENGI)) s[tur] = ortukMalzeme(dokuluMalzeme(dokular, t.doku, new Color(t.renk), 0.95), 1);
    return s;
  }, [dokular]);
  return (
    <group>
      {parcalar.map((p, i) => (
        <mesh key={i} geometry={p.geo} material={malzemeler[p.tur] ?? malzemeler['taş']} receiveShadow />
      ))}
    </group>
  );
}

// Meydan: haritadaki kare (≈ 60 × 60 m), taş döşeme, kenarında bordür. Zemine yatırılır (meydan hafif eğimli; haritadaki gibi).
function Meydan() {
  const dokular = useDokular();
  const { yuzey, bordur } = useMemo(() => {
    const [a, b, c, d] = VERI.meydan;
    const n = 40;
    const konum: number[] = [];
    const nokta = (s: number, t: number) => {
      const x = (a[0] * (1 - s) + b[0] * s) * (1 - t) + (d[0] * (1 - s) + c[0] * s) * t;
      const z = (a[1] * (1 - s) + b[1] * s) * (1 - t) + (d[1] * (1 - s) + c[1] * s) * t;
      return [x, zeminY(x, z) + 0.18, z];
    };
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const p00 = nokta(i / n, j / n);
        const p10 = nokta((i + 1) / n, j / n);
        const p01 = nokta(i / n, (j + 1) / n);
        const p11 = nokta((i + 1) / n, (j + 1) / n);
        konum.push(...p00, ...p01, ...p10, ...p10, ...p01, ...p11);
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(konum, 3));
    const yuzey = dunyaYerlesimi(g, null, GORUNUS.dokuBoyu.tas * 1.4);
    yuzey.computeVertexNormals();
    const bordur = seritGeometrisi([...VERI.meydan, VERI.meydan[0]], 0.6, 0.24, GORUNUS.dokuBoyu.tas);
    return { yuzey, bordur };
  }, []);
  const mY = useMemo(() => ortukMalzeme(dokuluMalzeme(dokular, 'tas', new Color(MEYDAN_RENGI), 0.95), 2), [dokular]);
  const mB = useMemo(() => ortukMalzeme(dokuluMalzeme(dokular, 'tas', new Color(BORDUR_RENGI), 0.95), 3), [dokular]);
  return (
    <group>
      <mesh geometry={yuzey} material={mY} receiveShadow />
      <mesh geometry={bordur} material={mB} receiveShadow />
    </group>
  );
}

// ---------- Modeller: aynı modelin bütün kopyaları tek çizimde (InstancedMesh; telefon için) ----------
type Kopya = Matrix4;
// Modeller sıkıştırılmış (KHR_mesh_quantization: konum tam sayı, ölçeği parçanın matrisinde). Parça modelin eksenine taşınmadan önce
// bütün değerler ondalık sayıya çevrilir (yoksa taşınan konum tam sayıya sığmaz).
function duzSayili(geo: BufferGeometry): BufferGeometry {
  const g = new BufferGeometry();
  for (const [ad, a] of Object.entries(geo.attributes)) {
    const dizi = new Float32Array(a.count * a.itemSize);
    for (let i = 0; i < a.count; i++) for (let k = 0; k < a.itemSize; k++) dizi[i * a.itemSize + k] = a.getComponent(i, k);
    g.setAttribute(ad, new Float32BufferAttribute(dizi, a.itemSize));
  }
  if (geo.index) g.setIndex(geo.index.clone());
  return g;
}
// Modelin aynı malzemeli parçaları tek geometride birleşir (telefon için: çizim sayısı azalır). Birleşmeyen parça ayrı kalır.
function modelParcalari(gltf: GLTF, dokular: Dokular) {
  const sahne = gltf.scene;
  sahne.updateMatrixWorld(true);
  const malzemeye = new Map<Material, BufferGeometry[]>();
  sahne.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    const asil = o.material as Material;
    const dokulu = modelMalzemesi(dokular, asil);
    const doku = modelDokusu(asil.name);
    // Doku yerleşimi (UV) modelin kendi ekseninde (dokular.ts); geometri parçanın matrisiyle modelin eksenine taşınır.
    const geo = duzSayili(dokulu && doku ? modelYerlesimi(o, GORUNUS.dokuBoyu[doku]) : o.geometry).applyMatrix4(o.matrixWorld);
    const mz = dokulu ?? asil;
    malzemeye.set(mz, [...(malzemeye.get(mz) ?? []), geo.index ? geo.toNonIndexed() : geo]);
  });
  const parcalar: { geo: BufferGeometry; malzeme: Material }[] = [];
  for (const [malzeme, liste] of malzemeye) {
    const birlesik = liste.length > 1 ? mergeGeometries(liste, false) : liste[0];
    if (birlesik) parcalar.push({ geo: birlesik, malzeme });
    else for (const geo of liste) parcalar.push({ geo, malzeme });
  }
  const kutu = new Box3().setFromObject(sahne);
  return { parcalar, cx: (kutu.min.x + kutu.max.x) / 2, cz: (kutu.min.z + kutu.max.z) / 2, w: Math.max(0.5, kutu.max.x - kutu.min.x), d: Math.max(0.5, kutu.max.z - kutu.min.z) };
}
function KopyaCizimi({ dosya, kopyalar, golge = true }: { dosya: string; kopyalar: (olcu: { cx: number; cz: number; w: number; d: number }) => Kopya[]; golge?: boolean }) {
  const gltf = useLoader(GLTFLoader, MODEL_KOK + dosya, meshoptBagla);
  const dokular = useDokular();
  const ciz = useMemo(() => {
    const mp = modelParcalari(gltf, dokular);
    const k = kopyalar(mp);
    return mp.parcalar.map((p) => {
      const im = new InstancedMesh(p.geo, p.malzeme, k.length);
      k.forEach((km, i) => im.setMatrixAt(i, km));
      im.instanceMatrix.needsUpdate = true;
      im.computeBoundingSphere();
      im.castShadow = golge;
      im.receiveShadow = true;
      return im;
    });
  }, [gltf, dokular, kopyalar, golge]);
  useEffect(() => () => ciz.forEach((im) => im.dispose()), [ciz]);
  return (
    <group>
      {ciz.map((im, i) => (
        <primitive key={i} object={im} />
      ))}
    </group>
  );
}

// KKM'deki gibi (tek harita, yapiKatmani.ts → modelMatrisi): modelin +X'i ex yönüne, ön (+Z) yola; evler tabana uydurulur, özel yapı kendi
// ölçüsünde (taban çok farklı değilse uydurulur).
function yapiMatrisi(y: Yapi, o: { cx: number; cz: number; w: number; d: number }): Matrix4 {
  let sx = 1;
  let sy = 1;
  let sz = 1;
  if (TABANA_UYAR.has(y.tur)) {
    sx = sinirla(y.en / o.w, 0.6, 1.8);
    sz = sinirla(y.boy / o.d, 0.6, 1.8);
    sy = sinirla(Math.sqrt(sx * sz), 0.7, 1.5);
  } else {
    const ox = y.en / o.w;
    const oz = y.boy / o.d;
    if (ox > 0.75 && ox < 1.35 && oz > 0.75 && oz < 1.35) {
      sx = ox;
      sz = oz;
      sy = Math.sqrt(ox * oz);
    }
  }
  const [ex, ez] = y.ex;
  const donus = new Matrix4().set(ex, 0, -ez, 0, 0, 1, 0, 0, ez, 0, ex, 0, 0, 0, 0, 1);
  return new Matrix4()
    .makeTranslation(y.x, y.kot, y.z)
    .multiply(donus)
    .multiply(new Matrix4().makeScale(sx, sy, sz))
    .multiply(new Matrix4().makeTranslation(-o.cx, 0, -o.cz));
}

// Telefon yükü (DENEME): KKM modeli yalnız yakında; uzakta ev basit gövde ve çatıyla (pusun içinde). Adlı kamu yapıları (okul, postane, cami)
// her uzaklıkta kendi modeliyle. Gölgeyi yalnız yakındaki yapılar düşürür.
const MODEL_SINIRI = 130;
const GOLGE_SINIRI = 70;
const yakinMi = (y: Yapi) => y.uzak < MODEL_SINIRI || !TABANA_UYAR.has(y.tur);
function Yapilar() {
  const gruplar = useMemo(() => {
    const g = new Map<string, { dosya: string; golge: boolean; liste: Yapi[] }>();
    for (const y of YAPILAR.filter(yakinMi)) {
      const golge = y.uzak < GOLGE_SINIRI || !TABANA_UYAR.has(y.tur);
      const a = `${y.dosya}|${golge}`;
      if (!g.has(a)) g.set(a, { dosya: y.dosya, golge, liste: [] });
      g.get(a)!.liste.push(y);
    }
    return [...g.entries()].map(([anahtar, k]) => ({ anahtar, dosya: k.dosya, golge: k.golge, kopyalar: (o: { cx: number; cz: number; w: number; d: number }) => k.liste.map((y) => yapiMatrisi(y, o)) }));
  }, []);
  return (
    <group>
      {gruplar.map((g) => (
        <Suspense key={g.anahtar} fallback={null}>
          <KopyaCizimi dosya={g.dosya} kopyalar={g.kopyalar} golge={g.golge} />
        </Suspense>
      ))}
      <Kaideler />
      <UzakEvler />
    </group>
  );
}

// Uzaktaki evler: gövde ve dört yana eğik çatı (kiremit); taş evler taş renginde, badanalılar açık. Yükseklik modelin türünden (kaba).
const UZAK_KAT = (dosya: string) => (dosya.includes('uc-katli') ? 9 : /tek-katli|dam|balikci/.test(dosya) ? 3.6 : 6.4);
function UzakEvler() {
  const dokular = useDokular();
  const { govde, cati } = useMemo(() => {
    const liste = YAPILAR.filter((y) => !yakinMi(y));
    const kutu = dunyaYerlesimi(new BoxGeometry(1, 1, 1), null, GORUNUS.dokuBoyu.beton);
    kutu.computeVertexNormals();
    const piramit = new ConeGeometry(Math.SQRT1_2, 1, 4, 1);
    piramit.rotateY(Math.PI / 4);
    const tas = (d: string) => d.includes('tas');
    const govdeM = dokuluMalzeme(dokular, 'beton', new Color('#E6DED0'), 0.95);
    const catiM = new MeshStandardMaterial({ color: '#B65E40', roughness: 0.9, flatShading: true });
    const govde = new InstancedMesh(kutu, govdeM, liste.length);
    const cati = new InstancedMesh(piramit, catiM, liste.length);
    const c = new Color();
    liste.forEach((y, i) => {
      const h = UZAK_KAT(y.dosya);
      const [ex, ez] = y.ex;
      const donus = new Matrix4().set(ex, 0, -ez, 0, 0, 1, 0, 0, ez, 0, ex, 0, 0, 0, 0, 1);
      const en = y.en * 0.8;
      const boy = y.boy * 0.75;
      govde.setMatrixAt(i, new Matrix4().makeTranslation(y.x, y.kot + h / 2, y.z).multiply(donus).multiply(new Matrix4().makeScale(en, h, boy)));
      govde.setColorAt(i, c.set(tas(y.dosya) ? '#B9A88E' : '#FFFFFF'));
      cati.setMatrixAt(i, new Matrix4().makeTranslation(y.x, y.kot + h + 1, y.z).multiply(donus).multiply(new Matrix4().makeScale(en * 1.1, 2, boy * 1.1)));
    });
    for (const im of [govde, cati]) {
      im.instanceMatrix.needsUpdate = true;
      im.computeBoundingSphere();
      im.receiveShadow = true;
    }
    return { govde, cati };
  }, [dokular]);
  return (
    <group>
      <primitive object={govde} />
      <primitive object={cati} />
    </group>
  );
}

// Eğimde yapının altı: taş kaide (KKM'deki gibi; tabanın en alçak zemininden yapının kotuna).
function Kaideler() {
  const dokular = useDokular();
  const liste = useMemo(() => YAPILAR.filter((y) => y.kot - y.alt > 0.12), []);
  const { geo, malzeme, matrisler } = useMemo(() => {
    const geo = dunyaYerlesimi(new BoxGeometry(1, 1, 1), null, GORUNUS.dokuBoyu.tas * 0.5);
    geo.computeVertexNormals();
    const malzeme = dokuluMalzeme(dokular, 'tas', new Color('#9C8F7A'), 0.95);
    const matrisler = liste.map((y) => {
      const boy = y.kot - y.alt + 0.4;
      const [ex, ez] = y.ex;
      const donus = new Matrix4().set(ex, 0, -ez, 0, 0, 1, 0, 0, ez, 0, ex, 0, 0, 0, 0, 1);
      return new Matrix4().makeTranslation(y.x, y.kot - boy / 2, y.z).multiply(donus).multiply(new Matrix4().makeScale(y.en * 1.02, boy, y.boy * 1.02));
    });
    return { geo, malzeme, matrisler };
  }, [dokular, liste]);
  const im = useMemo(() => {
    const im = new InstancedMesh(geo, malzeme, matrisler.length);
    matrisler.forEach((mx, i) => im.setMatrixAt(i, mx));
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere();
    im.receiveShadow = true;
    im.castShadow = true;
    return im;
  }, [geo, malzeme, matrisler]);
  return <primitive object={im} />;
}

// Ağaçlar: KKM'nin ağaç dosyasındaki yerleri ve türleri, KKM'nin bitki modelleriyle.
function Agaclar() {
  const gruplar = useMemo(() => {
    const g = new Map<string, typeof AGACLAR>();
    for (const a of AGACLAR) g.set(a.tur, [...(g.get(a.tur) ?? []), a]);
    return [...g.entries()].map(([tur, liste]) => ({
      dosya: VERI.agacTurleri[tur as keyof typeof VERI.agacTurleri].model,
      kopyalar: (o: { cx: number; cz: number }) =>
        liste.map((a) =>
          new Matrix4()
            .makeTranslation(a.x, zeminY(a.x, a.z), a.z)
            .multiply(new Matrix4().makeRotationY((a.aci * Math.PI) / 180))
            .multiply(new Matrix4().makeScale(a.olcek, a.olcek, a.olcek))
            .multiply(new Matrix4().makeTranslation(-o.cx, 0, -o.cz)),
        ),
    }));
  }, []);
  return (
    <group>
      {gruplar.map((g) => (
        <Suspense key={g.dosya} fallback={null}>
          <KopyaCizimi dosya={g.dosya} kopyalar={g.kopyalar} />
        </Suspense>
      ))}
    </group>
  );
}

// Çeşme ve çınar (yerleri öneri).
const CESME_KOPYA = (o: { cx: number; cz: number }) => [new Matrix4().makeTranslation(CESME.x - o.cx, zeminY(CESME.x, CESME.z) + 0.18, CESME.z - o.cz)];
const CINAR_KOPYA = (o: { cx: number; cz: number }) => [
  new Matrix4()
    .makeTranslation(CINAR.x, zeminY(CINAR.x, CINAR.z) + 0.1, CINAR.z)
    .multiply(new Matrix4().makeRotationY(0.6))
    .multiply(new Matrix4().makeScale(CINAR.olcek, CINAR.olcek, CINAR.olcek))
    .multiply(new Matrix4().makeTranslation(-o.cx, 0, -o.cz)),
];
function CesmeVeCinar() {
  return (
    <group>
      <Suspense fallback={null}>
        <KopyaCizimi dosya="sokak/cesme.glb" kopyalar={CESME_KOPYA} />
      </Suspense>
      <Suspense fallback={null}>
        <KopyaCizimi dosya="bitkiler/cinar-yasli.glb" kopyalar={CINAR_KOPYA} />
      </Suspense>
    </group>
  );
}

// ---------- Etiketler ("öneri") ----------
function etiketDokusu(yazi: string): CanvasTexture {
  const tuval = document.createElement('canvas');
  const c0 = tuval.getContext('2d')!;
  c0.font = '600 44px Poppins, system-ui, sans-serif';
  tuval.width = Math.ceil(c0.measureText(yazi).width) + 56;
  tuval.height = 76;
  const c = tuval.getContext('2d')!;
  c.fillStyle = renk.lacivert;
  c.strokeStyle = renk.krem;
  c.lineWidth = 5;
  c.beginPath();
  c.roundRect(4, 4, tuval.width - 8, 68, 34);
  c.fill();
  c.stroke();
  c.fillStyle = renk.krem;
  c.font = '600 44px Poppins, system-ui, sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(yazi, tuval.width / 2, 40);
  const d = new CanvasTexture(tuval);
  d.anisotropy = 4;
  return d;
}
function Etiketler() {
  const liste = useMemo(
    () => [
      { d: etiketDokusu(m('merkez.onizleme.cesme')), p: [CESME.x, zeminY(CESME.x, CESME.z) + 4.6, CESME.z] as const },
      { d: etiketDokusu(m('merkez.onizleme.cinar')), p: [CINAR.x, zeminY(CINAR.x, CINAR.z) + 15, CINAR.z] as const },
    ],
    [],
  );
  return (
    <group>
      {liste.map((e, i) => (
        <sprite key={i} position={e.p} scale={[0.03 * (e.d.image.width / e.d.image.height), 0.03, 1]} renderOrder={40}>
          <spriteMaterial map={e.d} sizeAttenuation={false} depthTest={false} />
        </sprite>
      ))}
    </group>
  );
}

// ---------- Gök, pus ve ışık: ilkbahar sabahı ----------
// Güneş doğuda, alçakta (≈ 22°); ışığı yumuşak, hafif sıcak. Künyedeki "bahar sabahları sis" yalnız uzakta hafif pus (FogExp2).
// Değerler DENEME (yalnız görünüş).
const UFUK = new Color('#E4E6E1');
const TEPE = new Color('#8FB6D6');
const PUS_YOGUNLUGU = 0.0026;
function Gok() {
  const geo = useMemo(() => {
    const g = new SphereGeometry(1500, 32, 16);
    const p = g.getAttribute('position');
    const renkler: number[] = [];
    for (let i = 0; i < p.count; i++) {
      const t = Math.min(1, Math.max(0, p.getY(i) / 1500));
      const c = UFUK.clone().lerp(TEPE, Math.pow(t, 0.6));
      renkler.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new Float32BufferAttribute(renkler, 3));
    return g;
  }, []);
  return (
    <mesh geometry={geo} renderOrder={-1}>
      <meshBasicMaterial vertexColors side={BackSide} depthWrite={false} fog={false} />
    </mesh>
  );
}
function Isik() {
  const { scene } = useThree();
  useLayoutEffect(() => {
    scene.fog = new FogExp2(UFUK.getHex(), PUS_YOGUNLUGU);
    const isik = new DirectionalLight('#FFE9CF', 2.5);
    // Doğu-güneydoğudan, alçak.
    isik.position.set(270, 120, 70);
    isik.target.position.set(0, 0, 0);
    isik.castShadow = true;
    isik.shadow.mapSize.set(2048, 2048);
    const s = isik.shadow.camera;
    s.left = -140;
    s.right = 140;
    s.top = 140;
    s.bottom = -140;
    s.near = 50;
    s.far = 650;
    isik.shadow.bias = -0.0006;
    isik.shadow.normalBias = 0.3;
    scene.add(isik, isik.target);
    return () => {
      scene.remove(isik, isik.target);
      scene.fog = null;
    };
  }, [scene]);
  return <hemisphereLight args={['#D3E2EE', '#7C6E55', 1.15]} />;
}

// ---------- Kamera ----------
const OLCUM = new URLSearchParams(window.location.search).has('olc');
export type Gorunus = 'genel' | 'ustten' | 'meydan' | 'cesme';
const GORUNUS_SIRASI: Gorunus[] = ['genel', 'ustten', 'meydan', 'cesme'];
const yer = (x: number, z: number, h: number) => [x, zeminY(x, z) + h, z] as [number, number, number];
const GORUNUSLER: Record<Gorunus, { konum: [number, number, number]; hedef: [number, number, number] }> = {
  genel: { konum: [-120, 95, 150], hedef: [4, 0, 4] },
  ustten: { konum: [0, 200, 0.01], hedef: [0, 0, 0] },
  // Meydanın kuzeydoğusundan batı-güneybatıya: önde çeşme, uzakta caminin minaresi.
  meydan: { konum: yer(25, -12, 2), hedef: yer(-28, 16, 3) },
  cesme: { konum: yer(CESME.x - 5, CESME.z + 15, 1.6), hedef: yer(CESME.x + 3, CESME.z - 4, 3.2) },
};
function Kontrol({ gorunus, sayac }: { gorunus: Gorunus; sayac: number }) {
  const { camera, gl } = useThree();
  const kontrol = useMemo(() => {
    const k = new OrbitControls(camera, gl.domElement);
    k.enableDamping = true;
    k.dampingFactor = 0.12;
    k.maxPolarAngle = Math.PI * 0.495;
    k.minDistance = 2;
    k.maxDistance = 650;
    k.screenSpacePanning = true;
    return k;
  }, [camera, gl]);
  useLayoutEffect(() => {
    const g = GORUNUSLER[gorunus];
    camera.position.set(...g.konum);
    kontrol.target.set(...g.hedef);
    camera.lookAt(...g.hedef);
    kontrol.update();
  }, [gorunus, sayac, camera, kontrol]);
  useEffect(() => () => kontrol.dispose(), [kontrol]);
  useFrame(() => {
    kontrol.update();
    // Ölçüm (&olc): çizilen üçgen ve çizim sayısı; telefon yükünü görmek için. Ekranda bir şey değişmez.
    if (OLCUM) (window as unknown as { __bilgi: unknown }).__bilgi = { ucgen: gl.info.render.triangles, cizim: gl.info.render.calls };
  });
  return null;
}

export default function MerkezOnizleme() {
  const adres = new URLSearchParams(window.location.search);
  const ilk = adres.get('gorunus') as Gorunus | null;
  const [gorunus, setGorunus] = useState<Gorunus>(ilk && ilk in GORUNUSLER ? ilk : 'genel');
  const [sayac, setSayac] = useState(0);
  const [etiket, setEtiket] = useState(!adres.has('etiketsiz'));
  const temiz = adres.has('temiz'); // ekran görüntüsü için düğmesiz (&temiz); &gorunus=… ile görünüş
  return (
    <div className="fo-sayfa">
      <Canvas shadows dpr={[1, 2]} camera={{ fov: 50, near: 0.3, far: 3000, position: GORUNUSLER.genel.konum }} gl={{ preserveDrawingBuffer: true, antialias: true }}>
        <color attach="background" args={[UFUK.getStyle()]} />
        <Gok />
        <Isik />
        <Suspense fallback={null}>
          <DokuluSahne>
            <Zemin />
            <Yollar />
            <Meydan />
            <Yapilar />
            <Agaclar />
            <CesmeVeCinar />
          </DokuluSahne>
        </Suspense>
        {etiket && <Etiketler />}
        <Kontrol gorunus={gorunus} sayac={sayac} />
      </Canvas>
      <div className="fo-ust-kutu">
        <header className="fo-ust">
          <span className="fo-rozet">{m('merkez.onizleme.rozet')}</span>
          <strong>{m('merkez.onizleme.baslik')}</strong>
          <small>{m('merkez.onizleme.alt')}</small>
        </header>
      </div>
      {!temiz && (
        <nav className="fo-alt">
          {GORUNUS_SIRASI.map((g) => (
            <button
              key={g}
              className={g === gorunus ? 'secili' : ''}
              onClick={() => {
                setGorunus(g);
                setSayac((n) => n + 1);
              }}
            >
              {m(`merkez.onizleme.gorunus.${g}` as MetinAnahtari)}
            </button>
          ))}
          <button className={etiket ? 'secili' : ''} onClick={() => setEtiket(!etiket)}>
            {m('merkez.onizleme.etiket')}
          </button>
        </nav>
      )}
    </div>
  );
}
