// THE IMPERIAL KEMSKÖY · TASLAK · 14. deliğin krokisi (22 Aralık 2026). Krokiyi oyunun kendi planından çizer (src/imperial/plan14.ts).
// Kural (Kemal, 9 Aralık 2026): krokiden oyuna birebir.
//
//   node scripts/imperial-14-kroki.mjs        → docs/galeri/imperial/delik-14.svg
//
// Kuşbakışı; yukarı = kule (pistin ilerlediği yön), deniz sağda. Pist ölçüsü, par, zorluk DENEME. Ad yok.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const CIKTI = join(KOK, 'docs/galeri/imperial/delik-14.svg');
const sunucu = await createServer({ root: KOK, logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] } });
try {
  const P = await sunucu.ssrLoadModule('/src/imperial/plan14.ts');
  const { PIST } = await sunucu.ssrLoadModule('/src/imperial/plan.ts');
  const { RENK14: R, ZEMIN, DUVAR_CIZGISI, DUVAR, PENCERELER, PENCERE_EN, DENIZ_X, AVLU_CAMI, BAR, RAF, TABURELER, PIST14, KENAR14, BAR_YUZU, PARAVAN, PARAVANLAR, AYIRICILAR, GRUPLAR, KOLTUK, YOL14, BASLANGIC14, DELIK14, PAR14, EN14, KULE } = P;
  const O = 34;
  const PAY = 30;
  const X0 = -9.6;
  const X1 = 8.2;
  const Z0 = -23.8;
  const Z1 = 2.2;
  const UST = 96;
  const px = (x) => +(PAY + (x - X0) * O).toFixed(1);
  const py = (z) => +(UST + (z - Z0) * O).toFixed(1);
  const LEJ_X = PAY + (X1 - X0) * O + 30;
  const EN = LEJ_X + 280;
  const BOY = UST + (Z1 - Z0) * O + 70;
  const yol = (n) => n.map(([x, z], i) => `${i ? 'L' : 'M'}${px(x)},${py(z)}`).join(' ');
  const kutu = (x0, x1, z0, z1, renk, ek = '') => `<rect x="${px(x0)}" y="${py(z0)}" width="${+((x1 - x0) * O).toFixed(1)}" height="${+((z1 - z0) * O).toFixed(1)}" fill="${renk}" ${ek}/>`;
  const daire = (x, z, r, renk, ek = '') => `<circle cx="${px(x)}" cy="${py(z)}" r="${+(r * O).toFixed(1)}" fill="${renk}" ${ek}/>`;
  const yazi = (x, z, s, ek = '') => `<text x="${px(x)}" y="${py(z)}" text-anchor="middle" font-size="12" fill="#0E1C4F" ${ek}>${s}</text>`;
  const cizgi = 'stroke="#0E1C4F" stroke-opacity="0.35" stroke-width="1"';
  const s = [];
  s.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${EN} ${BOY}" width="${EN}" height="${BOY}" font-family="Poppins, sans-serif">`);
  s.push(`  <!-- The Imperial Kemsköy turu (TASLAK) · delik 14. scripts/imperial-14-kroki.mjs ile src/imperial/plan14.ts'ten üretildi; elle düzenlenmez. Pist ölçüsü, par, zorluk DENEME. Ad yok. Kems Ajans Oyun Geliştiricisi, 22-12-2026. -->`);
  s.push(`  <rect width="${EN}" height="${BOY}" fill="#FAF8F5"/>`);
  s.push(`  <text x="${PAY}" y="50" font-size="26" font-weight="600" fill="#0E1C4F">Delik 14 · Lobby barın oturma alanı</text>`);
  s.push(`  <text x="${PAY}" y="76" font-size="14" fill="#0E1C4F" opacity="0.75">The Imperial Kemsköy turu · par ${PAR14} (DENEME) · kuşbakışı, çatısız; yukarı = kule, sağ = deniz</text>`);
  s.push(`  <text x="${EN - PAY}" y="46" text-anchor="end" font-size="14" font-weight="600" fill="#F26B6F" letter-spacing="1">TASLAK · DENEME</text>`);

  // Dışarısı, döşeme, duvarlar, pencereler, cam.
  s.push('  <g>');
  s.push('    ' + kutu(X0, X1, Z0, Z1, R.dis));
  s.push(`    <path d="${yol(ZEMIN)} Z" fill="${R.zemin}"/>`);
  // Duvarın iç çizgisi verilir; kalınlık dışarı doğru: orta çizgi yarım kalınlık kaydırılır.
  const disa = DUVAR_CIZGISI.map(([x, z], i, d) => {
    const a = d[Math.max(0, i - 1)];
    const b = d[Math.min(d.length - 1, i + 1)];
    const u = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [x - ((b[1] - a[1]) / u) * (DUVAR.kalinlik / 2), z + ((b[0] - a[0]) / u) * (DUVAR.kalinlik / 2)];
  });
  s.push(`    <path d="${yol(disa)}" fill="none" stroke="#0E1C4F" stroke-opacity="0.35" stroke-width="${DUVAR.kalinlik * O + 2}" stroke-linejoin="round"/>`);
  s.push(`    <path d="${yol(disa)}" fill="none" stroke="${R.duvar}" stroke-width="${DUVAR.kalinlik * O}" stroke-linejoin="round"/>`);
  for (const z of PENCERELER) s.push('    ' + kutu(DENIZ_X + 0.12, DENIZ_X + 0.28, z - PENCERE_EN / 2, z + PENCERE_EN / 2, R.cam, cizgi));
  s.push('    ' + kutu(AVLU_CAMI.x - 0.08, AVLU_CAMI.x + 0.08, AVLU_CAMI.z0, AVLU_CAMI.z1, R.cam, cizgi));
  s.push('    ' + yazi(KULE.m[0] + 0.4, -21.9, 'sağ kule') + yazi(-6.1, -2.4, 'misafir alanı', 'opacity="0.7"'));
  s.push('  </g>');

  // Eşya.
  s.push('  <g>');
  const YON = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  for (const g of GRUPLAR) {
    s.push('    ' + kutu(g.x - (g.koltuk.includes(2) ? 1.3 : 0.55), g.x + (g.koltuk.includes(0) ? 1.3 : 0.55), g.z - 1.3, g.z + 1.3, R.hali));
    s.push('    ' + kutu(g.x - KOLTUK.masa, g.x + KOLTUK.masa, g.z - KOLTUK.masa, g.z + KOLTUK.masa, R.raf, cizgi));
    for (const i of g.koltuk) {
      const [cx, cz] = [g.x + YON[i][0] * KOLTUK.uzak, g.z + YON[i][1] * KOLTUK.uzak];
      s.push('    ' + kutu(cx - KOLTUK.yari, cx + KOLTUK.yari, cz - KOLTUK.yari, cz + KOLTUK.yari, R.koltuk, cizgi + ' rx="3"'));
    }
  }
  for (const v of AYIRICILAR) s.push(`    <path d="${yol([v.a, v.b])}" stroke="${R.cerceve}" stroke-width="4"/>`);
  s.push('    ' + kutu(RAF.x0, RAF.x1, RAF.z0, RAF.z1, R.raf, cizgi));
  s.push('    ' + kutu(BAR.kolX0, BAR.x0, BAR.kolZ0, BAR.z1, R.bar, cizgi) + kutu(BAR.x0, BAR.x1, BAR.z0, BAR.z1, R.bar, cizgi));
  s.push('    ' + kutu(BAR.kolX0 + 0.08, BAR.x1 - 0.1, BAR.kolZ0 + 0.08, BAR.z1 - 0.1, R.barUst) + kutu(BAR.x0 + 0.08, BAR.x1 - 0.1, BAR.z0 + 0.08, BAR.z1 - 0.1, R.barUst));
  for (const [x, z] of TABURELER) s.push('    ' + daire(x, z, 0.21, R.koltuk, cizgi));
  s.push('    ' + yazi(-4.4, -15.9, 'bar tezgâhı', 'font-weight="600"'));
  s.push('  </g>');

  // Pist.
  s.push('  <g>');
  s.push(`    <path d="${yol(PIST14)} Z" fill="${R.tahta}"/>`);
  s.push(`    <path d="${yol(KENAR14)}" fill="none" stroke="${R.kenar}" stroke-width="${+(PIST.kenarEn * O + 1).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/>`);
  s.push(`    <path d="${yol(BAR_YUZU)}" stroke="#0E1C4F" stroke-width="2.5"/>`);
  for (const v of PARAVANLAR) s.push('    ' + kutu(v.x0, v.x1, v.z - PARAVAN.kalinlik, v.z + PARAVAN.kalinlik, R.paravan, `stroke="${R.cerceve}" stroke-width="2"`));
  s.push(`    <path d="${yol(YOL14)}" fill="none" stroke="#F3EFE8" stroke-width="2" stroke-dasharray="6 6" opacity="0.9"/>`);
  s.push('    ' + daire(BASLANGIC14[0], BASLANGIC14[1], 0.25, '#F3EFE8', 'stroke="#0E1C4F" stroke-width="2"') + yazi(BASLANGIC14[0], BASLANGIC14[1] + 0.13, 'B', 'font-weight="600"'));
  s.push('    ' + daire(DELIK14[0], DELIK14[1], 0.13, R.delik));
  s.push(`    <path d="M${px(DELIK14[0])},${py(DELIK14[1])} v-28 l14,5 l-14,5" fill="${R.kenar}" stroke="#0E1C4F" stroke-width="1.5"/>`);
  s.push('  </g>');

  const oy = UST + (Z1 - Z0) * O + 30;
  s.push(`  <g font-size="12" fill="#0E1C4F"><line x1="${PAY}" y1="${oy}" x2="${PAY + O}" y2="${oy}" stroke="#0E1C4F" stroke-width="3"/><text x="${PAY + O + 8}" y="${oy + 4}">1 m</text><text x="${PAY + O + 50}" y="${oy + 4}" opacity="0.7">pist eni ${String(EN14).replace('.', ',')} m (DENEME) · duvar, kule ve barın yeri otelin planından</text></g>`);
  const lej = [
    ['tahta', 'Ahşap (pist)'],
    ['kenar', 'Kenar'],
    ['paravan', 'Alçak paravan (engel)'],
    ['bar', 'Bar tezgâhı (duvar gibi seker)'],
    ['barUst', 'Tezgâhın üstü'],
    ['koltuk', 'Koltuk, tabure'],
    ['raf', 'Masa, barın rafı'],
    ['hali', 'Halı'],
    ['cerceve', 'Ayıran paravan'],
    ['zemin', 'Döşeme (oynanmaz)'],
    ['duvar', 'Duvar (kesik, çatı yok)'],
    ['cam', 'Pencere, boydan cam'],
    ['dis', 'Dışarısı'],
  ];
  s.push(`  <g font-size="13" fill="#0E1C4F">`);
  s.push(`    <text x="${LEJ_X}" y="${UST + 8}" font-size="15" font-weight="600">Lejant</text>`);
  lej.forEach(([k, ad], i) => {
    const y = UST + 30 + i * 30;
    s.push(`    <rect x="${LEJ_X}" y="${y - 13}" width="26" height="18" rx="3" fill="${R[k]}" stroke="#0E1C4F" stroke-opacity="0.35"/><text x="${LEJ_X + 36}" y="${y + 1}">${ad}</text>`);
  });
  const ly = UST + 30 + lej.length * 30;
  s.push(`    <circle cx="${LEJ_X + 13}" cy="${ly - 4}" r="9" fill="#F3EFE8" stroke="#0E1C4F" stroke-width="2"/><text x="${LEJ_X + 36}" y="${ly + 1}">B: başlangıç</text>`);
  s.push(`    <circle cx="${LEJ_X + 13}" cy="${ly + 26}" r="6" fill="${R.delik}"/><text x="${LEJ_X + 36}" y="${ly + 31}">Delik ve bayrak</text>`);
  s.push(`    <rect x="${LEJ_X}" y="${ly + 48}" width="26" height="16" fill="${R.tahta}"/><path d="M${LEJ_X},${ly + 56} h26" stroke="#F3EFE8" stroke-width="2" stroke-dasharray="6 6"/><text x="${LEJ_X + 36}" y="${ly + 61}">Önerilen yol</text>`);
  ['Paravanlar topu bir sola, bir sağa', 'yönlendirir; barın önünden kuleye', 'dönülür.', '', 'Duvar, kule, barın yeri: Kemal’in', 'giriş katı planı. Tezgâhın biçimi,', 'koltuk ve paravan: ajansın 3B modeli.', 'Pist ve eşyanın dizilişi öneri.'].forEach((y, i) => s.push(`    <text x="${LEJ_X}" y="${ly + 98 + i * 17}" font-size="12" opacity="0.8">${y}</text>`));
  s.push(`  </g>`);
  s.push(`</svg>`);
  mkdirSync(dirname(CIKTI), { recursive: true });
  writeFileSync(CIKTI, s.join('\n') + '\n');
  console.log(`yazıldı: ${CIKTI.replace(KOK + '/', '')}`);
} finally {
  await sunucu.close();
}
