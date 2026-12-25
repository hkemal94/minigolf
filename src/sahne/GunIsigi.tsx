import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { BackSide, BufferGeometry, Color, CylinderGeometry, DirectionalLight, Float32BufferAttribute, IcosahedronGeometry, Mesh, SphereGeometry, type Material } from 'three';
import { GORUNUS } from '../oyun/ayarlar';
import { DENEME as GORUNUM_DENEMESI } from '../oyun/gorunumDenemesi';
import { Isinma } from './Isinma';
import { TARZ } from './tarz';

// ORTAK TARZ · ışık, gök, parça birleştirme ve zeytin ağacı (14 Aralık 2026). Zeytinyağı fabrikasının deneme deliğinde (#87) yapıldı;
// Kemal aynı tarzı Fener turu için istedi, iki tur da bunları kullanır (renkler src/sahne/tarz.ts). Değerler DENEME.

// ---------- Işık: Stadyum'un gün ışığı ----------
// Güneşin yönü, rengi, gücü; gökten ve yerden dolgu; gölge dokusu ve yumuşaklığı GORUNUS'tan (Stadyum'la aynı değerler).
// Gölge kutusu hedefin çevresini kaplar (kutu: yarı kenar, m); hedef değişince ışık da kayar (Fener'de oynanan deliğe göre).
// Telefonda akıcılık: kare hızı art arda iki ölçümde GORUNUS.golgeKapatFps'in altındaysa gölgeler kapanır (o açılış için;
// Stadyum gibi). ?kalite=yuksek ya da deneme kancası (?bot) açıkken ölçülmez, ?kalite=dusuk gölgesiz açar.
const ADRES = new URLSearchParams(window.location.search);
const KALITE = ADRES.get('kalite');

export type GunIsigiAyari = {
  hedef: readonly [number, number, number];
  kutu: number; // gölge kutusunun yarı kenarı (m)
  uzaklik: number; // güneşin hedeften uzaklığı (m; gölge kutusu bunun iki yanında)
  yakin?: number; // gölge kutusunun ışık yönündeki başı ve sonu (m; verilmezse uzaklik ∓ 2 × kutu)
  uzak?: number;
  golgeBoyu?: number; // gölge dokusunun kenarı (piksel; verilmezse GORUNUS.golgeBoyu)
  bias?: number;
  normalBias?: number;
  yerRenk?: string; // yerden gelen dolgunun rengi (verilmezse GORUNUS.yerRenk; Fener'de kum-bej toprağın yansıması)
};

export function GunIsigi({ hedef, kutu, uzaklik, yakin, uzak, golgeBoyu = GORUNUS.golgeBoyu, bias = -0.0003, normalBias = 0.02, yerRenk = GORUNUS.yerRenk }: GunIsigiAyari) {
  const { scene } = useThree();
  const isik = useMemo(() => {
    const i = new DirectionalLight(GORUNUS.gunesRenk, GORUNUS.gunesGuc);
    i.castShadow = KALITE !== 'dusuk';
    i.shadow.mapSize.set(golgeBoyu, golgeBoyu);
    i.shadow.radius = GORUNUM_DENEMESI.yeni ? GORUNUM_DENEMESI.golgeYumusaklik : 1;
    return i;
  }, [golgeBoyu]);
  const [hx, hy, hz] = hedef;
  useLayoutEffect(() => {
    const [gx, gy, gz] = GORUNUS.gunesYon;
    const uz = uzaklik / Math.hypot(gx, gy, gz);
    isik.position.set(hx + gx * uz, hy + gy * uz, hz + gz * uz);
    isik.target.position.set(hx, hy, hz);
    isik.target.updateMatrixWorld();
    const s = isik.shadow.camera;
    s.left = -kutu;
    s.right = kutu;
    s.top = kutu;
    s.bottom = -kutu;
    s.near = yakin ?? Math.max(0.5, uzaklik - 2 * kutu);
    s.far = uzak ?? uzaklik + 2 * kutu;
    s.updateProjectionMatrix();
    isik.shadow.bias = bias;
    isik.shadow.normalBias = normalBias;
    isik.shadow.needsUpdate = true;
  }, [isik, hx, hy, hz, kutu, uzaklik, yakin, uzak, bias, normalBias]);
  useLayoutEffect(() => {
    scene.add(isik, isik.target);
    return () => {
      scene.remove(isik, isik.target);
      isik.dispose();
    };
  }, [scene, isik]);
  const [golgeKapaniyor, setGolgeKapaniyor] = useState(false);
  const olcum = useRef({ sure: 0, kare: 0, bekleme: GORUNUS.olcumBekleme as number, dusuk: 0, bitti: KALITE !== null || ADRES.has('bot') });
  useFrame((s, gecen) => {
    const o = olcum.current;
    if (o.bitti || s.internal.priority > 0) return; // sahne ısınırken hız ölçülmez
    if (o.bekleme > 0) {
      o.bekleme -= gecen;
      return;
    }
    o.sure += gecen;
    o.kare += 1;
    if (o.sure < GORUNUS.olcumSuresi) return;
    o.dusuk = o.kare / o.sure < GORUNUS.golgeKapatFps ? o.dusuk + 1 : 0;
    o.sure = 0;
    o.kare = 0;
    if (o.dusuk >= 2) {
      o.bitti = true;
      setGolgeKapaniyor(true);
    }
  });
  // Gölgesiz hâl önce arkada hazırlanır, gölgeler sonra kapanır (Isinma.tsx).
  const golgesiz = useMemo(() => ({ yeni: () => void (isik.castShadow = false), eski: () => void (isik.castShadow = true) }), [isik]);
  const golgeyiKapat = () => {
    isik.castShadow = false;
    isik.shadow.map?.dispose();
    isik.shadow.map = null;
  };
  return (
    <>
      {golgeKapaniyor && <Isinma gecis={golgesiz} bitti={golgeyiKapat} />}
      <hemisphereLight args={[GORUNUS.gokRenk, yerRenk, GORUNUS.dolguGuc]} />
    </>
  );
}

// ---------- Gök: ufukta krem, tepede açık mavi ----------
export function GunGogu({ yaricap = 300 }: { yaricap?: number }) {
  const geo = useMemo(() => {
    const g = new SphereGeometry(yaricap, 24, 12);
    const p = g.getAttribute('position');
    const ufuk = new Color(TARZ.gokUfuk);
    const tepe = new Color(TARZ.gokTepe);
    const renkler: number[] = [];
    for (let i = 0; i < p.count; i++) {
      const t = Math.min(1, Math.max(0, p.getY(i) / yaricap));
      const c = ufuk.clone().lerp(tepe, Math.pow(t, 0.6));
      renkler.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new Float32BufferAttribute(renkler, 3));
    return g;
  }, [yaricap]);
  return (
    <mesh geometry={geo} renderOrder={-1}>
      <meshBasicMaterial vertexColors side={BackSide} depthWrite={false} fog={false} />
    </mesh>
  );
}

// ---------- Birleştirme: aynı malzemeli parçalar tek çizim (telefonda akıcılık) ----------
// Aynı malzemeyi (ve aynı gölge ayarını) paylaşan parçalar yerinde tek biçime birleştirilir; görünüş aynı kalır. Engelin arkasındaki
// topun şeffaflığı piksel piksel çalıştığı için birleşik parçada da aynı çalışır (src/oyun/seffaflik.ts).
export function birlestir(parcalar: Mesh[]): Mesh[] {
  const gruplar = new Map<Material, Map<boolean, BufferGeometry[]>>();
  for (const o of parcalar) {
    o.updateMatrix();
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    // Sıkıştırılmış modellerde (glTF quantization) köşeler -1..1'e sıkışmış tam sayı; yerine konunca taşar. Önce ondalığa çevrilir.
    for (const ad of ['position', 'normal', 'uv']) {
      const a = g.getAttribute(ad);
      if (!a || a.array instanceof Float32Array) continue;
      const yeni = new Float32Array(a.count * a.itemSize);
      for (let i = 0; i < a.count; i++) for (let k = 0; k < a.itemSize; k++) yeni[i * a.itemSize + k] = a.getComponent(i, k);
      g.setAttribute(ad, new Float32BufferAttribute(yeni, a.itemSize));
    }
    g.applyMatrix4(o.matrix);
    for (const ad of Object.keys(g.attributes)) if (ad !== 'position' && ad !== 'normal' && ad !== 'uv') g.deleteAttribute(ad);
    if (!g.getAttribute('normal')) g.computeVertexNormals();
    if (!g.getAttribute('uv')) g.setAttribute('uv', new Float32BufferAttribute(new Float32Array(g.getAttribute('position').count * 2), 2));
    g.clearGroups();
    o.geometry.dispose();
    const malzeme = o.material as Material;
    if (!gruplar.has(malzeme)) gruplar.set(malzeme, new Map());
    const golgeye = gruplar.get(malzeme)!;
    if (!golgeye.has(o.castShadow)) golgeye.set(o.castShadow, []);
    golgeye.get(o.castShadow)!.push(g);
  }
  const sonuc: Mesh[] = [];
  for (const [malzeme, golgeye] of gruplar)
    for (const [at, liste] of golgeye) {
      const birlesik = mergeGeometries(liste, false);
      liste.forEach((g) => g.dispose());
      if (!birlesik) continue;
      const m = new Mesh(birlesik, malzeme);
      m.castShadow = at;
      m.receiveShadow = true;
      sonuc.push(m);
    }
  return sonuc;
}

// ---------- Zeytin ağacı ----------
// Eğri gövde (iki parça) ve birkaç köşeli taç öbeği (low-poly). Bütün ağaçlar tek biçimin kopyası (gövde ve taç ikişer çizim).
// Ölçek 1'de boyu ≈ 2,9 m; gövdenin dibi y = 0.
export function agacBicimi(): { govde: BufferGeometry; tac: BufferGeometry } {
  const parca = (g: BufferGeometry, x: number, y: number, z: number, rx: number, ry: number, rz: number, s: [number, number, number] = [1, 1, 1]) => {
    const o = new Mesh(g);
    o.position.set(x, y, z);
    o.rotation.set(rx, ry, rz);
    o.scale.set(...s);
    o.updateMatrix();
    const k = (g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(o.matrix);
    g.dispose();
    for (const ad of Object.keys(k.attributes)) if (ad !== 'position' && ad !== 'normal') k.deleteAttribute(ad);
    return k;
  };
  const govde = mergeGeometries([parca(new CylinderGeometry(0.16, 0.24, 1.3, 7), 0, 0.6, 0, 0.22, 0, 0), parca(new CylinderGeometry(0.1, 0.15, 1.1, 6), 0.2, 1.55, 0.2, -0.22, 0, 0.2)])!;
  const taclar: BufferGeometry[] = [];
  for (let k = 0; k < 4; k++) {
    const a = k * 1.6;
    const o = 0.75 + ((k * 7) % 4) * 0.12;
    taclar.push(parca(new IcosahedronGeometry(1, 0), Math.cos(a) * 0.7, 2.25 + (k % 2) * 0.35, Math.sin(a) * 0.7, 0, a, 0, [o, o * 0.62, o]));
  }
  return { govde, tac: mergeGeometries(taclar)! };
}
