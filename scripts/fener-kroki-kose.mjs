// FENER TURU · krokilerin köşeleri oyundaki gibi yaylı (Kemal, 22 Aralık 2026: köşeler yumuşak; kural src/sahne/yumusak.ts).
//
//   node scripts/fener-kroki-kose.mjs        → docs/galeri/fener-plan/delik-NN.svg (14 delik)
//
// Kaynak krokinin köşeli hâli (docs/galeri/eski/fener-koseli). İki kiremit kenarın buluştuğu her köşe oyundaki yay boyuyla döner
// (src/fener/deliklerTaslak.ts → koseler; krokinin 1 metresi kendi ölçek çizgisinden). Köşe sayısı oyundakiyle tutmazsa hata verir.
// Kaya, su ve taş duvar kenarı değişmez. Renk değişince önce fener-kroki-renk.mjs eski-koseli klasördeki krokiye de uygulanır.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const KAYNAK = join(KOK, 'docs/galeri/eski/fener-koseli');
const HEDEF = join(KOK, 'docs/galeri/fener-plan');
const uzak = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const s1 = (v) => +v.toFixed(1);
const yaz = (p) => `${s1(p[0])},${s1(p[1])}`;
const git = (a, b, t) => [a[0] + ((b[0] - a[0]) * t) / uzak(a, b), a[1] + ((b[1] - a[1]) * t) / uzak(a, b)];
const oku = (d) => [...d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [+m[1], +m[2]]);
const nitelik = (e, ad) => +(e.match(new RegExp(`\\b${ad}="([^"]+)"`))?.[1] ?? NaN);
const dortgen = (e) => {
  const [x, y, w, h] = ['x', 'y', 'width', 'height'].map((a) => nitelik(e, a));
  return [[x, y + h], [x + w, y + h], [x + w, y], [x, y]];
};
const kalani = (e) => e.replace(/^<\w+/, '').replace(/\s(x|y|width|height|d|points)="[^"]*"/g, '').replace(/\/>$/, '');

const sunucu = await createServer({ root: KOK, logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] } });
try {
  const { TASLAK_DELIKLER } = await sunucu.ssrLoadModule('/src/fener/deliklerTaslak.ts');
  for (const d of TASLAK_DELIKLER) {
    if (!d.koseler?.length) continue;
    const ad = `delik-${String(d.no).padStart(2, '0')}.svg`;
    let svg = readFileSync(join(KAYNAK, ad), 'utf8');
    const olcek = [...svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="\2"[^>]*\/>\s*<text[^>]*>1 m<\/text>/g)].map((m) => +m[3] - +m[1])[0];
    if (!olcek) throw new Error(`${ad}: ölçek çizgisi bulunamadı`);
    // Dik köşenin yayı; bükümlerde yay başka (açısından bulunur).
    const dikT = d.koseler[0].t;
    const pistE = svg.match(/<(path|rect)[^>]*data-zemin="pist"[^>]*\/>/)[0];
    let sayi = 0;

    if (d.no === 11) {
      // Kavisli pist: köşe, düz kenar ile dış yayın arasında.
      const m = pistE.match(/d="M([\d.,]+) L([\d.,]+) A([\d.]+),[\d.]+ 0 0 0 ([\d.,]+) L([\d.,]+) (A[^"]+)"/);
      const [p0, k1, k2, p3] = [m[1], m[2], m[4], m[5]].map((v) => v.split(',').map(Number));
      const R = +m[3];
      const merkez = [100, 760];
      const t = dikT * olcek;
      const don = (p, a) => { const [x, y] = [p[0] - merkez[0], p[1] - merkez[1]]; return [merkez[0] + x * Math.cos(a) - y * Math.sin(a), merkez[1] + x * Math.sin(a) + y * Math.cos(a)]; };
      const yeni = `M${m[1]} L${yaz(git(k1, p0, t))} Q${yaz(k1)} ${yaz(don(k1, -t / R))} A${m[3]},${m[3]} 0 0 0 ${yaz(don(k2, t / R))} Q${yaz(k2)} ${yaz(git(k2, p3, t))} L${m[5]} ${m[6]}`;
      svg = svg.replace(pistE, pistE.replace(/ d="[^"]+"/, ` d="${yeni}"`));
      sayi = 2;
    } else {
      const yayli = pistE.includes(' A') ? pistE.match(/ (A[\d.,]+ 0 0 0 [\d.,]+) Z/)[1] : null; // 9: ucundaki yarım daire
      const pist = pistE.startsWith('<rect') ? dortgen(pistE) : oku(pistE.match(/ d="([^"]+)"/)[1].replace(/A[\d.,]+ 0 0 0 [\d.,]+/, (a) => a.split(' ').pop()));
      // Kiremit parçalar: ayrı çizgiler ya da pistin çevresi.
      const grup = svg.match(/<g stroke="#F26B6F"[\s\S]*?<\/g>/)?.[0];
      const parca = [];
      if (grup) {
        for (const m of grup.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)) parca.push([[+m[1], +m[2]], [+m[3], +m[4]]]);
        for (const m of grup.matchAll(/points="([^"]+)"/g)) oku(m[1]).forEach((p, i, n) => i && parca.push([n[i - 1], p]));
      } else pist.forEach((p, i) => parca.push([p, pist[(i + 1) % pist.length]]));
      // Köşeler: iki kiremit parçanın buluştuğu yer. 5 ve 9'da arka kenar taş duvar: yalnız başlangıcın iki köşesi.
      const yB = Math.max(...pist.map((p) => p[1]));
      const kose = [];
      parca.forEach(([a, b], i) => parca.forEach(([c, e], j) => {
        if (j <= i) return;
        for (const [k, x] of [[a, b], [b, a]]) for (const [l, y] of [[c, e], [e, c]]) {
          if (uzak(k, l) > 1.5 || ((d.no === 5 || d.no === 9) && Math.abs(k[1] - yB) > 1)) continue;
          const don = Math.PI - Math.acos(Math.max(-1, Math.min(1, ((x[0] - k[0]) * (y[0] - k[0]) + (x[1] - k[1]) * (y[1] - k[1])) / (uzak(x, k) * uzak(y, k)))));
          if (don < 0.05) continue;
          const t = don < 0.9 ? Math.min(0.45, 0.035 / Math.tan(don / 4)) : dikT;
          kose.push({ k, t: t * olcek, don });
        }
      }));
      sayi = kose.length;
      const bul = (p) => kose.find((q) => uzak(q.k, p) < 1.5);
      // Çizgiyi köşelerinde yayla yazar.
      const ciz = (n, kapali) => {
        const c = [];
        n.forEach((p, i) => {
          const q = bul(p);
          const a = n[i - 1] ?? (kapali ? n[n.length - 1] : null);
          const b = n[i + 1] ?? (kapali ? n[0] : null);
          if (!q || !a || !b) return void c.push(`${c.length ? 'L' : 'M'}${yaz(p)}`);
          const r = s1(q.t / Math.tan(q.don / 2));
          const yon = (p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0]) > 0 ? 1 : 0;
          c.push(`${c.length ? 'L' : 'M'}${yaz(git(p, a, q.t))}`, `A${r},${r} 0 0 ${yon} ${yaz(git(p, b, q.t))}`);
        });
        return c.join(' ') + (kapali ? ' Z' : '');
      };
      let pistD = ciz(pist, true);
      if (yayli) pistD = pistD.replace(new RegExp(`L${yaz(pist[3])}`), yayli);
      svg = svg.replace(pistE, `<path d="${pistD}"${kalani(pistE)}/>`);
      if (grup) {
        const zincir = [];
        const kalan = parca.map((p) => [...p]);
        while (kalan.length) {
          const n = kalan.shift();
          for (let i = 0; i < kalan.length; i++) {
            const [a, b] = kalan[i];
            const son = n[n.length - 1];
            if (uzak(son, a) < 1.5) n.push(b); else if (uzak(son, b) < 1.5) n.push(a); else if (uzak(n[0], a) < 1.5) n.unshift(b); else if (uzak(n[0], b) < 1.5) n.unshift(a); else continue;
            kalan.splice(i, 1);
            i = -1;
          }
          const kapali = n.length > 3 && uzak(n[0], n[n.length - 1]) < 1.5;
          zincir.push(`    <path d="${ciz(kapali ? n.slice(0, -1) : n, kapali)}"/>`);
        }
        svg = svg.replace(grup, `<g stroke="#F26B6F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">\n${zincir.join('\n')}\n  </g>`);
      }
      // Köşeye oturan kuru ot da yaydan kesilir.
      svg = svg.replace(/<(rect|path)[^>]*fill="url\(#ot\)"[^>]*\/>/g, (e) => {
        const n = e.startsWith('<rect') ? dortgen(e) : oku(e.match(/ d="([^"]+)"/)[1]);
        return n.some(bul) ? `<path d="${ciz(n, true)}"${kalani(e)}/>` : e;
      });
    }
    if (sayi !== d.koseler.length) throw new Error(`${ad}: krokide ${sayi}, oyunda ${d.koseler.length} köşe`);
    writeFileSync(join(HEDEF, ad), svg);
    console.log(`${ad}: ${sayi} köşe, 1 m = ${olcek} piksel`);
  }
} finally {
  await sunucu.close();
}
