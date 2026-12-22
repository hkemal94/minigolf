import { BoxGeometry, Color, CylinderGeometry, Mesh, MeshStandardMaterial, type Material } from 'three';
import { dokuluMalzeme, dunyaYerlesimi, type Dokular } from '../oyun/dokular';
import { golgeli, kutuGeo } from '../zeytinyagi/ZeytinyagiTuru';
import { PIST, RENK, type Nokta } from './plan';
import { DUVAR, RENK14 } from './plan14';
import { YUMUSAK } from '../sahne/yumusak';
import { kenarGeolari, yumusakGovdeGeo, yumusakKutuGeo, yumusakTablaGeo } from '../sahne/yumusakGeo';

// İç deliklerin (13, 15) ortak çizim parçaları: kesik duvar, pencere, kenar, kutu, silindir. 14'ün (LobiBar.tsx) diliyle aynı.
export const Y = -PIST.kalinlik; // odanın döşemesi
export const duz = (r: string, puruz = 0.95) => new MeshStandardMaterial({ color: r, roughness: puruz });

export function yapici(dokular: Dokular) {
  const L: Mesh[] = [];
  const duvarM = dokuluMalzeme(dokular, 'beton', new Color(RENK14.duvar), 0.95, 0.25);
  const silme = duz(RENK14.silme);
  const cam = duz(RENK.cam, 0.35);
  const kutu = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, m: Material, golge = true, boy = 1.5) => L.push(golgeli(new Mesh(kutuGeo(Math.min(x0, x1), Math.max(x0, x1), y0, y1, Math.min(z0, z1), Math.max(z0, z1), boy), m), golge));
  // Kenarları yuvarlak kütle (yumusak.ts): banko, bar, dolap, saksı, basamak, masa, koltuk.
  const yumusak = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, m: Material, r: number = YUMUSAK.buyuk, boy = 1.5) => L.push(golgeli(new Mesh(yumusakKutuGeo(x0, x1, y0, y1, z0, z1, boy, r), m)));
  const govde = (c: readonly Nokta[], y0: number, y1: number, m: Material, boy = 1.5) => L.push(golgeli(new Mesh(yumusakGovdeGeo(c, y0, y1, boy), m)));
  const tabla = (x: number, z: number, r: number, y0: number, y1: number, m: Material, n = 24) => L.push(golgeli(new Mesh(yumusakTablaGeo(x, z, r, y0, y1, n), m)));
  const silindir = (x: number, z: number, r0: number, r1: number, y0: number, y1: number, m: Material, n = 14, golge = true) => {
    const g = new CylinderGeometry(r1, r0, y1 - y0, n);
    g.translate(x, (y0 + y1) / 2, z);
    L.push(golgeli(new Mesh(dunyaYerlesimi(g, null, 1.5), m), golge));
  };
  const boydan = (a: Nokta, b: Nokta, y0: number, y1: number, kal: number, m: Material, kay = 0, uz = 0) => {
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const u = Math.hypot(dx, dz);
    const g = new BoxGeometry(u + uz, y1 - y0, kal);
    g.rotateY(-Math.atan2(dz, dx));
    g.translate((a[0] + b[0]) / 2 - (dz / u) * kay, (y0 + y1) / 2, (a[1] + b[1]) / 2 + (dx / u) * kay);
    L.push(golgeli(new Mesh(dunyaYerlesimi(g, null, 2), m)));
  };
  // Kesik duvar çizgisi; kalınlık dış yana. dis: 1 yönün sağı, -1 solu.
  const duvarCizgisi = (n: Nokta[], dis: 1 | -1) => {
    for (let i = 0; i + 1 < n.length; i++) {
      const uz = n.length > 6 && i > 0 && i < n.length - 2 ? 0.14 : 0;
      boydan(n[i], n[i + 1], Y - 0.12, DUVAR.boy, DUVAR.kalinlik, duvarM, (dis * DUVAR.kalinlik) / 2, uz);
      boydan(n[i], n[i + 1], DUVAR.boy, DUVAR.boy + 0.05, DUVAR.kalinlik + 0.06, silme, (dis * DUVAR.kalinlik) / 2, uz);
    }
  };
  // x sabit cephede pencereler (düz üstlü; Kemal, 30 Kasım, C1). x: iç yüz, dis: dışarının yönü.
  const pencereliCephe = (x: number, dis: 1 | -1, z0: number, z1: number, merkezler: readonly number[], en: number) => {
    const parapet = 0.62;
    const d = x + dis * DUVAR.kalinlik;
    kutu(x, d, Y - 0.12, parapet, z0, z1, duvarM);
    let z = z0;
    const parca = (son: number) => {
      kutu(x, d, parapet, DUVAR.boy, z, son, duvarM);
      kutu(x - dis * 0.03, d + dis * 0.03, DUVAR.boy, DUVAR.boy + 0.05, z, son, silme);
    };
    for (const p of [...merkezler].sort((a, b) => a - b)) {
      parca(p - en / 2);
      kutu(x - dis * 0.05, d + dis * 0.08, parapet, parapet + 0.05, p - en / 2, p + en / 2, silme);
      kutu(x + dis * 0.17, x + dis * 0.22, parapet + 0.05, DUVAR.boy, p - en / 2, p + en / 2, cam, false);
      z = p + en / 2;
    }
    parca(z1);
  };
  const kiremit = new MeshStandardMaterial({ color: RENK.kenar, roughness: 0.6 });
  const kenar = (n: Nokta[]) => {
    for (const g of kenarGeolari(n, PIST.kenarYukseklik)) L.push(golgeli(new Mesh(g, kiremit)));
  };
  return { L, duvarM, silme, cam, kutu, yumusak, govde, tabla, silindir, boydan, duvarCizgisi, pencereliCephe, kenar };
}
