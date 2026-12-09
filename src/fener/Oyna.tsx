import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { BoxGeometry, BufferGeometry, Color, CylinderGeometry, DodecahedronGeometry, DoubleSide, Euler, IcosahedronGeometry, Mesh, MeshStandardMaterial, Plane, Raycaster, Vector2, Vector3, type Group, type Material } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { DENEME as OLCU, TOP_YARICAP } from '../maket/olculer';
import { FIZIK, GORUNUS, PUAN, VURUS } from '../oyun/ayarlar';
import { adimAt, hareketliItme, vur, yeniTop, zamaniIlerlet, type Top } from '../oyun/fizik';
import { vurusHizi } from '../oyun/tahmin';
import { VurusGostergesi, gostergeYazisiYeri, type GostergeDurumu } from '../oyun/VurusGostergesi';
import { renkKorluguOku } from '../oyun/gorunum';
import { metre } from '../maket/metre';
import { m } from '../metinler';
import { carpma, deligeGirdi, efekt, efektleriOndenYukle, suyaDustu } from '../ses/ses';
import { yuvarlanma, yuvarlanmaDur, zeminSesi } from '../ses/yuvarlanma';
import { dokuluMalzeme, dunyaYerlesimi, type DokuAdi, type Dokular } from '../oyun/dokular';
import { renk } from '../sahne/renkler';
import { BITKI_RENGI, DENEME as GD, sahneRengi, yuvarlakNormal } from '../oyun/gorunumDenemesi';
import { FENER_ISIK, TASLAK_DELIKLER, dunyaya, taslakDelik, type Gorunus, type Parca, type TaslakDelik } from './deliklerTaslak';
import type { FenerDeligi } from './delikler';

// FENER TURU · taslak deliklerin çizimi ve oynanışı (yalnız ?fenerOnizleme=1). Fizik Stadyum'unki (src/oyun/fizik.ts);
// vuruş Stadyum'daki gibi: topa dokun, geri çek, bırak (güç çekme boyundan; VURUS). Tur, kayıt, pul yok.
// 18'deki hareketli kanat ve 15'teki dönen kol Stadyum'un hareketli delikleri gibi: zaman top dursa da akar (src/oyun/Sahne.tsx).

// Pistin görünüşü: dokusu ve rengi.
const GORUNUS_DOKUSU: Partial<Record<Gorunus, { doku: DokuAdi; renk: string }>> = {
  toprak: { doku: 'toprak', renk: sahneRengi('toprak', '#9C7E58') }, // ?palet=1|2|3 (gorunumDenemesi.ts)
  kaya: { doku: 'kaya', renk: sahneRengi('kaya', '#9A9184') },
  kuruOt: { doku: 'kuruot', renk: sahneRengi('kuruOt', '#C2A867') },
  tas: { doku: 'tas', renk: '#B3A58C' },
};

// Bir fizik kutusunu çizer (eğik üst yüzlü kutu yokuşta eğilir).
function kutuMesh(p: Parca, malzeme: Material, dokuBoyu?: number): Mesh {
  const k = p.kutu;
  const yukseklik = k.y1 - k.y0;
  const egik = k.egim !== undefined;
  const geo = k.silindir ? new CylinderGeometry(k.hx, k.hx, yukseklik, 14) : new BoxGeometry(k.hx * 2, egik ? 0.3 : yukseklik, egik ? Math.hypot(k.hz * 2, k.hz * 2 * k.egim!) : k.hz * 2);
  const m: Mesh = new Mesh(geo, malzeme);
  m.position.set(k.cx, egik ? k.y1 - 0.15 : (k.y0 + k.y1) / 2, k.cz);
  m.rotation.copy(new Euler(egik ? -Math.atan(k.egim!) : 0, -Math.atan2(k.sin, k.cos), 0, 'YXZ'));
  m.castShadow = true;
  m.receiveShadow = true;
  m.updateMatrix();
  if (dokuBoyu) m.geometry = dunyaYerlesimi(geo, m.matrix, dokuBoyu);
  return m;
}

// Aynı malzemeli parçalar tek çizime birleşir (16'nın merdiveni yüzlerce parça; telefonda çizim sayısı az kalsın).
function birlestir(parcalar: Mesh[]): Mesh[] {
  const gruplar = new Map<Material, BufferGeometry[]>();
  const tekler: Mesh[] = [];
  for (const m of parcalar) {
    if (Array.isArray(m.material) || m.geometry.type === 'IcosahedronGeometry' || m.geometry.type === 'DodecahedronGeometry') {
      tekler.push(m);
      continue;
    }
    const g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(m.matrix);
    for (const ad of Object.keys(g.attributes)) if (ad !== 'position' && ad !== 'normal' && ad !== 'uv') g.deleteAttribute(ad);
    const liste = gruplar.get(m.material as Material) ?? [];
    liste.push(g);
    gruplar.set(m.material as Material, liste);
  }
  const sonuc = [...tekler];
  for (const [malzeme, liste] of gruplar) {
    const g = mergeGeometries(liste);
    if (!g) continue;
    const m = new Mesh(g, malzeme);
    m.castShadow = true;
    m.receiveShadow = true;
    sonuc.push(m);
  }
  return sonuc;
}

// Taslak deliklerin pistleri, bayrakları (her zaman görünür; oynanmasa da yerleri belli olsun).
export function TaslakPistler({ dokular }: { dokular: Dokular }) {
  const gruplar = useMemo(() => {
    const kiremit = new MeshStandardMaterial({ color: renk.kiremit, roughness: 0.6 });
    // ?gorunum=yeni: pürüzsüz gölgelendirme (gorunumDenemesi.ts); renkler ?palet ile.
    const maki = new MeshStandardMaterial({ color: BITKI_RENGI.maki, flatShading: !GD.yeni, roughness: 1 });
    const kayaEngel = Object.assign(dokuluMalzeme(dokular, 'kaya', new Color(BITKI_RENGI.kaya), 0.95), { flatShading: !GD.yeni });
    // 4 · Zeytin: gövde ve taç (önizlemedeki zeytinlerin renkleri; taç yalnız görünüş).
    const govde = new MeshStandardMaterial({ color: BITKI_RENGI.govde, flatShading: !GD.yeni, roughness: 1 });
    const tac = new MeshStandardMaterial({ color: BITKI_RENGI.tac, flatShading: !GD.yeni, roughness: 1 });
    // 7 · Girintideki su: önizlemedeki denizin rengi (lacivertin açık tonu, kremle biraz açılmış); yalnız görünüş.
    const su = new MeshStandardMaterial({ color: new Color(renk.lacivertAcik).lerp(new Color(renk.krem), 0.1), roughness: 0.55, metalness: 0.05, transparent: true, opacity: 0.94 });
    const malzemeler = new Map<Gorunus, Material>();
    for (const [g, t] of Object.entries(GORUNUS_DOKUSU)) malzemeler.set(g as Gorunus, dokuluMalzeme(dokular, t.doku, new Color(t.renk), 0.95));
    return TASLAK_DELIKLER.map((d) => {
      const parcalar: Mesh[] = [];
      for (const p of d.parcalar) {
        if (p.gorunus === 'gizli') continue;
        if (p.gorunus === 'bordur') parcalar.push(kutuMesh(p, kiremit));
        else if (p.gorunus === 'su') {
          const m = kutuMesh(p, su);
          m.castShadow = false;
          parcalar.push(m);
        }
        else if (p.gorunus === 'maki') {
          // Maki öbeği: fizikteki silindirin üstüne yuvarlak, köşeli (low-poly) bir çalı.
          const m: Mesh = new Mesh(yuvarlakNormal(new IcosahedronGeometry(1, 1)), maki);
          m.scale.set(p.kutu.hx * 1.15, (p.kutu.y1 - p.kutu.y0) * 0.75, p.kutu.hx * 1.15);
          m.position.set(p.kutu.cx, p.kutu.y0 + (p.kutu.y1 - p.kutu.y0) * 0.5, p.kutu.cz);
          m.castShadow = true;
          parcalar.push(m);
        } else if (p.gorunus === 'zeytin') {
          // Zeytin: fizikteki silindir gövde (köşeli, low-poly); üstünde yassı, köşeli taç (fiziğe girmez).
          const k = p.kutu;
          const g: Mesh = new Mesh(new CylinderGeometry(k.hx * 0.8, k.hx, k.y1 - k.y0, 6), govde);
          g.position.set(k.cx, (k.y0 + k.y1) / 2, k.cz);
          g.castShadow = true;
          g.updateMatrix();
          const t: Mesh = new Mesh(yuvarlakNormal(new IcosahedronGeometry(1, GD.yeni ? 1 : 0)), tac);
          t.scale.set(0.72, 0.48, 0.72);
          t.position.set(k.cx, k.y1 + 0.25, k.cz);
          t.rotation.y = k.cx * 3;
          t.castShadow = true;
          parcalar.push(g, t);
        } else if (p.gorunus === 'kayaEngel') {
          // Geçidin kayası: fizikteki kutunun üstüne köşeli (low-poly) bir kaya; kutudan biraz taşar, geçide bakan yüzü düz kalır.
          const k = p.kutu;
          const m: Mesh = new Mesh(yuvarlakNormal(new DodecahedronGeometry(1, 0)), kayaEngel);
          m.scale.set(k.hx * 1.25, (k.y1 - k.y0) * 1.1, k.hz * 1.15);
          m.position.set(k.cx + Math.sign(k.cx) * k.hx * 0.22, k.y0 + (k.y1 - k.y0) * 0.35, k.cz);
          m.rotation.y = 0.4;
          m.castShadow = true;
          m.receiveShadow = true;
          parcalar.push(m);
        } else {
          const t = GORUNUS_DOKUSU[p.gorunus]!;
          parcalar.push(kutuMesh(p, malzemeler.get(p.gorunus)!, GORUNUS.dokuBoyu[t.doku]));
        }
      }
      return { d, parcalar: birlestir(parcalar) };
    });
  }, [dokular]);
  return (
    <group>
      {gruplar.map(({ d, parcalar }) => (
        <group key={d.no} position={d.konum} rotation-y={d.aci}>
          {parcalar.map((m, i) => (
            <primitive key={i} object={m} />
          ))}
          <DelikBayragi d={d} />
          {d.kapak && <GecitKanadi d={d} dokular={dokular} />}
          {d.kol && <DonenKol d={d} />}
        </group>
      ))}
    </group>
  );
}

// 18 · Geçidin ahşap kanadı: menteşede döner; açısını her karede fizikten okur (çizim ile çarpma aynı yerde).
function GecitKanadi({ d, dokular }: { d: TaslakDelik; dokular: Dokular }) {
  const ref = useRef<Group>(null);
  const malzeme = useMemo(() => dokuluMalzeme(dokular, 'ahsap', new Color('#6E4E33'), 0.85), [dokular]);
  const k = d.kapak!;
  useFrame(() => {
    if (ref.current) ref.current.rotation.y = -k.aci;
  });
  return (
    <group ref={ref} position={[k.mentese[0], 0, k.mentese[1]]} rotation-y={-k.aci}>
      <mesh position={[k.boy / 2, FENER_ISIK.kanatYukseklik / 2, 0]} material={malzeme} castShadow receiveShadow>
        <boxGeometry args={[k.boy, FENER_ISIK.kanatYukseklik, FENER_ISIK.kanatKalinlik]} />
      </mesh>
      {/* Menteşe direği */}
      <mesh position={[0, FENER_ISIK.kanatYukseklik / 2 + 0.03, 0]} material={malzeme} castShadow>
        <cylinderGeometry args={[0.035, 0.035, FENER_ISIK.kanatYukseklik + 0.06, 8]} />
      </mesh>
    </group>
  );
}

// 15 · Lambanın altındaki göbek ve dönen kol (minigolf parçası; demir rengi, kiremit uçlu). Açısını her karede fizikten okur.
function DonenKol({ d }: { d: TaslakDelik }) {
  const ref = useRef<Group>(null);
  const k = d.kol!;
  const { demir, uc } = useMemo(() => ({ demir: new MeshStandardMaterial({ color: '#3A3A3E', roughness: 0.55, metalness: 0.3 }), uc: new MeshStandardMaterial({ color: renk.kiremit, roughness: 0.6 }) }), []);
  useFrame(() => {
    if (ref.current) ref.current.rotation.y = -k.aci;
  });
  const boy = k.dis - k.ic;
  return (
    <group>
      <mesh position={[0, k.gobekYukseklik / 2, 0]} material={demir} castShadow receiveShadow>
        <cylinderGeometry args={[k.gobek, k.gobek, k.gobekYukseklik, 24]} />
      </mesh>
      <group ref={ref} rotation-y={-k.aci}>
        <mesh position={[k.ic + boy / 2, k.yukseklik / 2, 0]} material={demir} castShadow receiveShadow>
          <boxGeometry args={[boy, k.yukseklik, k.kalinlik]} />
        </mesh>
        {/* Kolun ucu kiremit: ucu ile cam arasındaki aralık görünsün. */}
        <mesh position={[k.dis - 0.06, k.yukseklik / 2 + 0.001, 0]} material={uc}>
          <boxGeometry args={[0.12, k.yukseklik + 0.004, k.kalinlik + 0.004]} />
        </mesh>
      </group>
    </group>
  );
}

function DelikBayragi({ d }: { d: TaslakDelik }) {
  const c = d.dunya.delik;
  return (
    <group position={[c.x, c.y, c.z]}>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.004, 0]}>
        <circleGeometry args={[c.yaricap, 24]} />
        <meshBasicMaterial color="#141414" />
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

// ---------- Oynanış ----------
export type OyunBilgisi = {
  no: number;
  vurus: number;
  par: number;
  zorluk: FenerDeligi['zorluk'];
  guc: number | null; // nişan alınırken 0–1, değilse null
  durum: 'oyun' | 'disari' | 'delikte';
  yildiz: number;
};

type Durum = {
  d: TaslakDelik;
  top: Top;
  onceki: [number, number, number];
  vurus: number;
  birikim: number;
  bekle: number; // dışarıdan sonra topun geri gelmesine kalan süre
  nisan: { aktif: boolean; yonX: number; yonZ: number; guc: number; basX: number; basY: number; kimlik: number };
  bitti: boolean;
  saatDurdu?: boolean; // yalnız deneme kancası (?bot=1) durdurur
};

const yildizHesap = (par: number, vurus: number) => {
  const fazla = vurus - par;
  let y: number = PUAN.yildizSayisi;
  for (const esik of PUAN.yildizEsik) if (fazla > esik) y -= 1;
  return Math.max(1, y);
};

export function OynaSahne({ no, kontrol, bildir, yeniden }: { no: number; kontrol: { current: OrbitControls | null }; bildir: (b: OyunBilgisi) => void; yeniden: number }) {
  const { camera, gl, size } = useThree();
  const d = taslakDelik(no)!;
  // Delik açılınca efekt dosyaları önden iner; kapanınca yuvarlanma sesi durur (9 Aralık 2026).
  useEffect(() => {
    efektleriOndenYukle();
    return () => yuvarlanmaDur();
  }, []);
  const durum = useMemo<Durum>(
    () => {
      // Hareketli engelin zamanı her açılışta baştan (önizlemede ışık kendi döner; oyun başlayınca saat oyunun).
      const h = d.dunya.hareketli;
      if (h) {
        h.zaman = 0;
        h.kur(0);
      }
      return {
      d,
      top: yeniTop(...d.baslangic),
      onceki: [...d.baslangic],
      vurus: 0,
      birikim: 0,
      bekle: 0,
      nisan: { aktif: false, yonX: 0, yonZ: -1, guc: 0, basX: 0, basY: 0, kimlik: -1 },
      bitti: false,
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [no, yeniden],
  );
  const topRef = useRef<Mesh>(null);
  const grupRef = useRef<Group>(null);
  const halkaRef = useRef<Mesh>(null);
  // Vuruş göstergesi (Stadyum'la aynı; src/oyun/VurusGostergesi.tsx). Renk körlüğü ayarı delik açılırken okunur.
  const renkKorlugu = useMemo(() => renkKorluguOku(), []);
  const gostergeDurumu = (): GostergeDurumu => ({ top: durum.top, nisan: durum.nisan, dunya: d.dunya, kaldirma: 0, acik: !durum.bitti && durum.bekle <= 0, olcek: 1, renkKorlugu });
  // "yaklaşık X m" yazısı: topun altında küçük hap (oyun.css → .oy-gosterge-mesafe); sahnenin üstüne konur.
  const mesafeYazisi = useRef<{ kutu: HTMLDivElement | null; yazi: string }>({ kutu: null, yazi: '' });
  useEffect(() => {
    const kutu = document.createElement('div');
    kutu.className = 'oy-gosterge-mesafe';
    kutu.dataset.deneme = 'gosterge-mesafe';
    kutu.style.display = 'none';
    gl.domElement.parentElement!.appendChild(kutu);
    mesafeYazisi.current.kutu = kutu;
    return () => {
      kutu.remove();
      mesafeYazisi.current = { kutu: null, yazi: '' };
    };
  }, [gl]);
  const gostergeMesafe = (uzak: number) => {
    const my = mesafeYazisi.current;
    const kutu = my.kutu;
    if (!kutu) return;
    kutu.style.display = uzak >= 0 ? 'block' : 'none';
    if (uzak < 0) return;
    const yazi = m('oyna.gosterge.mesafe', metre(Math.round(uzak * 10) / 10));
    if (yazi !== my.yazi) {
      my.yazi = yazi;
      kutu.textContent = yazi;
    }
    // Yazı topun okun tersi tarafında (ok hangi yöne bakarsa baksın üstüne binmesin).
    const t = durum.top;
    const n = durum.nisan;
    const [x, y] = ekran(topDunya());
    const [ox, oy] = ekran(new Vector3(...dunyaya(d, t.x + n.yonX * 0.3, t.y, t.z + n.yonZ * 0.3)));
    const [gx, gy] = gostergeYazisiYeri(x, y, ox, oy);
    kutu.style.left = `${gx}px`;
    kutu.style.top = `${gy}px`;
  };
  const bilgi = (degisen: Partial<OyunBilgisi> = {}) =>
    bildir({ no, vurus: durum.vurus, par: d.par, zorluk: d.zorluk, guc: durum.nisan.aktif ? durum.nisan.guc : null, durum: durum.bitti ? 'delikte' : 'oyun', yildiz: durum.bitti ? yildizHesap(d.par, durum.vurus) : 0, ...degisen });

  // Kamera deliğin başına (topun arkası); kontrol yakına izin verir.
  useLayoutEffect(() => {
    const k = kontrol.current;
    camera.position.set(...dunyaya(d, ...d.kamera));
    const hedef = dunyaya(d, ...d.bakis);
    if (k) {
      k.minDistance = 0.6;
      k.target.set(...hedef);
      k.update();
    }
    camera.lookAt(...hedef);
    bilgi();
    return () => {
      if (k) k.minDistance = 6;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durum]);

  // Topun dünyadaki yeri ve ekrandaki yeri.
  const topDunya = () => new Vector3(...dunyaya(d, durum.top.x, durum.top.y, durum.top.z));
  const ekran = (v: Vector3) => {
    const p = v.clone().project(camera);
    return [((p.x + 1) / 2) * size.width, ((1 - p.y) / 2) * size.height];
  };
  const isin = useMemo(() => new Raycaster(), []);
  const yerNoktasi = (x: number, y: number, yuk: number) => {
    isin.setFromCamera(new Vector2((x / size.width) * 2 - 1, -(y / size.height) * 2 + 1), camera);
    const v = new Vector3();
    return isin.ray.intersectPlane(new Plane(new Vector3(0, 1, 0), -yuk), v) ? v : null;
  };

  // Deneme botu için okuma kancası (?bot=1; Stadyum'daki gibi): topun ekrandaki yeri ve durumu. Oyuna müdahale etmez.
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has('bot')) return;
    // Deneme: yerel açı (derece) ve güçle vuruş (parmak yolu ayrıca denenir; burada yalnız deliğe girişin ekranı denenir).
    (window as unknown as Record<string, unknown>).__fenerVur = (aci: number, guc: number) => {
      const t = durum.top;
      if (!t.duruyor || durum.bitti) return;
      durum.onceki = [t.x, t.y, t.z];
      vur(t, Math.cos((aci * Math.PI) / 180), Math.sin((aci * Math.PI) / 180), vurusHizi(guc));
      durum.vurus += 1;
    };
    // Deneme: zamanı hızlı ilerletir (yavaş tarayıcıda ekran görüntüsü için; fizik aynı adımlarla, kamera topla kayar).
    (window as unknown as Record<string, unknown>).__fenerIleri = (sn: number) => {
      const t = durum.top;
      const once = topDunya();
      for (let i = 0; i < Math.round(sn / FIZIK.adim); i++) {
        if (d.dunya.hareketli) {
          zamaniIlerlet(d.dunya);
          if (t.duruyor) hareketliItme(t, d.dunya);
        }
        if (!t.duruyor && !t.disarida) adimAt(t, d.dunya);
      }
      if (t.duruyor && t.delikte) durum.bitti = true;
      const kk = d.kuleKamerasi;
      if (kk) {
        const a = Math.atan2(t.z, t.x) + kk.onde;
        camera.position.set(...dunyaya(d, kk.uzaklik * Math.cos(a), t.y + kk.yukari, kk.uzaklik * Math.sin(a)));
        kontrol.current?.target.copy(kuleHedefi());
      } else {
        const fark = topDunya().sub(once);
        kontrol.current?.target.add(fark);
        camera.position.add(fark);
      }
      bilgi();
    };
    // Deneme: hareketli engelin saatini verilen ana getirip durdurur (ekran görüntüsü için; null verilirse saat yine akar).
    (window as unknown as Record<string, unknown>).__fenerSaat = (sn: number | null) => {
      const h = d.dunya.hareketli;
      if (!h) return;
      durum.saatDurdu = sn !== null;
      if (sn !== null) {
        h.zaman = sn;
        h.kur(sn);
      }
    };
    (window as unknown as Record<string, unknown>).__fenerOyun = () => ({ ekran: ekran(topDunya()), duruyor: durum.top.duruyor, delikte: durum.top.delikte, vurus: durum.vurus, zaman: d.dunya.hareketli?.zaman, yer: [durum.top.x, durum.top.y, durum.top.z], kamera: camera.position.toArray(), yon: camera.getWorldDirection(new Vector3()).toArray(), fov: (camera as unknown as { fov: number }).fov, hedef: kontrol.current?.target.toArray() });
  });

  // Dokunuş: topun yanına değen parmak nişan alır (kamera dönmez); başka yere değen parmak kamerayı çevirir.
  useEffect(() => {
    const alan = gl.domElement.parentElement!;
    const yer = (e: PointerEvent) => {
      const r = gl.domElement.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const basildi = (e: PointerEvent) => {
      const t = durum.top;
      if (durum.bitti || !t.duruyor || durum.bekle > 0 || durum.nisan.aktif) return;
      const [x, y] = yer(e);
      const [tx, ty] = ekran(topDunya());
      if (Math.hypot(x - tx, y - ty) > VURUS.dokunmaPayi) return;
      e.stopPropagation();
      e.preventDefault();
      durum.nisan = { aktif: true, yonX: 0, yonZ: -1, guc: 0, basX: x, basY: y, kimlik: e.pointerId };
      if (kontrol.current) kontrol.current.enabled = false;
      bilgi({ guc: 0 });
    };
    const oynadi = (e: PointerEvent) => {
      const n = durum.nisan;
      if (!n.aktif || e.pointerId !== n.kimlik) return;
      const [x, y] = yer(e);
      const cekme = Math.hypot(x - n.basX, y - n.basY);
      const yuk = topDunya().y;
      const a = yerNoktasi(n.basX, n.basY, yuk);
      const b = yerNoktasi(x, y, yuk);
      if (!a || !b || cekme < VURUS.enAzCekme) {
        n.guc = 0;
        bilgi({ guc: 0 });
        return;
      }
      // Dünyadaki yön (geri çekmenin tersi) yerel eksene çevrilir.
      const wx = a.x - b.x;
      const wz = a.z - b.z;
      const c = Math.cos(d.aci);
      const s = Math.sin(d.aci);
      const lx = wx * c - wz * s;
      const lz = wx * s + wz * c;
      const boy = Math.hypot(lx, lz) || 1;
      n.yonX = lx / boy;
      n.yonZ = lz / boy;
      n.guc = Math.min(1, cekme / VURUS.enCokCekme);
      bilgi({ guc: n.guc });
    };
    const kalkti = (e: PointerEvent) => {
      const n = durum.nisan;
      if (!n.aktif || e.pointerId !== n.kimlik) return;
      n.aktif = false;
      if (kontrol.current) kontrol.current.enabled = true;
      if (e.type === 'pointerup' && n.guc > 0) {
        const t = durum.top;
        durum.onceki = [t.x, t.y, t.z];
        vur(t, n.yonX, n.yonZ, vurusHizi(n.guc));
        efekt('vurus'); // vuruş sesi (9 Aralık 2026)
        durum.vurus += 1;
      }
      bilgi({ guc: null });
    };
    alan.addEventListener('pointerdown', basildi, true);
    window.addEventListener('pointermove', oynadi);
    window.addEventListener('pointerup', kalkti);
    window.addEventListener('pointercancel', kalkti);
    return () => {
      alan.removeEventListener('pointerdown', basildi, true);
      window.removeEventListener('pointermove', oynadi);
      window.removeEventListener('pointerup', kalkti);
      window.removeEventListener('pointercancel', kalkti);
      if (kontrol.current) kontrol.current.enabled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durum, size, camera, gl]);

  // 16, 11 ve 15: kamera kulenin dışında, topun açısıyla kulenin çevresinde döner (16: topla iner, kulenin kameraya bakan yarısı kesilir;
  // 15: camın dışından, saydam camın ardından odaya bakar).
  // Kule kamerasının baktığı yer: topun biraz altı; merkeze verilirse kulenin eksenine doğru kayar.
  const kuleHedefi = () => {
    const t = durum.top;
    const f = 1 - (d.kuleKamerasi?.merkeze ?? 0);
    return new Vector3(...dunyaya(d, t.x * f, t.y - 0.6, t.z * f));
  };
  const kuleKamerasi = (k: OrbitControls, dt: number) => {
    const t = durum.top;
    const kk = d.kuleKamerasi!;
    const a = Math.atan2(t.z, t.x) + kk.onde;
    const hedefKamera = new Vector3(...dunyaya(d, kk.uzaklik * Math.cos(a), t.y + kk.yukari, kk.uzaklik * Math.sin(a)));
    const oran = 1 - Math.exp(-3 * Math.min(dt, 0.1));
    camera.position.lerp(hedefKamera, oran);
    k.target.lerp(kuleHedefi(), oran);
  };

  useFrame((_, dt) => {
    const t = durum.top;
    const onceDunya = topDunya();
    if (durum.bekle > 0) {
      durum.bekle -= dt;
      if (durum.bekle <= 0) {
        // Dışarı: +1 ceza vuruşu, top son vuruşun yerine döner (belge 2. bölüm).
        Object.assign(t, yeniTop(...durum.onceki));
        durum.vurus += 1;
        bilgi();
      }
    } else if (d.dunya.hareketli && !durum.bitti) {
      // Hareketli engel (15, 18): zaman top dursa da akar; duran topa çarpan kol ya da kanat onu yola çıkarır (vuruş sayılmaz).
      const dunya = d.dunya;
      const durmustu = t.duruyor;
      let sert = 0; // bu karedeki en sert çarpma (ses ve titreşim; src/ses/ses.ts)
      durum.birikim += Math.min(dt, 0.05);
      // Deneme kancası (?bot=1) saati durdurunca top da bekler (bot vuruşu zamanla birlikte __fenerIleri ile ilerletir).
      if (durum.saatDurdu) durum.birikim = 0;
      while (durum.birikim >= FIZIK.adim) {
        durum.birikim -= FIZIK.adim;
        zamaniIlerlet(dunya);
        if (t.disarida) continue;
        if (t.duruyor) hareketliItme(t, dunya);
        if (t.duruyor) continue;
        adimAt(t, dunya);
        if (t.enHizliCarpma > sert) sert = t.enHizliCarpma;
        if (t.disarida || (t.delikte && t.duruyor)) break;
      }
      if (durum.birikim > FIZIK.adim) durum.birikim = 0;
      if (sert > 0) carpma(sert);
      if (t.disarida) {
        if (d.dunya.suda?.(t.x, t.z)) suyaDustu(); // suya düşme sesi (9 Aralık 2026)
        durum.bekle = 1.2;
        bilgi({ durum: 'disari' });
      } else if (t.duruyor && !durmustu) {
        if (t.delikte) {
          durum.bitti = true;
          deligeGirdi(durum.vurus < d.par); // deliğe giriş sesi ve titreşimi; par altındaysa başarı ezgisi (par DENEME)
        }
        bilgi();
      }
      const k = kontrol.current;
      if (k && !t.disarida && !t.duruyor && d.kuleKamerasi) kuleKamerasi(k, dt);
      else if (k && !t.disarida && !t.duruyor) {
        const fark = topDunya().sub(onceDunya);
        k.target.add(fark);
        camera.position.add(fark);
      }
    } else if (!t.duruyor) {
      durum.birikim += Math.min(dt, 0.05);
      let sert = 0; // bu karedeki en sert çarpma (ses ve titreşim; src/ses/ses.ts)
      while (durum.birikim >= FIZIK.adim && !t.duruyor && !t.disarida) {
        adimAt(t, d.dunya);
        if (t.enHizliCarpma > sert) sert = t.enHizliCarpma;
        durum.birikim -= FIZIK.adim;
      }
      if (sert > 0) carpma(sert);
      if (t.disarida) {
        if (d.dunya.suda?.(t.x, t.z)) suyaDustu(); // suya düşme sesi (9 Aralık 2026)
        durum.bekle = 1.2;
        bilgi({ durum: 'disari' });
      } else if (t.duruyor) {
        if (t.delikte) {
          durum.bitti = true;
          deligeGirdi(durum.vurus < d.par); // deliğe giriş sesi ve titreşimi; par altındaysa başarı ezgisi (par DENEME)
        }
        bilgi();
      }
      // Kamera topu izler: hedef ve kamera topla birlikte kayar.
      const k = kontrol.current;
      if (k && !t.disarida && d.kuleKamerasi) kuleKamerasi(k, dt);
      else if (k && !t.disarida) {
        const simdi = topDunya();
        const fark = simdi.clone().sub(onceDunya);
        k.target.add(fark);
        camera.position.add(fark);
      }
    }
    // Yuvarlanma sesi (9 Aralık 2026; src/ses/yuvarlanma.ts): yerde yuvarlanan topun hızı ve altındaki zemin.
    const yuvarlaniyor = !t.duruyor && !t.disarida && !t.delikte && t.yerde;
    yuvarlanma(yuvarlaniyor ? Math.hypot(t.vx, t.vz) : 0, zeminSesi(t.zeminSurtunme * FIZIK.yercekimi));
    if (topRef.current) topRef.current.position.set(t.x, t.y, t.z);
    // Duran topun çevresinde halka (top küçük; Stadyum'daki gibi yeri belli olsun).
    const halka = halkaRef.current;
    if (halka) {
      halka.visible = t.duruyor && !t.delikte && durum.bekle <= 0;
      halka.position.set(t.x, t.y - TOP_YARICAP + 0.004, t.z);
    }
  });

  return (
    <group ref={grupRef} position={d.konum} rotation-y={d.aci}>
      <mesh ref={topRef} castShadow renderOrder={d.icMekan ? 5 : 0}>
        <sphereGeometry args={[TOP_YARICAP, 20, 14]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
      </mesh>
      {/* Vuruş göstergesi: Stadyum'daki kalın, güçle dolan ok (src/oyun/VurusGostergesi.tsx) */}
      <VurusGostergesi oku={gostergeDurumu} mesafe={gostergeMesafe} />
      <mesh ref={halkaRef} position={[d.baslangic[0], 0.003, d.baslangic[2]]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.06, 0.08, 28]} />
        <meshBasicMaterial color={renk.krem} />
      </mesh>
    </group>
  );
}
