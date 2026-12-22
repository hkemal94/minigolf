import { Suspense, useMemo, useRef, useState, type ComponentType } from 'react';
import { Canvas } from '@react-three/fiber';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { BoxGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, IcosahedronGeometry, Mesh, MeshStandardMaterial, Shape, Vector2, type Group, type Material } from 'three';
import { m, type MetinAnahtari } from '../metinler';
import { renk } from '../sahne/renkler';
import { GunGogu, GunIsigi, birlestir } from '../sahne/GunIsigi';
import { HARPUSTA } from '../sahne/tarz';
import { GORUNUS } from '../oyun/ayarlar';
import { dokuluMalzeme, dunyaYerlesimi } from '../oyun/dokular';
import { Simge } from '../marka/Simge';
import { OynaSahne, type OyunBilgisi } from '../fener/Oyna';
import { DokuluSahne, Kontrol, Parcalar, golgeli, kutuGeo, levha, useDokular } from '../zeytinyagi/ZeytinyagiTuru';
import { ASANSOR, AVLU, BANKLAR, BOLGELER, CESME, DELIK, IC_DERINLIK, KAPI, KENAR, OTEL, PALMIYE, PIST, RENK, SACAK, SAKSI, SAKSILAR, SERVILER, TARHLAR, YOLLAR } from './plan';
import { IMPERIAL_17 } from './delik';
import { IMPERIAL_14 } from './delik14';
import { IMPERIAL_1, IMPERIAL_2, IMPERIAL_3 } from './disDelik';
import { IMPERIAL_13, IMPERIAL_15 } from './icDelik';
import { DIS_SAHNELER } from './OtelGirisi';
import { Bankolar, Pist15 } from './Bankolar';
import { Bayrak, LobiBar, Pist14 } from './LobiBar';
import { Pist13, Restoran } from './Restoran';
import { YUMUSAK } from '../sahne/yumusak';
import { kenarGeolari, yumusakKutuGeo } from '../sahne/yumusakGeo';
import type { TaslakDelik } from '../fener/deliklerTaslak';
import '../oyun/oyun.css';
import '../fener/fener.css';
import './imperial.css';

// ?imperialOnizleme=1 · THE IMPERIAL KEMSKÖY · TASLAK TUR, deneme delikleri (Kemal, 22 Aralık 2026): 17 (açılışta),
// girişin çevresinde 1, 2, 3, içeride 13 (restoran), 14 (lobby bar), 15 (bankoların önü); &delik=N. Alttaki listeyle birinden öbürüne geçilir; adres de değişir (KKM bu adresi çerçevede açar). Oyuncuya kapalı: ana ekranda kartı
// yok, yalnız bu adresle açılır (Fener ve Merkez önizlemesi gibi); kayıt, yıldız, pul yok. Oynanış Fener'in taslak delik sahnesi; görünüş
// Zeytinyağı deneme deliğinin tarzında (gün ışığı, mat yüzey, kiremit kenar). Otelin biçimi plandan ve 3B modelden (plan.ts). Biçimler kodla
// çizilir; dokular öbür turlarınki (yeni doku, model, ses yok). Görünüşteki her şey DENEME.

const ZORLUK: Record<OyunBilgisi['zorluk'], MetinAnahtari> = { kolay: 'maket.zorluk.kolay', orta: 'maket.zorluk.orta', zor: 'maket.zorluk.zor', enZor: 'fener.onizleme.enZor' };
const Y = -PIST.kalinlik; // avlunun üstü
const TAS_BOY = 1.1; // döşeme taşının dokusu (Zeytinyağı'ndaki gibi)

// ---------- Pist: taş, çim, kenar, saksı ----------
function Pist() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const liste: Mesh[] = [];
    const tas = dokuluMalzeme(dokular, 'tas', new Color(RENK.tas), 0.95);
    const cim = dokuluMalzeme(dokular, 'cim', new Color(RENK.cim), 0.95);
    for (const b of BOLGELER) liste.push(golgeli(new Mesh(levha(b.cokgen, 0, PIST.kalinlik, b.tur === 'tas' ? TAS_BOY * 0.8 : GORUNUS.dokuBoyu.cim), b.tur === 'tas' ? tas : cim), false));
    // Kenar: fizikteki çizginin aynısı; üstü yuvarlak kesit (yumusakGeo.ts).
    const kiremit = new MeshStandardMaterial({ color: RENK.kenar, roughness: 0.6 });
    for (const g of kenarGeolari(KENAR, PIST.kenarYukseklik)) liste.push(golgeli(new Mesh(g, kiremit)));
    return birlestir(liste);
  }, [dokular]);
  return (
    <group>
      <Parcalar parcalar={parcalar} />
      <Bayrak x={DELIK[0]} z={DELIK[1]} />
    </group>
  );
}

// ---------- Otel ve avlu ----------
function Otel() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const L: Mesh[] = [];
    const kesme = dokuluMalzeme(dokular, 'beton', new Color(RENK.kesme), 0.95, 0.25);
    const silme = dokuluMalzeme(dokular, 'beton', new Color(RENK.silme), 0.95, 0.2);
    const saksi = dokuluMalzeme(dokular, 'tas', new Color(RENK.saksi), 0.95);
    const yol = dokuluMalzeme(dokular, 'tas', new Color(RENK.yol), 0.95, 0.8);
    const cimen = dokuluMalzeme(dokular, 'cim', new Color(RENK.avluCim), 0.95);
    const ahsap = dokuluMalzeme(dokular, 'ahsap', new Color(RENK.ahsap), 0.8);
    const duz = (r: string, puruz = 0.95) => new MeshStandardMaterial({ color: r, roughness: puruz });
    const camKoyu = duz(RENK.camUst, 0.5);
    const demir = duz(RENK.demir, 0.7);
    const cati = duz(RENK.cati, 0.9);
    const cali = new MeshStandardMaterial({ color: RENK.cali, roughness: 1, flatShading: true });
    const su = duz(RENK.su, 0.2);
    const icDoseme = duz(RENK.kesme);
    const kutu = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, malzeme: Material, golge = true, boy = 2) => L.push(golgeli(new Mesh(kutuGeo(x0, x1, y0, y1, z0, z1, boy), malzeme), golge));
    const yumusak = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, malzeme: Material, r: number = YUMUSAK.buyuk, boy = 2) => L.push(golgeli(new Mesh(yumusakKutuGeo(x0, x1, y0, y1, z0, z1, boy, r), malzeme)));
    const silindir = (x: number, z: number, r0: number, r1: number, y0: number, y1: number, malzeme: Material, n = 16, golge = true) => {
      const g = new CylinderGeometry(r1, r0, y1 - y0, n);
      g.translate(x, (y0 + y1) / 2, z);
      L.push(golgeli(new Mesh(dunyaYerlesimi(g, null, 2), malzeme), golge));
    };

    // Avlu: çimen, taş yollar. Dışarısı da aynı çimen (kırpılmış; otelin çevresi bu delikte görünmez).
    kutu(-60, 60, Y - 0.2, Y - 0.02, -40, 70, cimen, false, GORUNUS.dokuBoyu.cim * 1.6);
    for (const y of YOLLAR) kutu(y.x0, y.x1, Y - 0.1, Y + (y.x1 - y.x0 > 5 ? 0 : 0.002), y.z0, y.z1, yol, false, TAS_BOY);

    // Gövde: giriş katı ve üst katlar. Üst katlar avluya gölge düşürmez (yoksa delik bütünüyle gölgede kalır; DENEME).
    const x2 = AVLU.x1 + OTEL.kol;
    // Giriş katı boydan camın ardında IC_DERINLIK kadar içeride başlar: camın ardındaki koridorun duvarı ve döşemesi görünür.
    const I = IC_DERINLIK;
    const bloklar = [
      [-x2, x2, -OTEL.onBlok, 0, -x2, x2, -OTEL.onBlok, -I],
      [-x2, AVLU.x0, 0, AVLU.z1, -x2, AVLU.x0 - I, 0, AVLU.z1],
      [AVLU.x1, x2, 0, AVLU.z1, AVLU.x1 + I, x2, 0, AVLU.z1],
    ] as const;
    kutu(AVLU.x0 - I, AVLU.x1 + I, Y - 0.1, Y + 0.06, -I, 0, icDoseme, false);
    for (const yon of [-1, 1]) kutu(Math.min(yon * 12, yon * (12 + I)), Math.max(yon * 12, yon * (12 + I)), Y - 0.1, Y + 0.06, 0, AVLU.z1, icDoseme, false);
    for (const [a, b, c, d, ga, gb, gc, gd] of bloklar) {
      kutu(ga, gb, Y, OTEL.girisKat, gc, gd, kesme);
      kutu(a, b, OTEL.girisKat, SACAK, c, d, kesme, false);
      kutu(a - 0.3, b + 0.3, SACAK, SACAK + 0.3, c - 0.3, d + 0.3, silme, false);
    }
    // Kiremit çatı: üçgen kesit, ana blok boyunca ve iki kolda.
    const catiKes = (yari: number, h: number) => new Shape([new Vector2(-yari, 0), new Vector2(yari, 0), new Vector2(0, h)]);
    const catiG = (boy: number) => new ExtrudeGeometry(catiKes(OTEL.kol / 2 + 0.6, 3.4), { depth: boy, bevelEnabled: false });
    const on = catiG(2 * x2 + 1.2);
    on.rotateY(Math.PI / 2);
    on.translate(-x2 - 0.6, SACAK + 0.3, -OTEL.onBlok / 2);
    L.push(golgeli(new Mesh(on, cati), false));
    for (const yon of [-1, 1]) {
      const g = catiG(AVLU.z1 + OTEL.onBlok / 2 + 0.6);
      g.translate(yon * (AVLU.x1 + OTEL.kol / 2), SACAK + 0.3, -OTEL.onBlok / 2);
      L.push(golgeli(new Mesh(g, cati), false));
      // Öndeki yuvarlak köşe kuleleri.
      silindir(yon * x2, -OTEL.onBlok, OTEL.kuleYaricap, OTEL.kuleYaricap, 0, SACAK + OTEL.kuleEk, kesme, 20, false);
      const kulah = new ConeGeometry(OTEL.kuleYaricap + 0.6, 5.4, 20);
      kulah.translate(yon * x2, SACAK + OTEL.kuleEk + 2.7, -OTEL.onBlok);
      L.push(golgeli(new Mesh(kulah, cati), false));
    }

    // Avluya bakan yüzler: yüz boyunca u, dışarı d. Giriş katı boydan cam ve dikmeli; üst katlarda taş söveli pencereler (7 m arayla, model).
    type Yuz = { kon: (u0: number, u1: number, y0: number, y1: number, d0: number, d1: number, mal: Material, golge?: boolean) => void; boy: number; atla?: [number, number] };
    const yuzler: Yuz[] = [
      { boy: 24, atla: [8.4, 15.6], kon: (a, b, y0, y1, d0, d1, mal, g = false) => kutu(AVLU.x0 + a, AVLU.x0 + b, y0, y1, d0, d1, mal, g) },
      { boy: 36, kon: (a, b, y0, y1, d0, d1, mal, g = false) => kutu(AVLU.x0 + d0, AVLU.x0 + d1, y0, y1, a, b, mal, g) },
      { boy: 36, kon: (a, b, y0, y1, d0, d1, mal, g = false) => kutu(AVLU.x1 - d1, AVLU.x1 - d0, y0, y1, a, b, mal, g) },
    ];
    for (const f of yuzler) {
      const alt = Y + 0.18;
      const ust = OTEL.girisKat - 0.55;
      const parcalar: [number, number][] = f.atla ? [[0.4, f.atla[0]], [f.atla[1], f.boy - 0.4]] : [[0.4, f.boy - 0.4]];
      for (const [a, b] of parcalar) {
        f.kon(a, b, Y, alt, 0, 0.1, silme);
        f.kon(a, b, ust, OTEL.girisKat, -0.1, 0.05, silme);
        const n = Math.max(2, Math.round((b - a) / 1.5));
        for (let i = 0; i <= n; i++) {
          const u = a + ((b - a) * i) / n;
          f.kon(u - 0.035, u + 0.035, alt, ust, 0, 0.09, silme);
        }
        f.kon(a, b, 3.0, 3.06, 0, 0.08, silme);
      }
      for (let k = 0; k <= OTEL.ustKat; k++) {
        const y = OTEL.girisKat + k * OTEL.kat;
        f.kon(0, f.boy, y - 0.3, y, 0, 0.22, silme);
        if (k === OTEL.ustKat) continue;
        const adet = Math.floor((f.boy - 2) / 7);
        for (let i = 0; i < adet; i++) {
          const u = (f.boy - (adet - 1) * 7) / 2 + i * 7;
          const z0 = y + 0.75;
          f.kon(u - 0.82, u + 0.82, z0 - 0.15, z0 + 2.1, 0, 0.08, silme);
          f.kon(u - 0.6, u + 0.6, z0, z0 + 2.1, 0, 0.1, camKoyu);
          f.kon(u - 0.03, u + 0.03, z0, z0 + 2.1, 0.1, 0.13, silme);
          f.kon(u - 0.6, u + 0.6, z0 + 1.38, z0 + 1.44, 0.1, 0.13, silme);
          f.kon(u - 0.95, u + 0.95, z0 + 2.1, z0 + 2.35, 0, 0.22, silme);
          f.kon(u - 0.9, u + 0.9, z0 - 0.28, z0 - 0.15, 0, 0.25, silme);
        }
      }
    }

    // İki cam asansör: demir kayıtlı cam kutu, içinde ahşap kabin; arada taş gövde, üstte taş kapak (model).
    const A = ASANSOR;
    for (const [a, b] of [[A.x0, -A.orta], [A.orta, A.x1]] as const) {
      // Kabin: ahşap taban, tavan ve arka yüz; önü ve yanı açık (camdan görünür).
      kutu(a + 0.25, b - 0.25, 0.12, 0.24, 0.3, A.derin - 0.35, ahsap, false);
      kutu(a + 0.25, b - 0.25, 2.5, 2.62, 0.3, A.derin - 0.35, ahsap, false);
      kutu(a + 0.25, b - 0.25, 0.24, 2.5, 0.3, 0.36, ahsap, false);
      kutu(a + 0.32, b - 0.32, 1.1, 1.16, 0.36, 0.44, silme, false);
      for (const x of [a, b - 0.07]) kutu(x, x + 0.07, Y, A.ust, A.derin - 0.07, A.derin, demir, false);
      const katlar = [0.12, OTEL.girisKat, ...Array.from({ length: OTEL.ustKat }, (_, i) => OTEL.girisKat + (i + 1) * OTEL.kat)];
      for (const y of katlar) {
        kutu(a, b, y - 0.05, y + 0.05, A.derin - 0.07, A.derin + 0.015, demir, false);
        kutu(a - 0.012, a + 0.06, y - 0.05, y + 0.05, 0, A.derin, demir, false);
        kutu(b - 0.06, b + (y < 1 ? 0 : 0.012), y - 0.05, y + 0.05, 0, A.derin, demir, false);
      }
    }
    kutu(-A.orta, A.orta, Y, A.ust, 0, A.derin, kesme);
    kutu(A.x0 - 0.2, A.x1 + 0.2, A.ust, A.ust + 0.4, 0, A.derin + 0.2, silme, false);

    // Saksı (engel): fizikteki yuvarlak köşeli kütlenin aynısı; içinde budanmış çalı.
    const s = SAKSI;
    yumusak(s.x - s.yari, s.x + s.yari, -0.055, s.boy - 0.01, s.z - s.yari, s.z + s.yari, saksi, YUMUSAK.buyuk, 0.9);
    yumusak(s.x - s.yari - 0.02, s.x + s.yari + 0.02, s.boy - 0.07, s.boy, s.z - s.yari - 0.02, s.z + s.yari + 0.02, silme, YUMUSAK.kucuk);
    yumusak(s.x - s.yari * 0.8, s.x + s.yari * 0.8, s.boy - 0.06, s.cali, s.z - s.yari * 0.8, s.z + s.yari * 0.8, cali, 0.09);

    // Cephenin önündeki saksılar ve alçak şimşir tarhları.
    for (const [x, z] of SAKSILAR) {
      yumusak(x - 0.4, x + 0.4, Y - 0.06, 0.56, z - 0.4, z + 0.4, saksi, YUMUSAK.buyuk, 0.9);
      yumusak(x - 0.44, x + 0.44, 0.5, 0.58, z - 0.44, z + 0.44, silme, YUMUSAK.kucuk);
      const g = new IcosahedronGeometry(0.48, 1);
      g.translate(x, 0.95, z);
      L.push(golgeli(new Mesh(g, cali)));
    }
    for (const h of TARHLAR) yumusak(h.x0, h.x1, Y - 0.1, 0.42, h.z0, h.z1, cali, 0.1);

    // Çeşme (Kemal, 22 Aralık: olsun; yalnız oyunda), serviler, palmiye, banklar.
    const c = CESME;
    silindir(c.x, c.z, c.yaricap, c.yaricap, Y, c.boy, kesme, 20);
    silindir(c.x, c.z, c.yaricap - 0.25, c.yaricap - 0.25, c.boy, c.boy + 0.02, su, 20, false);
    silindir(c.x, c.z, 0.35, 0.3, 0, 1.8, kesme, 10);
    silindir(c.x, c.z, 0.5, 0.8, 1.8, 1.95, silme, 14);
    for (const [x, z] of SERVILER) {
      silindir(x, z, 0.2, 0.18, Y, 0.7, ahsap, 6);
      const g = new ConeGeometry(0.75, 5.2, 7).toNonIndexed();
      g.translate(x, 3.1, z);
      L.push(golgeli(new Mesh(g, cali)));
    }
    silindir(PALMIYE[0], PALMIYE[1], 0.28, 0.2, Y, 6, ahsap, 7);
    for (let i = 0; i < 8; i++) {
      const g = new BoxGeometry(2.2, 0.08, 0.5);
      g.rotateZ(-0.35);
      g.translate(1.05, 5.8, 0);
      g.rotateY((i * Math.PI) / 4);
      g.translate(PALMIYE[0], 0, PALMIYE[1]);
      L.push(golgeli(new Mesh(g, cali)));
    }
    for (const [x, z] of BANKLAR) {
      yumusak(x - 0.8, x + 0.8, 0.36, 0.44, z - 0.25, z + 0.25, ahsap, YUMUSAK.kucuk);
      yumusak(x - 0.8, x + 0.8, 0.42, 0.9, z + 0.2, z + 0.27, ahsap, YUMUSAK.kucuk);
      for (const dx of [-0.65, 0.65]) kutu(x + dx - 0.05, x + dx + 0.05, Y, 0.36, z - 0.2, z + 0.2, saksi);
    }
    // Avlunun açık ucu: alçak taş duvar ve demir kapı (kapalı; 18. deliğin yeri).
    for (const [a, b] of [[AVLU.x0, -KAPI.yari], [KAPI.yari, AVLU.x1]] as const) {
      kutu(a, b, Y, KAPI.duvarBoy, AVLU.z1 - 0.4, AVLU.z1, kesme);
      yumusak(a, b, KAPI.duvarBoy, KAPI.duvarBoy + HARPUSTA.boy, AVLU.z1 - 0.45, AVLU.z1 + 0.05, silme, YUMUSAK.kucuk);
    }
    for (let i = 0; i <= 16; i++) kutu(-KAPI.yari + i * 0.2 - 0.025, -KAPI.yari + i * 0.2 + 0.025, 0.05, KAPI.boy, AVLU.z1 - 0.22, AVLU.z1 - 0.17, demir);
    for (const y of [0.15, KAPI.boy - 0.2]) kutu(-KAPI.yari, KAPI.yari, y, y + 0.06, AVLU.z1 - 0.23, AVLU.z1 - 0.16, demir);
    return birlestir(L);
  }, [dokular]);

  // Asansörün camı: saydam (içindeki kabin seçilir), derinliğe yazmaz.
  const camKutulari = ([[ASANSOR.x0, -ASANSOR.orta], [ASANSOR.orta, ASANSOR.x1]] as const).map(([a, b]) => ({ x: (a + b) / 2, en: b - a - 0.02 }));
  // Giriş katının boydan camı: ince saydam yüzeyler.
  const boy = OTEL.girisKat - 0.55 - Y - 0.18;
  const camYuzleri: { k: [number, number, number]; en: number; don: number }[] = [
    { k: [-7.8, 0, 0.02], en: 7.6, don: 0 },
    { k: [7.8, 0, 0.02], en: 7.6, don: 0 },
    { k: [AVLU.x0 + 0.02, 0, 18], en: 35.2, don: Math.PI / 2 },
    { k: [AVLU.x1 - 0.02, 0, 18], en: 35.2, don: -Math.PI / 2 },
  ];
  return (
    <group>
      <Parcalar parcalar={parcalar} />
      {camYuzleri.map((c, i) => (
        <mesh key={i} position={[c.k[0], Y + 0.18 + boy / 2, c.k[2]]} rotation-y={c.don} renderOrder={1} userData={{ engelDegil: true }}>
          <planeGeometry args={[c.en, boy]} />
          <meshStandardMaterial color={RENK.cam} roughness={0.15} transparent opacity={0.5} depthWrite={false} side={DoubleSide} />
        </mesh>
      ))}
      {camKutulari.map((k) => (
        <mesh key={k.x} position={[k.x, (ASANSOR.ust + Y) / 2, ASANSOR.derin / 2]} renderOrder={2} userData={{ engelDegil: true }}>
          <boxGeometry args={[k.en, ASANSOR.ust - Y, ASANSOR.derin - 0.02]} />
          <meshStandardMaterial color={RENK.cam} roughness={0.15} transparent opacity={0.45} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

// Önizlemedeki delikler: fizik, sahne, yer yazısı ve gölge kutusu.
type Onizleme = { d: TaslakDelik; Sahne: ComponentType; Pist: ComponentType; yer: MetinAnahtari; isik: { hedef: readonly [number, number, number]; kutu: number; uzaklik: number; yakin: number; uzak: number } };
const DELIKLER: Onizleme[] = [
  { d: IMPERIAL_1, ...DIS_SAHNELER[1], yer: 'imperial.yer1', isik: { hedef: [0, 0, 5], kutu: 14, uzaklik: 40, yakin: 4, uzak: 80 } },
  { d: IMPERIAL_2, ...DIS_SAHNELER[2], yer: 'imperial.yer2', isik: { hedef: [2, 0, 14], kutu: 14, uzaklik: 40, yakin: 4, uzak: 80 } },
  { d: IMPERIAL_3, ...DIS_SAHNELER[3], yer: 'imperial.yer3', isik: { hedef: [0, 0, 0], kutu: 14, uzaklik: 40, yakin: 4, uzak: 80 } },
  { d: IMPERIAL_13, Sahne: Restoran, Pist: Pist13, yer: 'imperial.yer13', isik: { hedef: [-1, 0, -13], kutu: 14, uzaklik: 28, yakin: 4, uzak: 54 } },
  { d: IMPERIAL_14, Sahne: LobiBar, Pist: Pist14, yer: 'imperial.yer14', isik: { hedef: [0, 0, -10], kutu: 14, uzaklik: 28, yakin: 4, uzak: 54 } },
  { d: IMPERIAL_15, Sahne: Bankolar, Pist: Pist15, yer: 'imperial.yer15', isik: { hedef: [1.5, 0, -9], kutu: 15, uzaklik: 28, yakin: 4, uzak: 54 } },
  { d: IMPERIAL_17, Sahne: Otel, Pist, yer: 'imperial.yer', isik: { hedef: [5.5, 0, 5.5], kutu: 13, uzaklik: 26, yakin: 4, uzak: 50 } },
];
const ilkDelik = () => {
  const istenen = Number(new URLSearchParams(window.location.search).get('delik'));
  return DELIKLER.some((o) => o.d.no === istenen) ? istenen : 17;
};

export default function ImperialTuru() {
  const [yeniden, setYeniden] = useState(0);
  const [topaDon, setTopaDon] = useState(0);
  const [bilgi, setBilgi] = useState<OyunBilgisi | null>(null);
  const kontrolRef = useRef<OrbitControls | null>(null);
  const engelRef = useRef<Group>(null);
  const temiz = new URLSearchParams(window.location.search).has('temiz'); // ekran görüntüsü için düğmesiz (&temiz)
  const [no, setNo] = useState(ilkDelik);
  const { d, yer, isik, Sahne, Pist: PistCizimi } = DELIKLER.find((o) => o.d.no === no)!;
  const sec = (yeniNo: number) => {
    if (yeniNo === no) return;
    const adres = new URL(window.location.href);
    if (yeniNo === 17) adres.searchParams.delete('delik');
    else adres.searchParams.set('delik', String(yeniNo));
    window.history.replaceState(null, '', adres);
    setBilgi(null);
    setTopaDon(0);
    setNo(yeniNo);
  };
  return (
    <div className="fo-sayfa">
      <Canvas shadows dpr={[1, 2]} camera={{ fov: 40, near: 0.1, far: 800, position: d.kamera }} gl={{ preserveDrawingBuffer: true, antialias: true }}>
        <color attach="background" args={[renk.krem]} />
        <fog attach="fog" args={[renk.krem, 45, 140]} />
        <GunGogu />
        <GunIsigi {...isik} />
        <Suspense fallback={null}>
          <DokuluSahne>
            <group ref={engelRef}>
              <Sahne />
            </group>
            <PistCizimi />
          </DokuluSahne>
        </Suspense>
        <Kontrol kontrolRef={kontrolRef} />
        <OynaSahne tur="imperial" key={`${no}-${yeniden}`} no={d.no} delik={d} kontrol={kontrolRef} bildir={setBilgi} yeniden={yeniden} engel={engelRef} topaDon={topaDon} />
      </Canvas>
      <div className="fo-ust-kutu">
        <header className="fo-ust">
          <span className="fo-rozet">{m('imperial.rozet')}</span>
          <strong>
            {m('oyna.delik', d.no)} · {m(yer)}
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
          {/* Delik seçici: delik sayısı arttıkça taşmasın diye açılır liste */}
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
          <button onClick={() => (window.location.href = import.meta.env.BASE_URL)}>
            {m('zeytinyagi.anaEkran')}
          </button>
        </nav>
      )}
    </div>
  );
}
