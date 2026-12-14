import { Suspense, createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  BackSide,
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  IcosahedronGeometry,
  LatheGeometry,
  Mesh,
  MeshStandardMaterial,
  Shape,
  SphereGeometry,
  TextureLoader,
  Vector2,
  type Group,
  type Material,
} from 'three';
import { m, type MetinAnahtari } from '../metinler';
import { renk } from '../sahne/renkler';
import { GORUNUS } from '../oyun/ayarlar';
import { DENEME as OLCU } from '../maket/olculer';
import { yay } from './plan';
import { BITKI_RENGI } from '../oyun/gorunumDenemesi';
import { dokuDosyalari, dokulariHazirla, dokuluMalzeme, dunyaYerlesimi, type DokuAdi, type Dokular } from '../oyun/dokular';
import { Simge } from '../marka/Simge';
import { OynaSahne, type OyunBilgisi } from '../fener/Oyna';
import { ARA_DUVAR, AVLU, BOLGELER, DELIK, ENGELLER, PIST, RENK, SUSLER, type Nokta, type ZeminTuru } from './plan';
import { ZEYTIN_DELIGI } from './delik';
import '../oyun/oyun.css';
import '../fener/fener.css';

// ?tur=zeytinyagi · ZEYTİNYAĞI FABRİKASI · TASLAK TUR, tek deneme deliği (Kemal, 13 Aralık 2026 soru turu: "Oyun bu görüntüye
// yaklaşsın, önce bir delik denenir"; görüntü: Antigravity'nin 11 Aralık "his" görselleri, gece-turu-gorseller dalı
// gorseller/2026-12-11/antigravity-is2-fabrika-1.jpg ve -2.jpg). Ana ekranda kartı yok; yalnız bu adresle açılır, öbür turlara
// dokunmaz. Kayıt, yıldız, pul yok. Oynanış Fener'in taslak delik sahnesi (src/fener/Oyna.tsx); pist, avlu, duvar, eşya burada
// kodla çizilir. Dokular Stadyum ve Fener'inkiler (docs/lisanslar.md; yeni doku, yeni model yok). Görünüşteki her şey DENEME.

const ZORLUK: Record<OyunBilgisi['zorluk'], MetinAnahtari> = { kolay: 'maket.zorluk.kolay', orta: 'maket.zorluk.orta', zor: 'maket.zorluk.zor', enZor: 'fener.onizleme.enZor' };
const DOKULAR: DokuAdi[] = ['cim', 'tas', 'ahsap', 'toprak'];
const ZEMIN_DOKUSU: Record<ZeminTuru, DokuAdi> = { cim: 'cim', tas: 'tas', tahta: 'ahsap' };
// Döşemenin taşları duvarın taşlarından küçük (aynı doku, daha sık; DENEME).
const DOSEME_DOKU_BOYU = 1.1;
const Y_AVLU = -PIST.kalinlik; // avlu döşemesinin üstü

const DokuBaglami = createContext<Dokular | null>(null);
const useDokular = () => useContext(DokuBaglami)!;
function DokuluSahne({ children }: { children: ReactNode }) {
  const gl = useThree((s) => s.gl);
  const yuklenen = useLoader(TextureLoader, dokuDosyalari(DOKULAR));
  const dokular = useMemo(() => dokulariHazirla(yuklenen, gl, DOKULAR), [yuklenen, gl]);
  return <DokuBaglami.Provider value={dokular}>{children}</DokuBaglami.Provider>;
}

// Plandaki çokgen (x, z) yatay bir levha olur: üstü yUst, kalınlığı kalinlik. Doku dünyaya göre yerleşir.
function levha(cokgen: readonly Nokta[], yUst: number, kalinlik: number, dokuBoyu: number): BufferGeometry {
  const sekil = new Shape(cokgen.map(([x, z]) => new Vector2(x, -z)));
  const g = new ExtrudeGeometry(sekil, { depth: kalinlik, bevelEnabled: false, curveSegments: 1 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, yUst - kalinlik, 0);
  const sonuc = dunyaYerlesimi(g, null, dokuBoyu);
  sonuc.computeVertexNormals();
  return sonuc;
}
// Eksenlere paralel kutu (dokulu).
function kutuGeo(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, dokuBoyu: number): BufferGeometry {
  const g = new BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return dunyaYerlesimi(g, null, dokuBoyu);
}
const golgeli = (o: Mesh, at = true) => {
  o.castShadow = at;
  o.receiveShadow = true;
  return o;
};

// ---------- Pist: zemin bölgeleri (çim, taş, tahta), kenar, delik ----------
function Pist() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const sonuc: Mesh[] = [];
    const malzeme = new Map<ZeminTuru, Material>();
    for (const t of ['cim', 'tas', 'tahta'] as ZeminTuru[]) malzeme.set(t, dokuluMalzeme(dokular, ZEMIN_DOKUSU[t], new Color(RENK[t]), 0.95));
    for (const b of BOLGELER) {
      const boy = b.tur === 'tas' ? DOSEME_DOKU_BOYU * 0.8 : GORUNUS.dokuBoyu[ZEMIN_DOKUSU[b.tur]];
      sonuc.push(golgeli(new Mesh(levha(b.cokgen, 0, PIST.kalinlik, boy), malzeme.get(b.tur)!), false));
    }
    // Kenar: fizikteki kutuların aynısı; parça birleşimleri yuvarlak (küçük silindir), Antigravity görselindeki gibi kesintisiz.
    const kiremit = new MeshStandardMaterial({ color: RENK.kenar, roughness: 0.6 });
    for (const p of ZEYTIN_DELIGI.zeytinParcalari) {
      if (p.tur !== 'kenar') continue;
      const k = p.kutu;
      const g = new BoxGeometry(k.hx * 2 - PIST.kenarEn, PIST.kenarYukseklik, PIST.kenarEn);
      const mm = new Mesh(g, kiremit);
      mm.position.set(k.cx, PIST.kenarYukseklik / 2, k.cz);
      mm.rotation.y = -Math.atan2(k.sin, k.cos);
      sonuc.push(golgeli(mm));
      const uc = new Mesh(new CylinderGeometry(PIST.kenarEn / 2, PIST.kenarEn / 2, PIST.kenarYukseklik, 10), kiremit);
      uc.position.set(k.cx + k.cos * (k.hx - PIST.kenarEn / 2), PIST.kenarYukseklik / 2, k.cz + k.sin * (k.hx - PIST.kenarEn / 2));
      sonuc.push(golgeli(uc));
    }
    return sonuc;
  }, [dokular]);
  return (
    <group>
      {parcalar.map((o, i) => (
        <primitive key={i} object={o} />
      ))}
      <DelikBayragi />
    </group>
  );
}

function DelikBayragi() {
  return (
    <group position={[DELIK[0], 0, DELIK[1]]}>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.004, 0]}>
        <circleGeometry args={[0.054, 24]} />
        <meshBasicMaterial color={RENK.delik} />
      </mesh>
      <mesh position={[0, OLCU.bayrakBoy / 2, 0]}>
        <cylinderGeometry args={[0.006, 0.006, OLCU.bayrakBoy, 6]} />
        <meshStandardMaterial color={renk.krem} />
      </mesh>
      <mesh position={[0.11, OLCU.bayrakBoy - 0.07, 0]}>
        <planeGeometry args={[0.22, 0.14]} />
        <meshStandardMaterial color={renk.kiremit} side={DoubleSide} />
      </mesh>
    </group>
  );
}

// ---------- Eşya: değirmen taşı, toprak küp, kesme taş, sandık, yalak ----------
// Toprak küpün yan kesiti (boyu 1, en geniş yarıçapı 1; yukarıda dar boyun ve ağız). DENEME.
const KUP_KESITI = [
  [0.0, 0.0],
  [0.55, 0.0],
  [0.85, 0.18],
  [1.0, 0.45],
  [0.9, 0.7],
  [0.6, 0.86],
  [0.42, 0.92],
  [0.46, 1.0],
].map(([r, y]) => new Vector2(r, y));
function kupGeo(yaricap: number, boy: number): BufferGeometry {
  const g = new LatheGeometry(KUP_KESITI, 12);
  g.scale(yaricap, boy, yaricap);
  return g;
}
// Değirmen taşı: kalın taş teker, ortasında delik (delik koyu bir silindirle gösterilir).
function degirmenTasi(cap: number, kalinlik: number, malzeme: Material, koyu: Material): Mesh[] {
  const tas = new Mesh(new CylinderGeometry(cap / 2, cap / 2, kalinlik, 22), malzeme);
  const delik = new Mesh(new CylinderGeometry(cap * 0.12, cap * 0.12, kalinlik + 0.01, 10), koyu);
  return [tas, delik];
}

function Esyalar() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const sonuc: Mesh[] = [];
    const tasM = dokuluMalzeme(dokular, 'tas', new Color(RENK.degirmen), 0.95);
    const blokM = dokuluMalzeme(dokular, 'tas', new Color(RENK.blok), 0.95);
    const koyu = new MeshStandardMaterial({ color: '#4A4238', roughness: 1 });
    const kupM = new MeshStandardMaterial({ color: RENK.kup, roughness: 0.85 });
    const sandikM = dokuluMalzeme(dokular, 'ahsap', new Color(RENK.sandik), 0.85);

    // Engel 1 · değirmen taşı (pistte, dik): yüzü yola bakar; altında taştan küçük bir yatak (top altından geçmesin).
    const g = ENGELLER.degirmen;
    for (const o of degirmenTasi(g.cap, g.kalinlik, tasM, koyu)) {
      o.rotation.z = Math.PI / 2;
      o.position.set(g.x, g.cap / 2 - 0.02, g.z);
      sonuc.push(golgeli(o));
    }
    sonuc.push(golgeli(new Mesh(kutuGeo(g.x - g.kalinlik / 2 - 0.01, g.x + g.kalinlik / 2 + 0.01, 0, 0.07, g.z - g.cap / 2, g.z + g.cap / 2, 1), blokM)));
    // Engel 2 · toprak küp (pistte).
    const k = ENGELLER.kup;
    const kup = new Mesh(kupGeo(k.yaricap, k.boy), kupM);
    kup.position.set(k.x, 0, k.z);
    sonuc.push(golgeli(kup));
    // Engel 3 · kesme taş blok (pistte).
    const b = ENGELLER.blok;
    sonuc.push(golgeli(new Mesh(kutuGeo(b.x - b.yari, b.x + b.yari, 0, b.boy, b.z - b.yari, b.z + b.yari, 0.8), blokM)));

    // Süs (avluda; oynanmaz).
    for (const d of SUSLER.degirmenTaslari) {
      const kal = d.cap * 0.22;
      for (const o of degirmenTasi(d.cap, kal, tasM, koyu)) {
        if (d.yatik) o.position.set(d.x, Y_AVLU + kal / 2, d.z);
        else {
          o.rotation.set(0, (d.aci * Math.PI) / 180, Math.PI / 2);
          o.position.set(d.x, Y_AVLU + d.cap / 2 - 0.02, d.z);
        }
        sonuc.push(golgeli(o));
      }
    }
    for (const s of SUSLER.kupler) {
      const o = new Mesh(kupGeo(0.2 * s.olcek, 0.6 * s.olcek), kupM);
      o.position.set(s.x, Y_AVLU, s.z);
      sonuc.push(golgeli(o));
    }
    for (const s of SUSLER.sandiklar) {
      const o = new Mesh(new BoxGeometry(s.boy, s.boy * 0.75, s.boy * 0.8), sandikM);
      o.position.set(s.x, Y_AVLU + s.boy * 0.375, s.z);
      o.rotation.y = (s.aci * Math.PI) / 180;
      sonuc.push(golgeli(o));
    }
    for (const y of SUSLER.yalak) {
      sonuc.push(golgeli(new Mesh(kutuGeo(y.x - y.en / 2, y.x + y.en / 2, Y_AVLU, Y_AVLU + 0.45, y.z - y.derin / 2, y.z + y.derin / 2, 1), blokM)));
      const ic = new Mesh(new BoxGeometry(y.en - 0.14, 0.02, y.derin - 0.14), koyu);
      ic.position.set(y.x, Y_AVLU + 0.451, y.z);
      sonuc.push(ic);
    }
    return sonuc;
  }, [dokular]);
  return (
    <group>
      {parcalar.map((o, i) => (
        <primitive key={i} object={o} />
      ))}
    </group>
  );
}

// ---------- Avlu: döşeme, duvarlar, dışarıda toprak ve zeytinler ----------
function Avlu() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const A = AVLU;
    const sonuc: Mesh[] = [];
    const doseme = dokuluMalzeme(dokular, 'tas', new Color(RENK.avlu), 0.95);
    const duvarM = dokuluMalzeme(dokular, 'tas', new Color(RENK.duvar), 0.95);
    const toprakM = dokuluMalzeme(dokular, 'toprak', new Color(RENK.toprak), 1);
    const ahsap = dokuluMalzeme(dokular, 'ahsap', new Color('#7A5A3C'), 0.85);
    const koyu = new MeshStandardMaterial({ color: '#5B5145', roughness: 1 });
    // Avlunun döşemesi ve dışarıdaki toprak.
    sonuc.push(golgeli(new Mesh(kutuGeo(A.x0, A.x1, Y_AVLU - 0.1, Y_AVLU, A.z0, A.z1, DOSEME_DOKU_BOYU), doseme), false));
    sonuc.push(golgeli(new Mesh(kutuGeo(A.x0 - 30, A.x1 + 30, Y_AVLU - 0.2, Y_AVLU - 0.02, A.z0 - 30, A.z1 + 30, GORUNUS.dokuBoyu.toprak), toprakM), false));

    const t = A.kalinlik;
    const yuk: number = A.duvarYuksek;
    const duvar = (x0: number, x1: number, z0: number, z1: number, y1 = yuk, y0 = Y_AVLU) => sonuc.push(golgeli(new Mesh(kutuGeo(x0, x1, y0, y1, z0, z1, GORUNUS.dokuBoyu.tas), duvarM)));
    // Pencere: duvarın yüzünde koyu girinti ve üstünde ahşap lento (Antigravity görselindeki gibi; DENEME).
    const pencereX = (x: number, z: number, yon: 1 | -1) => {
      const o = new Mesh(new BoxGeometry(0.6, 0.8, 0.04), koyu);
      o.position.set(x, 1.25, z + yon * 0.01);
      sonuc.push(o);
      sonuc.push(golgeli(new Mesh(kutuGeo(x - 0.45, x + 0.45, 1.68, 1.8, Math.min(z, z + yon * 0.1), Math.max(z, z + yon * 0.1), GORUNUS.dokuBoyu.ahsap), ahsap)));
    };
    const pencereZ = (x: number, z: number, yon: 1 | -1) => {
      const o = new Mesh(new BoxGeometry(0.04, 0.8, 0.6), koyu);
      o.position.set(x + yon * 0.01, 1.25, z);
      sonuc.push(o);
      sonuc.push(golgeli(new Mesh(kutuGeo(Math.min(x, x + yon * 0.1), Math.max(x, x + yon * 0.1), 1.68, 1.8, z - 0.45, z + 0.45, GORUNUS.dokuBoyu.ahsap), ahsap)));
    };
    // Arka duvar (-z): yüksek; ortada üçgen alın (beşgen kesit), iki pencere.
    duvar(A.x0 - t, A.x1 + t, A.z0 - t, A.z0);
    const alin = new Shape([new Vector2(1.0, yuk), new Vector2(3.2, yuk), new Vector2(2.1, yuk + 1.1)]);
    const alinG = new ExtrudeGeometry(alin, { depth: t, bevelEnabled: false });
    alinG.translate(0, 0, A.z0 - t);
    sonuc.push(golgeli(new Mesh(dunyaYerlesimi(alinG, null, GORUNUS.dokuBoyu.tas), duvarM)));
    pencereX(-0.4, A.z0, 1);
    pencereX(4.6, A.z0, 1);
    // Sol duvar (-x): arka yarısı yüksek (pencereli), kameraya yakın yarısı alçak (pisti örtmesin; DENEME).
    duvar(A.x0 - t, A.x0, A.z0, -4.0);
    duvar(A.x0 - t, A.x0, -4.0, A.z1, Y_AVLU + 1.1);
    pencereZ(A.x0, -6.5, 1);
    // Sağ duvar (+x): yüksek; ortasında kapı aralığı (ahşap lentolu), bir pencere.
    duvar(A.x1, A.x1 + t, A.z0, -5.4);
    duvar(A.x1, A.x1 + t, -4.0, A.z1);
    duvar(A.x1, A.x1 + t, -5.4, -4.0, yuk, 1.9);
    sonuc.push(golgeli(new Mesh(kutuGeo(A.x1 - 0.05, A.x1 + t + 0.05, 1.8, 1.92, -5.6, -3.8, GORUNUS.dokuBoyu.ahsap), ahsap)));
    pencereZ(A.x1, -8.4, -1);
    // Ön duvar (+z, kameranın yanı): alçak; ortada giriş aralığı.
    duvar(A.x0 - t, -0.9, A.z1, A.z1 + t, Y_AVLU + A.duvarAlcak);
    duvar(0.9, A.x1 + t, A.z1, A.z1 + t, Y_AVLU + A.duvarAlcak);
    // Ara duvar: kemerli geçidi olan iç duvar (kesiti planda; kalınlığı z boyunca).
    const ad = ARA_DUVAR;
    const y0 = Y_AVLU;
    const araSekil = new Shape([
      new Vector2(ad.x0, y0),
      new Vector2(ad.kapi.x0, y0),
      ...yay([(ad.kapi.x0 + ad.kapi.x1) / 2, ad.kapi.ust], (ad.kapi.x1 - ad.kapi.x0) / 2, 180, 0).map(([x, y]) => new Vector2(x, y)),
      new Vector2(ad.kapi.x1, y0),
      new Vector2(ad.x1, y0),
      new Vector2(ad.x1, ad.yukseklik),
      new Vector2(ad.x0, ad.yukseklik),
    ]);
    const araG = new ExtrudeGeometry(araSekil, { depth: ad.kalinlik, bevelEnabled: false });
    araG.translate(0, 0, ad.z - ad.kalinlik / 2);
    sonuc.push(golgeli(new Mesh(dunyaYerlesimi(araG, null, GORUNUS.dokuBoyu.tas), duvarM)));
    duvar(ad.x0 + 0.2, ad.x0 + 0.7, ad.z - ad.kalinlik / 2, ad.z + ad.kalinlik / 2, ad.yukseklik + 0.14, ad.yukseklik);
    // Duvarların üstünde yer yer taş sırası (düz çizgi kırılsın; DENEME).
    for (let x = A.x0 + 0.5, i = 0; x < A.x1 - 0.6; x += 1.3, i++) duvar(x, x + 0.5 + (i % 2) * 0.3, A.z0 - t, A.z0, yuk + 0.16, yuk);
    for (let i = 0; i < 8; i++) {
      const z = A.z0 + 0.6 + i * 1.5;
      if (z < -4.4) duvar(A.x0 - t, A.x0, z, z + 0.4 + (i % 3) * 0.2, yuk + 0.16, yuk);
      if (z < -5.6 || z > -3.8) duvar(A.x1, A.x1 + t, z, z + 0.4 + ((i + 1) % 3) * 0.2, yuk + 0.16, yuk);
    }
    return sonuc;
  }, [dokular]);
  return (
    <group>
      {parcalar.map((o, i) => (
        <primitive key={i} object={o} />
      ))}
      <Zeytinler />
    </group>
  );
}

// Zeytin ağacı: eğri gövde (iki parça) ve birkaç köşeli taç öbeği (low-poly; Fener'deki zeytinin renkleri).
function Zeytinler() {
  const parcalar = useMemo(() => {
    const govde = new MeshStandardMaterial({ color: BITKI_RENGI.govde, flatShading: true, roughness: 1 });
    const tac = new MeshStandardMaterial({ color: RENK.zeytin, flatShading: true, roughness: 1 });
    const sonuc: Mesh[] = [];
    SUSLER.zeytinler.forEach((z, i) => {
      const egim = 0.18 + (i % 3) * 0.06;
      const alt = new Mesh(new CylinderGeometry(0.16, 0.24, 1.3, 7), govde);
      alt.position.set(z.x, Y_AVLU + 0.6, z.z);
      alt.rotation.set(egim, i, 0);
      const ust = new Mesh(new CylinderGeometry(0.1, 0.15, 1.1, 6), govde);
      ust.position.set(z.x + Math.sin(i) * 0.25, Y_AVLU + 1.55, z.z + 0.2);
      ust.rotation.set(-egim, i, 0.2);
      sonuc.push(golgeli(alt), golgeli(ust));
      for (let k = 0; k < 4; k++) {
        const a = i * 1.7 + k * 1.6;
        const t = new Mesh(new IcosahedronGeometry(1, 0), tac);
        const o = 0.75 + ((k * 7 + i) % 4) * 0.12;
        t.scale.set(o, o * 0.62, o);
        t.position.set(z.x + Math.cos(a) * 0.7, Y_AVLU + 2.25 + (k % 2) * 0.35, z.z + Math.sin(a) * 0.7);
        t.rotation.y = a;
        sonuc.push(golgeli(t));
      }
    });
    return sonuc;
  }, []);
  return (
    <group>
      {parcalar.map((o, i) => (
        <primitive key={i} object={o} />
      ))}
    </group>
  );
}

// ---------- Gök, ışık, kamera ----------
// Gök: ufukta sıcak krem, tepede açık mavi (sabah; Antigravity görsellerindeki yumuşak sabah ışığı). DENEME.
function Gok() {
  const geo = useMemo(() => {
    const g = new SphereGeometry(300, 24, 12);
    const p = g.getAttribute('position');
    const ufuk = new Color(renk.krem);
    const tepe = new Color('#AFC8D8');
    const renkler: number[] = [];
    for (let i = 0; i < p.count; i++) {
      const t = Math.min(1, Math.max(0, p.getY(i) / 300));
      const c = ufuk.clone().lerp(tepe, Math.pow(t, 0.6));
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
    // Sabah güneşi: sol arkadan, alçak; gölgeler sağ öne düşer (görseldeki gibi duvarın gölgesi avluda). DENEME.
    const isik = new DirectionalLight('#FFEBD0', 2.2);
    isik.position.set(2 - 9, 11, -4 - 6);
    isik.target.position.set(2, 0, -4);
    isik.castShadow = true;
    isik.shadow.mapSize.set(2048, 2048);
    const s = isik.shadow.camera;
    s.left = -13;
    s.right = 13;
    s.top = 13;
    s.bottom = -13;
    s.near = 1;
    s.far = 40;
    isik.shadow.bias = -0.0006;
    isik.shadow.normalBias = 0.02;
    scene.add(isik, isik.target);
    return () => {
      scene.remove(isik, isik.target);
    };
  }, [scene]);
  return <hemisphereLight args={['#DDE6EE', '#8E7B5C', 1.15]} />;
}

function Kontrol({ kontrolRef }: { kontrolRef: { current: OrbitControls | null } }) {
  const { camera, gl } = useThree();
  const kontrol = useMemo(() => {
    const k = new OrbitControls(camera, gl.domElement);
    k.enableDamping = true;
    k.dampingFactor = 0.12;
    k.maxPolarAngle = Math.PI * 0.47;
    k.minDistance = 0.6;
    k.maxDistance = 30;
    k.screenSpacePanning = true;
    return k;
  }, [camera, gl]);
  useLayoutEffect(() => {
    kontrolRef.current = kontrol;
  }, [kontrol, kontrolRef]);
  useEffect(() => () => kontrol.dispose(), [kontrol]);
  useFrame(() => {
    kontrol.update();
    // Kamera döşemenin altına inmez.
    if (camera.position.y < 0.4) {
      camera.position.y = 0.4;
      camera.lookAt(kontrol.target);
    }
  });
  return null;
}

// Fizikteki hareketsiz kutular bu sahnede tek: pistin zemini, kenar ve üç engel (src/zeytinyagi/delik.ts).
export function ZeytinyagiSahnesi({ yeniden, bildir, kontrolRef, topaDon }: { yeniden: number; bildir: (b: OyunBilgisi) => void; kontrolRef: { current: OrbitControls | null }; topaDon: number }) {
  const engelRef = useRef<Group>(null);
  const d = ZEYTIN_DELIGI;
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ fov: 40, near: 0.1, far: 800, position: d.kamera }} gl={{ preserveDrawingBuffer: true, antialias: true }}>
      <color attach="background" args={[renk.krem]} />
      <fog attach="fog" args={[renk.krem, 40, 120]} />
      <Gok />
      <Isik />
      <Suspense fallback={null}>
        <DokuluSahne>
          <group ref={engelRef}>
            <Avlu />
            <Esyalar />
          </group>
          <Pist />
        </DokuluSahne>
      </Suspense>
      <Kontrol kontrolRef={kontrolRef} />
      <OynaSahne key={yeniden} no={d.no} delik={d} kontrol={kontrolRef} bildir={bildir} yeniden={yeniden} engel={engelRef} topaDon={topaDon} />
    </Canvas>
  );
}

export default function ZeytinyagiTuru() {
  const [yeniden, setYeniden] = useState(0);
  const [topaDon, setTopaDon] = useState(0);
  const [bilgi, setBilgi] = useState<OyunBilgisi | null>(null);
  const kontrolRef = useRef<OrbitControls | null>(null);
  const temiz = new URLSearchParams(window.location.search).has('temiz'); // ekran görüntüsü için düğmesiz (&temiz)
  const anaEkran = () => {
    window.location.href = import.meta.env.BASE_URL;
  };
  return (
    <div className="fo-sayfa">
      <ZeytinyagiSahnesi yeniden={yeniden} bildir={setBilgi} kontrolRef={kontrolRef} topaDon={topaDon} />
      <div className="fo-ust-kutu">
        <header className="fo-ust">
          <span className="fo-rozet">{m('zeytinyagi.rozet')}</span>
          <strong>
            {m('zeytinyagi.yer')} · {m('zeytinyagi.delik')}
          </strong>
          {bilgi && <small>{m('fener.oyna.durum', bilgi.vurus, bilgi.par, m(ZORLUK[bilgi.zorluk]))}</small>}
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
            <em>{m('oyna.ipucu')}</em>
          )}
        </header>
      </div>
      {!temiz && (
        <nav className="fo-alt">
          <button onClick={() => setYeniden((n) => n + 1)}>{m('oyna.yeniden')}</button>
          <button className="fo-topa-don" onClick={() => setTopaDon((n) => n + 1)} aria-label={m('oyna.topaDon')} title={m('oyna.topaDon')}>
            <Simge ad="topaDon" boy={20} kalinlik={1.8} />
          </button>
          <button className="secili" onClick={anaEkran}>
            {m('zeytinyagi.anaEkran')}
          </button>
        </nav>
      )}
    </div>
  );
}
