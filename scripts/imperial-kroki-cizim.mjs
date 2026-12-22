// THE IMPERIAL KEMSKÖY krokilerinin ortak çizimi: çerçeve, başlık, ölçek, lejant (imperial-ic-kroki.mjs ve imperial-dis-kroki.mjs kullanır).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const PAY = 30;
const UST = 96;

// Ortak çerçeve: başlık, ölçek, lejant. O: 1 metrenin pikseli; sinir: görünen yer.
export function cizim({ no, dis = false, plan = `plan${no}`, baslik, alt, par, O, sinir: [X0, X1, Z0, Z1], olcek, lejant, renk, yolRenk, notlar, tur = {} }) {
  // tur: başka turun krokisi de aynı çerçeveyi kullanır (Zeytinyağı: zeytinyagi-yeni-kroki.mjs).
  const { turAdi = 'The Imperial Kemsköy', klasor = 'imperial', betik = dis ? 'imperial-dis-kroki' : 'imperial-ic-kroki', bakisNotu = dis ? '' : ', çatısız' } = tur;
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
  s.push(`  <!-- ${turAdi} turu (TASLAK) · delik ${no}. scripts/${betik}.mjs ile src/${klasor}/${plan}.ts'ten üretildi; elle düzenlenmez. Pist ölçüsü, par, zorluk DENEME. Ad yok. Kems Ajans Oyun Geliştiricisi, 22-12-2026. -->`);
  s.push(`  <defs><clipPath id="alan"><rect x="${PAY}" y="${UST}" width="${(X1 - X0) * O}" height="${(Z1 - Z0) * O}"/></clipPath></defs>`);
  s.push(`  <rect width="${EN}" height="${BOY}" fill="#FAF8F5"/>`);
  s.push(`  <text x="${PAY}" y="50" font-size="26" font-weight="600" fill="#0E1C4F">Delik ${no} · ${baslik}</text>`);
  s.push(`  <text x="${PAY}" y="76" font-size="14" fill="#0E1C4F" opacity="0.75">${turAdi} turu · par ${par} (DENEME) · kuşbakışı${bakisNotu}; ${alt}</text>`);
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
    s.push(`    <rect x="${LEJ_X}" y="${ly + 48}" width="26" height="16" fill="${tur.yolZemini ?? renk.tahta ?? renk.tas ?? renk.cim}"/><path d="M${LEJ_X},${ly + 56} h26" stroke="${yolRenk}" stroke-width="2" stroke-dasharray="6 6"/><text x="${LEJ_X + 36}" y="${ly + 61}">Önerilen yol</text>`);
    notlar.forEach((y, i) => s.push(`    <text x="${LEJ_X}" y="${ly + 98 + i * 17}" font-size="12" opacity="0.8">${y}</text>`));
    s.push(`  </g>`);
    s.push(`</svg>`);
    const cikti = join(KOK, `docs/galeri/${klasor}/delik-${String(no).padStart(2, '0')}.svg`);
    mkdirSync(dirname(cikti), { recursive: true });
    writeFileSync(cikti, s.join('\n') + '\n');
    console.log(`yazıldı: ${cikti.replace(KOK + '/', '')}`);
  };
  return a;
}
