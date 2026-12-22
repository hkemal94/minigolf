import { useEffect, useMemo } from 'react';
import { BoxGeometry, BufferGeometry, Color, CylinderGeometry, ExtrudeGeometry, Float32BufferAttribute, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, Quaternion, Shape, Vector2, Vector3, type Material } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BITKI_RENGI } from '../oyun/gorunumDenemesi';
import { GORUNUS } from '../oyun/ayarlar';
import { dokuluMalzeme, dunyaYerlesimi, type Dokular } from '../oyun/dokular';
import { agacBicimi, birlestir } from '../sahne/GunIsigi';
import { ETEK } from '../sahne/tarz';
import { PIST, type Nokta } from './plan';
import {
  DEPOLAR,
  DEPO_BOY,
  GOVDE,
  HASAT,
  KAMYONET,
  KAMYONET_KASALARI,
  KAPI10_BOY,
  KAPILAR10,
  KASA,
  KASALAR10,
  KASALAR6,
  ON,
  ORTULER6,
  PENCERELER10,
  RENK_YENI as R,
  SUS_KASALAR10,
  YENI_PLANLAR,
  YOL_AGACLARI,
  YUKLEME,
  ZEYTINLER10,
  sira6,
  zeminRengi,
  type YeniZemin,
} from './planYeni';
import { DelikBayragi, Parcalar, golgeli, kutuGeo, levha, useDokular } from './ZeytinyagiTuru';

// 3, 6 ve 10. deliğin çizimi (plan: planYeni.ts; 3'ün avlusu 1. deliğinki, ZeytinyagiTuru.tsx). Biçimler kodla, dokular öbür turlarınki;
// yeni model, doku yok. Görünüşteki her şey DENEME; tabela, yazı, logo yok.
const Y = -PIST.kalinlik; // pistin dışındaki yerin üstü
const DOKU: Record<YeniZemin, 'cim' | 'tas' | 'toprak'> = { cim: 'cim', tas: 'tas', toprak: 'toprak' };
const duz = (renk: string, puruz = 0.9) => new MeshStandardMaterial({ color: renk, roughness: puruz });

// Kiremit kenar: üstü yuvarlak kesit kapalı çizgi boyunca kesintisiz sürülür (fizikteki kutularla aynı çizgi, en ve yükseklik).
function kenarGeo(c: readonly Nokta[]): BufferGeometry {
  const n = c.filter((p, i) => Math.hypot(p[0] - c[(i + 1) % c.length][0], p[1] - c[(i + 1) % c.length][1]) > 1e-6);
  const w = PIST.kenarEn / 2;
  const H = PIST.kenarYukseklik;
  const r = 0.024;
  // Kesit: [yana, yukarı, normal yana, normal yukarı]; dıştan içe.
  const yarim = [[w, -0.02, 1, 0], ...[0, 30, 60, 90].map((d) => [w - r + r * Math.cos((d * Math.PI) / 180), H - r + r * Math.sin((d * Math.PI) / 180), Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)])];
  const kesit = [...yarim, ...yarim.map(([x, y, a, b]) => [-x, y, -a, b]).reverse()];
  const yer: number[] = [];
  const normal: number[] = [];
  const dizin: number[] = [];
  const K = kesit.length;
  n.forEach((p, i) => {
    const a = n[(i - 1 + n.length) % n.length];
    const b = n[(i + 1) % n.length];
    const [d0, d1] = [Math.atan2(p[1] - a[1], p[0] - a[0]), Math.atan2(b[1] - p[1], b[0] - p[0])];
    let fark = d1 - d0;
    while (fark > Math.PI) fark -= 2 * Math.PI;
    while (fark < -Math.PI) fark += 2 * Math.PI;
    const [nx, nz] = [-Math.sin(d0 + fark / 2), Math.cos(d0 + fark / 2)];
    const uz = 1 / Math.cos(fark / 2); // köşede kesit genişler, en aynı kalır
    for (const [x, y, u, v] of kesit) {
      yer.push(p[0] + nx * x * uz, y, p[1] + nz * x * uz);
      normal.push(nx * u, v, nz * u);
    }
    const s = ((i + 1) % n.length) * K;
    for (let k = 0; k + 1 < K; k++) dizin.push(i * K + k, s + k, i * K + k + 1, s + k, s + k + 1, i * K + k + 1);
  });
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(yer, 3));
  g.setAttribute('normal', new Float32BufferAttribute(normal, 3));
  g.setIndex(dizin);
  return g;
}

// ---------- Pist: zemin bölgeleri, kiremit kenar, delik ----------
export function YeniPist({ no }: { no: 3 | 6 | 10 }) {
  const dokular = useDokular();
  const p = YENI_PLANLAR[no];
  const parcalar = useMemo(() => {
    const L: Mesh[] = [];
    for (const b of p.bolgeler) L.push(golgeli(new Mesh(levha(b.cokgen, 0, PIST.kalinlik, b.tur === 'tas' ? 0.88 : GORUNUS.dokuBoyu[DOKU[b.tur]]), dokuluMalzeme(dokular, DOKU[b.tur], new Color(zeminRengi(b.tur)), 0.95)), false));
    L.push(golgeli(new Mesh(kenarGeo(p.pist), duz(R.kenar, 0.6))));
    return birlestir(L);
  }, [dokular, p]);
  return (
    <group>
      <Parcalar parcalar={parcalar} />
      <DelikBayragi yer={p.delik} />
    </group>
  );
}

// ---------- Ortak eşya ----------
function esya(dokular: Dokular) {
  const L: Mesh[] = [];
  const tahta = dokuluMalzeme(dokular, 'ahsap', new Color(R.sandik), 0.85);
  const koyu = duz('#4A4238', 1);
  const zeytinM = new MeshStandardMaterial({ color: R.zeytinTanesi, roughness: 0.55, flatShading: true });
  const koy = (o: Mesh, x: number, y: number, z: number, aci = 0, golge = true) => {
    o.position.set(x, y, z);
    o.rotation.y = (aci * Math.PI) / 180;
    L.push(golgeli(o, golge));
  };
  // Zeytin kasası yığını: kenarları yumuşak tahta kasalar, en üsttekinin içi zeytin dolu.
  const kasalar = (x: number, z: number, kat: number, aci: number, y0: number) => {
    for (let k = 0; k < kat; k++) {
      const y = y0 + k * KASA.boy;
      koy(new Mesh(new RoundedBoxGeometry(KASA.en - 0.012, KASA.boy - 0.012, KASA.derin - 0.012, 1, 0.025), tahta), x, y + KASA.boy / 2, z, aci);
      for (const yy of [0.1, 0.2]) koy(new Mesh(new BoxGeometry(KASA.en - 0.004, 0.012, KASA.derin - 0.004), koyu), x, y + yy, z, aci, false);
    }
    koy(new Mesh(new BoxGeometry(KASA.en - 0.09, 0.03, KASA.derin - 0.09), zeytinM), x, y0 + kat * KASA.boy - 0.008, z, aci, false);
  };
  return { L, kasalar };
}

function Agaclar({ yerler }: { yerler: readonly { x: number; z: number; olcek: number; aci: number }[] }) {
  const parcalar = useMemo(() => {
    const { govde, tac } = agacBicimi();
    const m4 = new Matrix4();
    const q = new Quaternion();
    return [[govde, BITKI_RENGI.govde], [tac, R.zeytin]].map(([g, renk]) => {
      const o = new InstancedMesh(g as typeof govde, new MeshStandardMaterial({ color: renk as string, flatShading: true, roughness: 1 }), yerler.length);
      yerler.forEach((y, i) => o.setMatrixAt(i, m4.compose(new Vector3(y.x, Y, y.z), q.setFromAxisAngle(new Vector3(0, 1, 0), y.aci), new Vector3(y.olcek, y.olcek, y.olcek))));
      o.castShadow = o.receiveShadow = true;
      o.computeBoundingSphere();
      return o;
    });
  }, [yerler]);
  useEffect(() => () => parcalar.forEach((o) => o.geometry.dispose()), [parcalar]);
  return (
    <group>
      {parcalar.map((o, i) => (
        <primitive key={i} object={o} />
      ))}
    </group>
  );
}

// ---------- 6 · zeytinlik ----------
const SIRA6 = sira6();
export function Zeytinlik() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const { L, kasalar } = esya(dokular);
    const toprak = dokuluMalzeme(dokular, 'toprak', new Color(R.toprak), 1);
    L.push(golgeli(new Mesh(kutuGeo(-40, 42, Y - 0.2, Y, -46, 30, GORUNUS.dokuBoyu.toprak), toprak), false));
    // Pistteki ağaçlar: gövdenin dibi fizikteki silindir; gövde dışa yatar, taç pistin yanında kalır (pisti örtmez).
    const govdeM = new MeshStandardMaterial({ color: R.govde, flatShading: true, roughness: 1 });
    const tacM = new MeshStandardMaterial({ color: R.zeytin, flatShading: true, roughness: 1 });
    const parca = (a: Vector3, b: Vector3, r0: number, r1: number) => {
      const o = new Mesh(new CylinderGeometry(r1, r0, a.distanceTo(b), 8), govdeM);
      o.position.copy(a).add(b).multiplyScalar(0.5);
      o.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize());
      L.push(golgeli(o));
    };
    YOL_AGACLARI.forEach(({ yer: [x, z], yon }, i) => {
      const p = (dx: number, y: number, dz = 0) => new Vector3(x + yon * dx, y, z + dz);
      parca(p(0, 0), p(0, 0.45), GOVDE.r, GOVDE.r * 0.92);
      parca(p(0, 0.4), p(0.5, 1.2, -0.08), GOVDE.r * 0.95, GOVDE.r * 0.7);
      parca(p(0.48, 1.15, -0.08), p(1.25, 1.95, -0.05), GOVDE.r * 0.72, GOVDE.r * 0.45);
      for (let k = 0; k < 4; k++) {
        const a = k * 1.6 + i;
        const o = 0.62 + ((k * 7 + i) % 4) * 0.09;
        const t = new Mesh(new IcosahedronGeometry(1, 0), tacM);
        t.scale.set(o, o * 0.62, o);
        t.rotation.y = a;
        t.position.copy(p(1.6 + Math.cos(a) * 0.45, 2.1 + (k % 2) * 0.3, Math.sin(a) * 0.55));
        L.push(golgeli(t));
      }
    });
    for (const k of KASALAR6) kasalar(k.x, k.z, k.kat, k.aci, Y);
    // Hasat örtüsü: ağacın altına serili ince bez.
    const ortu = duz(R.ortu, 1);
    for (const o of ORTULER6) {
      const m = new Mesh(new RoundedBoxGeometry(o.en, 0.024, o.boy, 1, 0.01), ortu);
      m.position.set(o.x, Y + 0.01, o.z);
      m.rotation.y = (o.aci * Math.PI) / 180;
      L.push(golgeli(m, false));
    }
    return birlestir(L);
  }, [dokular]);
  return (
    <group>
      <Parcalar parcalar={parcalar} />
      <Agaclar yerler={SIRA6} />
    </group>
  );
}

// ---------- 10 · fabrikanın önü ----------
const AGAC10 = ZEYTINLER10.map((z, i) => ({ ...z, olcek: 0.95 + (i % 3) * 0.06, aci: i * 1.7 }));
export function FabrikaOnu() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const { L, kasalar } = esya(dokular);
    const siva = dokuluMalzeme(dokular, 'beton', new Color(R.siva), 0.95, 0.25);
    const etek = dokuluMalzeme(dokular, 'tas', new Color(R.harpusta), 0.95);
    const doseme = dokuluMalzeme(dokular, 'tas', new Color(R.avlu), 0.95);
    const toprak = dokuluMalzeme(dokular, 'toprak', new Color(R.toprak), 1);
    const beton = dokuluMalzeme(dokular, 'beton', new Color(R.beton), 0.95, 0.3);
    const dograma = dokuluMalzeme(dokular, 'ahsap', new Color(R.dograma), 0.7, 0.4);
    const depo = dokuluMalzeme(dokular, 'beton', new Color(R.depo), 0.7, 0.15);
    const cati = duz(R.cati, 0.85);
    const cam = duz('#2F3A44', 0.25);
    const demir = duz('#6E6A60', 0.6);
    const kutu = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, m: Material, golge = true, boy: number = GORUNUS.dokuBoyu.beton) => L.push(golgeli(new Mesh(kutuGeo(x0, x1, y0, y1, z0, z1, boy), m), golge));
    const yumusak = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, m: Material, r: number) => {
      const g = new RoundedBoxGeometry(x1 - x0, y1 - y0, z1 - z0, 2, r);
      g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      L.push(golgeli(new Mesh(dunyaYerlesimi(g, null, 2), m)));
    };
    const silindir = (x: number, z: number, r0: number, r1: number, y0: number, y1: number, m: Material, n = 28) => {
      const g = new CylinderGeometry(r1, r0, y1 - y0, n);
      g.translate(x, (y0 + y1) / 2, z);
      L.push(golgeli(new Mesh(dunyaYerlesimi(g, null, 2), m)));
    };

    // Yer: kuru toprak, binanın önünde taş döşeli hasat alanı.
    kutu(-40, 40, Y - 0.2, Y - 0.02, -50, 40, toprak, false, GORUNUS.dokuBoyu.toprak);
    kutu(HASAT.x0, HASAT.x1, Y - 0.1, Y, HASAT.z0, HASAT.z1, doseme, false, 1.1);

    // Bina: sıvalı duvar, dipte taş etek (yükleme yerinin ardında kalır), kiremit çatı.
    const zArka = ON.on - ON.derinlik;
    kutu(ON.x0, ON.x1, Y, ON.yuk, zArka, ON.on, siva);
    kutu(ON.x1 - 0.1, ON.x1 + 0.025, Y, Y + ETEK, zArka - 0.02, ON.on + 0.02, etek, true, GORUNUS.dokuBoyu.tas);
    const yari = ON.derinlik / 2;
    const zOrta = ON.on - yari;
    const alin = new ExtrudeGeometry(new Shape([new Vector2(-ON.on, ON.yuk), new Vector2(-zArka, ON.yuk), new Vector2(-zOrta, ON.yuk + ON.mahya)]), { depth: ON.x1 - ON.x0, bevelEnabled: false });
    alin.rotateY(Math.PI / 2);
    alin.translate(ON.x0, 0, 0);
    L.push(golgeli(new Mesh(dunyaYerlesimi(alin, null, GORUNUS.dokuBoyu.beton), siva)));
    const egim = Math.atan2(ON.mahya, yari);
    const levhaBoy = Math.hypot(yari, ON.mahya) + ON.sacak / Math.cos(egim);
    const catiEn = ON.x1 - ON.x0 + 0.5;
    const catiX = (ON.x0 + ON.x1) / 2;
    for (const yon of [1, -1]) {
      const altZ = zOrta + yon * (yari + ON.sacak);
      const altY = ON.yuk - ON.sacak * Math.tan(egim);
      const ustY = ON.yuk + ON.mahya;
      const egik = (en: number, boy: number, u: number, yuk: number, golge: boolean) => {
        const o = new Mesh(new BoxGeometry(catiEn, yuk, boy), cati);
        o.rotation.x = yon * egim;
        o.position.set(catiX, altY + (ustY - altY) * u + Math.cos(egim) * en, altZ + (zOrta - altZ) * u + yon * Math.sin(egim) * en);
        L.push(golgeli(o, golge));
      };
      egik(0.04, levhaBoy, 0.5, 0.08, true);
      const n = Math.floor(levhaBoy / 0.26);
      for (let i = 0; i < n; i++) egik(0.1, 0.07, (i + 0.5) / n, 0.05, false);
    }
    const mahya = new Mesh(new CylinderGeometry(0.08, 0.08, catiEn, 8), cati);
    mahya.rotation.z = Math.PI / 2;
    mahya.position.set(catiX, ON.yuk + ON.mahya + 0.08, zOrta);
    L.push(golgeli(mahya));

    // Yükleme yeri: cephe boyunca beton yükselti (kenarı yumuşak), önünde lastik tampon.
    const T = YUKLEME;
    const zT = ON.on + T.derin;
    yumusak(T.x0, T.x1, Y - 0.1, T.boy, ON.on - 0.1, zT, beton, 0.05);
    for (let x = T.x0 + 0.7; x < T.x1; x += 1.3) yumusak(x - 0.13, x + 0.13, T.boy - 0.32, T.boy - 0.08, zT - 0.02, zT + 0.07, duz(R.lastik, 1), 0.03);
    // Sağ uçta iki basamak.
    yumusak(T.x1 - 0.06, T.x1 + 0.3, Y - 0.1, T.boy * 0.66, ON.on + 0.35, zT - 0.35, beton, 0.03);
    yumusak(T.x1 + 0.24, T.x1 + 0.6, Y - 0.1, T.boy * 0.3, ON.on + 0.35, zT - 0.35, beton, 0.03);

    // Cephe: iki sürgülü yeşil kapı (rayıyla), üstte şerit pencereler.
    const z = ON.on;
    for (const k of KAPILAR10) {
      const [a, b, y0, y1] = [k.x - k.en / 2, k.x + k.en / 2, T.boy, T.boy + KAPI10_BOY];
      kutu(a, b, y0, y1, z, z + 0.07, dograma, false);
      for (const yy of [0.32, 0.68]) kutu(a + 0.04, b - 0.04, y0 + KAPI10_BOY * yy, y0 + KAPI10_BOY * yy + 0.05, z + 0.05, z + 0.1, dograma, false);
      for (const x of [a - 0.06, b + 0.06]) kutu(x - 0.06, x + 0.06, y0, y1 + 0.1, z, z + 0.12, etek, false);
      kutu(a - 0.12, b + 0.9, y1 + 0.02, y1 + 0.1, z + 0.02, z + 0.13, demir, false);
    }
    for (const x of PENCERELER10) {
      kutu(x - 0.42, x + 0.42, 2.0, 2.55, z, z + 0.05, dograma, false);
      for (const dx of [-0.19, 0.19]) kutu(x + dx - 0.16, x + dx + 0.16, 2.05, 2.5, z + 0.03, z + 0.06, cam, false);
      kutu(x - 0.48, x + 0.48, 1.92, 2.0, z, z + 0.11, etek, false);
    }

    // Yağ depoları: taş kaide, gövde, çemberler, üstte kapak; binaya giren boru.
    for (const d of DEPOLAR) {
      silindir(d.x, d.z, d.r + 0.12, d.r + 0.12, Y, 0.16, etek);
      silindir(d.x, d.z, d.r, d.r, 0.16, DEPO_BOY, depo);
      silindir(d.x, d.z, d.r + 0.03, d.r * 0.35, DEPO_BOY, DEPO_BOY + 0.35, depo);
      silindir(d.x, d.z, d.r * 0.3, d.r * 0.3, DEPO_BOY + 0.33, DEPO_BOY + 0.5, demir, 16);
      for (const y of [0.9, 1.9, 2.9]) silindir(d.x, d.z, d.r + 0.02, d.r + 0.02, y, y + 0.06, demir);
      kutu(ON.x1, d.x - d.r + 0.05, 2.35, 2.47, d.z - 0.06, d.z + 0.06, demir);
    }

    // Kamyonet: kasası ahşap yanlı, burnu +z'ye (duruyor). Biçimi 3B modeldeki sade hâl, kenarları yumuşak.
    const K = KAMYONET;
    const boya = duz(R.kamyonet, 0.55);
    const lastik = duz(R.lastik, 1);
    const [kx0, kx1, kz0, kz1] = [K.x - K.en / 2, K.x + K.en / 2, K.z - K.boy / 2, K.z + K.boy / 2];
    yumusak(kx0 + 0.1, kx1 - 0.1, Y + 0.3, Y + 0.48, kz0 + 0.05, kz1 - 0.1, demir, 0.04);
    yumusak(kx0, kx1, Y + 0.46, Y + 0.56, kz0, K.z + 0.25, boya, 0.04); // kasanın tabanı
    for (const [a, b, c, e] of [[kx0, kx0 + 0.07, kz0, K.z + 0.25], [kx1 - 0.07, kx1, kz0, K.z + 0.25], [kx0, kx1, kz0, kz0 + 0.07], [kx0, kx1, K.z + 0.18, K.z + 0.25]]) yumusak(a, b, Y + 0.5, Y + 0.9, c, e, boya, 0.03);
    yumusak(kx0 + 0.02, kx1 - 0.02, Y + 0.4, Y + 1.5, K.z + 0.3, K.z + 1.15, boya, 0.13); // kabin
    yumusak(kx0 + 0.04, kx1 - 0.04, Y + 0.4, Y + 0.95, K.z + 1.0, kz1, boya, 0.12); // burun
    kutu(kx0 + 0.18, kx1 - 0.18, Y + 1.0, Y + 1.36, K.z + 1.12, K.z + 1.165, cam, false);
    for (const x of [kx0 + 0.015, kx1 - 0.045]) kutu(x, x + 0.03, Y + 1.0, Y + 1.36, K.z + 0.45, K.z + 1.0, cam, false);
    kutu(kx0 + 0.18, kx1 - 0.18, Y + 1.0, Y + 1.36, K.z + 0.285, K.z + 0.31, cam, false);
    yumusak(kx0 + 0.02, kx1 - 0.02, Y + 0.38, Y + 0.5, kz1 - 0.05, kz1 + 0.05, demir, 0.03);
    for (const x of [kx0 + 0.25, kx1 - 0.25]) {
      const f = new Mesh(new CylinderGeometry(0.09, 0.09, 0.05, 14), duz(R.siva, 0.4));
      f.rotation.x = Math.PI / 2;
      f.position.set(x, Y + 0.68, kz1);
      L.push(golgeli(f, false));
    }
    for (const x of [kx0 + 0.09, kx1 - 0.09])
      for (const zz of [K.z - 1.05, K.z + 1.2]) {
        for (const [r, en, m] of [[0.31, 0.2, lastik], [0.15, 0.215, demir]] as const) {
          const t = new Mesh(new CylinderGeometry(r, r, en, 18), m);
          t.rotation.z = Math.PI / 2;
          t.position.set(x, Y + 0.31, zz);
          L.push(golgeli(t));
        }
      }
    for (const [dx, dz] of KAMYONET_KASALARI) kasalar(K.x + dx, K.z + dz, 1, 0, Y + 0.56);

    // Kasalar: pistteki iki sıra (engel, fizikteki yerinde) ve yükleme yerindeki süs.
    for (const k of KASALAR10) kasalar(k.x, k.z, k.kat, 0, 0);
    for (const k of SUS_KASALAR10) kasalar(k.x, k.z, k.kat, k.aci, k.ust ? T.boy : Y);
    return birlestir(L);
  }, [dokular]);
  return (
    <group>
      <Parcalar parcalar={parcalar} />
      <Agaclar yerler={AGAC10} />
    </group>
  );
}
