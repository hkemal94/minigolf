// THE IMPERIAL KEMSKÖY · TASLAK · 13. ve 15. deliğin krokileri (22 Aralık 2026). Oyunun kendi planlarından çizilir (src/imperial/plan13.ts,
// plan15.ts). Kural (Kemal, 9 Aralık 2026): krokiden oyuna birebir. 14'ünki scripts/imperial-14-kroki.mjs.
//
//   node scripts/imperial-ic-kroki.mjs        → docs/galeri/imperial/delik-13.svg, delik-15.svg
//
// Kuşbakışı; yukarı = pistin ilerlediği yön. Pist ölçüsü, par, zorluk DENEME. Ad yok.
import { createServer } from 'vite';
import { KOK, cizim } from './imperial-kroki-cizim.mjs';

const sunucu = await createServer({ root: KOK, logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] } });
try {
  const { PIST } = await sunucu.ssrLoadModule('/src/imperial/plan.ts');
  const { DUVAR, PENCERE_EN } = await sunucu.ssrLoadModule('/src/imperial/plan14.ts');

  // ---------- 13 · restoran ----------
  {
    const P = await sunucu.ssrLoadModule('/src/imperial/plan13.ts');
    const R = P.RENK13;
    const a = cizim({
      no: 13, baslik: 'Restoran', alt: 'yukarı = kule, sol = deniz', par: P.PAR13, O: 38, sinir: [-8.3, 9.4, -22.8, 0.6], renk: R, yolRenk: '#F3EFE8',
      olcek: `pist eni ${String(P.EN13).replace('.', ',')} m (DENEME) · duvar, kule, kapı ve mutfak otelin planından`,
      lejant: [['tahta', 'Ahşap (pist)'], ['kenar', 'Kenar'], ['ayak', 'Pistteki masanın ayağı (engel)'], ['ortu', 'Masa tablası (pistte saydam)'], ['sandalye', 'Sandalye'], ['zemin', 'Döşeme (oynanmaz)'], ['duvar', 'Duvar (kesik; kulede top seker)'], ['cam', 'Pencere, mutfağın camı'], ['dis', 'Dışarısı, komşu yerler']],
      notlar: ['Top masaların altından, ayakların', 'arasından geçer; sonra kulenin', 'yuvarlak duvarına yaslanıp döner.', '', 'Duvar, kule, kapı, mutfak: Kemal’in', 'giriş katı planı. Masalar: ajansın', '3B modeli (yer tutucu). Pist, pistteki', 'masalar ve diziliş öneri.'],
    });
    a.kutu(-9, 10, -23, 1, R.dis);
    a.s.push(`    <path d="${a.yol(P.ZEMIN13)} Z" fill="${R.zemin}"/>`);
    for (const n of P.DUVARLAR13) a.duvar(n, DUVAR.kalinlik, R.duvar, 1);
    for (const z of P.PENCERELER13) a.kutu(-3.78, -3.62, z - PENCERE_EN / 2, z + PENCERE_EN / 2, R.cam, a.cizgi);
    a.kutu(8.5, 8.7, P.MUTFAK_CAMI[1][1], P.MUTFAK_CAMI[0][1], R.cam, a.cizgi);
    a.yazi(5.9, -17.1, 'mutfak tarafı →', 'opacity="0.7"');
    a.yazi(P.KAPI13.x + 0.9, (P.KAPI13.z0 + P.KAPI13.z1) / 2, '← kapı', 'opacity="0.7"');
    a.yazi(-3.5, -20.0 + 0.6, 'sol kule', 'opacity="0.8"');
    const M = P.MASA13;
    for (const [x, z] of P.MASALAR13) {
      for (const [ux, uz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) a.kutu(x + ux * M.uzak - M.yari, x + ux * M.uzak + M.yari, z + uz * M.uzak - M.yari, z + uz * M.uzak + M.yari, R.sandalye, a.cizgi + ' rx="2"');
      a.daire(x, z, M.r, R.ortu, a.cizgi);
    }
    a.s.push(`    <path d="${a.yol(P.PIST13)} Z" fill="${R.tahta}"/>`);
    a.s.push(`    <path d="${a.yol(P.KENAR13)}" fill="none" stroke="${R.kenar}" stroke-width="${+(PIST.kenarEn * a.O + 1).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/>`);
    a.s.push(`    <path d="${a.yol(P.DIS_YAY)}" fill="none" stroke="#0E1C4F" stroke-width="2.5"/>`);
    for (const m of P.PIST_MASALARI) a.kutu(m.x - m.en / 2 - 0.08, m.x + m.en / 2 + 0.08, m.z - m.boy / 2 - 0.08, m.z + m.boy / 2 + 0.08, R.ortu, `rx="5" fill-opacity="0.38" stroke="${R.ayak}" stroke-width="1.5"`);
    for (const [x, z] of P.AYAKLAR) a.daire(x, z, 0.075, R.ayak, 'stroke="#0E1C4F" stroke-width="1"');
    a.isaretler(P.YOL13, P.BASLANGIC13, P.DELIK13);
    a.bitir();
  }

  // ---------- 15 · bankoların önü ----------
  {
    const P = await sunucu.ssrLoadModule('/src/imperial/plan15.ts');
    const R = P.RENK15;
    const K = P.KORIDOR;
    const a = cizim({
      no: 15, baslik: 'Bankoların önü', alt: 'yukarı = lobi, sağ = avlu', par: P.PAR15, O: 38, sinir: [-8.8, 5.6, -23.4, 2.2], renk: R, yolRenk: '#0E1C4F',
      olcek: `pist eni ${String(P.EN15).replace('.', ',')} m (DENEME)`,
      lejant: [['tas', 'Taş (pist, hızlı)'], ['kenar', 'Kenar'], ['reception', 'Reception bankosu'], ['concierge', 'Concierge bankosu'], ['bell', 'Bell team bankosu'], ['ust', 'Bankonun üstü'], ['dolap', 'Dolap, anahtar dolabı'], ['zemin', 'Döşeme (oynanmaz)'], ['duvar', 'Duvar, alçak bölme'], ['cam', 'Boydan cam'], ['cim', 'Avlu']],
      notlar: ['Engel yok: hızlı taşta uzun, düz', 'tek vuruş. Fazla güç deliği geçer,', 'sondaki kenardan geri sektirir.', '', 'Bankoların yeri ve sırası: Kemal’in', 'giriş katı planı; biçimi, anahtar', 'dolabı, boydan cam: 30 Kasım', 'cevapları. Renk ve arka dolaplar:', 'ajansın 3B modeli. Pist öneri.'],
    });
    a.kutu(-8, 6, -24, 3, R.cim);
    a.kutu(P.PERSONEL_X, K.x1, K.z0, K.z1, R.zemin);
    a.duvar([[P.ARKA_X, K.z1], [P.ARKA_X, K.z0]], DUVAR.kalinlik, R.duvar, -1);
    a.kutu(K.x1, K.x1 + 0.14, K.z0, K.z1, R.cam, a.cizgi);
    const cali = '#5F7F4A';
    a.daire(P.AVLU_SERVI[0], P.AVLU_SERVI[1], 0.75, cali);
    a.daire(P.AVLU_SAKSI[0], P.AVLU_SAKSI[1], 0.45, cali);
    a.yazi(-7.6, -22.6, 'personel', 'opacity="0.7"');
    a.yazi(4.4, -8, 'avlu', 'opacity="0.7"');
    const B = P.BANKO;
    for (const b of P.BANKOLAR) {
      a.kutu(B.onX - B.onEn - B.masaEn, B.onX - B.onEn, b.z0 + 0.1, b.z1 - 0.1, R.ust, a.cizgi + ' rx="3"');
      a.kutu(B.onX - B.onEn, B.onX, b.z0, b.z1, R[b.renk], a.cizgi + ' rx="5"');
      a.kutu(B.onX - B.onEn + 0.05, B.onX - 0.09, b.z0 + 0.06, b.z1 - 0.06, R.ust, 'rx="4"');
      const orta = (b.z0 + b.z1) / 2;
      a.kutu(P.ARKA_X + 0.05, P.ARKA_X + 0.4, b.z0 + 0.3, orta - 0.8, R.dolap, a.cizgi + ' rx="2"');
      a.kutu(P.ARKA_X + 0.05, P.ARKA_X + 0.4, orta + 0.8, b.z1 - 0.3, R.dolap, a.cizgi + ' rx="2"');
      a.yazi(-4.9, orta, { reception: 'Reception', concierge: 'Concierge', bell: 'Bell team' }[b.renk]);
    }
    for (const z of P.BOLMELER) a.kutu(P.BOLME.x0, P.BOLME.x1, z - P.BOLME.kalinlik / 2, z + P.BOLME.kalinlik / 2, R.duvar, a.cizgi);
    const A = P.ANAHTAR_DOLABI;
    a.kutu(A.x0, A.x1, A.z0, A.z1, R.dolap, a.cizgi + ' rx="2"');
    a.s.push(`    <path d="${a.yol(P.PIST15)} Z" fill="${R.tas}"/>`);
    for (const n of [P.KENAR15, ...P.ARALIKLAR]) a.s.push(`    <path d="${a.yol(n)}" fill="none" stroke="${R.kenar}" stroke-width="${+(PIST.kenarEn * a.O + 1).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/>`);
    a.isaretler(P.YOL15, P.BASLANGIC15, P.DELIK15);
    a.bitir();
  }
} finally {
  await sunucu.close();
}
