// THE IMPERIAL KEMSKÖY · TASLAK · 1, 2 ve 3. deliğin krokileri (22 Aralık 2026). Oyunun kendi planından çizilir (src/imperial/planDis.ts).
// Kural (Kemal, 9 Aralık 2026): krokiden oyuna birebir.
//
//   node scripts/imperial-dis-kroki.mjs        → docs/galeri/imperial/delik-01.svg, delik-02.svg, delik-03.svg
//
// Kuşbakışı; yukarı = oyunda pistin ilerlediği yön. Pist ölçüsü, par, zorluk DENEME. Ad yok.
import { createServer } from 'vite';
import { KOK, cizim } from './imperial-kroki-cizim.mjs';

const sunucu = await createServer({ root: KOK, logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] } });
try {
  const { PIST } = await sunucu.ssrLoadModule('/src/imperial/plan.ts');
  const { yayi } = await sunucu.ssrLoadModule('/src/imperial/plan14.ts');
  const P = await sunucu.ssrLoadModule('/src/imperial/planDis.ts');
  const R = P.RENK_DIS;
  const KAYNAK = ['Otel: Kemal’in giriş katı planı', 've yayındaki 3B model. Pist ve', 'yol kenarındaki çalılar öneri.'];
  const BILGI = {
    1: { baslik: 'Otelin girişinin önü', alt: 'yukarı = otelin girişi', O: 46, sinir: [-6.8, 6.8, -1.6, 12.4], ek: [], notlar: ['Turun açılışı. Kenarlar deliğe', 'doğru daralır, kaçan topu ortaya', 'toplar.', '', ...KAYNAK] },
    2: { baslik: 'Otel Yolu’nun son kıvrımı', alt: 'yukarı = otelin girişi', O: 46, sinir: [-4.6, 9.2, 7.6, 22.4], ek: [['baba', 'Taş baba (engel)']], notlar: ['Taş babalar iki yol ayırır: içteki', 'kısa ve dar, dıştaki uzun ve geniş.', '', ...KAYNAK, 'Kıvrımın biçimi ve taş babalar', 'da öneri.'] },
    3: { baslik: 'Sağ kolun duvarı, köşenin ardı', alt: 'yukarı = girişin önü', O: 40, sinir: [-7.4, 5.6, -9.4, 9.2], ek: [['saksi', 'Taş saksı (engel; modeldeki yeri)'], ['camUst', 'Pencere']], notlar: ['Sol yanda kenar yok, duvar otelin', 'kendisi. Köşedeki eğik kenar topu', 'sola, köşenin ardına çevirir.', '', ...KAYNAK] },
  };
  for (const no of [1, 2, 3]) {
    const d = P.DIS_PLANLAR[no];
    const b = BILGI[no];
    const zeminler = [...new Set(d.bolgeler.map((x) => x.tur))].map((t) => (t === 'tas' ? ['tas', 'Taş (pist, hızlı)'] : ['cim', 'Çim (pist)']));
    const a = cizim({
      no, dis: true, plan: 'planDis', baslik: b.baslik, alt: b.alt, par: d.par, O: b.O, sinir: b.sinir, renk: R, yolRenk: no === 3 ? '#F3EFE8' : '#0E1C4F',
      olcek: 'pistin ölçüsü DENEME · otelin ölçüsü plandan',
      lejant: [...zeminler, ['kenar', 'Kenar'], ...b.ek, ['yol', 'Taş alan, yol (oynanmaz)'], ['avluCim', 'Çim (oynanmaz)'], ['kesme', 'Otel (kesme taş)'], ['silme', 'Sahanlık, basamak'], ['kapi', 'Kapı'], ['cali', 'Çalı']],
      notlar: b.notlar,
    });
    // Plan ekseninden (px, py) deliğin eksenine.
    const cev = no === 3 ? ([x, y]) => [x - 24, 36 - y] : ([x, y]) => [18 - x, y - 36];
    const k = (x0, x1, y0, y1, r, ek = '') => {
      const [p, q] = [cev([x0, y0]), cev([x1, y1])];
      a.kutu(Math.min(p[0], q[0]), Math.max(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[1], q[1]), r, ek);
    };
    const G = P.GIRIS;
    const T = P.TAS_ALAN;
    k(-60, 90, -40, 100, R.avluCim);
    k(T.x0, T.x1, T.y0, T.y1, R.yol);
    k(G.x0 - 1, G.x1 + 1, 36, T.y0, R.yol);
    const c = P.KIVRIM;
    const yolCizgi = [[60, c.m[1] + c.ic - 0.8], ...yayi(c.m, c.ic - 0.8, 90, 180), [c.m[0] - c.ic + 0.8, 11], [c.m[0] - c.dis - 0.8, 11], ...yayi(c.m, c.dis + 0.8, 180, 90), [60, c.m[1] + c.dis + 0.8]].map(([x, z]) => cev([18 - x, z + 36]));
    a.s.push(`    <path d="${a.yol(yolCizgi)} Z" fill="${R.yol}"/>`);
    k(12, 24, 0, 36, R.kesme, a.cizgi);
    k(G.x0 - 0.7, G.x1 + 0.7, 36, 36 + G.sahanlik + 2 * G.basamak, R.silme, a.cizgi);
    k(G.x0 - 0.9, G.x1 + 0.9, 36, 36 + G.sahanlik, R.silme, a.cizgi);
    k(G.x0, G.x1, 35.95, 36.2, R.kapi);
    if (no === 3) for (const y of P.YAN_PENCERE.alt) k(23.9, 24.1, y - 0.75, y + 0.75, R.camUst, a.cizgi);
    for (const h of P.CALI_SIRALARI) k(h.x0, h.x1, h.y0, h.y1, R.cali, a.cizgi);
    // Pist.
    for (const g of d.bolgeler) a.s.push(`    <path d="${a.yol(g.cokgen)} Z" fill="${R[g.tur]}"/>`);
    for (const n of d.kenar) a.s.push(`    <path d="${a.yol(n)}" fill="none" stroke="${R.kenar}" stroke-width="${+(PIST.kenarEn * a.O + 1).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/>`);
    if (no === 3) a.s.push(`    <path d="${a.yol([[0, 0], [0, d.baslangic[1]]])}" stroke="#0E1C4F" stroke-width="2.5"/>`);
    const S = P.SAKSI_DIS;
    for (const s of P.SAKSILAR_DIS) {
      const [x, z] = cev(s);
      a.kutu(x - S.yari, x + S.yari, z - S.yari, z + S.yari, R.saksi, 'rx="4" stroke="#0E1C4F" stroke-width="1.2"');
      a.daire(x, z, 0.36, R.cali);
    }
    for (const [x, z] of d.babalar) a.daire(x, z, P.BABA.r, R.baba, 'stroke="#0E1C4F" stroke-width="1.2"');
    if (no !== 3) {
      a.yazi(0, no === 1 ? -0.6 : 8.6, no === 1 ? 'otelin girişi' : 'otelin girişi ↑', 'font-weight="600"');
    } else {
      a.yazi(-3.6, 3.4, 'otelin sağ kolu', 'font-weight="600"');
      a.yazi(-4.6, -0.9, 'otelin girişi', 'opacity="0.8"');
    }
    a.isaretler(d.yol, d.baslangic, d.delik);
    a.bitir();
  }
} finally {
  await sunucu.close();
}
