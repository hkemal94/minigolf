// THE IMPERIAL KEMSKÖY · TASLAK · 13. ve 15. deliğin krokileri (22 Aralık 2026). Oyunun kendi planlarından çizilir (src/imperial/plan13.ts,
// plan15.ts). Kural (Kemal, 9 Aralık 2026): krokiden oyuna birebir. 14'ünki scripts/imperial-14-kroki.mjs.
//
//   node scripts/imperial-ic-kroki.mjs        → docs/galeri/imperial/delik-13.svg, delik-15.svg
//
// Kuşbakışı; yukarı = pistin ilerlediği yön. Pist ölçüsü, par, zorluk DENEME. Ad yok.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const PAY = 30;
const UST = 96;

// Ortak çerçeve: başlık, ölçek, lejant. O: 1 metrenin pikseli; sinir: görünen yer.
function cizim({ no, baslik, alt, par, O, sinir: [X0, X1, Z0, Z1], olcek, lejant, renk, yolRenk, notlar }) {
  const px = (x) => +(PAY + (x - X0) * O).toFixed(1);
  const py = (z) => +(UST + (z - Z0) * O).toFixed(1);
  const LEJ_X = PAY + (X1 - X0) * O + 30;
  const EN = LEJ_X + 290;
  const BOY = UST + (Z1 - Z0) * O + 70;
  const s = [];
  const cizgi = 'stroke="#0E1C4F" stroke-opacity="0.35" stroke-width="1"';
  const a = {
    s,
    cizgi,
    O,
    px,
    py,
    yol: (n) => n.map(([x, z], i) => `${i ? 'L' : 'M'}${px(x)},${py(z)}`).join(' '),
    kutu: (x0, x1, z0, z1, r, ek = '') => {
      const [p, q, u, v] = [Math.max(x0, X0), Math.min(x1, X1), Math.max(z0, Z0), Math.min(z1, Z1)];
      if (q > p && v > u) s.push(`    <rect x="${px(p)}" y="${py(u)}" width="${+((q - p) * O).toFixed(1)}" height="${+((v - u) * O).toFixed(1)}" fill="${r}" ${ek}/>`);
    },
    daire: (x, z, r, dolgu, ek = '') => s.push(`    <circle cx="${px(x)}" cy="${py(z)}" r="${+(r * O).toFixed(1)}" fill="${dolgu}" ${ek}/>`),
    yazi: (x, z, t, ek = '') => s.push(`    <text x="${px(x)}" y="${py(z)}" text-anchor="middle" font-size="12" fill="#0E1C4F" ${ek}>${t}</text>`),
    // Kesik duvar: iç çizgi verilir, kalınlık dışa (dis: 1 yönün sağı, -1 solu).
    duvar: (n, kal, r, dis) => {
      // Her parça kendi kaymasıyla (köşelerde düz kalsın).
      const parcalar = n.slice(0, -1).map((p, i) => {
        const q = n[i + 1];
        const u = Math.hypot(q[0] - p[0], q[1] - p[1]);
        const [kx, kz] = [(-dis * (q[1] - p[1]) * kal) / 2 / u, (dis * (q[0] - p[0]) * kal) / 2 / u];
        return `<path d="${a.yol([p, q].map(([x, z]) => [x + kx, z + kz]))}" stroke-linecap="${u > 1 ? 'butt' : 'round'}"`;
      });
      for (const c of parcalar) s.push(`    ${c} stroke="#0E1C4F" stroke-opacity="0.25" stroke-width="${kal * O + 2}"/>`);
      for (const c of parcalar) s.push(`    ${c} stroke="${r}" stroke-width="${kal * O}"/>`);
    },
    isaretler: (yol, b, d) => {
      s.push(`    <path d="${a.yol(yol)}" fill="none" stroke="${yolRenk}" stroke-width="2" stroke-dasharray="6 6" opacity="0.9"/>`);
      a.daire(b[0], b[1], 8.5 / O, '#F3EFE8', 'stroke="#0E1C4F" stroke-width="2"');
      a.yazi(b[0], b[1] + 4.4 / O, 'B', 'font-weight="600"');
      a.daire(d[0], d[1], 4.5 / O, renk.delik);
      s.push(`    <path d="M${px(d[0])},${py(d[1])} v-28 l14,5 l-14,5" fill="${renk.kenar}" stroke="#0E1C4F" stroke-width="1.5"/>`);
    },
  };
  s.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${EN} ${BOY}" width="${EN}" height="${BOY}" font-family="Poppins, sans-serif">`);
  s.push(`  <!-- The Imperial Kemsköy turu (TASLAK) · delik ${no}. scripts/imperial-ic-kroki.mjs ile src/imperial/plan${no}.ts'ten üretildi; elle düzenlenmez. Pist ölçüsü, par, zorluk DENEME. Ad yok. Kems Ajans Oyun Geliştiricisi, 22-12-2026. -->`);
  s.push(`  <defs><clipPath id="alan"><rect x="${PAY}" y="${UST}" width="${(X1 - X0) * O}" height="${(Z1 - Z0) * O}"/></clipPath></defs>`);
  s.push(`  <rect width="${EN}" height="${BOY}" fill="#FAF8F5"/>`);
  s.push(`  <text x="${PAY}" y="50" font-size="26" font-weight="600" fill="#0E1C4F">Delik ${no} · ${baslik}</text>`);
  s.push(`  <text x="${PAY}" y="76" font-size="14" fill="#0E1C4F" opacity="0.75">The Imperial Kemsköy turu · par ${par} (DENEME) · kuşbakışı, çatısız; ${alt}</text>`);
  s.push(`  <text x="${EN - PAY}" y="46" text-anchor="end" font-size="14" font-weight="600" fill="#F26B6F" letter-spacing="1">TASLAK · DENEME</text>`);
  s.push('  <g clip-path="url(#alan)">');
  a.bitir = () => {
    s.push('  </g>');
    const oy = UST + (Z1 - Z0) * O + 30;
    s.push(`  <g font-size="12" fill="#0E1C4F"><line x1="${PAY}" y1="${oy}" x2="${PAY + O}" y2="${oy}" stroke="#0E1C4F" stroke-width="3"/><text x="${PAY + O + 8}" y="${oy + 4}">1 m</text><text x="${PAY + O + 50}" y="${oy + 4}" opacity="0.7">${olcek}</text></g>`);
    s.push(`  <g font-size="13" fill="#0E1C4F">`);
    s.push(`    <text x="${LEJ_X}" y="${UST + 8}" font-size="15" font-weight="600">Lejant</text>`);
    lejant.forEach(([k, ad], i) => {
      const y = UST + 30 + i * 30;
      s.push(`    <rect x="${LEJ_X}" y="${y - 13}" width="26" height="18" rx="3" fill="${renk[k]}" stroke="#0E1C4F" stroke-opacity="0.35"/><text x="${LEJ_X + 36}" y="${y + 1}">${ad}</text>`);
    });
    const ly = UST + 30 + lejant.length * 30;
    s.push(`    <circle cx="${LEJ_X + 13}" cy="${ly - 4}" r="9" fill="#F3EFE8" stroke="#0E1C4F" stroke-width="2"/><text x="${LEJ_X + 36}" y="${ly + 1}">B: başlangıç</text>`);
    s.push(`    <circle cx="${LEJ_X + 13}" cy="${ly + 26}" r="6" fill="${renk.delik}"/><text x="${LEJ_X + 36}" y="${ly + 31}">Delik ve bayrak</text>`);
    s.push(`    <rect x="${LEJ_X}" y="${ly + 48}" width="26" height="16" fill="${renk.tahta ?? renk.tas}"/><path d="M${LEJ_X},${ly + 56} h26" stroke="${yolRenk}" stroke-width="2" stroke-dasharray="6 6"/><text x="${LEJ_X + 36}" y="${ly + 61}">Önerilen yol</text>`);
    notlar.forEach((y, i) => s.push(`    <text x="${LEJ_X}" y="${ly + 98 + i * 17}" font-size="12" opacity="0.8">${y}</text>`));
    s.push(`  </g>`);
    s.push(`</svg>`);
    const cikti = join(KOK, `docs/galeri/imperial/delik-${no}.svg`);
    mkdirSync(dirname(cikti), { recursive: true });
    writeFileSync(cikti, s.join('\n') + '\n');
    console.log(`yazıldı: ${cikti.replace(KOK + '/', '')}`);
  };
  return a;
}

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
      for (const [ux, uz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) a.kutu(x + ux * M.uzak - M.yari, x + ux * M.uzak + M.yari, z + uz * M.uzak - M.yari, z + uz * M.uzak + M.yari, R.sandalye, a.cizgi);
      a.daire(x, z, M.r, R.ortu, a.cizgi);
    }
    a.s.push(`    <path d="${a.yol(P.PIST13)} Z" fill="${R.tahta}"/>`);
    a.s.push(`    <path d="${a.yol(P.KENAR13)}" fill="none" stroke="${R.kenar}" stroke-width="${+(PIST.kenarEn * a.O + 1).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/>`);
    a.s.push(`    <path d="${a.yol(P.DIS_YAY)}" fill="none" stroke="#0E1C4F" stroke-width="2.5"/>`);
    for (const m of P.PIST_MASALARI) a.kutu(m.x - m.en / 2 - 0.08, m.x + m.en / 2 + 0.08, m.z - m.boy / 2 - 0.08, m.z + m.boy / 2 + 0.08, R.ortu, `fill-opacity="0.38" stroke="${R.ayak}" stroke-width="1.5"`);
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
      a.kutu(B.onX - B.onEn - B.masaEn, B.onX - B.onEn, b.z0 + 0.1, b.z1 - 0.1, R.ust, a.cizgi);
      a.kutu(B.onX - B.onEn, B.onX, b.z0, b.z1, R[b.renk], a.cizgi);
      a.kutu(B.onX - B.onEn + 0.05, B.onX - 0.09, b.z0 + 0.06, b.z1 - 0.06, R.ust);
      const orta = (b.z0 + b.z1) / 2;
      a.kutu(P.ARKA_X + 0.05, P.ARKA_X + 0.4, b.z0 + 0.3, orta - 0.8, R.dolap, a.cizgi);
      a.kutu(P.ARKA_X + 0.05, P.ARKA_X + 0.4, orta + 0.8, b.z1 - 0.3, R.dolap, a.cizgi);
      a.yazi(-4.9, orta, { reception: 'Reception', concierge: 'Concierge', bell: 'Bell team' }[b.renk]);
    }
    for (const z of P.BOLMELER) a.kutu(P.BOLME.x0, P.BOLME.x1, z - P.BOLME.kalinlik / 2, z + P.BOLME.kalinlik / 2, R.duvar, a.cizgi);
    const A = P.ANAHTAR_DOLABI;
    a.kutu(A.x0, A.x1, A.z0, A.z1, R.dolap, a.cizgi);
    a.s.push(`    <path d="${a.yol(P.PIST15)} Z" fill="${R.tas}"/>`);
    for (const n of [P.KENAR15, ...P.ARALIKLAR]) a.s.push(`    <path d="${a.yol(n)}" fill="none" stroke="${R.kenar}" stroke-width="${+(PIST.kenarEn * a.O + 1).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/>`);
    a.isaretler(P.YOL15, P.BASLANGIC15, P.DELIK15);
    a.bitir();
  }
} finally {
  await sunucu.close();
}
