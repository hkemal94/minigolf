import { Suspense, createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  InstancedMesh,
  LatheGeometry,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Quaternion,
  Shape,
  TextureLoader,
  Vector2,
  Vector3,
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
import { GunGogu, GunIsigi, agacBicimi, birlestir } from '../sahne/GunIsigi';
import { ETEK, HARPUSTA } from '../sahne/tarz';
import { OynaSahne, type OyunBilgisi } from '../fener/Oyna';
import { ARA_DUVAR, AVLU, BINA, BOLGELER, DELIK, ENGELLER, PIST, RENK, SUSLER, zeytinlik, type Nokta, type ZeminTuru } from './plan';
import { ZEYTIN_DELIGI } from './delik';
import { EZME_TASI } from './planYeni';
import { ZEYTIN_10, ZEYTIN_3, ZEYTIN_6 } from './yeniDelik';
import { FabrikaOnu, YeniPist, Zeytinlik } from './YeniDelikler';
import type { TaslakDelik } from '../fener/deliklerTaslak';
import '../oyun/oyun.css';
import '../fener/fener.css';
import '../imperial/imperial.css'; // alt satırdaki delik seçici (iki önizlemede ortak)

// ?tur=zeytinyagi · ZEYTİNYAĞI FABRİKASI · TASLAK TUR: 1 (deneme deliği, açılışta), 3, 6 ve 10 (22 Aralık 2026; &delik=N, alttaki listeyle
// geçilir). İlk delik (Kemal, 13 Aralık 2026 soru turu: "Oyun bu görüntüye
// yaklaşsın, önce bir delik denenir"; görüntü: Antigravity'nin 11 Aralık "his" görselleri, gece-turu-gorseller dalı
// gorseller/2026-12-11/antigravity-is2-fabrika-1.jpg ve -2.jpg). Ana ekranda kartı yok; yalnız bu adresle açılır, öbür turlara
// dokunmaz. Kayıt, yıldız, pul yok. Oynanış Fener'in taslak delik sahnesi (src/fener/Oyna.tsx); pist, avlu, duvar, eşya burada
// kodla çizilir. Dokular Stadyum ve Fener'inkiler (docs/lisanslar.md; yeni doku, yeni model yok). Görünüşteki her şey DENEME.

const ZORLUK: Record<OyunBilgisi['zorluk'], MetinAnahtari> = { kolay: 'maket.zorluk.kolay', orta: 'maket.zorluk.orta', zor: 'maket.zorluk.zor', enZor: 'fener.onizleme.enZor' };
const DOKULAR: DokuAdi[] = ['cim', 'tas', 'ahsap', 'toprak', 'beton'];
const ZEMIN_DOKUSU: Record<ZeminTuru, DokuAdi> = { cim: 'cim', tas: 'tas', tahta: 'ahsap' };
// Döşemenin taşları duvarın taşlarından küçük (aynı doku, daha sık; DENEME).
const DOSEME_DOKU_BOYU = 1.1;
const Y_AVLU = -PIST.kalinlik; // avlu döşemesinin üstü

const DokuBaglami = createContext<Dokular | null>(null);
export const useDokular = () => useContext(DokuBaglami)!;
export function DokuluSahne({ children }: { children: ReactNode }) {
  const gl = useThree((s) => s.gl);
  const yuklenen = useLoader(TextureLoader, dokuDosyalari(DOKULAR));
  const dokular = useMemo(() => dokulariHazirla(yuklenen, gl, DOKULAR), [yuklenen, gl]);
  return <DokuBaglami.Provider value={dokular}>{children}</DokuBaglami.Provider>;
}

// Plandaki çokgen (x, z) yatay bir levha olur: üstü yUst, kalınlığı kalinlik. Doku dünyaya göre yerleşir.
export function levha(cokgen: readonly Nokta[], yUst: number, kalinlik: number, dokuBoyu: number): BufferGeometry {
  const sekil = new Shape(cokgen.map(([x, z]) => new Vector2(x, -z)));
  const g = new ExtrudeGeometry(sekil, { depth: kalinlik, bevelEnabled: false, curveSegments: 1 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, yUst - kalinlik, 0);
  const sonuc = dunyaYerlesimi(g, null, dokuBoyu);
  sonuc.computeVertexNormals();
  return sonuc;
}
// Eksenlere paralel kutu (dokulu).
export function kutuGeo(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, dokuBoyu: number): BufferGeometry {
  const g = new BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return dunyaYerlesimi(g, null, dokuBoyu);
}
export const golgeli = (o: Mesh, at = true) => {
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
    return birlestir(sonuc);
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

export function DelikBayragi({ yer = DELIK }: { yer?: Nokta }) {
  return (
    <group position={[yer[0], 0, yer[1]]}>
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

export function Parcalar({ parcalar }: { parcalar: Mesh[] }) {
  useEffect(() => () => parcalar.forEach((o) => o.geometry.dispose()), [parcalar]);
  return (
    <group>
      {parcalar.map((o, i) => (
        <primitive key={i} object={o} />
      ))}
    </group>
  );
}

// Bir parçayı yerine koyar (konum, y ekseni dönüşü) ve listeye ekler.
function yerlestir(liste: Mesh[], o: Mesh, x: number, y: number, z: number, donus = 0, at = true): Mesh {
  o.position.set(x, y, z);
  o.rotation.y = donus;
  liste.push(golgeli(o, at));
  return o;
}

// ---------- Eşya: değirmen, toprak küp, kesme taş, sandık, zeytin kasası, teneke, yalak ----------
// Kooperatifin çalışan fabrikası (Kemal, 14 Aralık 2026): eşya bakımlı, yerli yerinde; kırık, devrik, yosunlu bir şey yok.
// Toprak küpün yan kesiti (boyu 1, en geniş yarıçapı 1; yukarıda dar boyun ve ağız). DENEME.
const KUP_KESITI = [
  [0.0, 0.0],
  [0.55, 0.0],
  [0.85, 0.18],
  [1.0, 0.45],
  [0.9, 0.7],
  [0.6, 0.86],
  [0.42, 0.92],
  [0.5, 0.97],
  [0.46, 1.0],
].map(([r, y]) => new Vector2(r, y));
function kupGeo(yaricap: number, boy: number): BufferGeometry {
  const g = new LatheGeometry(KUP_KESITI, 14);
  g.scale(yaricap, boy, yaricap);
  return g;
}
// Değirmen taşı: kalın taş teker, ortasında delik (delik koyu bir silindirle gösterilir).
function degirmenTasi(cap: number, kalinlik: number, malzeme: Material, koyu: Material): Mesh[] {
  const tas = new Mesh(new CylinderGeometry(cap / 2, cap / 2, kalinlik, 22), malzeme);
  const delik = new Mesh(new CylinderGeometry(cap * 0.12, cap * 0.12, kalinlik + 0.01, 10), koyu);
  return [tas, delik];
}
// Ezme düzeninin taban taşı: kenarı hafif yüksek yuvarlak tekne (yan kesit, yarıçap 1). DENEME.
const TABAN_KESITI = [
  [0.0, 0.0],
  [1.0, 0.0],
  [1.0, 1.0],
  [0.9, 1.0],
  [0.88, 0.72],
  [0.0, 0.72],
].map(([r, y]) => new Vector2(r, y));

// 3. deliğin pisti ezme taşının çevresinden döner: oradaki sandık kalkar (planYeni.ts → EZME_TASI).
export const EZME_YANI = (s: { x: number; z: number }) => Math.hypot(s.x - EZME_TASI.m[0], s.z - EZME_TASI.m[1]) < 2.1;

const KASA = { en: 0.5, boy: 0.3, derin: 0.35 } as const; // zeytin kasası (m; DENEME)
const TENEKE = { en: 0.24, boy: 0.34 } as const; // kare yağ tenekesi (m; DENEME)

// pist1: 1. deliğin engelleri ve onun pistinin yerini tutan süsler (3. delikte pist başka yerden geçer; engeller çizilmez).
export function Esyalar({ pist1 = true }: { pist1?: boolean }) {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const sonuc: Mesh[] = [];
    const tasM = dokuluMalzeme(dokular, 'tas', new Color(RENK.degirmen), 0.95);
    const blokM = dokuluMalzeme(dokular, 'tas', new Color(RENK.blok), 0.95);
    const koyu = new MeshStandardMaterial({ color: '#4A4238', roughness: 1 });
    const kupM = new MeshStandardMaterial({ color: RENK.kup, roughness: 0.7 });
    const sandikM = dokuluMalzeme(dokular, 'ahsap', new Color(RENK.sandik), 0.85);
    const zeytinM = new MeshStandardMaterial({ color: RENK.zeytinTanesi, roughness: 0.55, flatShading: true });
    const tenekeM = new MeshStandardMaterial({ color: RENK.teneke, roughness: 0.45, metalness: 0.3 });
    const ahsapM = dokuluMalzeme(dokular, 'ahsap', new Color('#7A5A3C'), 0.85);

    // Engel 1 · değirmen taşı (pistte, dik): yüzü yola bakar; altında taştan küçük bir yatak (top altından geçmesin).
    if (pist1) {
    const g = ENGELLER.degirmen;
    for (const o of degirmenTasi(g.cap, g.kalinlik, tasM, koyu)) {
      o.rotation.z = Math.PI / 2;
      o.position.set(g.x, g.cap / 2 - 0.02, g.z);
      sonuc.push(golgeli(o));
    }
    sonuc.push(golgeli(new Mesh(kutuGeo(g.x - g.kalinlik / 2 - 0.01, g.x + g.kalinlik / 2 + 0.01, 0, 0.07, g.z - g.cap / 2, g.z + g.cap / 2, 1), blokM)));
    // Engel 2 · toprak küp (pistte).
    const k = ENGELLER.kup;
    yerlestir(sonuc, new Mesh(kupGeo(k.yaricap, k.boy), kupM), k.x, 0, k.z);
    // Engel 3 · kesme taş blok (pistte).
    const b = ENGELLER.blok;
    sonuc.push(golgeli(new Mesh(kutuGeo(b.x - b.yari, b.x + b.yari, 0, b.boy, b.z - b.yari, b.z + b.yari, 0.8), blokM)));
    }

    // Süs (avluda; oynanmaz).
    for (const d of SUSLER.degirmenTaslari) {
      if (d.yatik) {
        // Ezme düzeni: taban taşı, üstünde dik taş, ortada ahşap mil ve kol (sergi gibi; bakımlı).
        const R = d.cap / 2;
        const tabanBoy = 0.34;
        const taban = new Mesh(new LatheGeometry(TABAN_KESITI, 24), tasM);
        taban.scale.set(R, tabanBoy, R);
        yerlestir(sonuc, taban, d.x, Y_AVLU, d.z);
        const ust = Y_AVLU + tabanBoy * 0.72;
        const dikCap = d.cap * 0.52;
        for (const o of degirmenTasi(dikCap, 0.16, tasM, koyu)) {
          o.rotation.set(0, 0.5, Math.PI / 2, 'YXZ');
          o.position.set(d.x + Math.cos(0.5) * R * 0.42, ust + dikCap / 2, d.z - Math.sin(0.5) * R * 0.42);
          sonuc.push(golgeli(o));
        }
        yerlestir(sonuc, new Mesh(new CylinderGeometry(0.05, 0.06, 0.95, 8), ahsapM), d.x, ust + 0.47, d.z);
        const kol = new Mesh(new CylinderGeometry(0.03, 0.03, R * 1.5, 6), ahsapM);
        kol.rotation.set(0, 0.5, Math.PI / 2, 'YXZ');
        kol.position.set(d.x + Math.cos(0.5) * R * 0.5, ust + dikCap / 2, d.z - Math.sin(0.5) * R * 0.5);
        sonuc.push(golgeli(kol));
      } else {
        const kal = d.cap * 0.22;
        for (const o of degirmenTasi(d.cap, kal, tasM, koyu)) {
          o.rotation.set(0, (d.aci * Math.PI) / 180, Math.PI / 2);
          o.position.set(d.x, Y_AVLU + d.cap / 2 - 0.02, d.z);
          sonuc.push(golgeli(o));
        }
      }
    }
    for (const s of SUSLER.kupler) yerlestir(sonuc, new Mesh(kupGeo(0.2 * s.olcek, 0.6 * s.olcek), kupM), s.x, Y_AVLU, s.z);
    for (const s of SUSLER.sandiklar) {
      if (!pist1 && EZME_YANI(s)) continue;
      const o = new Mesh(new BoxGeometry(s.boy, s.boy * 0.75, s.boy * 0.8), sandikM);
      yerlestir(sonuc, o, s.x, Y_AVLU + s.boy * 0.375, s.z, (s.aci * Math.PI) / 180);
    }
    // Zeytin kasaları: tahta kasa, yanlarında çıta aralıkları; en üsttekinin içi zeytin dolu.
    for (const s of SUSLER.kasalar) {
      const aci = (s.aci * Math.PI) / 180;
      for (let kat = 0; kat < s.kat; kat++) {
        const y = Y_AVLU + kat * KASA.boy;
        yerlestir(sonuc, new Mesh(new BoxGeometry(KASA.en, KASA.boy - 0.01, KASA.derin), sandikM), s.x, y + KASA.boy / 2, s.z, aci);
        for (const yy of [0.1, 0.2]) {
          const aralik = new Mesh(new BoxGeometry(KASA.en + 0.006, 0.012, KASA.derin + 0.006), koyu);
          yerlestir(sonuc, aralik, s.x, y + yy, s.z, aci, false);
        }
      }
      const dolgu = new Mesh(new BoxGeometry(KASA.en - 0.05, 0.03, KASA.derin - 0.05), zeytinM);
      yerlestir(sonuc, dolgu, s.x, Y_AVLU + s.kat * KASA.boy - 0.01, s.z, aci, false);
    }
    // Yağ tenekeleri: sol duvarın dibinde sıra (yazısız).
    for (const t of SUSLER.tenekeler)
      for (let i = 0; i < t.sira; i++) {
        const z = t.z - i * (TENEKE.en + 0.03);
        yerlestir(sonuc, new Mesh(new BoxGeometry(TENEKE.en, TENEKE.boy, TENEKE.en), tenekeM), t.x, Y_AVLU + TENEKE.boy / 2, z);
        yerlestir(sonuc, new Mesh(new CylinderGeometry(0.025, 0.025, 0.03, 8), tenekeM), t.x + 0.06, Y_AVLU + TENEKE.boy + 0.015, z + 0.06, 0, false);
      }
    for (const y of SUSLER.yalak) {
      sonuc.push(golgeli(new Mesh(kutuGeo(y.x - y.en / 2, y.x + y.en / 2, Y_AVLU, Y_AVLU + 0.45, y.z - y.derin / 2, y.z + y.derin / 2, 1), blokM)));
      const ic = new Mesh(new BoxGeometry(y.en - 0.14, 0.02, y.derin - 0.14), koyu);
      ic.position.set(y.x, Y_AVLU + 0.451, y.z);
      sonuc.push(golgeli(ic, false));
    }
    return birlestir(sonuc);
  }, [dokular, pist1]);
  return <Parcalar parcalar={parcalar} />;
}

// ---------- Avlu ve fabrika binası: döşeme, sıvalı duvarlar, kiremit çatı, kapı ve pencereler ----------
// Kemal (14 Aralık 2026): tur kooperatifin fabrikasında (Çiftlik; 1950, modern ve küçük, faaliyette), duvarlar sağlam ve
// bakımlı. Duvarlar sıvalı ve badanalı, dipte taş etek, üstte taş harpusta; arka duvar fabrika binasının cephesi (kiremit çatı,
// yeşil doğramalı kapı ve pencereler). Künyede binanın biçimi yok: yalnız görünüş, kanon değil. Tabela, yazı, logo yok. DENEME.
// Taş eteğin ve harpustanın ölçüsü ortak tarzdan (src/sahne/tarz.ts → ETEK, HARPUSTA; Fener'in taş setleri de aynı).

export function Avlu() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const A = AVLU;
    const B = BINA;
    const sonuc: Mesh[] = [];
    const doseme = dokuluMalzeme(dokular, 'tas', new Color(RENK.avlu), 0.95);
    const sivaM = dokuluMalzeme(dokular, 'beton', new Color(RENK.siva), 0.95, 0.25);
    const etekM = dokuluMalzeme(dokular, 'tas', new Color(RENK.harpusta), 0.95);
    const toprakM = dokuluMalzeme(dokular, 'toprak', new Color(RENK.toprak), 1);
    const dogramaM = dokuluMalzeme(dokular, 'ahsap', new Color(RENK.dograma), 0.7, 0.4);
    const catiM = new MeshStandardMaterial({ color: RENK.cati, roughness: 0.85 });
    const camM = new MeshStandardMaterial({ color: '#2F3A44', roughness: 0.25, metalness: 0.1 });
    const koyu = new MeshStandardMaterial({ color: '#4A4238', roughness: 1 });
    const t = A.kalinlik;
    const yuk: number = A.duvarYuksek;
    const SIVA_BOY = GORUNUS.dokuBoyu.beton;
    const TAS_BOY = GORUNUS.dokuBoyu.tas;

    // Avlunun döşemesi ve dışarıdaki toprak.
    sonuc.push(golgeli(new Mesh(kutuGeo(A.x0, A.x1, Y_AVLU - 0.1, Y_AVLU, A.z0, A.z1, DOSEME_DOKU_BOYU), doseme), false));
    sonuc.push(golgeli(new Mesh(kutuGeo(A.x0 - 30, A.x1 + 30, Y_AVLU - 0.2, Y_AVLU - 0.02, A.z0 - 30, A.z1 + 30, GORUNUS.dokuBoyu.toprak), toprakM), false));

    // Duvar: dipte taş etek (hafif taşkın), gövde sıvalı, üstte taş harpusta (iki yana taşar). Kesintisiz, düz; mazgal yok.
    const duvar = (x0: number, x1: number, z0: number, z1: number, y1 = yuk, y0 = Y_AVLU, harpusta = true) => {
      const etek = Math.min(ETEK, (y1 - y0) * 0.45);
      const xAlong = x1 - x0 > z1 - z0;
      const tx = xAlong ? 0 : 0.025;
      const tz = xAlong ? 0.025 : 0;
      if (y0 < Y_AVLU + 0.01) sonuc.push(golgeli(new Mesh(kutuGeo(x0 - tx, x1 + tx, y0, y0 + etek, z0 - tz, z1 + tz, TAS_BOY), etekM)));
      const govdeAlt = y0 < Y_AVLU + 0.01 ? y0 + etek : y0;
      sonuc.push(golgeli(new Mesh(kutuGeo(x0, x1, govdeAlt, y1, z0, z1, SIVA_BOY), sivaM)));
      if (!harpusta) return;
      const hx = xAlong ? 0 : HARPUSTA.tasma;
      const hz = xAlong ? HARPUSTA.tasma : 0;
      sonuc.push(golgeli(new Mesh(kutuGeo(x0 - hx, x1 + hx, y1, y1 + HARPUSTA.boy, z0 - hz, z1 + hz, TAS_BOY), etekM)));
    };

    // Kapı ve pencere yerel olarak çizilir (yüzü +z'ye bakar, merkez x = 0, taban y = 0) sonra duvarın yüzüne konur.
    const yuzeKoy = (yerel: Mesh[], x: number, z: number, donus: number) => {
      for (const o of yerel) {
        const k = o.position.clone();
        o.position.set(x + k.x * Math.cos(donus) + k.z * Math.sin(donus), Y_AVLU + k.y, z - k.x * Math.sin(donus) + k.z * Math.cos(donus));
        o.rotation.y += donus;
        sonuc.push(golgeli(o, false));
      }
    };
    const kutuYerel = (en: number, boy: number, derin: number, x: number, y: number, z: number, malzeme: Material) => {
      const o = new Mesh(new BoxGeometry(en, boy, derin), malzeme);
      o.position.set(x, y, z);
      return o;
    };
    // Pencere: taş denizlik, yeşil doğrama çerçevesi, koyu cam, ortada haç kayıt. DENEME.
    const pencere = (x: number, z: number, donus: number) => {
      const en = 0.7;
      const boy = 0.95;
      const alt = 0.9 - Y_AVLU;
      const c = 0.06;
      yuzeKoy(
        [
          kutuYerel(en, boy, 0.02, 0, alt + boy / 2, 0.005, camM),
          kutuYerel(en + c, c, 0.05, 0, alt + boy + c / 2, 0.02, dogramaM),
          kutuYerel(en + c, c, 0.05, 0, alt - c / 2, 0.02, dogramaM),
          kutuYerel(c, boy, 0.05, -en / 2, alt + boy / 2, 0.02, dogramaM),
          kutuYerel(c, boy, 0.05, en / 2, alt + boy / 2, 0.02, dogramaM),
          kutuYerel(0.035, boy, 0.04, 0, alt + boy / 2, 0.02, dogramaM),
          kutuYerel(en, 0.035, 0.04, 0, alt + boy * 0.6, 0.02, dogramaM),
          kutuYerel(en + 0.2, 0.06, 0.12, 0, alt - c - 0.03, 0.05, etekM),
        ],
        x,
        z,
        donus,
      );
    };
    // Kapı: iki kanatlı, yeşil boyalı tahta (kapalı), taş söve. Kanatların arasında ince aralık. DENEME.
    const kapi = (x: number, z: number, en: number, boy: number, donus: number) => {
      const s = 0.12;
      yuzeKoy(
        [
          // Kanatlar duvarın taş eteğinin önünde (etek 0,025 m taşar; yüzler üst üste binip titremesin).
          kutuYerel(en / 2 - 0.01, boy, 0.05, -en / 4, boy / 2, 0.03, dogramaM),
          kutuYerel(en / 2 - 0.01, boy, 0.05, en / 4, boy / 2, 0.03, dogramaM),
          kutuYerel(0.02, boy, 0.04, 0, boy / 2, 0.025, koyu),
          kutuYerel(s, boy + s, 0.12, -en / 2 - s / 2, (boy + s) / 2, 0.04, etekM),
          kutuYerel(s, boy + s, 0.12, en / 2 + s / 2, (boy + s) / 2, 0.04, etekM),
          kutuYerel(en + 2 * s, s, 0.14, 0, boy + s / 2, 0.045, etekM),
          // Kanatlarda yatay kayıtlar (çıta).
          kutuYerel(en - 0.06, 0.04, 0.06, 0, boy * 0.33, 0.045, dogramaM),
          kutuYerel(en - 0.06, 0.04, 0.06, 0, boy * 0.7, 0.045, dogramaM),
        ],
        x,
        z,
        donus,
      );
    };

    // Fabrika binası: arka duvar cephesi; binanın yanları, arkası, üçgen alınları ve iki yana akan kiremit çatı.
    const zOn = A.z0; // cephenin avluya bakan yüzü
    const zArka = A.z0 - B.derinlik; // binanın arka yüzü
    // Binanın duvarlarında harpusta yok (üstü çatının saçağı altında kalır).
    duvar(A.x0 - t, A.x1 + t, zOn - t, zOn, yuk, Y_AVLU, false); // cephe (eski arka duvar)
    duvar(A.x0 - t, A.x0, zArka, zOn - t, yuk, Y_AVLU, false);
    duvar(A.x1, A.x1 + t, zArka, zOn - t, yuk, Y_AVLU, false);
    duvar(A.x0 - t, A.x1 + t, zArka, zArka + t, yuk, Y_AVLU, false);
    const zOrta = (zOn + zArka) / 2;
    const yari = (zOn - zArka) / 2;
    const egim = Math.atan2(B.mahyaYukseklik, yari);
    // Alınlar (üçgen, sıvalı): binanın iki yanında.
    for (const xBas of [A.x0 - t, A.x1]) {
      const sekil = new Shape([new Vector2(-zOn, yuk), new Vector2(-zArka, yuk), new Vector2(-zOrta, yuk + B.mahyaYukseklik)]);
      const ag = new ExtrudeGeometry(sekil, { depth: t, bevelEnabled: false });
      ag.rotateY(Math.PI / 2);
      ag.translate(xBas, 0, 0);
      const o = new Mesh(dunyaYerlesimi(ag, null, SIVA_BOY), sivaM);
      o.geometry.computeVertexNormals();
      sonuc.push(golgeli(o));
    }
    // Çatı: iki eğik levha (saçak cepheden ve arkadan taşar), üstünde kiremit sıraları ve mahya.
    const catiEn = A.x1 - A.x0 + 2 * t + 0.5;
    const catiX = (A.x0 + A.x1) / 2;
    const levhaBoy = Math.hypot(yari, B.mahyaYukseklik) + B.sacak / Math.cos(egim);
    for (const yon of [1, -1]) {
      // yon 1: avluya bakan yüz (+z), -1: arka yüz.
      const altZ = zOrta + yon * (yari + B.sacak);
      const altY = yuk - B.sacak * Math.tan(egim);
      const ustZ = zOrta;
      const ustY = yuk + B.mahyaYukseklik;
      const nY = Math.cos(egim);
      const nZ = yon * Math.sin(egim);
      const levha = new Mesh(new BoxGeometry(catiEn, 0.08, levhaBoy), catiM);
      levha.rotation.x = yon * egim;
      levha.position.set(catiX, (altY + ustY) / 2 + nY * 0.04, (altZ + ustZ) / 2 + nZ * 0.04);
      sonuc.push(golgeli(levha));
      // Kiremit sıraları: eğim boyunca aralıklı yatay çıkıntılar (oluklu görünüş).
      const sira = Math.floor(levhaBoy / 0.26);
      for (let i = 0; i < sira; i++) {
        const u = (i + 0.5) / sira;
        const o = new Mesh(new BoxGeometry(catiEn, 0.05, 0.07), catiM);
        o.rotation.x = yon * egim;
        o.position.set(catiX, altY + (ustY - altY) * u + nY * 0.1, altZ + (ustZ - altZ) * u + nZ * 0.1);
        sonuc.push(golgeli(o, false));
      }
    }
    const mahya = new Mesh(new CylinderGeometry(0.08, 0.08, catiEn, 8), catiM);
    mahya.rotation.z = Math.PI / 2;
    mahya.position.set(catiX, yuk + B.mahyaYukseklik + 0.08, zOrta);
    sonuc.push(golgeli(mahya));
    // Cephede kapı ve pencereler (avluya bakar).
    kapi((B.kapi.x0 + B.kapi.x1) / 2, zOn, B.kapi.x1 - B.kapi.x0, B.kapi.ust - Y_AVLU, 0);
    pencere(-0.4, zOn, 0);
    pencere(1.6, zOn, 0);
    pencere(4.65, zOn, 0);

    // Sol duvar (-x): arka yarısı yüksek (pencereli), kameraya yakın yarısı alçak (pisti örtmesin; DENEME).
    duvar(A.x0 - t, A.x0, A.z0, -4.0);
    duvar(A.x0 - t, A.x0, -4.0, A.z1, Y_AVLU + 1.1);
    pencere(A.x0, -6.5, Math.PI / 2);
    // Sağ duvar (+x): yüksek; ortasında kapı (kapalı, iki kanat), bir pencere.
    duvar(A.x1, A.x1 + t, A.z0, -5.4);
    duvar(A.x1, A.x1 + t, -4.0, A.z1);
    duvar(A.x1, A.x1 + t, -5.4, -4.0, yuk, 1.9);
    kapi(A.x1, -4.7, 1.4 - 0.24, 1.9 - Y_AVLU - 0.12, -Math.PI / 2);
    pencere(A.x1, -8.4, -Math.PI / 2);
    // Ön duvar (+z, kameranın yanı): alçak; ortada giriş, iki yanında taş babalar.
    duvar(A.x0 - t, -0.9, A.z1, A.z1 + t, Y_AVLU + A.duvarAlcak);
    duvar(0.9, A.x1 + t, A.z1, A.z1 + t, Y_AVLU + A.duvarAlcak);
    for (const x of [-0.9 - t / 2 + 0.2, 0.9 + t / 2 - 0.2]) {
      sonuc.push(golgeli(new Mesh(kutuGeo(x - 0.25, x + 0.25, Y_AVLU, Y_AVLU + 1.0, A.z1 - 0.05, A.z1 + t + 0.05, TAS_BOY), etekM)));
      sonuc.push(golgeli(new Mesh(kutuGeo(x - 0.3, x + 0.3, Y_AVLU + 1.0, Y_AVLU + 1.1, A.z1 - 0.1, A.z1 + t + 0.1, TAS_BOY), etekM)));
    }
    // Ara duvar: kemerli geçidi olan iç duvar (kesiti planda; kalınlığı z boyunca); sıvalı, kemerin çevresi taş.
    const ad = ARA_DUVAR;
    const y0 = Y_AVLU;
    const kemerM = (ad.kapi.x0 + ad.kapi.x1) / 2;
    const kemerR = (ad.kapi.x1 - ad.kapi.x0) / 2;
    const araSekil = new Shape([
      new Vector2(ad.x0, y0),
      new Vector2(ad.kapi.x0, y0),
      ...yay([kemerM, ad.kapi.ust], kemerR, 180, 0).map(([x, y]) => new Vector2(x, y)),
      new Vector2(ad.kapi.x1, y0),
      new Vector2(ad.x1, y0),
      new Vector2(ad.x1, ad.yukseklik),
      new Vector2(ad.x0, ad.yukseklik),
    ]);
    const araG = new ExtrudeGeometry(araSekil, { depth: ad.kalinlik, bevelEnabled: false });
    araG.translate(0, 0, ad.z - ad.kalinlik / 2);
    sonuc.push(golgeli(new Mesh(dunyaYerlesimi(araG, null, SIVA_BOY), sivaM)));
    // Kemerin taş çerçevesi (yay boyunca halka) ve ara duvarın harpustası, dipte etek.
    const halka = new Shape([...yay([kemerM, ad.kapi.ust], kemerR + 0.12, 180, 0), ...yay([kemerM, ad.kapi.ust], kemerR, 0, 180)].map(([x, y]) => new Vector2(x, y)));
    const halkaG = new ExtrudeGeometry(halka, { depth: ad.kalinlik + 0.04, bevelEnabled: false });
    halkaG.translate(0, 0, ad.z - ad.kalinlik / 2 - 0.02);
    sonuc.push(golgeli(new Mesh(dunyaYerlesimi(halkaG, null, TAS_BOY), etekM)));
    for (const [x0, x1] of [[ad.x0, ad.kapi.x0], [ad.kapi.x1, ad.x1]])
      sonuc.push(golgeli(new Mesh(kutuGeo(x0, x1, Y_AVLU, Y_AVLU + ETEK, ad.z - ad.kalinlik / 2 - 0.025, ad.z + ad.kalinlik / 2 + 0.025, TAS_BOY), etekM)));
    sonuc.push(golgeli(new Mesh(kutuGeo(ad.x0 - HARPUSTA.tasma, ad.x1, ad.yukseklik, ad.yukseklik + HARPUSTA.boy, ad.z - ad.kalinlik / 2 - HARPUSTA.tasma, ad.z + ad.kalinlik / 2 + HARPUSTA.tasma, TAS_BOY), etekM)));
    return birlestir(sonuc);
  }, [dokular]);
  return (
    <group>
      <Parcalar parcalar={parcalar} />
      <Zeytinler />
    </group>
  );
}

// ---------- Zeytinlik: duvara yakın zeytinler ve çevredeki sıra sıra ağaçlar ----------
// Zeytin ağacı: ortak biçim (src/sahne/GunIsigi.tsx → agacBicimi; Fener'in zeytinleri de bu). Bütün ağaçlar tek biçimin kopyası.
function Zeytinler() {
  const { govdeler, taclar } = useMemo(() => {
    const govdeM = new MeshStandardMaterial({ color: BITKI_RENGI.govde, flatShading: true, roughness: 1 });
    const tacM = new MeshStandardMaterial({ color: RENK.zeytin, flatShading: true, roughness: 1 });
    const { govde, tac } = agacBicimi();
    const yerler = [...SUSLER.zeytinler.map((z, i) => ({ x: z.x, z: z.z, olcek: 1, aci: i * 1.7 })), ...zeytinlik()];
    const govdeler = new InstancedMesh(govde, govdeM, yerler.length);
    const taclar = new InstancedMesh(tac, tacM, yerler.length);
    const m4 = new Matrix4();
    const q = new Quaternion();
    yerler.forEach((y, i) => {
      q.setFromAxisAngle(new Vector3(0, 1, 0), y.aci);
      m4.compose(new Vector3(y.x, Y_AVLU, y.z), q, new Vector3(y.olcek, y.olcek, y.olcek));
      govdeler.setMatrixAt(i, m4);
      taclar.setMatrixAt(i, m4);
    });
    for (const o of [govdeler, taclar]) {
      o.castShadow = true;
      o.receiveShadow = true;
      o.computeBoundingSphere();
    }
    return { govdeler, taclar };
  }, []);
  useEffect(
    () => () => {
      govdeler.geometry.dispose();
      taclar.geometry.dispose();
    },
    [govdeler, taclar],
  );
  return (
    <group>
      <primitive object={govdeler} />
      <primitive object={taclar} />
    </group>
  );
}

// ---------- Gök, ışık, kamera ----------
// Gök ve ışık ortak tarzdan (src/sahne/GunIsigi.tsx; 14 Aralık 2026'dan beri Fener de aynısını kullanır). Gök: ufukta krem, tepede
// açık mavi. Işık: Stadyum'un gün ışığıyla aynı değerler; gölge kutusu avluyu ve binayı kaplar; kare hızı düşükse gölgeler kapanır.
const ISIK_HEDEF = [2, 0, -4.6] as const;

export function Kontrol({ kontrolRef }: { kontrolRef: { current: OrbitControls | null } }) {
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

// Önizlemedeki delikler: fizik, sahne (engelin arkasında kalan top için saydamlaşır), pist, yer yazısı, gölge kutusu. 3, 6 ve 10: YeniDelikler.tsx.
type Onizleme = { d: TaslakDelik; Sahne: ComponentType; Pist: ComponentType; yer: MetinAnahtari; isik: { hedef: readonly [number, number, number]; kutu: number; uzaklik: number; yakin: number; uzak: number } };
const AVLU_ISIGI = { hedef: ISIK_HEDEF, kutu: 12, uzaklik: 22, yakin: 6, uzak: 40 };
const DELIKLER: Onizleme[] = [
  { d: ZEYTIN_DELIGI, Sahne: () => <><Avlu /><Esyalar /></>, Pist, yer: 'zeytinyagi.delik', isik: AVLU_ISIGI },
  { d: ZEYTIN_3, Sahne: () => <><Avlu /><Esyalar pist1={false} /></>, Pist: () => <YeniPist no={3} />, yer: 'zeytinyagi.yer3', isik: AVLU_ISIGI },
  { d: ZEYTIN_6, Sahne: Zeytinlik, Pist: () => <YeniPist no={6} />, yer: 'zeytinyagi.yer6', isik: { hedef: [0.85, 0, -4.7], kutu: 11, uzaklik: 22, yakin: 4, uzak: 42 } },
  { d: ZEYTIN_10, Sahne: FabrikaOnu, Pist: () => <YeniPist no={10} />, yer: 'zeytinyagi.yer10', isik: { hedef: [0, 0, -5.5], kutu: 12, uzaklik: 24, yakin: 4, uzak: 46 } },
];
const ilkDelik = () => {
  const istenen = Number(new URLSearchParams(window.location.search).get('delik'));
  return DELIKLER.some((o) => o.d.no === istenen) ? istenen : 1;
};

export function ZeytinyagiSahnesi({ no, yeniden, bildir, kontrolRef, topaDon }: { no: number; yeniden: number; bildir: (b: OyunBilgisi) => void; kontrolRef: { current: OrbitControls | null }; topaDon: number }) {
  const engelRef = useRef<Group>(null);
  const { d, isik, Sahne, Pist: PistCizimi } = DELIKLER.find((o) => o.d.no === no)!;
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ fov: 40, near: 0.1, far: 800, position: d.kamera }} gl={{ preserveDrawingBuffer: true, antialias: true }}>
      <color attach="background" args={[renk.krem]} />
      <fog attach="fog" args={[renk.krem, 40, 120]} />
      <GunGogu />
      <GunIsigi {...isik} />
      <Suspense fallback={null}>
        <DokuluSahne>
          <group ref={engelRef} key={no}>
            <Sahne />
          </group>
          <PistCizimi />
        </DokuluSahne>
      </Suspense>
      <Kontrol kontrolRef={kontrolRef} />
      <OynaSahne tur="zeytinyagi" key={`${no}-${yeniden}`} no={d.no} delik={d} kontrol={kontrolRef} bildir={bildir} yeniden={yeniden} engel={engelRef} topaDon={topaDon} />
    </Canvas>
  );
}

export default function ZeytinyagiTuru() {
  const [yeniden, setYeniden] = useState(0);
  const [topaDon, setTopaDon] = useState(0);
  const [bilgi, setBilgi] = useState<OyunBilgisi | null>(null);
  const kontrolRef = useRef<OrbitControls | null>(null);
  const [no, setNo] = useState(ilkDelik);
  const { d, yer } = DELIKLER.find((o) => o.d.no === no)!;
  const sec = (yeniNo: number) => {
    const adres = new URL(window.location.href);
    if (yeniNo === 1) adres.searchParams.delete('delik');
    else adres.searchParams.set('delik', String(yeniNo));
    window.history.replaceState(null, '', adres);
    setBilgi(null);
    setTopaDon(0);
    setNo(yeniNo);
  };
  const temiz = new URLSearchParams(window.location.search).has('temiz'); // ekran görüntüsü için düğmesiz (&temiz)
  const anaEkran = () => {
    window.location.href = import.meta.env.BASE_URL;
  };
  return (
    <div className="fo-sayfa">
      <ZeytinyagiSahnesi no={no} yeniden={yeniden} bildir={setBilgi} kontrolRef={kontrolRef} topaDon={topaDon} />
      <div className="fo-ust-kutu">
        <header className="fo-ust">
          <span className="fo-rozet">{m('zeytinyagi.rozet')}</span>
          <strong>
            {no === 1 ? m('zeytinyagi.yer') : m('oyna.delik', d.no)} · {m(yer)}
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
        <nav className="fo-alt im-alt">
          <select className="im-secici" value={no} aria-label={m('imperial.delikSec')} onChange={(e) => sec(Number(e.target.value))}>
            {DELIKLER.map((o) => (
              <option key={o.d.no} value={o.d.no}>
                {m('oyna.delik', o.d.no)}
              </option>
            ))}
          </select>
          <button onClick={() => setYeniden((n) => n + 1)}>{m('oyna.yeniden')}</button>
          <button className="fo-topa-don" onClick={() => setTopaDon((n) => n + 1)} aria-label={m('oyna.topaDon')} title={m('oyna.topaDon')}>
            <Simge ad="topaDon" boy={20} kalinlik={1.8} />
          </button>
          <button onClick={anaEkran}>
            {m('zeytinyagi.anaEkran')}
          </button>
        </nav>
      )}
    </div>
  );
}
