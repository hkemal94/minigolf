import { BufferGeometry, ExtrudeGeometry, Float32BufferAttribute, LatheGeometry, Shape, Vector2 } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { dunyaYerlesimi } from '../oyun/dokular';
import { KENAR_OLCUSU, YUMUSAK } from './yumusak';

type Nokta = [number, number];

// Yumuşak köşelerin çizimi (kural: yumusak.ts). Yumuşak köşeli bütün turlar buradan alır.

// Kenarları yuvarlak kutu (dokulu). r: yuvarlaklık; küçük eşyada tek parça yeter.
export function yumusakKutuGeo(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, dokuBoyu: number, r: number = YUMUSAK.buyuk): BufferGeometry {
  const [ex, ey, ez] = [Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)];
  const g = new RoundedBoxGeometry(ex, ey, ez, r > 0.03 ? 2 : 1, Math.min(r, ex * 0.49, ey * 0.49, ez * 0.49));
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return dunyaYerlesimi(g, null, dokuBoyu);
}

// Çokgen gövde (köşeleri yumusat ile yaylı): üst ve alt kenarı da pahlı. Banko, bar tezgâhı, masa.
export function yumusakGovdeGeo(cokgen: readonly Nokta[], y0: number, y1: number, dokuBoyu: number, pah: number = YUMUSAK.kucuk): BufferGeometry {
  const p = Math.min(pah, (y1 - y0) * 0.45);
  const g = new ExtrudeGeometry(new Shape(cokgen.map(([x, z]) => new Vector2(x, -z))), { depth: y1 - y0 - 2 * p, bevelEnabled: true, bevelThickness: p, bevelSize: p, bevelOffset: -p, bevelSegments: 2, curveSegments: 1 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, y0 + p, 0);
  return toCreasedNormals(dunyaYerlesimi(g, null, dokuBoyu), 0.7);
}

// Yuvarlak tabla: üst ve alt kenarı pahlı.
export function yumusakTablaGeo(x: number, z: number, yari: number, y0: number, y1: number, n = 24): BufferGeometry {
  const p = Math.min(0.012, (y1 - y0) * 0.45);
  const g = new LatheGeometry([[0, y0], [yari - p, y0], [yari, y0 + p], [yari, y1 - p], [yari - p, y1], [0, y1]].map(([a, b]) => new Vector2(a, b)), n);
  g.translate(x, 0, z);
  return g;
}

// Kenarın yarım kesiti: altta pistin yanına sarkan yuvarlak dudak, dik yüz, üstte çeyrek yay, düz tepe. [ortadan uzaklık, yükseklik, normal yana, normal yukarı]
function yarimKesit(h: number): [number, number, number, number][] {
  const w = KENAR_OLCUSU.en / 2;
  const r = YUMUSAK.kenarUst;
  const s: [number, number, number, number][] = [];
  for (let i = 0; i <= 3; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 6;
    s.push([w - r + r * Math.cos(a), -YUMUSAK.dudak + r + r * Math.sin(a), Math.cos(a), Math.sin(a)]);
  }
  for (let i = 0; i <= 3; i++) {
    const a = (i * Math.PI) / 6;
    s.push([w - r + r * Math.cos(a), h - r + r * Math.sin(a), Math.cos(a), Math.sin(a)]);
  }
  return s;
}

// Kiremit kenar: üstü yuvarlak kesit çizgi boyunca kesintisiz sürülür; açık uçlar yarım kubbe gibi biter.
// yukseklik: her noktada pistin yüzü (yokuşta kenar onunla kesintisiz yükselir; çakışan nokta verilmez).
export function kenarGeolari(n: readonly Nokta[], boy: number = KENAR_OLCUSU.boy, yukseklik?: readonly number[]): BufferGeometry[] {
  const q = n.filter((p, i) => i === 0 || Math.hypot(p[0] - n[i - 1][0], p[1] - n[i - 1][1]) > 1e-6);
  const kapali = Math.hypot(q[0][0] - q[q.length - 1][0], q[0][1] - q[q.length - 1][1]) < 1e-6;
  const yarim = yarimKesit(boy);
  const kesit = [...yarim, ...[...yarim].reverse().map(([a, b, c, d]) => [-a, b, -c, d] as [number, number, number, number])];
  const yon = (a: Nokta, b: Nokta): Nokta => {
    const u = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[0] - a[0]) / u, (b[1] - a[1]) / u];
  };
  const son = q.length - 1;
  const halka = q.map((p, i) => {
    const once = i > 0 ? yon(q[i - 1], p) : kapali ? yon(q[son - 1], q[son]) : yon(p, q[1]);
    const sonra = i < son ? yon(p, q[i + 1]) : kapali ? yon(q[0], q[1]) : once;
    let t: Nokta = [once[0] + sonra[0], once[1] + sonra[1]];
    const u = Math.hypot(t[0], t[1]) || 1;
    t = [t[0] / u, t[1] / u];
    const genis = 1 / Math.max(0.5, t[0] * once[0] + t[1] * once[1]); // köşede en aynı kalsın
    return kesit.map(([a, y, na, ny]) => ({ k: [p[0] - t[1] * a * genis, y + (yukseklik?.[i] ?? 0), p[1] + t[0] * a * genis], n: [-t[1] * na, ny, t[0] * na] }));
  });
  const konum: number[] = [];
  const normal: number[] = [];
  const uv: number[] = [];
  for (let i = 0; i < son; i++)
    for (let j = 0; j + 1 < kesit.length; j++)
      for (const v of [halka[i][j], halka[i + 1][j], halka[i][j + 1], halka[i + 1][j], halka[i + 1][j + 1], halka[i][j + 1]]) {
        konum.push(...v.k);
        normal.push(...v.n);
        uv.push(0, 0);
      }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(konum, 3));
  g.setAttribute('normal', new Float32BufferAttribute(normal, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  const uclar = kapali ? [] : [0, son].map((i) => {
    const [x, z] = q[i];
    const l = new LatheGeometry([...yarim.map(([a, y]) => new Vector2(a, y)), new Vector2(0, boy)], 12);
    l.translate(x, yukseklik?.[i] ?? 0, z);
    return l;
  });
  return [g, ...uclar];
}
