// THE IMPERIAL KEMSKÖY · TASLAK · 17. deliğin krokisi (22 Aralık 2026). Krokiyi oyunun kendi planından çizer (src/imperial/plan.ts):
// pist, zemin, kenar, cam, saksı ve avlu oyundakiyle aynı yerde, aynı renkte. Kural (Kemal, 9 Aralık 2026): krokiden oyuna birebir.
//
//   node scripts/imperial-kroki.mjs        → docs/galeri/imperial/delik-17.svg
//
// Kuşbakışı; yukarı = otelin ana bloğu (pistin ilerlediği yön, -z). Pist ölçüsü, par, zorluk DENEME. Ad yok.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const CIKTI = join(KOK, 'docs/galeri/imperial/delik-17.svg');

const sunucu = await createServer({ root: KOK, logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] } });
try {
  const P = await sunucu.ssrLoadModule('/src/imperial/plan.ts');
  const { RENK, PIST, BOLGELER, KENAR, CAM, SAKSI, BASLANGIC, DELIK, PAR, YOL, AVLU, ASANSOR, YOLLAR, SAKSILAR, SERVILER, TARHLAR, IC_DERINLIK } = P;

  // 1 m = O piksel; plan sol üstte, lejant sağda. Avlunun yalnız deliğin çevresi görünür.
  const O = 46;
  const PAY = 30;
  const X0 = 0.4;
  const X1 = AVLU.x1 + 1.2;
  const Z0 = -2.2;
  const Z1 = 13.4;
  const UST = 96;
  const px = (x) => +(PAY + (x - X0) * O).toFixed(1);
  const py = (z) => +(UST + (z - Z0) * O).toFixed(1);
  const planEn = (X1 - X0) * O;
  const planBoy = (Z1 - Z0) * O;
  const LEJ_X = PAY + planEn + 30;
  const EN = LEJ_X + 270;
  const BOY = UST + planBoy + 70;
  const yol = (n) => n.map(([x, z], i) => `${i ? 'L' : 'M'}${px(x)},${py(z)}`).join(' ');
  const kis = (v, a, b) => Math.min(b, Math.max(a, v));
  const kutu = (x0, x1, z0, z1, renk, ek = '') => {
    const [a, b, c, d] = [kis(x0, X0, X1), kis(x1, X0, X1), kis(z0, Z0, Z1), kis(z1, Z0, Z1)];
    return b > a && d > c ? `<rect x="${px(a)}" y="${py(c)}" width="${+((b - a) * O).toFixed(1)}" height="${+((d - c) * O).toFixed(1)}" fill="${renk}" ${ek}/>` : '';
  };
  const daire = (x, z, r, renk, ek = '') => `<circle cx="${px(x)}" cy="${py(z)}" r="${+(r * O).toFixed(1)}" fill="${renk}" ${ek}/>`;
  const yazi = (x, z, s, ek = '') => `<text x="${px(x)}" y="${py(z)}" text-anchor="middle" font-size="12" fill="#0E1C4F" ${ek}>${s}</text>`;
  const cizgi = 'stroke="#0E1C4F" stroke-opacity="0.35" stroke-width="1"';

  const s = [];
  s.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${EN} ${BOY}" width="${EN}" height="${BOY}" font-family="Poppins, sans-serif">`);
  s.push(`  <!-- The Imperial Kemsköy turu (TASLAK) · delik 17. scripts/imperial-kroki.mjs ile src/imperial/plan.ts'ten üretildi; elle düzenlenmez. Pist ölçüsü, par, zorluk DENEME. Ad yok. Kems Ajans Oyun Geliştiricisi, 22-12-2026. -->`);
  s.push(`  <rect width="${EN}" height="${BOY}" fill="#FAF8F5"/>`);
  s.push(`  <text x="${PAY}" y="50" font-size="26" font-weight="600" fill="#0E1C4F">Delik 17 · Avlu, cam asansörün yanı</text>`);
  s.push(`  <text x="${PAY}" y="76" font-size="14" fill="#0E1C4F" opacity="0.75">The Imperial Kemsköy turu · par ${PAR} (DENEME) · kuşbakışı, yukarı = otelin ana bloğu</text>`);
  s.push(`  <text x="${EN - PAY}" y="46" text-anchor="end" font-size="14" font-weight="600" fill="#F26B6F" letter-spacing="1">TASLAK · DENEME</text>`);

  // Avlu, yollar, otel (boydan cam, ardında koridor), asansör.
  s.push('  <g>');
  s.push('    ' + kutu(X0, X1, Z0, Z1, RENK.avluCim));
  for (const y of YOLLAR) s.push('    ' + kutu(y.x0, y.x1, y.z0, y.z1, RENK.yol));
  s.push('    ' + kutu(X0, X1, -IC_DERINLIK, 0, RENK.kesme, cizgi) + kutu(AVLU.x1, X1, 0, Z1, RENK.kesme, cizgi));
  s.push('    ' + kutu(ASANSOR.x1, AVLU.x1, -0.09, 0.09, RENK.cam, cizgi) + kutu(AVLU.x1 - 0.09, AVLU.x1 + 0.09, 0, Z1, RENK.cam, cizgi));
  s.push('    ' + yazi((ASANSOR.x1 + AVLU.x1) / 2, -1.0, 'otelin ana bloğu (giriş katı boydan cam)'));
  s.push('    ' + kutu(ASANSOR.orta, ASANSOR.x1, 0, ASANSOR.derin, RENK.cam, `stroke="${RENK.demir}" stroke-width="3"`) + kutu(0, ASANSOR.orta, 0, ASANSOR.derin, RENK.kesme, cizgi));
  s.push(`    <path d="${yol([[ASANSOR.orta, 0], [ASANSOR.x1, ASANSOR.derin]])} ${yol([[ASANSOR.x1, 0], [ASANSOR.orta, ASANSOR.derin]])}" stroke="${RENK.demir}" stroke-opacity="0.45"/>`);
  s.push('    ' + yazi((ASANSOR.orta + ASANSOR.x1) / 2, 1.4, 'cam asansör', 'font-weight="600"'));
  for (const h of TARHLAR) s.push('    ' + kutu(h.x0, h.x1, h.z0, h.z1, RENK.cali, cizgi + ' rx="5"'));
  for (const [x, z] of SAKSILAR) if (x > X0) s.push('    ' + kutu(x - 0.4, x + 0.4, z - 0.4, z + 0.4, RENK.saksi, cizgi + ' rx="4"') + daire(x, z, 0.36, RENK.cali));
  for (const [x, z] of SERVILER) if (x > X0 && z < Z1) s.push('    ' + daire(x, z, 0.75, RENK.cali, 'opacity="0.9"'));
  s.push('  </g>');

  // Pist.
  s.push('  <g>');
  for (const b of BOLGELER) s.push(`    <path d="${yol(b.cokgen)} Z" fill="${RENK[b.tur]}"/>`);
  s.push(`    <path d="${yol(KENAR)}" fill="none" stroke="${RENK.kenar}" stroke-width="${+(PIST.kenarEn * O).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/>`);
  s.push(`    <path d="${yol(CAM)}" stroke="#0E1C4F" stroke-width="2.5"/>`);
  s.push('    ' + kutu(SAKSI.x - SAKSI.yari, SAKSI.x + SAKSI.yari, SAKSI.z - SAKSI.yari, SAKSI.z + SAKSI.yari, RENK.saksi, 'rx="4" stroke="#0E1C4F" stroke-width="1.2"') + kutu(SAKSI.x - SAKSI.yari * 0.8, SAKSI.x + SAKSI.yari * 0.8, SAKSI.z - SAKSI.yari * 0.8, SAKSI.z + SAKSI.yari * 0.8, RENK.cali, 'rx="4"'));
  s.push(`    <path d="${yol(YOL)}" fill="none" stroke="#0E1C4F" stroke-width="2" stroke-dasharray="6 6" opacity="0.55"/>`);
  s.push('    ' + daire(BASLANGIC[0], BASLANGIC[1], 0.19, '#F3EFE8', 'stroke="#0E1C4F" stroke-width="2"') + yazi(BASLANGIC[0], BASLANGIC[1] + 0.1, 'B', 'font-weight="600"'));
  s.push('    ' + daire(DELIK[0], DELIK[1], 0.11, RENK.delik));
  s.push(`    <path d="M${px(DELIK[0])},${py(DELIK[1])} v-30 l14,5 l-14,5" fill="${RENK.kenar}" stroke="#0E1C4F" stroke-width="1.5"/>`);
  s.push('  </g>');

  const oy = UST + planBoy + 30;
  s.push(`  <g font-size="12" fill="#0E1C4F"><line x1="${PAY}" y1="${oy}" x2="${PAY + O}" y2="${oy}" stroke="#0E1C4F" stroke-width="3"/><text x="${PAY + O + 8}" y="${oy + 4}">1 m</text><text x="${PAY + O + 50}" y="${oy + 4}" opacity="0.7">pist eni ${String(PIST.en).replace('.', ',')} m (DENEME) · asansör ve avlu ölçüsü otelin planından</text></g>`);

  const lej = [
    ['tas', 'Taş (pist, hızlı)'],
    ['cim', 'Çim (pist)'],
    ['kenar', 'Kenar'],
    ['cam', 'Cam: asansör, boydan cam duvar'],
    ['saksi', 'Taş saksı'],
    ['cali', 'Çalı, servi, alçak tarh'],
    ['yol', 'Taş yol (oynanmaz)'],
    ['avluCim', 'Avlunun çimi (oynanmaz)'],
    ['kesme', 'Kesme taş, otelin içi'],
  ];
  s.push(`  <g font-size="13" fill="#0E1C4F">`);
  s.push(`    <text x="${LEJ_X}" y="${UST + 8}" font-size="15" font-weight="600">Lejant</text>`);
  lej.forEach(([k, ad], i) => {
    const y = UST + 30 + i * 30;
    s.push(`    <rect x="${LEJ_X}" y="${y - 13}" width="26" height="18" rx="3" fill="${RENK[k]}" stroke="#0E1C4F" stroke-opacity="0.35"/><text x="${LEJ_X + 36}" y="${y + 1}">${ad}</text>`);
  });
  const ly = UST + 30 + lej.length * 30;
  s.push(`    <circle cx="${LEJ_X + 13}" cy="${ly - 4}" r="9" fill="#F3EFE8" stroke="#0E1C4F" stroke-width="2"/><text x="${LEJ_X + 36}" y="${ly + 1}">B: başlangıç</text>`);
  s.push(`    <circle cx="${LEJ_X + 13}" cy="${ly + 26}" r="6" fill="${RENK.delik}"/><text x="${LEJ_X + 36}" y="${ly + 31}">Delik ve bayrak</text>`);
  s.push(`    <path d="M${LEJ_X},${ly + 56} h26" stroke="#0E1C4F" stroke-width="2" stroke-dasharray="6 6" opacity="0.55"/><text x="${LEJ_X + 36}" y="${ly + 61}">Önerilen yol: camdan sekme</text>`);
  ['Engel: saksı düz yolu kapatır.', 'Top asansörün camından sekip', 'arkasındaki köşeye girer.', '', 'Otel: Kemal’in giriş katı planı', 've ajansın 3B modeli.', 'Saksı ve tarhların yeri öneri.'].forEach((y, i) => s.push(`    <text x="${LEJ_X}" y="${ly + 98 + i * 17}" font-size="12" opacity="0.8">${y}</text>`));
  s.push(`  </g>`);
  s.push(`</svg>`);

  mkdirSync(dirname(CIKTI), { recursive: true });
  writeFileSync(CIKTI, s.join('\n') + '\n');
  console.log(`yazıldı: ${CIKTI.replace(KOK + '/', '')}`);
} finally {
  await sunucu.close();
}
