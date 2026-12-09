import { Suspense, createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { meshoptBagla } from '../sahne/meshopt';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import {
  AdditiveBlending,
  BackSide,
  BufferGeometry,
  ConeGeometry,
  SphereGeometry,
  CanvasTexture,
  DoubleSide,
  TextureLoader,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DodecahedronGeometry,
  Float32BufferAttribute,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  Plane,
  Vector3,
  type Group,
  type Material,
} from 'three';
import { m, type MetinAnahtari } from '../metinler';
import { renk } from '../sahne/renkler';
import { GORUNUS } from '../oyun/ayarlar';
import { BITKI_RENGI, DENEME as GD, sahneRengi, yuvarlakNormal } from '../oyun/gorunumDenemesi';
import { dokuDosyalari, dokulariHazirla, dokuluMalzeme, dunyaYerlesimi, modelDokusu, modelMalzemesi, modelYerlesimi, type DokuAdi, type Dokular } from '../oyun/dokular';
import { DENEME, DUZLUKLER, PATIKA, SAHIL_YOLU, kiyiSekisiAlani, kiyidanUzaklik, yukseklik as araziYuksekligi, yuzey, type Yuzey } from './arazi';
// ?zemin=gecis: görünen yükseklik yumuşak (geçişli zemin denemesi); adres yoksa arazi.ts'teki yükseklik aynen.
import { gecisliAraziGeometrisi, gecisliAraziMalzemesi, gorunenYukseklik as yukseklik } from './zeminGecisi';
import { FENER_DELIKLERI, TOPLAM_PAR, type FenerDeligi } from './delikler';
import { OynaSahne, TaslakPistler, type OyunBilgisi } from './Oyna';
import { DELIK_15, TASLAK_DELIKLER, dunyaya, taslakDelik, yerele } from './deliklerTaslak';
import './fener.css';

// ?fenerOnizleme=1 · Fener turu için burun arazisinin ilk hâli (öneri; Kemal görecek). Oynanabilir delik yok: 18 deliğin yeri
// arazinin üstünde kaba çizgiyle (topun yolu) ve numarayla işaretli. Oyunun kendi ekranlarına bağlı değil, ayrı yüklenir.

const FENER_MODELI = `${import.meta.env.BASE_URL}modeller/deniz-feneri.glb`;

// Arazinin renkleri (low-poly, düz renk). Marka renkleri: deniz lacivertin açık tonu, gökyüzü krem, işaretler kiremit.
// ?palet=1|2|3: alternatif renkler (src/oyun/gorunumDenemesi.ts); yoksa bugünkü.
const ARAZI_RENGI: Record<Yuzey, string> = {
  kuruOt: sahneRengi('kuruOt', '#C8B07A'),
  toprak: sahneRengi('toprak', '#A98B63'),
  maki: sahneRengi('maki', '#66713F'),
  kaya: sahneRengi('kaya', '#8E857A'),
};
const YOL_RENGI = '#B7AE9E';
// Deniz: lacivertin açık tonu, kremle biraz açılmış.
const DENIZ_RENGI = GD.palet ? new Color(sahneRengi('deniz', '')) : new Color(renk.lacivertAcik).lerp(new Color(renk.krem), 0.1);
const PATIKA_RENGI = '#9A7C56';
const ETEK_RENGI = '#B49C7C';
const ETEK_DERINLIK = 14;
// Kameranın yerden (ya da deniz yüzeyinden) en az yüksekliği (m); DENEME.
const KAMERA_YERDEN = 1.5;

// Fenerin modeli zemini (y = 0) avlunun yüksekliğine oturur. Modelin zemin dikdörtgeni (model ölçüsü).
const MODEL_ZEMINI = { x0: -11, x1: 13, z0: -11, z1: 9 };
const zeminY = (x: number, z: number) => {
  const z1 = MODEL_ZEMINI;
  if (x >= z1.x0 && x <= z1.x1 && z >= z1.z0 && z <= z1.z1) return DENEME.fenerY;
  return yukseklik(x, z);
};

// ---------- Dokular (Stadyum'la aynı kaynak ve yükleme yolu: src/oyun/dokular.ts; docs/lisanslar.md) ----------
// Stadyum'un dokularından burada gerekenler ve burnun kuru otu ile kayası (Poly Haven, CC0).
const FENER_DOKULARI: DokuAdi[] = ['toprak', 'beton', 'tas', 'ahsap', 'kuruot', 'kaya'];
const DokuBaglami = createContext<Dokular | null>(null);
const useDokular = () => useContext(DokuBaglami)!;
function DokuluSahne({ children }: { children: ReactNode }) {
  const gl = useThree((s) => s.gl);
  const yuklenen = useLoader(TextureLoader, dokuDosyalari(FENER_DOKULARI));
  const dokular = useMemo(() => dokulariHazirla(yuklenen, gl, FENER_DOKULARI), [yuklenen, gl]);
  return <DokuBaglami.Provider value={dokular}>{children}</DokuBaglami.Provider>;
}
// Yüzey → doku ve pürüz. Maki: kuru otun dokusu, yeşil tonla.
const ARAZI_DOKUSU: Record<Yuzey, { doku: DokuAdi; puruz: number }> = {
  kuruOt: { doku: 'kuruot', puruz: 1 },
  maki: { doku: 'kuruot', puruz: 1 },
  toprak: { doku: 'toprak', puruz: 1 },
  kaya: { doku: 'kaya', puruz: 0.95 },
};

// ---------- Arazi ----------
// ?gorunum=yeni: pistlerin çevresindeki 3 m'lik kareler 1 m'lik karelere bölünür (DENEME, gorunumDenemesi.ts); uzakta bugünkü gibi 3 m.
// İnce karenin kaba komşusuna değen kenarındaki ara noktalar kaba kenarın doğrusu üstüne konur: iki bölge arasında açık (yarık) kalmaz.
// Pistlerin dünyada kapladığı dikdörtgenler (pay dahil), fenerin avlusu da.
function pistKutulari(): [number, number, number, number][] {
  const pay = GD.araziYakinPay;
  const sonuc: [number, number, number, number][] = [[-20 - pay, 20 + pay, -20 - pay, 20 + pay]];
  for (const d of TASLAK_DELIKLER) {
    if (d.icMekan) continue;
    const xs: number[] = [];
    const zs: number[] = [];
    for (const k of d.dunya.kutular) {
      for (const [lx, lz] of [[k.cx - k.kap, k.cz - k.kap], [k.cx + k.kap, k.cz - k.kap], [k.cx - k.kap, k.cz + k.kap], [k.cx + k.kap, k.cz + k.kap]]) {
        const [wx, , wz] = dunyaya(d, lx, 0, lz);
        xs.push(wx);
        zs.push(wz);
      }
    }
    sonuc.push([Math.min(...xs) - pay, Math.max(...xs) + pay, Math.min(...zs) - pay, Math.max(...zs) + pay]);
  }
  return sonuc;
}
// Arazinin yüzey yönü (pürüzsüz gölgelendirme için; köşeli değil): yükseklikten sayısal türev.
function araziNormali(x: number, z: number): [number, number, number] {
  const e = 0.5;
  const dx = (yukseklik(x + e, z) - yukseklik(x - e, z)) / (2 * e);
  const dz = (yukseklik(x, z + e) - yukseklik(x, z - e)) / (2 * e);
  const u = Math.hypot(dx, 1, dz);
  return [-dx / u, 1 / u, -dz / u];
}

function araziGeometrileri(): Record<Yuzey, BufferGeometry> {
  const D = DENEME;
  const nx = Math.round((D.xMax - D.xMin) / D.aralik);
  const nz = Math.round((D.zMax - D.zMin) / D.aralik);
  const h: number[][] = [];
  for (let i = 0; i <= nx; i++) {
    h[i] = [];
    for (let j = 0; j <= nz; j++) h[i][j] = yukseklik(D.xMin + i * D.aralik, D.zMin + j * D.aralik);
  }
  // İnce kareler (yalnız ?gorunum=yeni).
  // 7'nin kıyı sekisi her zaman 1 m'lik karelerle (9 Aralık 2026): 3 m'lik karede kıyı çizgisi pistin altına kayıyordu.
  const bol = Math.round(D.aralik / GD.araziYakinAralik);
  const kutular = GD.yeni ? pistKutulari() : kiyiSekisiAlani();
  const ince: boolean[][] = [];
  for (let i = 0; i < nx; i++) {
    ince[i] = [];
    for (let j = 0; j < nz; j++) {
      const x0 = D.xMin + i * D.aralik;
      const z0 = D.zMin + j * D.aralik;
      ince[i][j] = kutular.some(([a, b, c, d]) => x0 + D.aralik > a && x0 < b && z0 + D.aralik > c && z0 < d);
    }
  }
  const inceMi = (i: number, j: number) => i >= 0 && j >= 0 && i < nx && j < nz && ince[i][j];
  const konum = { kuruOt: [], toprak: [], maki: [], kaya: [] } as Record<Yuzey, number[]>;
  const renkler = { kuruOt: [], toprak: [], maki: [], kaya: [] } as Record<Yuzey, number[]>;
  const a = new Vector3();
  const b = new Vector3();
  const n = new Vector3();
  const ucgen = (p: [number, number, number][], tohum: number) => {
    a.set(p[1][0] - p[0][0], p[1][1] - p[0][1], p[1][2] - p[0][2]);
    b.set(p[2][0] - p[0][0], p[2][1] - p[0][1], p[2][2] - p[0][2]);
    n.crossVectors(b, a).normalize();
    if (n.y < 0) n.negate();
    const egim = Math.sqrt(Math.max(0, 1 - n.y * n.y)) / Math.max(0.05, n.y);
    const ox = (p[0][0] + p[1][0] + p[2][0]) / 3;
    const oz = (p[0][2] + p[1][2] + p[2][2]) / 3;
    const oy = (p[0][1] + p[1][1] + p[2][1]) / 3;
    const tur: Yuzey = oy < 0.6 && kiyidanUzaklik(ox, oz) < 1.5 ? 'kaya' : yuzey(ox, oz, egim);
    // Her üçgende ufak ışık farkı (dokunun üstünde; aynı doku düz tekrar görünmesin).
    const s = Math.sin(tohum * 12.9898) * 43758.5453;
    const k = 1 + ((s - Math.floor(s)) - 0.5) * 0.08;
    for (const q of p) {
      konum[tur].push(q[0], q[1], q[2]);
      renkler[tur].push(k, k, k);
    }
  };
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < nz; j++) {
      const x0 = D.xMin + i * D.aralik;
      const z0 = D.zMin + j * D.aralik;
      const x1 = x0 + D.aralik;
      const z1 = z0 + D.aralik;
      if (ince[i][j]) {
        // Kareyi bol × bol küçük kareye böl. Kaba komşuya değen kenarda yükseklik kaba kenarın doğrusundan (yarık kalmasın).
        const y = (a: number, b: number): number => {
          if ((a === 0 || a === bol) && (b === 0 || b === bol)) return h[i + a / bol][j + b / bol];
          if (a === 0 && !inceMi(i - 1, j)) return h[i][j] + ((h[i][j + 1] - h[i][j]) * b) / bol;
          if (a === bol && !inceMi(i + 1, j)) return h[i + 1][j] + ((h[i + 1][j + 1] - h[i + 1][j]) * b) / bol;
          if (b === 0 && !inceMi(i, j - 1)) return h[i][j] + ((h[i + 1][j] - h[i][j]) * a) / bol;
          if (b === bol && !inceMi(i, j + 1)) return h[i][j + 1] + ((h[i + 1][j + 1] - h[i][j + 1]) * a) / bol;
          return yukseklik(x0 + (a * D.aralik) / bol, z0 + (b * D.aralik) / bol);
        };
        const k = (a: number, b: number): [number, number, number] => [x0 + (a * D.aralik) / bol, y(a, b), z0 + (b * D.aralik) / bol];
        for (let a = 0; a < bol; a++) {
          for (let b = 0; b < bol; b++) {
            const q00 = k(a, b);
            const q10 = k(a + 1, b);
            const q01 = k(a, b + 1);
            const q11 = k(a + 1, b + 1);
            const t = (i * 1000 + j) * 16 + a * 4 + b;
            if ((a + b) % 2 === 0) {
              ucgen([q00, q01, q11], t);
              ucgen([q00, q11, q10], t + 0.5);
            } else {
              ucgen([q00, q01, q10], t);
              ucgen([q10, q01, q11], t + 0.5);
            }
          }
        }
        continue;
      }
      const p00: [number, number, number] = [x0, h[i][j], z0];
      const p10: [number, number, number] = [x1, h[i + 1][j], z0];
      const p01: [number, number, number] = [x0, h[i][j + 1], z1];
      const p11: [number, number, number] = [x1, h[i + 1][j + 1], z1];
      // Köşegen yönü sırayla değişir (düz ızgara görünmesin).
      if ((i + j) % 2 === 0) {
        ucgen([p00, p01, p11], i * 1000 + j);
        ucgen([p00, p11, p10], i * 1000 + j + 0.5);
      } else {
        ucgen([p00, p01, p10], i * 1000 + j);
        ucgen([p10, p01, p11], i * 1000 + j + 0.5);
      }
    }
  }
  const sonuc = {} as Record<Yuzey, BufferGeometry>;
  for (const tur of Object.keys(konum) as Yuzey[]) {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(konum[tur], 3));
    g.setAttribute('color', new Float32BufferAttribute(renkler[tur], 3));
    // Doku yerleşimi dünyadaki yerinden (Stadyum'daki gibi; dokular.ts).
    sonuc[tur] = dunyaYerlesimi(g, null, GORUNUS.dokuBoyu[ARAZI_DOKUSU[tur].doku]);
    if (GD.yeni) {
      // Pürüzsüz: her köşenin yönü arazinin o noktadaki eğiminden (yüzey türleri arasında da kesintisiz).
      const p = sonuc[tur].getAttribute('position');
      const n: number[] = [];
      for (let i = 0; i < p.count; i++) n.push(...araziNormali(p.getX(i), p.getZ(i)));
      sonuc[tur].setAttribute('normal', new Float32BufferAttribute(n, 3));
    } else sonuc[tur].computeVertexNormals();
  }
  return sonuc;
}


// Etek: maket bir kesit; dört kenarda arazinin altı deniz dibine kadar kapanır (masa üstü maket gibi). Işıksız düz renk.
function etekGeometrisi(): BufferGeometry {
  const D = DENEME;
  const konum: number[] = [];
  const kenar = (p: [number, number][]) => {
    for (let k = 0; k < p.length - 1; k++) {
      const [ax, az] = p[k];
      const [bx, bz] = p[k + 1];
      const ay = yukseklik(ax, az);
      const by = yukseklik(bx, bz);
      const alt = -ETEK_DERINLIK;
      konum.push(ax, ay, az, ax, alt, az, bx, by, bz, bx, by, bz, ax, alt, az, bx, alt, bz);
    }
  };
  const nx = Math.round((D.xMax - D.xMin) / D.aralik);
  const nz = Math.round((D.zMax - D.zMin) / D.aralik);
  const xs = Array.from({ length: nx + 1 }, (_, i) => D.xMin + i * D.aralik);
  const zs = Array.from({ length: nz + 1 }, (_, j) => D.zMin + j * D.aralik);
  kenar(xs.map((x) => [x, D.zMin]));
  kenar(xs.map((x) => [x, D.zMax]));
  kenar(zs.map((z) => [D.xMin, z]));
  kenar(zs.map((z) => [D.xMax, z]));
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(konum, 3));
  const sonuc = dunyaYerlesimi(g, null, GORUNUS.dokuBoyu.toprak);
  sonuc.computeVertexNormals();
  return sonuc;
}

function Pistler() {
  return <TaslakPistler dokular={useDokular()} />;
}

function Arazi() {
  // ?zemin=gecis: geçişli zemin ve yumuşak rakım (src/fener/zeminGecisi.ts); yoksa bugünkü arazi.
  return GD.zemin ? <GecisliArazi /> : <BugunkuArazi />;
}

function GecisliArazi() {
  const dokular = useDokular();
  const geo = useMemo(gecisliAraziGeometrisi, []);
  const etek = useMemo(etekGeometrisi, []);
  const malzeme = useMemo(() => gecisliAraziMalzemesi(dokular, ARAZI_RENGI), [dokular]);
  const etekM = useMemo(() => {
    const m = dokuluMalzeme(dokular, 'toprak', new Color(ETEK_RENGI), 1);
    m.side = DoubleSide;
    return m;
  }, [dokular]);
  return (
    <group>
      <mesh geometry={geo} material={malzeme} receiveShadow castShadow />
      <mesh geometry={etek} material={etekM} />
    </group>
  );
}

function BugunkuArazi() {
  const dokular = useDokular();
  const geo = useMemo(araziGeometrileri, []);
  const etek = useMemo(etekGeometrisi, []);
  const malzemeler = useMemo(() => {
    const m = {} as Record<Yuzey, MeshStandardMaterial>;
    for (const tur of Object.keys(ARAZI_DOKUSU) as Yuzey[]) {
      const t = ARAZI_DOKUSU[tur];
      m[tur] = dokuluMalzeme(dokular, t.doku, new Color(ARAZI_RENGI[tur]), t.puruz);
      m[tur].vertexColors = true;
      m[tur].flatShading = !GD.yeni; // ?gorunum=yeni: pürüzsüz
    }
    return m;
  }, [dokular]);
  const etekM = useMemo(() => {
    const m = dokuluMalzeme(dokular, 'toprak', new Color(ETEK_RENGI), 1);
    m.side = DoubleSide;
    return m;
  }, [dokular]);
  return (
    <group>
      {(Object.keys(geo) as Yuzey[]).map((tur) => (
        <mesh key={tur} geometry={geo[tur]} material={malzemeler[tur]} receiveShadow castShadow />
      ))}
      <mesh geometry={etek} material={etekM} />
    </group>
  );
}

// Deniz: y = 0'da düz yüzey; kıyıya yakın sığlık biraz açık.
function Deniz() {
  const D = DENEME;
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[(D.xMin + D.xMax) / 2, 0, (D.zMin + D.zMax) / 2]} receiveShadow>
        <planeGeometry args={[D.xMax - D.xMin, D.zMax - D.zMin]} />
        <meshStandardMaterial color={DENIZ_RENGI} roughness={0.55} metalness={0.05} transparent opacity={0.94} />
      </mesh>
    </group>
  );
}

// Arazinin üstüne yatırılmış şerit (Sahil Yolu, patika).
function Serit({ yol, genislik, renkDegeri, doku, yukari = 0.25 }: { yol: [number, number][]; genislik: number; renkDegeri: string; doku: DokuAdi; yukari?: number }) {
  const dokular = useDokular();
  const geo = useMemo(() => {
    const noktalar: [number, number][] = [];
    for (let i = 0; i < yol.length - 1; i++) {
      const [ax, az] = yol[i];
      const [bx, bz] = yol[i + 1];
      const u = Math.hypot(bx - ax, bz - az);
      const n = Math.max(1, Math.round(u / 2));
      for (let k = 0; k < n; k++) noktalar.push([ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n]);
    }
    noktalar.push(yol[yol.length - 1]);
    const konum: number[] = [];
    for (let i = 0; i < noktalar.length - 1; i++) {
      const [ax, az] = noktalar[i];
      const [bx, bz] = noktalar[i + 1];
      const u = Math.hypot(bx - ax, bz - az) || 1;
      const ox = (-(bz - az) / u) * (genislik / 2);
      const oz = ((bx - ax) / u) * (genislik / 2);
      const k = (x: number, z: number) => [x, zeminY(x, z) + yukari, z];
      const a1 = k(ax + ox, az + oz);
      const a2 = k(ax - ox, az - oz);
      const b1 = k(bx + ox, bz + oz);
      const b2 = k(bx - ox, bz - oz);
      konum.push(...a1, ...a2, ...b1, ...b1, ...a2, ...b2);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(konum, 3));
    const sonuc = dunyaYerlesimi(g, null, GORUNUS.dokuBoyu[doku]);
    sonuc.computeVertexNormals();
    return sonuc;
  }, [yol, genislik, yukari, doku]);
  const malzeme = useMemo(() => {
    const m = dokuluMalzeme(dokular, doku, new Color(renkDegeri), 1);
    m.side = DoubleSide;
    m.polygonOffset = true;
    m.polygonOffsetFactor = -2;
    m.polygonOffsetUnits = -4;
    return m;
  }, [dokular, doku, renkDegeri]);
  return <mesh geometry={geo} material={malzeme} receiveShadow />;
}

// ---------- Bitki ve kaya (tekrarlanabilir dağılım) ----------
function karma(i: number, t: number): number {
  const s = Math.sin(i * 91.345 + t * 47.853) * 24634.6345;
  return s - Math.floor(s);
}
const delikNoktalari = FENER_DELIKLERI.filter((d) => !d.icMekan).flatMap((d) => d.yol.map((p) => [p[0], p[2] ?? 0] as [number, number]));
const yolNoktalari = [...SAHIL_YOLU, ...PATIKA];
// Oynanabilir taslak pistlerin kapladığı yer (yerel eksende; fizikteki kutulardan): kaya ve maki pistin üstüne düşmesin.
const pistAlanlari = TASLAK_DELIKLER.filter((d) => !d.icMekan).map((d) => {
  const k = d.dunya.kutular;
  return { d, x0: Math.min(...k.map((b) => b.cx - b.kap)), x1: Math.max(...k.map((b) => b.cx + b.kap)), z0: Math.min(...k.map((b) => b.cz - b.kap)), z1: Math.max(...k.map((b) => b.cz + b.kap)) };
});
function bosMu(x: number, z: number, pay: number): boolean {
  if (Math.hypot(x, z) < 20) return false; // fenerin avlusu ve çevresi
  for (const [px, pz] of delikNoktalari) if (Math.hypot(x - px, z - pz) < pay) return false;
  for (const a of pistAlanlari) {
    const [lx, lz] = yerele(a.d, x, z);
    if (lx > a.x0 - 2 && lx < a.x1 + 2 && lz > a.z0 - 2 && lz < a.z1 + 2) return false;
  }
  for (let i = 0; i < yolNoktalari.length - 1; i++) {
    const [ax, az] = yolNoktalari[i];
    const [bx, bz] = yolNoktalari[i + 1];
    const dx = bx - ax;
    const dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    if (Math.hypot(x - (ax + dx * t), z - (az + dz * t)) < 5) return false;
  }
  return true;
}

type Ornek = { x: number; y: number; z: number; olcek: number; aci: number; bas?: number };
// taban: [yarıçap, pay] (ölçek 1'de, m). Eğimde nesne ortasındaki yüksekliğe konunca yokuş aşağı yanı havada kalıyordu (9 Aralık 2026,
// mühendislik taraması: zeytin gövdesi 6 cm, maki 58 cm havada). Nesne, tabanının çevresindeki en alçak yere göre oturur: çevredeki
// en alçak nokta ortadan pay'dan fazla aşağıdaysa nesne o kadar aşağı iner (pay: nesnenin zaten toprağa gömülü kısmı).
function dagit(sayi: number, tohum: number, uygun: (x: number, z: number, y: number) => boolean, olcek: [number, number], denemeSiniri = sayi * 30, taban?: [number, number]): Ornek[] {
  const D = DENEME;
  const sonuc: Ornek[] = [];
  for (let i = 0; i < denemeSiniri && sonuc.length < sayi; i++) {
    const x = D.xMin + 6 + karma(i, tohum) * (D.xMax - D.xMin - 12);
    const z = D.zMin + 6 + karma(i, tohum + 1) * (D.zMax - D.zMin - 12);
    // Yer seçimi bugünkü araziden (?zemin=gecis'te de aynı bitki ve kaya aynı yerde); oturduğu yükseklik ekrandaki araziden.
    if (!uygun(x, z, araziYuksekligi(x, z))) continue;
    let y = yukseklik(x, z);
    const o = olcek[0] + karma(i, tohum + 2) * (olcek[1] - olcek[0]);
    if (taban) {
      let enAlcak = y;
      for (let a = 0; a < 8; a++) enAlcak = Math.min(enAlcak, yukseklik(x + Math.cos((a * Math.PI) / 4) * taban[0] * o, z + Math.sin((a * Math.PI) / 4) * taban[0] * o));
      const inme = Math.max(0, y - enAlcak - taban[1] * o);
      // Tabanı denize taşan ya da çok dik yer (nesne yarı boyundan fazla inmesi gerekirdi): buraya konmaz, yoksa bir yanı havada kalır.
      if (enAlcak < -0.2 || inme > 0.35 * o) continue;
      y -= inme;
    }
    sonuc.push({ x, y, z, olcek: o, aci: karma(i, tohum + 3) * Math.PI * 2, bas: karma(i, tohum + 4) });
  }
  return sonuc;
}
const egimi = (x: number, z: number) => Math.hypot(araziYuksekligi(x + 1.5, z) - araziYuksekligi(x - 1.5, z), araziYuksekligi(x, z + 1.5) - araziYuksekligi(x, z - 1.5)) / 3;

function Ornekler({ ornekler, geo, malzeme, yukari = 0, yassi = 1, golge = true }: { ornekler: Ornek[]; geo: BufferGeometry; malzeme: Material; yukari?: number; yassi?: number; golge?: boolean }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const im = ref.current;
    if (!im) return;
    const mtx = new Matrix4();
    const e = new Object3D();
    ornekler.forEach((o, i) => {
      e.position.set(o.x, o.y + yukari * o.olcek, o.z);
      e.rotation.set((o.bas ?? 0) * 0.4, o.aci, 0);
      e.scale.set(o.olcek, o.olcek * yassi, o.olcek);
      e.updateMatrix();
      mtx.copy(e.matrix);
      im.setMatrixAt(i, mtx);
    });
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere();
  }, [ornekler, yukari, yassi]);
  return <instancedMesh ref={ref} args={[geo, malzeme, ornekler.length]} castShadow={golge} receiveShadow />;
}

// Taş setlerin kuru taş duvarı: setin yamaç aşağı (denize bakan) kenarında alçak duvar (viki çiziminden; künyede yok).
function TasSetDuvarlari() {
  const dokular = useDokular();
  const malzeme = useMemo(() => dokuluMalzeme(dokular, 'tas', new Color('#A4977F'), 0.95), [dokular]);
  const ornekler = useMemo(() => {
    const sonuc: { x: number; y: number; z: number; aci: number }[] = [];
    for (const s of DUZLUKLER.slice(0, 2)) {
      const y = yukseklik(s.x, s.z);
      const r = s.r + 0.6;
      for (let a = 100; a <= 260; a += 6) {
        const ra = (a * Math.PI) / 180;
        sonuc.push({ x: s.x + r * Math.cos(ra), y, z: s.z + r * Math.sin(ra), aci: -ra });
      }
    }
    return sonuc;
  }, []);
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const im = ref.current;
    if (!im) return;
    const e = new Object3D();
    ornekler.forEach((o, i) => {
      e.position.set(o.x, o.y + 0.35, o.z);
      e.rotation.set(0, o.aci, 0);
      e.updateMatrix();
      im.setMatrixAt(i, e.matrix);
    });
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere();
  }, [ornekler]);
  return (
    <instancedMesh ref={ref} args={[undefined, malzeme, ornekler.length]} castShadow receiveShadow>
      <boxGeometry args={[0.7, 1.4, 1.1]} />
    </instancedMesh>
  );
}

// Nesnelerin tabanı (ölçek 1'de; dagit → taban): yarıçap ve zaten gömülü pay. Ölçüler aşağıdaki çizimlerden (gövde alt yarıçapı 0,26;
// maki yarıçap 1, 0,45 yukarıda, 0,7 yassı; kaya yarıçap 1, 0,2 yukarıda, 0,65 yassı). Nesneler 0,4 radyana kadar eğik durduğu için (Ornekler →
// bas) pay yarıçaptan biraz az; gövde her zaman biraz gömülür (eksi pay).
const TABAN = { zeytin: [0.3, -0.12] as [number, number], maki: [0.9, -0.1] as [number, number], kaya: [0.9, 0.3] as [number, number] };

function BitkiVeKaya() {
  const dokular = useDokular();
  const veri = useMemo(() => {
    // Maki: yamaçta, kıyıdan içeride, dik olmayan yerde.
    const maki = dagit(260, 11, (x, z, y) => y > 8 && kiyidanUzaklik(x, z) > 14 && egimi(x, z) < 0.55 && bosMu(x, z, 7) && karma(Math.round(x * 3 + z), 5) > 0.15, [0.7, 1.5], undefined, TABAN.maki);
    // Zeytin: künye "Liman kurulmadan önce fenerin çevresi zeytinlikti"; ağaçların bugün de durması çıkarım. Fenerin güneybatı
    // yamacında (4. delik) ve dağınık.
    const zeytin = [
      ...dagit(16, 21, (x, z, y) => y > 30 && Math.hypot(x + 46, z - 40) < 22 && bosMu(x, z, 4.5), [0.9, 1.25], undefined, TABAN.zeytin),
      ...dagit(14, 23, (x, z, y) => y > 40 && kiyidanUzaklik(x, z) > 60 && x < -18 && egimi(x, z) < 0.45 && bosMu(x, z, 8), [0.85, 1.2], undefined, TABAN.zeytin),
    ];
    // Kaya: kıyıda, dik yerde ve tepenin çevresinde (künye: çıplak kayalık).
    const kaya = [
      ...dagit(110, 31, (x, z, y) => y > -1 && kiyidanUzaklik(x, z) < 16 && kiyidanUzaklik(x, z) > -3 && bosMu(x, z, 4), [0.8, 2.8], undefined, TABAN.kaya),
      ...dagit(70, 33, (x, z) => egimi(x, z) > 0.5 && bosMu(x, z, 5), [0.8, 2.2], undefined, TABAN.kaya),
      ...dagit(30, 35, (x, z) => Math.hypot(x - DENEME.tepe.x, z - DENEME.tepe.z) < 26 && Math.hypot(x - DENEME.tepe.x, z - DENEME.tepe.z) > 5 && bosMu(x, z, 3.5), [0.6, 1.6], undefined, TABAN.kaya),
    ];
    return { maki, zeytin, kaya };
  }, []);
  const parca = useMemo(
    () => ({
      // ?gorunum=yeni: maki ve taç biraz daha yuvarlak (bir kat ince), kaya ve bitki pürüzsüz gölgelenir.
      maki: yuvarlakNormal(new IcosahedronGeometry(1, GD.yeni ? 1 : 0)),
      govde: new CylinderGeometry(0.16, 0.26, 1.8, GD.yeni ? 7 : 5),
      tac: yuvarlakNormal(new IcosahedronGeometry(1.7, GD.yeni ? 1 : 0)),
      kaya: yuvarlakNormal(new DodecahedronGeometry(1, 0)),
      makiM: new MeshStandardMaterial({ color: BITKI_RENGI.maki, flatShading: !GD.yeni, roughness: 1 }),
      govdeM: new MeshStandardMaterial({ color: BITKI_RENGI.govde, flatShading: !GD.yeni, roughness: 1 }),
      tacM: new MeshStandardMaterial({ color: BITKI_RENGI.tac, flatShading: !GD.yeni, roughness: 1 }),
      kayaM: Object.assign(dokuluMalzeme(dokular, 'kaya', new Color(BITKI_RENGI.kaya), 0.95), { flatShading: !GD.yeni }),
    }),
    [dokular],
  );
  return (
    <group>
      <Ornekler ornekler={veri.maki} geo={parca.maki} malzeme={parca.makiM} yukari={0.45} yassi={0.7} />
      <Ornekler ornekler={veri.zeytin} geo={parca.govde} malzeme={parca.govdeM} yukari={0.9} />
      <Ornekler ornekler={veri.zeytin} geo={parca.tac} malzeme={parca.tacM} yukari={2.4} yassi={0.62} />
      <Ornekler ornekler={veri.kaya} geo={parca.kaya} malzeme={parca.kayaM} yukari={0.2} yassi={0.65} />
    </group>
  );
}

// ---------- Fener modeli (ajansın modeli, değiştirilmeden) ----------
// Kulenin parçaları (modeldeki malzeme adlarıyla): 16 (merdiven) oynanırken kulenin kameraya bakan yarısı kesilir (mimari kesit
// gibi), içerideki dönen merdiven görünür. Kesit yalnız kulenin çevresinde (eksenden 3,6 m'lik kutu); avlunun duvarı yerinde kalır.
const KULE_PARCALARI = new Set(['tas4', 'badana2', 'beyaz', 'harc', 'cam', 'demir', 'kirmizi', 'isik', 'kursun', 'bakir', 'tas_koyu', 'ahsap_koyu']);
const KESIT_YARICAP = 3.6;
// Tur akşam geçer (Kemal, 6 Aralık): fener odasının lambası yanar.
const LAMBA_RENGI = '#FFD58A';
// 15 (fener odası) oynanırken kesit yalnız odanın döşemesinin üstünde (kesitUstu verilir): fener odasının kameraya bakan yarısı (cam, çerçeve,
// lamba, çatı) kesilir, lambanın altındaki kol görünür; döşeme ve kulenin gövdesi bütün kalır. Model değişmez.
function FenerModeli({ kesit, kesitUstu }: { kesit: boolean; kesitUstu?: number }) {
  const gltf = useLoader(GLTFLoader, FENER_MODELI, meshoptBagla);
  const dokular = useDokular();
  const { gl, camera } = useThree();
  const duzlemler = useMemo(() => [new Plane(), new Plane(), new Plane(), new Plane(), new Plane()], []);
  const { sahne, kule } = useMemo(() => {
    const kopya = gltf.scene.clone(true);
    const kule: { mesh: Mesh; asil: Material; kesik: Material }[] = [];
    kopya.traverse((o) => {
      if (o instanceof Mesh) {
        o.castShadow = true;
        o.receiveShadow = true;
        // Stadyum'daki gibi: modelin taş, badana, ahşap, zemin malzemeleri dokulu olur, rengi korunur (dokular.ts).
        const ad = (o.material as Material).name;
        const dokulu = modelMalzemesi(dokular, o.material as Material);
        const doku = modelDokusu(ad);
        if (dokulu && doku) {
          o.geometry = modelYerlesimi(o, GORUNUS.dokuBoyu[doku]);
          o.material = dokulu;
        }
        if (ad === 'isik') {
          const lamba = (o.material as MeshStandardMaterial).clone();
          lamba.emissive = new Color(LAMBA_RENGI);
          lamba.emissiveIntensity = 1.8;
          o.material = lamba;
        }
        if (KULE_PARCALARI.has(ad)) {
          const asil = o.material as Material;
          const kesik = asil.clone();
          kesik.clippingPlanes = duzlemler;
          kesik.clipIntersection = true;
          kesik.side = DoubleSide;
          kule.push({ mesh: o, asil, kesik });
        }
      }
    });
    return { sahne: kopya, kule };
  }, [gltf, dokular, duzlemler]);
  useLayoutEffect(() => {
    gl.localClippingEnabled = kesit;
    for (const k of kule) {
      k.mesh.material = kesit ? k.kesik : k.asil;
      // Kesitte iç yüzler de çizilir; kendi gölgesini almasın (çizgili gölge lekesi olmasın).
      k.mesh.receiveShadow = !kesit;
      k.mesh.castShadow = !kesit;
      (k.mesh.material as Material).needsUpdate = true;
    }
  }, [kule, kesit, kesitUstu, gl]);
  // Kesit düzlemleri her karede kameraya göre: kulenin eksenine göre kameraya bakan yarı (0–3,6 m) ve yanlarda ±3,6 m; kesitUstu verilirse
  // yalnız o yüksekliğin üstü. Düzlemlerin hepsinin "dışında" kalan nokta kesilir (clipIntersection).
  useFrame(() => {
    if (!kesit) return;
    const nx = camera.position.x;
    const nz = camera.position.z;
    const u = Math.hypot(nx, nz) || 1;
    const n = new Vector3(nx / u, 0, nz / u);
    const t = new Vector3(-n.z, 0, n.x);
    duzlemler[0].set(n.clone().negate(), 0);
    duzlemler[1].set(n, -KESIT_YARICAP);
    duzlemler[2].set(t, -KESIT_YARICAP);
    duzlemler[3].set(t.clone().negate(), -KESIT_YARICAP);
    // Yükseklik: kesitUstu yoksa her yükseklik kesilir (düzlemin dışı bütün uzay).
    duzlemler[4].set(new Vector3(0, -1, 0), kesitUstu ?? -1e6);
  });
  return <primitive object={sahne} position={[0, DENEME.fenerY, 0]} />;
}

// ---------- Fenerin ışığı (akşam; 18'deki geçit buna bağlı) ----------
// Işık 18'deki geçidin saatine bağlı döner (deliklerTaslak.ts → FENER_ISIK): ışık tepeyi süpürürken geçit açıktır. 15'teki kol da bu
// saate bağlı (15 oynanırken saati 15'in kolu verir). 18 oynanmazken
// saat burada ilerler (önizlemede de ışık döner, kanat açılıp kapanır); 18 oynanırken saati oyun ilerletir.
const LAMBA_Y = DENEME.fenerY + 19.2;
const HUZME_BOY = 170; // DENEME (yalnız görünüş)
const HUZME_EGIM = -0.075; // ışık tepeye doğru hafif aşağı (radyan; lamba ≈ 127 m, tepe 118 m, ≈ 103 m ötede)
// Ekran görüntüsü için saati sabitler (&isikSaati=6.2: ışık tepede, geçit açık). Oyunda yok.
const SABIT_SAAT = Number(new URLSearchParams(window.location.search).get('isikSaati') ?? NaN);
function FenerIsigi({ oynanan }: { oynanan: number | null }) {
  const ref = useRef<Object3D>(null);
  const final = taslakDelik(18)!;
  const huzme = useMemo(() => {
    // Koni: tepesi lambada, ışık uzaklaştıkça söner (renk siyaha iner; toplanarak çizildiği için siyah görünmez).
    const g = new ConeGeometry(7.5, HUZME_BOY, 28, 12, true);
    g.translate(0, -HUZME_BOY / 2, 0);
    g.rotateZ(Math.PI / 2);
    const p = g.getAttribute('position');
    const renkler: number[] = [];
    const c = new Color(LAMBA_RENGI);
    for (let i = 0; i < p.count; i++) {
      const t = Math.min(1, Math.max(0, p.getX(i) / HUZME_BOY));
      const k = Math.pow(1 - t, 0.9) * 0.3;
      renkler.push(c.r * k, c.g * k, c.b * k);
    }
    g.setAttribute('color', new Float32BufferAttribute(renkler, 3));
    return g;
  }, []);
  const hedef = useMemo(() => new Object3D(), []);
  useFrame((_, dt) => {
    const h = final.dunya.hareketli!;
    // 15'teki kol ışıkla aynı saatte: 15 oynanırken ışığın saati kolunki, öbür zamanlarda kol ışığın saatiyle döner (önizlemede de).
    const kol = taslakDelik(15)?.dunya.hareketli;
    if (kol && oynanan === 15) {
      h.zaman = kol.zaman;
      h.kur(h.zaman);
    } else if (!Number.isNaN(SABIT_SAAT) && oynanan !== 18) {
      h.zaman = SABIT_SAAT;
      h.kur(h.zaman);
    } else if (oynanan !== 18) {
      h.zaman += Math.min(dt, 0.1);
      h.kur(h.zaman);
    }
    if (kol && oynanan !== 15) {
      kol.zaman = h.zaman;
      kol.kur(kol.zaman);
    }
    const a = final.kapak!.isikAcisi;
    if (ref.current) ref.current.rotation.set(0, -a, HUZME_EGIM);
    // Işığın yere düştüğü yer: tepeyi süpürürken pist aydınlanır (oyuncunun işareti).
    const u = 110;
    hedef.position.set(u * Math.cos(a), LAMBA_Y + u * Math.tan(HUZME_EGIM), u * Math.sin(a));
    hedef.updateMatrixWorld();
  });
  return (
    <group>
      <group position={[0, LAMBA_Y, 0]}>
        <group ref={ref}>
          <mesh geometry={huzme} renderOrder={8}>
            <meshBasicMaterial vertexColors transparent blending={AdditiveBlending} depthWrite={false} side={DoubleSide} />
          </mesh>
        </group>
        <pointLight color={LAMBA_RENGI} intensity={6} distance={14} decay={1.5} />
      </group>
      <primitive object={hedef} />
      <spotLight position={[0, LAMBA_Y, 0]} target={hedef} color={LAMBA_RENGI} intensity={14} angle={0.12} penumbra={0.7} distance={0} decay={0} />
    </group>
  );
}

// Gök: akşam (Kemal, 6 Aralık: tur akşam geçer). Ufukta kiremidin açık tonu, yukarıda lacivert; ayrı bir kubbe.
function Gok() {
  const geo = useMemo(() => {
    const g = new SphereGeometry(2600, 32, 16);
    const p = g.getAttribute('position');
    const ufuk = GD.palet ? new Color(sahneRengi('gokUfuk', '')) : new Color(renk.kiremit).lerp(new Color(renk.krem), 0.45);
    const tepe = GD.palet ? new Color(sahneRengi('gokTepe', '')) : new Color(renk.lacivert).lerp(new Color(renk.lacivertAcik), 0.55);
    const renkler: number[] = [];
    for (let i = 0; i < p.count; i++) {
      const t = Math.min(1, Math.max(0, p.getY(i) / 2600));
      const c = ufuk.clone().lerp(tepe, Math.pow(t, 0.55));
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

// ---------- Delik işaretleri ----------
function etiketDokusu(yazi: string, zemin: string, yaziRengi: string, kenar: string): CanvasTexture {
  const tuval = document.createElement('canvas');
  const genis = yazi.length > 2 ? 256 + (yazi.length - 2) * 40 : 128;
  tuval.width = genis;
  tuval.height = 128;
  const c = tuval.getContext('2d')!;
  const r = 56;
  c.fillStyle = zemin;
  c.strokeStyle = kenar;
  c.lineWidth = 8;
  c.beginPath();
  if (genis === 128) c.arc(64, 64, r, 0, Math.PI * 2);
  else c.roundRect(6, 8, genis - 12, 112, r);
  c.fill();
  c.stroke();
  c.fillStyle = yaziRengi;
  c.font = '600 64px Poppins, system-ui, sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(yazi, genis / 2, 68);
  const doku = new CanvasTexture(tuval);
  doku.anisotropy = 4;
  return doku;
}

const noktaY = (d: FenerDeligi, p: [number, number, number?]) => (d.icMekan ? (p[1] as number) : zeminY(p[0], p[2] ?? 0) + 0.3);
const noktalar = (d: FenerDeligi): [number, number, number][] => d.yol.map((p) => [p[0], noktaY(d, p), d.icMekan ? (p[2] as number) : (p[2] ?? 0)]);

function DelikCizgisi({ d }: { d: FenerDeligi }) {
  const { size } = useThree();
  const cizgi = useMemo(() => {
    // Dış delikler araziye yatırılır: noktaların arası 1 m'de bir örneklenir.
    const ham = noktalar(d);
    const sik: number[] = [];
    for (let i = 0; i < ham.length - 1; i++) {
      const [ax, ay, az] = ham[i];
      const [bx, by, bz] = ham[i + 1];
      const n = d.icMekan ? 1 : Math.max(1, Math.round(Math.hypot(bx - ax, bz - az)));
      for (let k = 0; k < n; k++) {
        const x = ax + ((bx - ax) * k) / n;
        const z = az + ((bz - az) * k) / n;
        sik.push(x, d.icMekan ? ay + ((by - ay) * k) / n : zeminY(x, z) + 0.3, z);
      }
    }
    const son = ham[ham.length - 1];
    sik.push(...son);
    const g = new LineGeometry();
    g.setPositions(sik);
    const mlz = new LineMaterial({
      color: new Color(renk.kiremit).getHex(),
      linewidth: 4,
      dashed: !!d.icMekan,
      dashSize: 0.5,
      gapSize: 0.35,
      depthTest: !d.icMekan,
      transparent: true,
    });
    const l = new Line2(g, mlz);
    l.computeLineDistances();
    l.renderOrder = d.icMekan ? 20 : 5;
    return l;
  }, [d]);
  useEffect(() => {
    (cizgi.material as LineMaterial).resolution.set(size.width, size.height);
  }, [cizgi, size]);
  return <primitive object={cizgi} />;
}

const BASLANGIC_DOKUSU = () => etiketDokusu('', renk.krem, renk.krem, renk.lacivert);
const DELIK_DOKUSU = () => etiketDokusu('', renk.lacivert, renk.lacivert, renk.krem);

function Isaretler({ uzakGrup }: { uzakGrup: boolean }) {
  const dokular = useMemo(() => {
    const no = new Map<number, CanvasTexture>();
    for (const d of FENER_DELIKLERI) no.set(d.no, etiketDokusu(String(d.no), renk.lacivert, renk.krem, renk.krem));
    return { no, bas: BASLANGIC_DOKUSU(), son: DELIK_DOKUSU(), grup: etiketDokusu(m('fener.onizleme.fenerGrubu'), renk.lacivert, renk.krem, renk.krem) };
  }, []);
  const grupNo = (d: FenerDeligi) => d.bolge === 'avlu' || d.bolge === 'ic';
  return (
    <group>
      {FENER_DELIKLERI.map((d) => {
        const p = noktalar(d);
        const bas = p[0];
        const son = p[p.length - 1];
        const orta = d.icMekan
          ? d.no === 16
            ? ([-3.6, DENEME.fenerY + 8, 2.2] as const)
            : d.no === 14
              ? ([3.9, DENEME.fenerY + 19.6, 1.8] as const)
              : ([-3.2, DENEME.fenerY + 21.6, 2.2] as const)
          : p[Math.floor(p.length / 2)];
        const gizli = uzakGrup && grupNo(d);
        // Oynanabilir taslağı olan delikte kaba çizgi yerine pistin kendisi çizili (Oyna.tsx); yalnız numara kalır.
        const taslak = !!taslakDelik(d.no);
        return (
          <group key={d.no} visible={!gizli}>
            {!taslak && <DelikCizgisi d={d} />}
            <sprite visible={!taslak} position={bas} scale={[0.011, 0.011, 1]} renderOrder={30}>
              <spriteMaterial map={dokular.bas} sizeAttenuation={false} depthTest={false} />
            </sprite>
            <sprite visible={!taslak} position={son} scale={[0.011, 0.011, 1]} renderOrder={30}>
              <spriteMaterial map={dokular.son} sizeAttenuation={false} depthTest={false} />
            </sprite>
            <sprite position={[orta[0], orta[1] + (d.icMekan ? 0 : 3.2), orta[2]]} scale={[0.028, 0.028, 1]} renderOrder={40}>
              <spriteMaterial map={dokular.no.get(d.no)} sizeAttenuation={false} depthTest={false} />
            </sprite>
          </group>
        );
      })}
      <sprite visible={uzakGrup} position={[-4, DENEME.fenerY + 34, -26]} scale={[0.028 * (dokular.grup.image.width / 128), 0.028, 1]} renderOrder={40}>
        <spriteMaterial map={dokular.grup} sizeAttenuation={false} depthTest={false} />
      </sprite>
    </group>
  );
}

// ---------- Işık ----------
// Akşam (Kemal, 6 Aralık: tur akşam geçer): güneş batıda, denizin üstünde alçakta; ışığı sıcak. Değerler DENEME (yalnız görünüş).
function Isik() {
  const { scene } = useThree();
  useLayoutEffect(() => {
    const isik = new DirectionalLight(sahneRengi('gunes', '#FFC49A'), 2.1);
    isik.position.set(-60 - 300, 120, -10 + 90);
    isik.target.position.set(-60, 60, -10);
    isik.castShadow = true;
    isik.shadow.mapSize.set(4096, 4096);
    const s = isik.shadow.camera;
    s.left = -240;
    s.right = 240;
    s.top = 240;
    s.bottom = -240;
    s.near = 10;
    s.far = 700;
    isik.shadow.bias = -0.0008;
    isik.shadow.normalBias = 0.4;
    if (GD.yeni) isik.shadow.radius = GD.golgeYumusaklik; // ?gorunum=yeni: gölge kenarı yumuşak
    scene.add(isik, isik.target);
    return () => {
      scene.remove(isik, isik.target);
    };
  }, [scene]);
  return <hemisphereLight args={[sahneRengi('hemiUst', '#B9BCD8'), sahneRengi('hemiAlt', '#5E4E3A'), 1.05]} />;
}

// ?olc: çizim yükü ölçümü (üçgen ve çizim sayısı; görünüm denemesinin önce / sonra karşılaştırması için). Ekranda bir şey değişmez.
const OLCUM = new URLSearchParams(window.location.search).has('olc');
function Olcum() {
  const gl = useThree((s) => s.gl);
  useFrame(() => {
    if (OLCUM) (window as unknown as { __bilgi: unknown }).__bilgi = { ucgen: gl.info.render.triangles, cizim: gl.info.render.calls };
  });
  return null;
}

// ---------- Kamera ve görünüşler ----------
export type Gorunus = 'genel' | 'ustten' | 'fener' | 'kule' | 'yamac' | 'kiyi' | 'tepe';
const GORUNUSLER: Record<Gorunus, { konum: [number, number, number]; hedef: [number, number, number] }> = {
  genel: { konum: [-470, 240, -40], hedef: [-50, 45, -5] },
  ustten: { konum: [-54, 640, 0.01], hedef: [-54, 40, 0] },
  fener: { konum: [-1, 205, 22], hedef: [-1, 108, 1.5] },
  kule: { konum: [38, 121, 46], hedef: [0, 118.5, 0] },
  yamac: { konum: [-14, 108, 78], hedef: [-50, 84, 42] },
  kiyi: { konum: [-305, 72, 46], hedef: [-190, 10, -4] },
  tepe: { konum: [140, 150, -78], hedef: [30, 106, -6] },
};

function Kontrol({ gorunus, sayac, kontrolRef, uzaklikBildir }: { gorunus: Gorunus; sayac: number; kontrolRef: { current: OrbitControls | null }; uzaklikBildir: (uzak: boolean) => void }) {
  const { camera, gl, size } = useThree();
  const yatay = size.width >= size.height;
  const kontrol = useMemo(() => {
    const k = new OrbitControls(camera, gl.domElement);
    k.enableDamping = true;
    k.dampingFactor = 0.12;
    k.maxPolarAngle = Math.PI * 0.49;
    k.minDistance = 6;
    k.maxDistance = 1200;
    k.screenSpacePanning = true;
    return k;
  }, [camera, gl]);
  // Oynanış kamerası aynı kontrolü kullanır (yalnız ekrandaki kontrol; geliştirmede iki kez kurulsa da).
  useLayoutEffect(() => {
    kontrolRef.current = kontrol;
  }, [kontrol, kontrolRef]);
  useLayoutEffect(() => {
    const g = GORUNUSLER[gorunus];
    camera.position.set(...g.konum);
    // Yatay ekranda üstten görünüş daha yakından (arazi doğu-batı uzun).
    if (gorunus === 'ustten' && yatay) camera.position.y = 500;
    kontrol.target.set(...g.hedef);
    camera.lookAt(...g.hedef);
    kontrol.update();
  }, [gorunus, sayac, camera, kontrol, yatay]);
  useEffect(() => () => kontrol.dispose(), [kontrol]);
  const son = useRef<boolean | null>(null);
  useFrame(() => {
    kontrol.update();
    // Kamera arazinin (ve denizin) altına inmez: döndürürken yerin altı, kayaların altı görünmesin (9 Aralık 2026, hata düzeltmesi).
    const altSinir = Math.max(zeminY(camera.position.x, camera.position.z), 0) + KAMERA_YERDEN;
    if (camera.position.y < altSinir) {
      camera.position.y = altSinir;
      camera.lookAt(kontrol.target);
    }
    const uzak = camera.position.distanceTo(new Vector3(0, DENEME.fenerY, 0)) > 140;
    if (uzak !== son.current) {
      son.current = uzak;
      uzaklikBildir(uzak);
    }
  });
  return null;
}

const GORUNUS_SIRASI: Gorunus[] = ['genel', 'ustten', 'fener', 'kule', 'yamac', 'kiyi', 'tepe'];
export const ZORLUK: Record<FenerDeligi['zorluk'], MetinAnahtari> = {
  kolay: 'maket.zorluk.kolay',
  orta: 'maket.zorluk.orta',
  zor: 'maket.zorluk.zor',
  enZor: 'fener.onizleme.enZor',
};

// Burnun 3B sahnesi: önizleme ve Fener turu (ana ekrandan, src/fener/FenerTuru.tsx) aynı sahneyi kullanır.
// oyna: oynanan taslak delik (null: önizleme, işaretler görünür).
// topaDon: "Topa dön" düğmesine her basışta artar (Fener turu; 9 Aralık 2026).
export function FenerSahnesi({ gorunus, sayac, oyna, yeniden, bildir, kontrolRef, topaDon = 0 }: { gorunus: Gorunus; sayac: number; oyna: number | null; yeniden: number; bildir: (b: OyunBilgisi) => void; kontrolRef: { current: OrbitControls | null }; topaDon?: number }) {
  const [uzak, setUzak] = useState(true);
  // Topun önünde kalınca şeffaflaşabilen her şey (arazi, yollar, bitki ve kaya, duvarlar, fener, pistler; src/fener/Oyna.tsx).
  const engelRef = useRef<Group>(null);
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ fov: 40, near: 0.5, far: 4000, position: GORUNUSLER.genel.konum }} gl={{ preserveDrawingBuffer: true, antialias: true }}>
      <color attach="background" args={[renk.lacivert]} />
      <Gok />
      <Isik />
      <FenerIsigi oynanan={oyna} />
      <Suspense fallback={null}>
        <DokuluSahne>
          <group ref={engelRef}>
          <Arazi />
          <Serit yol={SAHIL_YOLU} genislik={6} renkDegeri={YOL_RENGI} doku="beton" />
          <Serit yol={PATIKA} genislik={1.5} renkDegeri={PATIKA_RENGI} doku="toprak" yukari={0.3} />
          <BitkiVeKaya />
          <TasSetDuvarlari />
          <FenerModeli kesit={oyna === 16 || oyna === 15} kesitUstu={oyna === 15 ? DENEME.fenerY + DELIK_15.dosemeY + 0.05 : undefined} />
          <Pistler />
          </group>
        </DokuluSahne>
      </Suspense>
      <Deniz />
      {oyna === null && <Isaretler uzakGrup={uzak} />}
      <Kontrol gorunus={gorunus} sayac={sayac} kontrolRef={kontrolRef} uzaklikBildir={setUzak} />
      {OLCUM && <Olcum />}
      {oyna !== null && <OynaSahne key={`${oyna}-${yeniden}`} no={oyna} kontrol={kontrolRef} bildir={bildir} yeniden={yeniden} engel={engelRef} topaDon={topaDon} />}
    </Canvas>
  );
}

export default function FenerOnizleme() {
  const adres = new URLSearchParams(window.location.search);
  const ilk = adres.get('gorunus') as Gorunus | null;
  const [gorunus, setGorunus] = useState<Gorunus>(ilk && ilk in GORUNUSLER ? ilk : 'genel');
  const [liste, setListe] = useState(adres.has('liste'));
  // Oynanabilir taslak delik (1–18): adresle de açılır (&oyna=8).
  const ilkOyna = Number(adres.get('oyna'));
  const [oyna, setOyna] = useState<number | null>(taslakDelik(ilkOyna) ? ilkOyna : null);
  const [yeniden, setYeniden] = useState(0);
  const [bilgi, setBilgi] = useState<OyunBilgisi | null>(null);
  const [sayac, setSayac] = useState(0);
  const kontrolRef = useRef<OrbitControls | null>(null);
  const oyundanCik = () => {
    setOyna(null);
    setBilgi(null);
    setSayac((n) => n + 1);
  };
  const temiz = adres.has('temiz'); // ekran görüntüsü için düğmesiz (&temiz); &gorunus=… ile görünüş, &liste ile liste açık
  return (
    <div className="fo-sayfa">
      <FenerSahnesi gorunus={gorunus} sayac={sayac} oyna={oyna} yeniden={yeniden} bildir={setBilgi} kontrolRef={kontrolRef} />
      <div className="fo-ust-kutu">
        {oyna === null ? (
          <header className="fo-ust">
            <span className="fo-rozet">{m('fener.onizleme.rozet')}</span>
            <strong>{m('tur.fener.yer')}</strong>
            <small>{m('fener.onizleme.alt', TOPLAM_PAR)}</small>
          </header>
        ) : (
          <header className="fo-ust">
            <span className="fo-rozet">{m('fener.oyna.rozet')}</span>
            <strong>
              {m('oyna.delik', oyna)} · {m(`fener.yer.${oyna}` as MetinAnahtari)}
            </strong>
            {bilgi && (
              <small>
                {m('fener.oyna.durum', bilgi.vurus, bilgi.par, m(ZORLUK[bilgi.zorluk]))}
              </small>
            )}
            {bilgi?.guc != null ? (
              <div className="fo-guc">
                <i style={{ width: `${Math.round(bilgi.guc * 100)}%` }} />
                <span>{bilgi.guc > 0 ? m('oyna.guc', Math.round(bilgi.guc * 100)) : m('oyna.iptal')}</span>
              </div>
            ) : bilgi?.durum === 'delikte' ? (
              <em>{m('fener.oyna.delikte', bilgi.vurus, m('oyna.yildiz', bilgi.yildiz, 3))}</em>
            ) : bilgi?.durum === 'disari' ? (
              <em>{m('oyna.disari', 1)}</em>
            ) : (
              <em>{m(oyna === 18 ? 'fener.oyna.isikIpucu' : oyna === 15 ? 'fener.oyna.kolIpucu' : 'oyna.ipucu')}</em>
            )}
          </header>
        )}
        {liste && oyna === null && (
          <ol className="fo-liste">
            {FENER_DELIKLERI.map((d) => (
              <li key={d.no}>
                <b>{d.no}</b>
                <span>{m(`fener.yer.${d.no}` as MetinAnahtari)}</span>
                <small>
                  {m(ZORLUK[d.zorluk])} · {m('oyna.liste.par')} {d.par}
                </small>
              </li>
            ))}
          </ol>
        )}
      </div>
      {!temiz && oyna === null && (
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
              {m(`fener.onizleme.gorunus.${g}` as MetinAnahtari)}
            </button>
          ))}
          <button className={liste ? 'secili' : ''} onClick={() => setListe(!liste)}>
            {m('fener.onizleme.liste')}
          </button>
          {TASLAK_DELIKLER.map((d) => (
            <button key={d.no} className="oyna" onClick={() => setOyna(d.no)}>
              {m('fener.oyna.dugme', d.no)}
            </button>
          ))}
        </nav>
      )}
      {!temiz && oyna !== null && (
        <nav className="fo-alt">
          <button onClick={() => setYeniden((n) => n + 1)}>{m('oyna.yeniden')}</button>
          {TASLAK_DELIKLER.filter((d) => d.no !== oyna).map((d) => (
            <button key={d.no} className="oyna" onClick={() => setOyna(d.no)}>
              {m('fener.oyna.dugme', d.no)}
            </button>
          ))}
          <button className="secili" onClick={oyundanCik}>
            {m('fener.oyna.cik')}
          </button>
        </nav>
      )}
    </div>
  );
}
