import { useMemo } from 'react';
import { BoxGeometry, Color, CylinderGeometry, DoubleSide, Mesh, MeshStandardMaterial, type Material } from 'three';
import { renk } from '../sahne/renkler';
import { birlestir } from '../sahne/GunIsigi';
import { GORUNUS } from '../oyun/ayarlar';
import { DENEME as OLCU } from '../maket/olculer';
import { dokuluMalzeme, dunyaYerlesimi } from '../oyun/dokular';
import { Parcalar, golgeli, kutuGeo, levha, useDokular } from '../zeytinyagi/ZeytinyagiTuru';
import { PIST, type Nokta } from './plan';
import { AVLU_CAMI, AYIRICILAR, AYIRICI_BOY, BAR, barCizgisi, DELIK14, DENIZ_X, DUVAR, DUVAR_CIZGISI, GRUPLAR, KENAR14, KOLTUK, PARAVAN, PARAVANLAR, PENCERELER, PENCERE_EN, PIST14, RAF, RENK14, TABURELER, ZEMIN } from './plan14';
import { YUMUSAK, yumusakDortgen } from '../sahne/yumusak';
import { kenarGeolari, yumusakGovdeGeo, yumusakKutuGeo, yumusakTablaGeo } from '../sahne/yumusakGeo';

// 14. deliğin sahnesi: lobby barın oturma alanı, çatısız maket gibi (Kemal, 16 Aralık). Duvarlar kesik; ışık öbür deliklerin gün ışığı.
// Biçimler kodla; dokular öbür turlarınki (yeni doku, model yok). Eşyanın kaynağı plan14.ts'in başında. Görünüşteki her şey DENEME.

const Y = -PIST.kalinlik; // odanın döşemesi

export function Bayrak({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.004, 0]}>
        <circleGeometry args={[0.054, 24]} />
        <meshBasicMaterial color={RENK14.delik} />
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

export function Pist14() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const L: Mesh[] = [];
    L.push(golgeli(new Mesh(levha(PIST14, 0, PIST.kalinlik, GORUNUS.dokuBoyu.ahsap), dokuluMalzeme(dokular, 'ahsap', new Color(RENK14.tahta), 0.9)), false));
    const kiremit = new MeshStandardMaterial({ color: RENK14.kenar, roughness: 0.6 });
    for (const g of kenarGeolari(KENAR14, PIST.kenarYukseklik)) L.push(golgeli(new Mesh(g, kiremit)));
    return birlestir(L);
  }, [dokular]);
  return (
    <group>
      <Parcalar parcalar={parcalar} />
      <Bayrak x={DELIK14[0]} z={DELIK14[1]} />
    </group>
  );
}

export function LobiBar() {
  const dokular = useDokular();
  const { parcalar, zemin } = useMemo(() => {
    const L: Mesh[] = [];
    const Z: Mesh[] = []; // döşeme, halı: topun arkasında şeffaflaşmaz
    const duz = (r: string, puruz = 0.95) => new MeshStandardMaterial({ color: r, roughness: puruz });
    const doseme = dokuluMalzeme(dokular, 'beton', new Color(RENK14.zemin), 0.9, 0.2);
    const duvarM = dokuluMalzeme(dokular, 'beton', new Color(RENK14.duvar), 0.95, 0.25);
    const silme = duz(RENK14.silme);
    const teras = dokuluMalzeme(dokular, 'tas', new Color(RENK14.dis), 0.95, 0.8);
    const barM = dokuluMalzeme(dokular, 'ahsap', new Color(RENK14.bar), 0.7);
    const barUst = duz(RENK14.barUst, 0.5);
    const raf = dokuluMalzeme(dokular, 'ahsap', new Color(RENK14.raf), 0.8);
    const kumas = duz(RENK14.paravan);
    const cerceve = duz(RENK14.cerceve, 0.7);
    const koltuk = duz(RENK14.koltuk);
    const cam = duz(RENK14.cam, 0.35);
    const hali = duz(RENK14.hali, 1);
    const kutu = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, m: Material, golge = true, boy = 1.5) => L.push(golgeli(new Mesh(kutuGeo(Math.min(x0, x1), Math.max(x0, x1), y0, y1, Math.min(z0, z1), Math.max(z0, z1), boy), m), golge));
    // Kenarları yuvarlak kütle (yumusak.ts).
    const yumusak = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, m: Material, r: number = YUMUSAK.kucuk, boy = 1.5) => L.push(golgeli(new Mesh(yumusakKutuGeo(x0, x1, y0, y1, z0, z1, boy, r), m)));
    // İki nokta arasında duvar; kalınlık dışarıya (yönün sağına) doğru.
    const boydan = (a: Nokta, b: Nokta, y0: number, y1: number, kal: number, m: Material, kay = 0, uz = 0) => {
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const u = Math.hypot(dx, dz);
      const g = new BoxGeometry(u + uz, y1 - y0, kal);
      g.rotateY(-Math.atan2(dz, dx));
      g.translate((a[0] + b[0]) / 2 - (dz / u) * kay, (y0 + y1) / 2, (a[1] + b[1]) / 2 + (dx / u) * kay);
      L.push(golgeli(new Mesh(dunyaYerlesimi(g, null, 2), m)));
    };

    // Döşeme ve dışarıdaki teras.
    Z.push(golgeli(new Mesh(levha(ZEMIN, Y, 0.12, 2), doseme), false));
    Z.push(golgeli(new Mesh(kutuGeo(-60, 60, Y - 0.4, Y - 0.12, -70, 50, 1.6), teras), false));

    // Kesik duvarlar: deniz cephesinde pencere boşlukları (altta parapet, boşlukta cam), kulede kesintisiz; üstte açık renk silme.
    const D = DUVAR;
    const T = D.boy;
    const parapet = 0.62;
    for (let i = 0; i + 1 < DUVAR_CIZGISI.length; i++) {
      const a = DUVAR_CIZGISI[i];
      const b = DUVAR_CIZGISI[i + 1];
      const uz = i > 0 && i < DUVAR_CIZGISI.length - 2 ? 0.14 : 0;
      if (i > 0) {
        boydan(a, b, Y - 0.12, T, D.kalinlik, duvarM, -D.kalinlik / 2, uz);
        boydan(a, b, T, T + 0.05, D.kalinlik + 0.06, silme, -D.kalinlik / 2, uz);
        continue;
      }
      // Pencereli cephe (x sabit).
      const xs = [DENIZ_X, DENIZ_X + D.kalinlik] as const;
      kutu(xs[0], xs[1], Y - 0.12, parapet, a[1], b[1], duvarM);
      let z = a[1];
      for (const p of PENCERELER) {
        kutu(xs[0], xs[1], parapet, T, z, p + PENCERE_EN / 2, duvarM);
        kutu(xs[0] - 0.03, xs[1] + 0.03, T, T + 0.05, z, p + PENCERE_EN / 2, silme);
        kutu(xs[0] - 0.05, xs[1] + 0.08, parapet, parapet + 0.05, p - PENCERE_EN / 2, p + PENCERE_EN / 2, silme);
        kutu(xs[0] + 0.17, xs[0] + 0.22, parapet + 0.05, T, p - PENCERE_EN / 2, p + PENCERE_EN / 2, cam, false);
        z = p - PENCERE_EN / 2;
      }
      kutu(xs[0], xs[1], parapet, T, z, b[1], duvarM);
      kutu(xs[0] - 0.03, xs[1] + 0.03, T, T + 0.05, z, b[1], silme);
    }
    // Avluya bakan boydan camın dikmeleri (cam aşağıda, saydam).
    const c = AVLU_CAMI;
    for (let i = 0; i <= 6; i++) kutu(c.x - 0.05, c.x + 0.05, Y, 2.2, c.z0 + ((c.z1 - c.z0) * i) / 6 - 0.04, c.z0 + ((c.z1 - c.z0) * i) / 6 + 0.04, silme);
    kutu(c.x - 0.08, c.x + 0.08, Y, 0.12, c.z0, c.z1, silme);

    // Bar: L tezgâh (piste bakan yüzü fizikteki duvar), açık renk üst, yüzünde açık panolar; arkada raf.
    const B = BAR;
    L.push(golgeli(new Mesh(yumusakGovdeGeo(barCizgisi(0, 0), Y - 0.05, B.boy - 0.02, 1.5), barM)));
    L.push(golgeli(new Mesh(yumusakGovdeGeo(barCizgisi(0.05, 0.06), B.boy - 0.07, B.boy, 1.5), barUst)));
    for (let z = B.z0 + 0.35; z < B.z1; z += 0.68) kutu(B.x1, B.x1 + 0.012, 0.16, B.boy - 0.16, z - 0.27, z + 0.27, cerceve, false); // yüzdeki panolar
    yumusak(RAF.x0, RAF.x1, Y - 0.05, RAF.boy, RAF.z0, RAF.z1, raf, YUMUSAK.buyuk);
    for (const y of [0.7, 1.1]) kutu(RAF.x0 + 0.08, RAF.x1 - 0.08, y, y + 0.05, RAF.z1, RAF.z1 + 0.12, barUst, false);
    for (const [x, z] of TABURELER) {
      const ayak = new CylinderGeometry(0.04, 0.14, 0.62, 8);
      ayak.translate(x, Y + 0.31, z);
      L.push(golgeli(new Mesh(dunyaYerlesimi(ayak, null, 1), raf)));
      L.push(golgeli(new Mesh(yumusakTablaGeo(x, z, 0.21, Y + 0.62, Y + 0.72, 14), koltuk)));
    }

    // Paravan: kumaş yüz, ahşap çerçeve.
    const paravan = (a: Nokta, b: Nokta, alt: number, ust: number, kal: number) => {
      const u = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const n = Math.max(1, Math.round(u / 0.9));
      boydan(a, b, alt + 0.05, ust - 0.05, kal * 0.6, kumas, 0, -kal);
      boydan(a, b, ust - 0.06, ust - 0.002, kal, cerceve, 0, -kal);
      boydan(a, b, alt, alt + 0.06, kal, cerceve, 0, -kal);
      for (let i = 0; i <= n; i++) {
        const uc = kal / 2 / u;
        const t = Math.min(1 - uc, Math.max(uc, i / n));
        const [x, z] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        const dikme = new CylinderGeometry(kal / 2, kal / 2, ust - alt, 12); // yuvarlak dikme: ucu köşesiz
        dikme.translate(x, (alt + ust) / 2, z);
        L.push(golgeli(new Mesh(dikme, cerceve)));
      }
    };
    for (const v of PARAVANLAR) paravan([v.x0, v.z], [v.x1, v.z], 0, PARAVAN.boy, PARAVAN.kalinlik);
    for (const v of AYIRICILAR) paravan(v.a, v.b, Y, AYIRICI_BOY, 0.08);

    // Koltuk grupları: halı, masa, koltuklar.
    const K = KOLTUK;
    const Kr = 0.06; // koltuk: yumuşak döşeme
    const YON = [[1, 0], [0, 1], [-1, 0], [0, -1]] as const;
    for (const g of GRUPLAR) {
      const dx0 = g.koltuk.includes(2) ? -1.3 : -0.55;
      const dx1 = g.koltuk.includes(0) ? 1.3 : 0.55;
      Z.push(golgeli(new Mesh(kutuGeo(g.x + dx0, g.x + dx1, Y, Y + 0.015, g.z - 1.3, g.z + 1.3, 2), hali), false));
      L.push(golgeli(new Mesh(yumusakGovdeGeo(yumusakDortgen(g.x - K.masa, g.x + K.masa, g.z - K.masa, g.z + K.masa, 0.12), Y + K.masaBoy - 0.06, Y + K.masaBoy, 1.5), raf)));
      kutu(g.x - K.masa * 0.55, g.x + K.masa * 0.55, Y, Y + K.masaBoy - 0.06, g.z - K.masa * 0.55, g.z + K.masa * 0.55, raf);
      for (const i of g.koltuk) {
        const [ux, uz] = YON[i];
        const [cx, cz] = [g.x + ux * K.uzak, g.z + uz * K.uzak];
        yumusak(cx - K.yari, cx + K.yari, Y + 0.06, Y + K.boy, cz - K.yari, cz + K.yari, koltuk, Kr);
        // Sırt masadan uzak yanda; kollar iki yanda.
        const sirt = 0.14;
        const kol = 0.12;
        if (ux) {
          yumusak(cx + ux * K.yari, cx + ux * (K.yari - sirt), Y + 0.06, Y + K.sirt, cz - K.yari, cz + K.yari, koltuk, Kr);
          for (const s of [-1, 1]) yumusak(cx - K.yari, cx + K.yari, Y + 0.06, Y + 0.55, cz + s * K.yari, cz + s * (K.yari - kol), koltuk, Kr);
        } else {
          yumusak(cx - K.yari, cx + K.yari, Y + 0.06, Y + K.sirt, cz + uz * K.yari, cz + uz * (K.yari - sirt), koltuk, Kr);
          for (const s of [-1, 1]) yumusak(cx + s * K.yari, cx + s * (K.yari - kol), Y + 0.06, Y + 0.55, cz - K.yari, cz + K.yari, koltuk, Kr);
        }
      }
    }
    const zeminler = birlestir(Z);
    for (const o of zeminler) o.userData.engelDegil = true;
    return { parcalar: birlestir(L), zemin: zeminler };
  }, [dokular]);
  const c = AVLU_CAMI;
  return (
    <group>
      <Parcalar parcalar={zemin} />
      <Parcalar parcalar={parcalar} />
      <mesh position={[c.x, 1.1, (c.z0 + c.z1) / 2]} rotation-y={Math.PI / 2} renderOrder={1} userData={{ engelDegil: true }}>
        <planeGeometry args={[c.z1 - c.z0, 2.1]} />
        <meshStandardMaterial color={RENK14.cam} roughness={0.15} transparent opacity={0.45} depthWrite={false} side={DoubleSide} />
      </mesh>
    </group>
  );
}
