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
  BoxGeometry,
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
import { DENEME as GD, sahneRengi, yuvarlakNormal } from '../oyun/gorunumDenemesi';
import { dokuDosyalari, dokulariHazirla, dokuluMalzeme, dunyaYerlesimi, modelDokusu, modelYerlesimi, type DokuAdi, type Dokular } from '../oyun/dokular';
import { DENEME, DUZLUKLER, PATIKA, SAHIL_YOLU, kiyidanUzaklik, yukseklik as araziYuksekligi, type Yuzey } from './arazi';
// Ekranda görünen yükseklik yumuşak (geçişli zemin; Kemal 9 Aralık 2026: Fener'de her açılışta).
import { gecisliAraziGeometrisi, gecisliAraziMalzemesi, gorunenYukseklik as yukseklik } from './zeminGecisi';
import { kiyiSuyuMalzemesi, sigGeometrisi, suyuIlerlet } from './kiyiSuyu';
import { hareketAzMi } from '../oyun/gorunum';
import { FENER_DELIKLERI, TOPLAM_PAR, type FenerDeligi } from './delikler';
import { OynaSahne, TaslakPistler, type OyunBilgisi } from './Oyna';
import type { YarimDelik } from './turKaydi';
import { DELIK_15, TASLAK_DELIKLER, dunyaya, taslakDelik, yerele } from './deliklerTaslak';
import { ARAZI_RENGI as FENER_ARAZI, MODEL_RENGI } from './renkler';
import { Isinma } from '../sahne/Isinma';
import { KuyrukSiniri } from '../sahne/KuyrukSiniri';
import { GunGogu, GunIsigi, agacBicimi, birlestir } from '../sahne/GunIsigi';
import { ETEK, HARPUSTA, TARZ } from '../sahne/tarz';
import './fener.css';

// ?fenerOnizleme=1 · Fener turu için burun arazisinin ilk hâli (öneri; Kemal görecek). Oynanabilir delik yok: 18 deliğin yeri
// arazinin üstünde kaba çizgiyle (topun yolu) ve numarayla işaretli. Oyunun kendi ekranlarına bağlı değil, ayrı yüklenir.

const FENER_MODELI = `${import.meta.env.BASE_URL}modeller/deniz-feneri.glb`;

// Arazinin renkleri: Zeytinyağı fabrikasının tarzı (14 Aralık 2026, Kemal: "ışığıyla, renkleriyle, tarzıyla"); src/fener/renkler.ts.
// Eski akşam renkleri ve ?palet=1|2|3 denemesi Fener'de kalktı (gök ve ışık ?aksam=1 ile eski hâlinde görünür).
const ARAZI_RENGI: Record<Yuzey, string> = {
  kuruOt: FENER_ARAZI.kuruOt,
  toprak: FENER_ARAZI.toprak,
  maki: FENER_ARAZI.maki,
  kaya: FENER_ARAZI.kaya,
};
const YOL_RENGI = FENER_ARAZI.sahilYolu;
// Deniz: gün ışığında Ege mavisi; kıyıda açık ve saydam (kiyiSuyu.ts derinliğe göre açar).
const DENIZ_RENGI = new Color(FENER_ARAZI.deniz);
const PATIKA_RENGI = FENER_ARAZI.patika;
const ETEK_RENGI = FENER_ARAZI.etek;
// Derin dip ışıksız çizilir: kayanın su altında ışık almış hâline yakın koyuluk.
const DIP_RENGI = new Color(FENER_ARAZI.kaya).multiplyScalar(0.4);
// Akşam görünüşü (6 Aralık kararı: tur akşam geçer) yalnız adresle: ?aksam=1. 14 Aralık'tan beri Fener gün ışığında (Kemal'in
// isteği: Zeytinyağı'nın ışığı); iki karar arasındaki soru tasarım belgesinin 7. bölümünde.
// Önizlemede delik numaraları gizli (yalnız ekran görüntüsü için: &isaretsiz).
const ISARETSIZ = new URLSearchParams(window.location.search).has('isaretsiz');
const AKSAM = new URLSearchParams(window.location.search).get('aksam') === '1';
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
const FENER_DOKULARI: DokuAdi[] = ['toprak', 'beton', 'tas', 'ahsap', 'kuruot', 'kaya', 'cim']; // çim: çim görünüşlü pistler (14 Aralık 2026)
const DokuBaglami = createContext<Dokular | null>(null);
const useDokular = () => useContext(DokuBaglami)!;
function DokuluSahne({ children }: { children: ReactNode }) {
  const gl = useThree((s) => s.gl);
  const yuklenen = useLoader(TextureLoader, dokuDosyalari(FENER_DOKULARI));
  const dokular = useMemo(() => dokulariHazirla(yuklenen, gl, FENER_DOKULARI), [yuklenen, gl]);
  return <DokuBaglami.Provider value={dokular}>{children}</DokuBaglami.Provider>;
}
// ---------- Arazi ----------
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

// Arazi: geçişli zemin ve yumuşak rakım (src/fener/zeminGecisi.ts; Kemal 9 Aralık 2026: eski köşeli arazi kalktı).
function Arazi() {
  const dokular = useDokular();
  const { arazi: geo, kiyi, dip } = useMemo(gecisliAraziGeometrisi, []);
  const etek = useMemo(etekGeometrisi, []);
  const malzeme = useMemo(() => gecisliAraziMalzemesi(dokular, ARAZI_RENGI), [dokular]);
  const etekM = useMemo(() => {
    const m = dokuluMalzeme(dokular, 'toprak', new Color(ETEK_RENGI), 1);
    m.side = DoubleSide;
    return m;
  }, [dokular]);
  return (
    <group>
      {/* Arazinin rengi pahalı hesaplanır: en son çizilir, binaların ve pistlerin kapattığı yer hiç hesaplanmaz (görüntü aynı) */}
      <mesh geometry={geo} material={malzeme} receiveShadow castShadow renderOrder={1} />
      {/* Arazi oynarken saydam çizilir (seffaflik.ts), sıra önemli: suyun altı sudan önce (yoksa dibin yerinde gök görünür), suyun
          üstündeki arazi sudan sonra (kameranın önünde saydamlaşan yamacın ardında deniz görünsün). 25 Aralık 2026. */}
      <mesh geometry={kiyi} material={malzeme} receiveShadow castShadow renderOrder={0.5} />
      {/* Derin deniz dibi: üstündeki su neredeyse opak, tek renk yeter */}
      <mesh geometry={dip} renderOrder={0.5}>
        <meshBasicMaterial color={DIP_RENGI} />
      </mesh>
      <mesh geometry={etek} material={etekM} />
    </group>
  );
}

// Deniz: y = 0'da yüzey; renk derinlikten (sığ açık ve saydam, derin koyu), hafif kıpırtı, kıyıda köpük (src/fener/kiyiSuyu.ts; 12 Aralık 2026).
function Deniz() {
  const D = DENEME;
  const malzeme = useMemo(() => kiyiSuyuMalzemesi(DENIZ_RENGI), []);
  useFrame((_, dt) => {
    if (!hareketAzMi()) suyuIlerlet(malzeme, dt);
  });
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[(D.xMin + D.xMax) / 2, 0, (D.zMin + D.zMax) / 2]} material={malzeme} renderOrder={0.75}>
        <planeGeometry args={[D.xMax - D.xMin, D.zMax - D.zMin]} />
      </mesh>
    </group>
  );
}

// Sudan çıkan kaya pistin (7) çevresinde su altındaki eğimli kaya sığlığı (yalnız çizim; kiyiSuyu.ts). Rengi kaya, biraz kıyı şeridine çekili.
function Siglik() {
  const dokular = useDokular();
  const geo = useMemo(() => {
    const g = sigGeometrisi();
    if (!g) return null;
    const sonuc = dunyaYerlesimi(g, null, GORUNUS.dokuBoyu.kaya);
    sonuc.computeVertexNormals();
    return sonuc;
  }, []);
  const malzeme = useMemo(() => dokuluMalzeme(dokular, 'kaya', new Color(ARAZI_RENGI.kaya).lerp(new Color(ARAZI_RENGI.kuruOt), 0.3), 1), [dokular]);
  if (!geo) return null;
  return <mesh geometry={geo} material={malzeme} receiveShadow />;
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
function bosMu(x: number, z: number, pay: number, pistPay = 2): boolean {
  if (Math.hypot(x, z) < 20) return false; // fenerin avlusu ve çevresi
  for (const [px, pz] of delikNoktalari) if (Math.hypot(x - px, z - pz) < pay) return false;
  for (const a of pistAlanlari) {
    const [lx, lz] = yerele(a.d, x, z);
    if (lx > a.x0 - pistPay && lx < a.x1 + pistPay && lz > a.z0 - pistPay && lz < a.z1 + pistPay) return false;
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

// Deliklerin çevresi (14 Aralık 2026; Kems'in incelemesi, onaylı Antigravity görselleri): pistin yakınına kum-bej köşeli kayalar, seyrek
// çalı ve küçük zeytinler. Yalnız oynanmayan yerde: bütün pistlerin 1,2 m yakınına, yolların üstüne, avluya, suya ve deliğin açılış
// kamerasıyla pist arasına (görüşü kapatmasın) konmaz. Yerleri her açılışta aynı. Sayılar ve ölçüler DENEME.
const CEVRE = { kaya: 12, cali: 9, zeytin: 3, halka: 7 };
function delikCevresi(): { kaya: Ornek[]; cali: Ornek[]; zeytin: Ornek[] } {
  const sonuc = { kaya: [] as Ornek[], cali: [] as Ornek[], zeytin: [] as Ornek[] };
  const seritUzakligi = (x: number, z: number, a: readonly number[], b: readonly number[]) => {
    const dx = b[0] - a[0];
    const dz = b[2] - a[2];
    const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[2]) * dz) / (dx * dx + dz * dz || 1)));
    return Math.hypot(x - (a[0] + dx * t), z - (a[2] + dz * t));
  };
  for (const d of TASLAK_DELIKLER) {
    if (d.icMekan) continue;
    const k = d.dunya.kutular;
    const x0 = Math.min(...k.map((b) => b.cx - b.kap));
    const x1 = Math.max(...k.map((b) => b.cx + b.kap));
    const z0 = Math.min(...k.map((b) => b.cz - b.kap));
    const z1 = Math.max(...k.map((b) => b.cz + b.kap));
    const kamera = dunyaya(d, ...d.kamera);
    const bakis = dunyaya(d, ...d.bakis);
    const tur = (ad: 'kaya' | 'cali' | 'zeytin', sayi: number, olcek: [number, number], tohum: number) => {
      let n = 0;
      for (let i = 0; i < sayi * 25 && n < sayi; i++) {
        const lx = x0 - CEVRE.halka + karma(i, tohum + d.no * 7) * (x1 - x0 + 2 * CEVRE.halka);
        const lz = z0 - CEVRE.halka + karma(i, tohum + d.no * 7 + 1) * (z1 - z0 + 2 * CEVRE.halka);
        const [x, , z] = dunyaya(d, lx, 0, lz);
        if (Math.hypot(x, z) < 20) continue; // avlu ve fenerin çevresi
        if (!bosMu(x, z, 1.0, ad === 'zeytin' ? 2.5 : 1.2)) continue;
        if (seritUzakligi(x, z, kamera, bakis) < 2.4 || Math.hypot(x - kamera[0], z - kamera[2]) < 3) continue;
        const y = yukseklik(x, z);
        if (y < 0.4) continue; // su ve kıyı çizgisi
        const o = olcek[0] + karma(i, tohum + 2) * (olcek[1] - olcek[0]);
        sonuc[ad].push({ x, y: y - (ad === 'kaya' ? 0.12 * o : 0.05), z, olcek: o, aci: karma(i, tohum + 3) * Math.PI * 2, bas: ad === 'kaya' ? karma(i, tohum + 4) : 0 });
        n++;
      }
    };
    tur('kaya', CEVRE.kaya, [0.25, 0.8], 51);
    tur('cali', CEVRE.cali, [0.25, 0.55], 53);
    tur('zeytin', CEVRE.zeytin, [0.35, 0.55], 55);
  }
  return sonuc;
}
// taban: [yarıçap, pay] (ölçek 1'de, m). Eğimde nesne ortasındaki yüksekliğe konunca yokuş aşağı yanı havada kalıyordu (9 Aralık 2026,
// mühendislik taraması: zeytin gövdesi 6 cm, maki 58 cm havada). Nesne, tabanının çevresindeki en alçak yere göre oturur: çevredeki
// en alçak nokta ortadan pay'dan fazla aşağıdaysa nesne o kadar aşağı iner (pay: nesnenin zaten toprağa gömülü kısmı).
function dagit(sayi: number, tohum: number, uygun: (x: number, z: number, y: number) => boolean, olcek: [number, number], denemeSiniri = sayi * 30, taban?: [number, number]): Ornek[] {
  const D = DENEME;
  const sonuc: Ornek[] = [];
  for (let i = 0; i < denemeSiniri && sonuc.length < sayi; i++) {
    const x = D.xMin + 6 + karma(i, tohum) * (D.xMax - D.xMin - 12);
    const z = D.zMin + 6 + karma(i, tohum + 1) * (D.zMax - D.zMin - 12);
    // Yer seçimi arazi.ts'teki yükseklikten (bitki ve kaya eskisiyle aynı yerde); oturduğu yükseklik ekrandaki yumuşak araziden.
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

// dik: nesne eğilmez (zeytin ağaçları; bakımlı zeytinlik, 14 Aralık 2026).
function Ornekler({ ornekler, geo, malzeme, yukari = 0, yassi = 1, golge = true, dik = false }: { ornekler: Ornek[]; geo: BufferGeometry; malzeme: Material; yukari?: number; yassi?: number; golge?: boolean; dik?: boolean }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const im = ref.current;
    if (!im) return;
    const mtx = new Matrix4();
    const e = new Object3D();
    ornekler.forEach((o, i) => {
      e.position.set(o.x, o.y + yukari * o.olcek, o.z);
      e.rotation.set(dik ? 0 : (o.bas ?? 0) * 0.4, o.aci, 0);
      e.scale.set(o.olcek, o.olcek * yassi, o.olcek);
      e.updateMatrix();
      mtx.copy(e.matrix);
      im.setMatrixAt(i, mtx);
    });
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere();
  }, [ornekler, yukari, yassi, dik]);
  return <instancedMesh ref={ref} args={[geo, malzeme, ornekler.length]} castShadow={golge} receiveShadow />;
}

// Taş setlerin duvarı: setin yamaç aşağı (denize bakan) kenarında alçak duvar (viki çiziminden; künyede yok). 14 Aralık 2026 (ortak
// tarz; Kemal'in onayladığı Antigravity Fener görselleri): eskiden tek tek dizilmiş kaba taş bloklardı; şimdi sağlam, bakımlı, kesintisiz
// alçak duvar: dipte taş etek, gövde badanalı sıva, üstte düz taş harpusta (Zeytinyağı fabrikasının duvar diliyle aynı). Yeri, yayı,
// boyu aynı. Bütün setler üç çizim (taş, sıva, harpusta).
function TasSetDuvarlari() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const tasM = dokuluMalzeme(dokular, 'tas', new Color(FENER_ARAZI.tasSet), 0.95);
    const sivaM = dokuluMalzeme(dokular, 'beton', new Color(TARZ.siva), 0.95, 0.25);
    const harpustaM = dokuluMalzeme(dokular, 'tas', new Color(TARZ.tasEtek).multiplyScalar(1.04), 0.95);
    const sonuc: Mesh[] = [];
    const BOY = 1.05; // görünen boy (eskiden 1,4 m'lik blok 0,35 m gömülüydü: üstü aynı yükseklikte)
    const KAL = 0.6;
    for (const s of DUZLUKLER.slice(0, 2)) {
      const y = yukseklik(s.x, s.z);
      const r = s.r + 0.6;
      const adim = 6;
      for (let a = 100; a <= 260; a += adim) {
        const ra = (a * Math.PI) / 180;
        const uzunluk = r * ((adim * Math.PI) / 180) + 0.08; // komşusuyla hafif bindirme: aralık görünmesin
        // Taş etek: gömülü 0,7 m ve görünen ETEK; biraz taşkın.
        const etek = new Mesh(new BoxGeometry(KAL + 0.05, ETEK + 0.7, uzunluk), tasM);
        etek.position.set(s.x + r * Math.cos(ra), y + (ETEK - 0.7) / 2, s.z + r * Math.sin(ra));
        etek.rotation.y = -ra;
        etek.castShadow = true;
        sonuc.push(etek);
        const govde = new Mesh(new BoxGeometry(KAL, BOY - ETEK, uzunluk), sivaM);
        govde.position.set(s.x + r * Math.cos(ra), y + (BOY + ETEK) / 2, s.z + r * Math.sin(ra));
        govde.rotation.y = -ra;
        govde.castShadow = true;
        sonuc.push(govde);
        const ust = new Mesh(new BoxGeometry(KAL + 2 * HARPUSTA.tasma, HARPUSTA.boy, uzunluk), harpustaM);
        ust.position.set(s.x + r * Math.cos(ra), y + BOY + HARPUSTA.boy / 2, s.z + r * Math.sin(ra));
        ust.rotation.y = -ra;
        ust.castShadow = true;
        sonuc.push(ust);
      }
    }
    for (const o of sonuc) {
      o.updateMatrix();
      o.geometry = dunyaYerlesimi(o.geometry, o.matrix, o.material === sivaM ? GORUNUS.dokuBoyu.beton : GORUNUS.dokuBoyu.tas); // doku dünyaya göre
    }
    return birlestir(sonuc);
  }, [dokular]);
  useEffect(() => () => parcalar.forEach((o) => o.geometry.dispose()), [parcalar]);
  return (
    <group>
      {parcalar.map((o, i) => (
        <primitive key={i} object={o} />
      ))}
    </group>
  );
}

// Nesnelerin tabanı (ölçek 1'de; dagit → taban): yarıçap ve zaten gömülü pay. Ölçüler aşağıdaki çizimlerden (gövde alt yarıçapı 0,26;
// maki yarıçap 1, 0,45 yukarıda, 0,7 yassı; kaya yarıçap 1, 0,2 yukarıda, 0,65 yassı). Nesneler 0,4 radyana kadar eğik durduğu için (Ornekler →
// bas) pay yarıçaptan biraz az; gövde her zaman biraz gömülür (eksi pay).
const TABAN = { zeytin: [0.3, -0.12] as [number, number], maki: [0.9, -0.1] as [number, number], kaya: [0.9, 0.3] as [number, number] };

function BitkiVeKaya() {
  const dokular = useDokular();
  const veri = useMemo(() => {
    // Maki: yamaçta, kıyıdan içeride, dik olmayan yerde. 14 Aralık 2026 (Antigravity Fener görselleri: seyrek çalı): 260 → 170.
    const maki = dagit(170, 11, (x, z, y) => y > 8 && kiyidanUzaklik(x, z) > 14 && egimi(x, z) < 0.55 && bosMu(x, z, 7) && karma(Math.round(x * 3 + z), 5) > 0.15, [0.7, 1.5], undefined, TABAN.maki);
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
      // Kıyıda iri, kum-bej kaya öbekleri (14 Aralık 2026; Kemal'in onayladığı Antigravity Fener görselleri: kıyı low-poly kayalık).
      // Yarın dibini ve su kenarını böler; pistlerin 14 m yakınına (kamera ile top arasına) ve yolların üstüne düşmez. Yalnız görünüş.
      ...dagit(90, 37, (x, z, y) => y > -0.5 && y < 9 && kiyidanUzaklik(x, z) < 9 && kiyidanUzaklik(x, z) > -2 && bosMu(x, z, 5, 14), [1.8, 4.2], 4000),
      ...dagit(30, 35, (x, z) => Math.hypot(x - DENEME.tepe.x, z - DENEME.tepe.z) < 26 && Math.hypot(x - DENEME.tepe.x, z - DENEME.tepe.z) > 5 && bosMu(x, z, 3.5), [0.6, 1.6], undefined, TABAN.kaya),
    ];
    // Deliklerin çevresindeki küçük kaya, çalı ve zeytinler (yukarıda delikCevresi) aynı çizimlere eklenir.
    const cevre = delikCevresi();
    return { maki: [...maki, ...cevre.cali], zeytin: [...zeytin, ...cevre.zeytin], kaya: [...kaya, ...cevre.kaya] };
  }, []);
  const parca = useMemo(() => {
    // Zeytin: Zeytinyağı fabrikasındaki ağacın aynısı (eğri gövde, dört öbek taç; 14 Aralık 2026, ortak tarz). Eskisi kadar büyük
    // kalsın diye 1,35 kat (eski ağaç ≈ 4 m, ortak biçim ≈ 2,9 m).
    const agac = agacBicimi();
    agac.govde.scale(1.35, 1.35, 1.35);
    agac.tac.scale(1.35, 1.35, 1.35);
    return {
      // ?gorunum=yeni: maki biraz daha yuvarlak (bir kat ince), kaya ve bitki pürüzsüz gölgelenir.
      maki: yuvarlakNormal(new IcosahedronGeometry(1, GD.yeni ? 1 : 0)),
      govde: agac.govde,
      tac: agac.tac,
      kaya: yuvarlakNormal(new DodecahedronGeometry(1, 0)),
      makiM: new MeshStandardMaterial({ color: FENER_ARAZI.maki, flatShading: !GD.yeni, roughness: 1 }),
      govdeM: new MeshStandardMaterial({ color: TARZ.govde, flatShading: true, roughness: 1 }),
      tacM: new MeshStandardMaterial({ color: TARZ.zeytin, flatShading: true, roughness: 1 }),
      kayaM: Object.assign(dokuluMalzeme(dokular, 'kaya', new Color(FENER_ARAZI.kaya), 0.95), { flatShading: !GD.yeni }),
    };
  }, [dokular]);
  return (
    <group>
      <Ornekler ornekler={veri.maki} geo={parca.maki} malzeme={parca.makiM} yukari={0.45} yassi={0.7} />
      <Ornekler ornekler={veri.zeytin} geo={parca.govde} malzeme={parca.govdeM} yukari={-0.1} dik />
      <Ornekler ornekler={veri.zeytin} geo={parca.tac} malzeme={parca.tacM} yukari={-0.1} dik />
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
// 15'te lambanın parıltısı (11 Aralık 2026): oda içinden yakından bakılınca 1,8 lambayı düz beyaz bir lekeye çevirir (rengi taşar, gölgesi
// kalmaz); bu değerde lamba yuvarlak ve gölgeli görünür, yine yanar. Yalnız görünüş. DENEME
const LAMBA_ODADA = 0.3;
// 15 (fener odası) oynanırken kesit yalnız odanın döşemesinin üstünde (kesitUstu verilir): fener odasının kameraya bakan yarısı (cam, çerçeve,
// çatı) kesilir, lambanın altındaki kol görünür; döşeme ve kulenin gövdesi bütün kalır. Model değişmez.
// Lamba 15'te kesilmez (11 Aralık 2026): kesilen lambanın içi kameraya dönüyor, parıltısı ve içindeki ışık yüzünden düz beyaz bir dikdörtgen
// gibi görünüyordu. Krokideki gibi odanın ortasında bütün, yuvarlak bir lamba durur; parıltısı LAMBA_ODADA'ya kısılır.
// Ortak tarz (14 Aralık 2026): modelin malzemeleri Zeytinyağı fabrikasının renklerine iner (src/fener/renkler.ts → MODEL_RENGI):
// badanalar sıvalı krem, taşlar taş etek, kiremitler çatı, kepenk ve kapılar golf yeşili doğrama, avlu taş döşeme; hepsi mat.
// Avlunun döşemesi (zemin) 14 Aralık'tan beri sade, büyük taş ya da düz badanalı zemin gibi (arnavut kaldırımı dokusu kalabalıktı; Kems'in
// incelemesi). Model dosyası değişmedi. Aynı renge inen, kulenin dışındaki parçalar tek çizimde birleşir (telefonda akıcılık).
const MODEL_DOKUSU_FENER: Record<string, DokuAdi> = { badana: 'beton', badana2: 'beton', badana_kir: 'beton', beyaz: 'beton', zemin: 'beton', harc: 'tas', tas1: 'beton', tas2: 'beton', tas3: 'beton' };
const ORTAK_MALZEME: Record<string, string> = { badana_kir: 'badana', tas1: 'badana', tas2: 'badana', tas3: 'badana', kiremit2: 'kiremit1', kiremit3: 'kiremit1', kiremit4: 'kiremit1', kepenk2: 'kepenk', yesil_kepenk: 'kepenk', mavi_kapi: 'kepenk', zeytin2: 'zeytin1', zeytin3: 'zeytin1', kaya2: 'kaya', kaya3: 'kaya', servi2: 'servi' };
// Evin duvarlarına badana: köşe renkleri sıvanın taşa oranı (dokulu malzemenin rengiyle çarpılır), kaide ve kule 1.
const EV_SINIRI_X = -3.2;
const EV_ETEK_Y = 0.6;
const c = (h: string) => new Color(h);
function badanaliEv(g: BufferGeometry, tas: Color) {
  if (g.getAttribute('color')) return;
  const p = g.getAttribute('position');
  const siva = c(TARZ.siva);
  const oran = [siva.r / tas.r, siva.g / tas.g, siva.b / tas.b];
  const renkler = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 3) {
    // Üçgenin ortası evdeyse bütün üçgen badanalı (kenarlar keskin, yüzün ortasında geçiş olmasın).
    const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3;
    const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3;
    const ev = x < EV_SINIRI_X && y > EV_ETEK_Y;
    for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) renkler[(i + k) * 3 + j] = ev ? oran[j] : 1;
  }
  g.setAttribute('color', new Float32BufferAttribute(renkler, 3));
}
function FenerModeli({ kesit, kesitUstu }: { kesit: boolean; kesitUstu?: number }) {
  const gltf = useLoader(GLTFLoader, FENER_MODELI, meshoptBagla);
  const dokular = useDokular();
  const { gl, camera } = useThree();
  const duzlemler = useMemo(() => [new Plane(), new Plane(), new Plane(), new Plane(), new Plane()], []);
  const { sahne, kule } = useMemo(() => {
    const kopya = gltf.scene.clone(true);
    const kule: { mesh: Mesh; asil: Material; kesik: Material; odada?: Material }[] = [];
    const yeniMalzeme = new Map<string, Material>();
    const birlesecek = new Map<Material, Mesh[]>();
    kopya.updateMatrixWorld(true);
    kopya.traverse((o) => {
      if (o instanceof Mesh) {
        o.castShadow = true;
        o.receiveShadow = true;
        const ad = (o.material as Material).name;
        const yeniRenk = MODEL_RENGI[ad];
        const doku: DokuAdi | null = MODEL_DOKUSU_FENER[ad] ?? modelDokusu(ad);
        if (yeniRenk || doku) {
          // Ortak tarz: rengi yeni renk (yoksa modelinki), dokulu olanlar dünyaya göre dokulu, hepsi mat.
          const anahtar = ORTAK_MALZEME[ad] ?? ad;
          let m = yeniMalzeme.get(anahtar);
          if (!m) {
            const c = new Color(yeniRenk ?? (o.material as MeshStandardMaterial).color);
            m = doku ? dokuluMalzeme(dokular, doku, c, doku === 'ahsap' ? 0.8 : 0.95, doku === 'beton' ? 0.25 : undefined) : new MeshStandardMaterial({ color: c, roughness: 0.95, metalness: 0, flatShading: (o.material as MeshStandardMaterial).flatShading });
            m.name = ad;
            yeniMalzeme.set(anahtar, m);
          }
          if (doku) o.geometry = modelYerlesimi(o, GORUNUS.dokuBoyu[doku]);
          // Bekçi evinin duvar taşı modelde kulenin kaidesiyle aynı malzeme (tas4, harc): evin duvarları dipteki taş sıranın üstünde
          // badanalı (görseldeki gibi; kulenin kaidesi taş kalır). Ayrım modelde yerden: kulenin ekseninden 3,2 m batıdaki parçalar ev.
          if (ad === 'tas4' || ad === 'harc') {
            badanaliEv(o.geometry, c(yeniRenk ?? '#FFFFFF'));
            (m as MeshStandardMaterial).vertexColors = true;
          }
          o.material = m;
        } else if (ad !== 'cam' && ad !== 'demir' && ad !== 'isik' && ad !== 'bakir' && ad !== 'kursun') {
          // Yeni rengi olmayan (çiçek, saksı, asma…): kendi renginde, mat.
          const m = (o.material as MeshStandardMaterial).clone();
          m.roughness = Math.max(m.roughness, 0.9);
          m.metalness = 0;
          o.material = m;
        }
        if (!KULE_PARCALARI.has(ad) && ad !== 'isik') {
          const liste = birlesecek.get(o.material as Material) ?? [];
          liste.push(o);
          birlesecek.set(o.material as Material, liste);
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
          // 15'te lamba kesilmez, parıltısı kısılır (yukarıdaki not).
          let odada: Material | undefined;
          if (ad === 'isik') {
            const l = (asil as MeshStandardMaterial).clone();
            l.emissiveIntensity = LAMBA_ODADA;
            odada = l;
          }
          kule.push({ mesh: o, asil, kesik, odada });
        }
      }
    });
    // Kulenin dışında aynı malzemeyi paylaşan parçalar tek çizim (kulenin parçaları kesit için ayrı kalır).
    for (const [, liste] of birlesecek) {
      if (liste.length < 2) continue;
      for (const o of liste) {
        o.updateWorldMatrix(true, false);
        o.matrix.copy(o.matrixWorld);
        o.matrix.decompose(o.position, o.quaternion, o.scale);
        o.removeFromParent();
      }
      for (const m of birlestir(liste)) kopya.add(m);
    }
    return { sahne: kopya, kule };
  }, [gltf, dokular, duzlemler]);
  useLayoutEffect(() => {
    gl.localClippingEnabled = kesit;
    for (const k of kule) {
      k.mesh.material = kesit ? (kesitUstu !== undefined && k.odada ? k.odada : k.kesik) : k.asil;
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
      // Gün ışığında (14 Aralık 2026) huzme daha soluk: açık gökte bütün ekranı sarıya boyamasın; 18'deki geçidin işareti yerde
      // (pistin aydınlanması) aynı kalır. Akşamda (?aksam=1) eskisi gibi.
      const k = Math.pow(1 - t, 0.9) * (AKSAM ? 0.3 : 0.14);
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

// Gök (eski akşam hâli; ?aksam=1): akşam (Kemal, 6 Aralık: tur akşam geçer). Ufukta kiremidin açık tonu, yukarıda lacivert; ayrı bir kubbe.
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
// Gün ışığı (14 Aralık 2026, ortak tarz): Zeytinyağı fabrikası ve Stadyum'la aynı güneş, dolgu ve gölge (src/sahne/GunIsigi.tsx).
// Gölge kutusu oynanan deliğin çevresini kaplar (eskiden bütün burnu 480 m'lik tek gölge dokusu kaplıyordu; pistteki gölge bulanıktı);
// önizlemede (delik oynanmıyorken) bütün burun. Telefon yavaşsa gölgeler kapanır.
function deliginCevresi(no: number | null): { hedef: [number, number, number]; kutu: number } | null {
  const d = no === null ? undefined : taslakDelik(no);
  if (!d) return null;
  const k = d.dunya.kutular;
  const x0 = Math.min(...k.map((b) => b.cx - b.kap));
  const x1 = Math.max(...k.map((b) => b.cx + b.kap));
  const z0 = Math.min(...k.map((b) => b.cz - b.kap));
  const z1 = Math.max(...k.map((b) => b.cz + b.kap));
  const y = Math.min(...k.map((b) => b.y0));
  const hedef = dunyaya(d, (x0 + x1) / 2, Math.max(y, -2), (z0 + z1) / 2);
  // Pistin yarı boyu ve çevresinde 6 m (duvar, ağaç, kaya gölgesi; DENEME).
  return { hedef, kutu: Math.max(x1 - x0, z1 - z0) / 2 + 6 };
}
// Yerden gelen dolgu: burnun kum-bej toprağının yansıması (Stadyum'un koyu toprak tonu yerine). Güneşe bakmayan yarlar ve kayalar
// koyu kahve değil, onaylanan görsellerdeki gibi sıcak bej kalır. DENEME.
const YER_YANSIMASI = '#B9A47C';
function GunIsigiFener({ oyna }: { oyna: number | null }) {
  const c = deliginCevresi(oyna);
  if (c) return <GunIsigi hedef={c.hedef} kutu={c.kutu} uzaklik={70} yakin={20} uzak={130} normalBias={0.04} yerRenk={YER_YANSIMASI} />;
  return <GunIsigi hedef={[-50, 45, -5]} kutu={240} uzaklik={420} yakin={10} uzak={1000} golgeBoyu={4096} bias={-0.0008} normalBias={0.4} yerRenk={YER_YANSIMASI} />;
}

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
  // Bir karenin bütün çizimleri (gölge geçişi dahil): sayaç kendiliğinden sıfırlanmaz, her karenin başında okunup sıfırlanır
  // (14 Aralık 2026; önceden yalnız son çizim geçişi sayılıyordu).
  useLayoutEffect(() => {
    gl.info.autoReset = false;
    return () => {
      gl.info.autoReset = true;
    };
  }, [gl]);
  useFrame(() => {
    (window as unknown as { __bilgi: unknown }).__bilgi = { ucgen: gl.info.render.triangles, cizim: gl.info.render.calls };
    gl.info.reset();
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
  // Deneme kancası (ekran görüntüsü için; oyunda düğmesi yok): önizlemede kamerayı verilen yere koyar (dünya koordinatı). 14 Aralık 2026:
  // Antigravity'nin Fener tarz görselleriyle oyunu aynı açıdan yan yana koymak için.
  useEffect(() => {
    (window as unknown as Record<string, unknown>).__fenerBakis = (konum: [number, number, number], hedef: [number, number, number]) => {
      camera.position.set(...konum);
      kontrol.target.set(...hedef);
      kontrol.update();
    };
  }, [camera, kontrol]);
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

// Dokular ve modeller inince çizilir; sahnenin ilk karesinde haber verir (Fener turunun "yükleniyor" yazısı kalkar).
function Yuklendi({ bildir }: { bildir: () => void }) {
  const oldu = useRef(false);
  useFrame(() => {
    if (oldu.current) return;
    oldu.current = true;
    bildir();
  });
  return null;
}

// Burnun 3B sahnesi: önizleme ve Fener turu (ana ekrandan, src/fener/FenerTuru.tsx) aynı sahneyi kullanır.
// oyna: oynanan taslak delik (null: önizleme, işaretler görünür).
// topaDon: "Topa dön" düğmesine her basışta artar (Fener turu; 9 Aralık 2026).
export function FenerSahnesi({ gorunus, sayac, oyna, yeniden, bildir, kontrolRef, topaDon = 0, acilis, yuklendi, sinir }: { gorunus: Gorunus; sayac: number; oyna: number | null; yeniden: number; bildir: (b: OyunBilgisi) => void; kontrolRef: { current: OrbitControls | null }; topaDon?: number; acilis?: YarimDelik | null; yuklendi?: () => void; sinir?: number }) {
  const [uzak, setUzak] = useState(true);
  const [isindi, setIsindi] = useState(false); // Fener turu: sahne "yükleniyor" yazısının arkasında ısınır (src/sahne/Isinma.tsx)
  // Topun önünde kalınca şeffaflaşabilen her şey (arazi, yollar, bitki ve kaya, duvarlar, fener, pistler; src/fener/Oyna.tsx).
  const engelRef = useRef<Group>(null);
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ fov: 40, near: 0.5, far: 4000, position: GORUNUSLER.genel.konum }} gl={{ preserveDrawingBuffer: true, antialias: true }}>
      <color attach="background" args={[AKSAM ? renk.lacivert : renk.krem]} />
      {AKSAM ? <Gok /> : <GunGogu yaricap={2600} />}
      {!AKSAM && <fog attach="fog" args={[renk.krem, 500, 2600]} />}
      {AKSAM ? <Isik /> : <GunIsigiFener oyna={oyna} />}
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
          <Siglik />
          {yuklendi && !isindi && <Isinma bitti={() => setIsindi(true)} />}
          {yuklendi && isindi && <Yuklendi bildir={yuklendi} />}
        </DokuluSahne>
      </Suspense>
      <Deniz />
      <KuyrukSiniri />
      {oyna === null && !ISARETSIZ && <Isaretler uzakGrup={uzak} />}
      <Kontrol gorunus={gorunus} sayac={sayac} kontrolRef={kontrolRef} uzaklikBildir={setUzak} />
      {OLCUM && <Olcum />}
      {oyna !== null && <OynaSahne key={`${oyna}-${yeniden}`} no={oyna} kontrol={kontrolRef} bildir={bildir} yeniden={yeniden} engel={engelRef} topaDon={topaDon} acilis={acilis} sinir={sinir} />}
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
