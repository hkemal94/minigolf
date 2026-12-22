import { useMemo } from 'react';
import { Color, ConeGeometry, ExtrudeGeometry, IcosahedronGeometry, Mesh, Shape, Vector2 } from 'three';
import { birlestir } from '../sahne/GunIsigi';
import { GORUNUS } from '../oyun/ayarlar';
import { dokuluMalzeme } from '../oyun/dokular';
import { Parcalar, golgeli, kutuGeo, levha, useDokular } from '../zeytinyagi/ZeytinyagiTuru';
import { KAPI, OTEL, PIST, SACAK, type Nokta } from './plan';
import { yayi } from './plan14';
import { ACIL, BABA, CALI_SIRALARI, DIS_PLANLAR, GIRIS, KIVRIM, RENK_DIS, SAKSILAR_DIS, SAKSI_DIS, TAS_ALAN, UC_ACIL_PENCERE, UC_PENCERE, YAN_PENCERE } from './planDis';
import { Bayrak } from './LobiBar';
import { Y, duz, yapici } from './icYapi';
import { YUMUSAK } from '../sahne/yumusak';

// 1, 2 ve 3. deliğin sahnesi: otelin girişi, önündeki taş alan, Otel Yolu'nun ucu, sağ kolun dış duvarı. Kaynaklar planDis.ts'in başında.
// Bina plan ekseninde kurulur (x = plandaki x, z = -plandaki y), sonra deliğin eksenine çevrilir. Görünüşteki her şey DENEME.
function Bina() {
  const dokular = useDokular();
  const { parcalar, zemin } = useMemo(() => {
    const y = yapici(dokular);
    const Z: Mesh[] = [];
    const R = RENK_DIS;
    const kesme = dokuluMalzeme(dokular, 'beton', new Color(R.kesme), 0.95, 0.25);
    const yol = dokuluMalzeme(dokular, 'tas', new Color(R.yol), 0.95, 0.8);
    const cimen = dokuluMalzeme(dokular, 'cim', new Color(R.avluCim), 0.95);
    const saksi = dokuluMalzeme(dokular, 'tas', new Color(R.saksi), 0.95);
    const kapi = dokuluMalzeme(dokular, 'ahsap', new Color(R.kapi), 0.8);
    const cam = duz(R.cam, 0.3);
    const camUst = duz(R.camUst, 0.5);
    const cati = duz(R.cati, 0.9);
    const demir = duz(R.demir, 0.7);
    const fener = duz(R.fener, 0.6);
    const cali = duz(R.cali, 1);
    // Plan ekseninde kutu: py yukarı doğru artar, sahnede z = -py.
    const k = (x0: number, x1: number, py0: number, py1: number, y0: number, y1: number, m: Parameters<typeof y.kutu>[6], golge = true, boy = 2) => y.kutu(x0, x1, y0, y1, -py1, -py0, m, golge, boy);

    // Aynısı, kenarları yuvarlak (yumusak.ts).
    const ky = (x0: number, x1: number, py0: number, py1: number, y0: number, y1: number, m: Parameters<typeof y.kutu>[6], r: number = YUMUSAK.buyuk, boy = 2) => y.yumusak(x0, x1, y0, y1, -py1, -py0, m, r, boy);

    // Yer: çim, girişin önündeki taş alan, Otel Yolu'nun son kıvrımı (biçimi öneri).
    Z.push(golgeli(new Mesh(kutuGeo(-90, 110, Y - 0.3, Y - 0.03, -120, 60, GORUNUS.dokuBoyu.cim * 1.6), cimen), false));
    const T = TAS_ALAN;
    Z.push(golgeli(new Mesh(kutuGeo(T.x0, T.x1, Y - 0.1, Y, -T.y1, -T.y0, 1.1), yol), false));
    Z.push(golgeli(new Mesh(kutuGeo(GIRIS.x0 - 1, GIRIS.x1 + 1, Y - 0.1, Y - 0.001, -T.y0, -36, 1.1), yol), false));
    const c = KIVRIM;
    const yolCizgi: Nokta[] = [[60, c.m[1] + c.ic - 0.8], ...yayi(c.m, c.ic - 0.8, 90, 180), [c.m[0] - c.ic + 0.8, 11], [c.m[0] - c.dis - 0.8, 11], ...yayi(c.m, c.dis + 0.8, 180, 90), [60, c.m[1] + c.dis + 0.8]];
    // 2. deliğin ekseninden plan eksenine: x = 18 - x', z = -(z' + 36).
    Z.push(golgeli(new Mesh(levha(yolCizgi.map(([a, b]) => [18 - a, -(b + 36)] as Nokta), Y - 0.002, 0.1, 1.1), yol), false));

    // Gövde (ana blok ve iki kol), saçak silmesi, çatı, köşe kuleleri.
    const x2 = 24;
    for (const [a, b, p, q] of [[-x2, x2, -12, 0], [-x2, -12, 0, 36], [12, x2, 0, 36]] as const) {
      k(a, b, p, q, Y - 0.1, SACAK, kesme);
      k(a - 0.3, b + 0.3, p - 0.3, q + 0.3, SACAK, SACAK + 0.3, y.silme);
    }
    const kes = new Shape([new Vector2(-6.6, 0), new Vector2(6.6, 0), new Vector2(0, 3.4)]);
    const on = new ExtrudeGeometry(kes, { depth: 2 * x2 + 1.2, bevelEnabled: false });
    on.rotateY(Math.PI / 2);
    on.translate(-x2 - 0.6, SACAK + 0.3, 6);
    y.L.push(golgeli(new Mesh(on, cati)));
    for (const s of [-1, 1]) {
      const g = new ExtrudeGeometry(kes, { depth: 42.6, bevelEnabled: false });
      g.translate(s * 18, SACAK + 0.3, -36.6);
      y.L.push(golgeli(new Mesh(g, cati)));
      y.silindir(s * x2, 12, 4, 4, -0.2, SACAK + OTEL.kuleEk, kesme, 20);
      const kulah = new ConeGeometry(4.6, 5.4, 20);
      kulah.translate(s * x2, SACAK + OTEL.kuleEk + 2.7, 12);
      y.L.push(golgeli(new Mesh(kulah, cati)));
    }

    // Bir yüze pencere: u yüz boyunca, d dışarı. Düz üstlü (Kemal, 30 Kasım, C1), taş söveli, denizlikli.
    type Kon = (u0: number, u1: number, y0: number, y1: number, d0: number, d1: number, m: Parameters<typeof y.kutu>[6]) => void;
    const pencere = (f: Kon, u: number, y0: number, en: number, boy: number) => {
      f(u - en / 2 - 0.2, u + en / 2 + 0.2, y0 - 0.15, y0 + boy, 0, 0.09, y.silme);
      f(u - en / 2, u + en / 2, y0, y0 + boy, 0, 0.11, camUst);
      f(u - 0.03, u + 0.03, y0, y0 + boy, 0.1, 0.14, y.silme);
      f(u - en / 2, u + en / 2, y0 + boy * 0.66, y0 + boy * 0.66 + 0.06, 0.1, 0.14, y.silme);
      f(u - en / 2 - 0.33, u + en / 2 + 0.33, y0 + boy, y0 + boy + 0.25, 0, 0.24, y.silme);
      f(u - en / 2 - 0.28, u + en / 2 + 0.28, y0 - 0.28, y0 - 0.14, 0, 0.27, y.silme);
    };
    const katY = (i: number) => OTEL.girisKat + (i - 1) * OTEL.kat;
    const katSilmeleri = (f: Kon, u0: number, u1: number) => {
      for (let i = 1; i <= OTEL.ustKat; i++) f(u0, u1, katY(i) - 0.3, katY(i), 0, 0.2, y.silme);
    };
    // Sağ kolun dış yüzü (3. deliğin duvarı). Giriş katında iki sıra taş kuşak: dipte ve pencere altında.
    const yan: Kon = (u0, u1, a, b, d0, d1, m) => k(24 + d0, 24 + d1, u0, u1, a, b, m);
    katSilmeleri(yan, -8, 36.2);
    yan(-8, 36, Y, 0.35, 0, 0.004, y.silme);
    for (const u of YAN_PENCERE.alt) pencere(yan, u, 1.25, 1.5, 2.4);
    for (let i = 1; i <= OTEL.ustKat; i++) for (const u of YAN_PENCERE.ust) pencere(yan, u, katY(i) + 0.75, 1.2, 2.1);

    // İki kolun ucu: sağda otelin girişi, solda personel ve ürün girişi (aynı biçim, plan). Üst katlarda birer pencere ve acil merdivenin küçük camı.
    for (const s of [1, -1]) {
      const f: Kon = (u0, u1, a, b, d0, d1, m) => k(Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), 36 + d0, 36 + d1, a, b, m);
      const fy = (u0: number, u1: number, a: number, b: number, d0: number, d1: number, m: Parameters<typeof y.kutu>[6], r?: number) => ky(Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), 36 + d0, 36 + d1, a, b, m, r);
      const G = GIRIS;
      katSilmeleri(f, 12, 24.2);
      for (let i = 1; i <= OTEL.ustKat; i++) {
        pencere(f, UC_PENCERE, katY(i) + 0.75, 1.2, 2.1);
        f(UC_ACIL_PENCERE - 0.6, UC_ACIL_PENCERE + 0.6, katY(i) + 0.8, katY(i) + 2.2, 0, 0.07, y.silme);
        f(UC_ACIL_PENCERE - 0.45, UC_ACIL_PENCERE + 0.45, katY(i) + 0.92, katY(i) + 2.08, 0, 0.1, camUst);
      }
      // Sahanlık, iki basamak, yalın taş söve, ahşap doğrama, camlı kanatlar, acil çıkış bölmesinin kaydı, düz saçak, duvar fenerleri.
      fy(G.x0 - 0.9, G.x1 + 0.9, Y - 0.06, 0.3, -0.1, G.sahanlik, y.silme, 0.04);
      fy(G.x0 - 0.7, G.x1 + 0.7, Y - 0.06, 0.2, G.sahanlik - 0.1, G.sahanlik + G.basamak, y.silme, 0.04);
      fy(G.x0 - 0.7, G.x1 + 0.7, Y - 0.06, 0.08, G.sahanlik + G.basamak - 0.1, G.sahanlik + 2 * G.basamak, y.silme, 0.04);
      f(G.x0 - 0.3, G.x1 + 0.3, 0.3, 3.75, 0, 0.14, y.silme);
      f(G.x0, G.x1, 0.3, 3.5, 0, 0.18, kapi);
      const n = 8;
      for (let i = 0; i < n; i++) {
        const a = G.x0 + 0.1 + (i * (G.x1 - G.x0 - 0.2)) / n;
        f(a + 0.04, a + (G.x1 - G.x0 - 0.2) / n - 0.04, 0.42, 2.9, 0.16, 0.2, cam);
      }
      f(G.x0 + 0.1, G.x1 - 0.1, 2.98, 3.42, 0.16, 0.2, cam);
      f(ACIL - 0.07, ACIL + 0.07, 0.3, 3.5, 0.14, 0.24, kapi);
      fy(G.x0 - 0.6, G.x1 + 0.6, 3.75, 3.95, -0.1, G.sacak, y.silme);
      f(G.x0 - 0.6, G.x1 + 0.6, 3.69, 3.75, G.sacak - 0.1, G.sacak, demir);
      for (const u of [G.x0 - 1, G.x1 + 1]) fy(u - 0.15, u + 0.15, 2.4, 2.9, -0.05, 0.3, fener);
    }

    // Avlunun açık ucu: alçak taş duvar ve demir kapı (kapalı; 18. deliğin yeri).
    for (const [a, b] of [[-12, -KAPI.yari], [KAPI.yari, 12]] as const) {
      k(a, b, 35.6, 36, Y, KAPI.duvarBoy, kesme);
      ky(a, b, 35.55, 36.05, KAPI.duvarBoy, KAPI.duvarBoy + 0.1, y.silme, YUMUSAK.kucuk);
    }
    for (let i = 0; i <= 16; i++) k(-KAPI.yari + i * 0.2 - 0.025, -KAPI.yari + i * 0.2 + 0.025, 35.78, 35.83, 0.05, KAPI.boy, demir);

    // Girişin iki yanındaki taş saksılar (modeldeki yer) ve yol kenarındaki alçak çalılar (öneri).
    const S = SAKSI_DIS;
    for (const [x, py] of SAKSILAR_DIS) {
      ky(x - S.yari, x + S.yari, py - S.yari, py + S.yari, Y - 0.06, S.boy - 0.01, saksi, YUMUSAK.buyuk, 0.9);
      ky(x - S.yari - 0.03, x + S.yari + 0.03, py - S.yari - 0.03, py + S.yari + 0.03, S.boy - 0.08, S.boy, y.silme, YUMUSAK.kucuk);
      const g = new IcosahedronGeometry(0.46, 1);
      g.translate(x, S.boy + 0.34, -py);
      y.L.push(golgeli(new Mesh(g, cali)));
    }
    for (const h of CALI_SIRALARI) ky(h.x0, h.x1, h.y0, h.y1, Y - 0.1, 0.42, cali, 0.1);

    const zeminler = birlestir(Z);
    for (const o of zeminler) o.userData.engelDegil = true;
    return { parcalar: birlestir(y.L), zemin: zeminler };
  }, [dokular]);
  return (
    <group>
      <Parcalar parcalar={zemin} />
      <Parcalar parcalar={parcalar} />
    </group>
  );
}

// Binanın deliğin eksenine çevrilmesi (planDis.ts'in başı).
const girisSahnesi = (no: 1 | 2 | 3) => (no === 3 ? { position: [-24, 0, 36] as const, don: 0 } : { position: [18, 0, -36] as const, don: Math.PI });

function sahne(no: 1 | 2 | 3) {
  const p = DIS_PLANLAR[no];
  const yer = girisSahnesi(no);
  function Sahne() {
    const dokular = useDokular();
    const babalar = useMemo(() => {
      const y = yapici(dokular);
      const tas = dokuluMalzeme(dokular, 'tas', new Color(RENK_DIS.baba), 0.95);
      for (const [x, z] of p.babalar) {
        y.silindir(x, z, BABA.r, BABA.r * 0.92, 0, BABA.boy - 0.07, tas, 14);
        const g = new IcosahedronGeometry(BABA.r * 1.12, 2);
        g.scale(1, 0.7, 1);
        g.translate(x, BABA.boy - 0.05, z);
        y.L.push(golgeli(new Mesh(g, y.silme)));
      }
      return birlestir(y.L);
    }, [dokular]);
    return (
      <group>
        <group position={yer.position} rotation-y={yer.don}>
          <Bina />
        </group>
        <Parcalar parcalar={babalar} />
      </group>
    );
  }
  function Pist() {
    const dokular = useDokular();
    const parcalar = useMemo(() => {
      const y = yapici(dokular);
      const tas = dokuluMalzeme(dokular, 'tas', new Color(RENK_DIS.tas), 0.95);
      const cim = dokuluMalzeme(dokular, 'cim', new Color(RENK_DIS.cim), 0.95);
      for (const b of p.bolgeler) y.L.push(golgeli(new Mesh(levha(b.cokgen, 0, PIST.kalinlik, b.tur === 'tas' ? 0.9 : GORUNUS.dokuBoyu.cim), b.tur === 'tas' ? tas : cim), false));
      for (const k of p.kenar) y.kenar(k);
      return birlestir(y.L);
    }, [dokular]);
    return (
      <group>
        <Parcalar parcalar={parcalar} />
        <Bayrak x={p.delik[0]} z={p.delik[1]} />
      </group>
    );
  }
  return { Sahne, Pist };
}

export const DIS_SAHNELER = { 1: sahne(1), 2: sahne(2), 3: sahne(3) } as const;
