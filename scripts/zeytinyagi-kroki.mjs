// ZEYTİNYAĞI FABRİKASI · TASLAK · deneme deliğinin krokisi (14 Aralık 2026). Krokiyi oyunun kendi planından çizer
// (src/zeytinyagi/plan.ts): pist, zemin bölgeleri, kenar, engeller, avlu, duvarlar ve eşya oyundakiyle aynı yerde, aynı renkte.
// Kural (Kemal, 9 Aralık 2026): krokiden oyuna aktarım birebir. Plan değişince bu betik yeniden çalıştırılır:
//
//   node scripts/zeytinyagi-kroki.mjs        → docs/galeri/zeytinyagi/delik-01.svg
//
// Kuşbakışı; yukarı = oyunda pistin ilerlediği yön (-z). Ölçü, par, zorluk DENEME. Ad yok.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const CIKTI = join(KOK, 'docs/galeri/zeytinyagi/delik-01.svg');

const sunucu = await createServer({ root: KOK, logLevel: 'error', server: { middlewareMode: true, hmr: false } });
try {
  const P = await sunucu.ssrLoadModule('/src/zeytinyagi/plan.ts');
  const { RENK, PIST, BOLGELER, DIS_CIZGI, ENGELLER, BASLANGIC, DELIK, PAR, AVLU, ARA_DUVAR, SUSLER, BINA, zeytinlik } = P;

  // Ölçek ve yerleşim: 1 m = O piksel; plan sol üstte, lejant sağda.
  const O = 52;
  const PAY = 30;
  const X0 = AVLU.x0 - AVLU.kalinlik - 1.4;
  const X1 = AVLU.x1 + AVLU.kalinlik + 1.4;
  const Z0 = AVLU.z0 - BINA.derinlik - 1.2; // arkadaki fabrika binası da görünsün
  const Z1 = AVLU.z1 + AVLU.kalinlik + 1.4;
  const UST = 96; // başlık
  const px = (x) => +(PAY + (x - X0) * O).toFixed(1);
  const py = (z) => +(UST + (z - Z0) * O).toFixed(1);
  const planEn = (X1 - X0) * O;
  const planBoy = (Z1 - Z0) * O;
  const LEJ_X = PAY + planEn + 30;
  const EN = LEJ_X + 250;
  const BOY = UST + planBoy + 70;
  const yol = (n) => n.map(([x, z], i) => `${i ? 'L' : 'M'}${px(x)},${py(z)}`).join(' ') + ' Z';
  const kutu = (x0, x1, z0, z1, renk, ek = '') => `<rect x="${px(x0)}" y="${py(z0)}" width="${+((x1 - x0) * O).toFixed(1)}" height="${+((z1 - z0) * O).toFixed(1)}" fill="${renk}" ${ek}/>`;
  const daire = (x, z, r, renk, ek = '') => `<circle cx="${px(x)}" cy="${py(z)}" r="${+(r * O).toFixed(1)}" fill="${renk}" ${ek}/>`;
  const cizgi = 'stroke="#0E1C4F" stroke-opacity="0.35" stroke-width="1"';

  const s = [];
  s.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${EN} ${BOY}" width="${EN}" height="${BOY}" font-family="Poppins, sans-serif">`);
  s.push(`  <!-- Zeytinyağı fabrikası turu (TASLAK) · deneme deliği. scripts/zeytinyagi-kroki.mjs ile src/zeytinyagi/plan.ts'ten üretildi; elle düzenlenmez. Ölçü, par, zorluk DENEME. Ad yok. Kems Ajans Oyun Geliştiricisi, 14-12-2026 (cila: kooperatifin fabrikası, aynı gün). -->`);
  s.push(`  <rect width="${EN}" height="${BOY}" fill="#FAF8F5"/>`);
  s.push(`  <text x="${PAY}" y="50" font-size="28" font-weight="600" fill="#0E1C4F">Deneme deliği</text>`);
  s.push(`  <text x="${PAY}" y="76" font-size="14" fill="#0E1C4F" opacity="0.75">Zeytinyağı fabrikası turu · par ${PAR} (DENEME) · kuşbakışı, yukarı = pistin yönü</text>`);
  s.push(`  <text x="${EN - PAY}" y="46" text-anchor="end" font-size="14" font-weight="600" fill="#F26B6F" letter-spacing="1">TASLAK · DENEME</text>`);

  // Dışarısı (toprak), avlu döşemesi, duvarlar.
  s.push(`  <g>`);
  s.push('    ' + kutu(X0, X1, Z0, Z1, RENK.toprak));
  s.push('    ' + kutu(AVLU.x0, AVLU.x1, AVLU.z0, AVLU.z1, RENK.avlu));
  const t = AVLU.kalinlik;
  const duvar = (x0, x1, z0, z1, alcak = false) => s.push('    ' + kutu(x0, x1, z0, z1, RENK.siva, `${cizgi}${alcak ? ' stroke-dasharray="4 3"' : ''}`));
  duvar(AVLU.x0 - t, AVLU.x1 + t, AVLU.z0 - t, AVLU.z0); // binanın cephesi (çatının saçağı üstünü örter)
  // Fabrika binası (kiremit çatı; mahya kesik çizgi), cephesi avlunun arka duvarı.
  const zArka = AVLU.z0 - BINA.derinlik;
  s.push('    ' + kutu(AVLU.x0 - t - 0.25, AVLU.x1 + t + 0.25, zArka - BINA.sacak, AVLU.z0 + BINA.sacak, RENK.cati, cizgi));
  s.push(`    <line x1="${px(AVLU.x0 - t - 0.25)}" y1="${py((AVLU.z0 + zArka) / 2)}" x2="${px(AVLU.x1 + t + 0.25)}" y2="${py((AVLU.z0 + zArka) / 2)}" stroke="#0E1C4F" stroke-opacity="0.45" stroke-dasharray="6 4"/>`);
  s.push(`    <text x="${px(2.0)}" y="${py((AVLU.z0 + zArka) / 2) - 8}" text-anchor="middle" font-size="12" fill="#FAF8F5">fabrika binası (kiremit çatı)</text>`);
  s.push('    ' + kutu(BINA.kapi.x0, BINA.kapi.x1, AVLU.z0 - 0.04, AVLU.z0 + 0.1, RENK.dograma));
  s.push(`    <text x="${px((BINA.kapi.x0 + BINA.kapi.x1) / 2)}" y="${py(AVLU.z0) + 22}" text-anchor="middle" font-size="11" fill="#0E1C4F" opacity="0.7">kapı</text>`);
  duvar(AVLU.x0 - t, AVLU.x0, AVLU.z0, -4.0);
  duvar(AVLU.x0 - t, AVLU.x0, -4.0, AVLU.z1, true);
  duvar(AVLU.x1, AVLU.x1 + t, AVLU.z0, -5.4);
  duvar(AVLU.x1, AVLU.x1 + t, -4.0, AVLU.z1);
  duvar(AVLU.x0 - t, -0.9, AVLU.z1, AVLU.z1 + t, true);
  duvar(0.9, AVLU.x1 + t, AVLU.z1, AVLU.z1 + t, true);
  const a = ARA_DUVAR;
  duvar(a.x0, a.kapi.x0, a.z - a.kalinlik / 2, a.z + a.kalinlik / 2);
  duvar(a.kapi.x1, a.x1, a.z - a.kalinlik / 2, a.z + a.kalinlik / 2);
  s.push(`    <text x="${px((a.kapi.x0 + a.kapi.x1) / 2)}" y="${py(a.z) + 22}" text-anchor="middle" font-size="11" fill="#0E1C4F" opacity="0.7">kemer</text>`);
  s.push('    ' + kutu(AVLU.x1 - 0.1, AVLU.x1 + 0.04, -5.4 + 0.12, -4.0 - 0.12, RENK.dograma));
  s.push(`    <text x="${px(AVLU.x1 + t / 2) + 4}" y="${py(-4.7)}" font-size="11" fill="#0E1C4F" opacity="0.7" transform="rotate(90 ${px(AVLU.x1 + t / 2) + 4} ${py(-4.7)})" text-anchor="middle">kapı</text>`);
  s.push(`    <text x="${px(2.2)}" y="${py(AVLU.z1 + t) + 16}" text-anchor="middle" font-size="11" fill="#0E1C4F" opacity="0.7">alçak duvar (kesik çizgi)</text>`);
  s.push(`  </g>`);

  // Süs eşyası.
  s.push(`  <g>`);
  for (const d of SUSLER.degirmenTaslari) {
    if (d.yatik) s.push('    ' + daire(d.x, d.z, d.cap / 2, RENK.degirmen, cizgi) + daire(d.x, d.z, d.cap * 0.12, '#4A4238'));
    else {
      const r = (d.aci * Math.PI) / 180;
      s.push(`    <rect x="${px(d.x) - (d.cap * 0.11) * O}" y="${py(d.z) - (d.cap / 2) * O}" width="${+(d.cap * 0.22 * O).toFixed(1)}" height="${+(d.cap * O).toFixed(1)}" fill="${RENK.degirmen}" ${cizgi} transform="rotate(${(-r * 180) / Math.PI} ${px(d.x)} ${py(d.z)})"/>`);
    }
  }
  for (const k of SUSLER.kupler) s.push('    ' + daire(k.x, k.z, 0.2 * k.olcek, RENK.kup, cizgi));
  for (const k of SUSLER.sandiklar) s.push(`    <rect x="${px(k.x - k.boy / 2)}" y="${py(k.z - k.boy * 0.4)}" width="${+(k.boy * O).toFixed(1)}" height="${+(k.boy * 0.8 * O).toFixed(1)}" fill="${RENK.sandik}" ${cizgi} transform="rotate(${-k.aci} ${px(k.x)} ${py(k.z)})"/>`);
  for (const y of SUSLER.yalak) s.push('    ' + kutu(y.x - y.en / 2, y.x + y.en / 2, y.z - y.derin / 2, y.z + y.derin / 2, RENK.blok, cizgi) + kutu(y.x - y.en / 2 + 0.07, y.x + y.en / 2 - 0.07, y.z - y.derin / 2 + 0.07, y.z + y.derin / 2 - 0.07, '#4A4238'));
  for (const k of SUSLER.kasalar) s.push(`    <g transform="rotate(${-k.aci} ${px(k.x)} ${py(k.z)})">${kutu(k.x - 0.25, k.x + 0.25, k.z - 0.175, k.z + 0.175, RENK.sandik, cizgi)}${kutu(k.x - 0.2, k.x + 0.2, k.z - 0.125, k.z + 0.125, RENK.zeytinTanesi)}</g>`);
  for (const tn of SUSLER.tenekeler) for (let i = 0; i < tn.sira; i++) s.push('    ' + kutu(tn.x - 0.12, tn.x + 0.12, tn.z - i * 0.27 - 0.12, tn.z - i * 0.27 + 0.12, RENK.teneke, cizgi));
  for (const z of [...SUSLER.zeytinler, ...zeytinlik()]) if (z.x > X0 && z.x < X1 && z.z > Z0 && z.z < Z1) s.push('    ' + daire(z.x, z.z, 0.95, RENK.zeytin, 'opacity="0.9"'));
  s.push(`  </g>`);

  // Pist: zemin bölgeleri, kenar, engeller, başlangıç, delik.
  s.push(`  <g>`);
  for (const b of BOLGELER) s.push(`    <path d="${yol(b.cokgen)}" fill="${RENK[b.tur]}"/>`);
  s.push(`    <path d="${yol(DIS_CIZGI)}" fill="none" stroke="${RENK.kenar}" stroke-width="${+(PIST.kenarEn * O).toFixed(1)}" stroke-linejoin="round"/>`);
  // tahta: kalas çizgileri
  const tahta = BOLGELER.find((b) => b.tur === 'tahta');
  const tx = tahta.cokgen.map((p) => p[0]);
  const tz = tahta.cokgen.map((p) => p[1]);
  for (let x = Math.min(...tx) + 0.15; x < Math.max(...tx) - 0.05; x += 0.15) s.push(`    <line x1="${px(x)}" y1="${py(Math.min(...tz))}" x2="${px(x)}" y2="${py(Math.max(...tz))}" stroke="#5E4630" stroke-width="1" opacity="0.7"/>`);
  const g = ENGELLER.degirmen;
  s.push('    ' + kutu(g.x - g.kalinlik / 2, g.x + g.kalinlik / 2, g.z - g.cap / 2, g.z + g.cap / 2, RENK.degirmen, 'stroke="#0E1C4F" stroke-width="1.2"'));
  s.push('    ' + daire(ENGELLER.kup.x, ENGELLER.kup.z, ENGELLER.kup.yaricap, RENK.kup, 'stroke="#0E1C4F" stroke-width="1.2"'));
  const bl = ENGELLER.blok;
  s.push('    ' + kutu(bl.x - bl.yari, bl.x + bl.yari, bl.z - bl.yari, bl.z + bl.yari, RENK.blok, 'stroke="#0E1C4F" stroke-width="1.2"'));
  // Topun yolu (kesik çizgi; yalnız krokide).
  s.push(`    <path d="M${px(BASLANGIC[0])},${py(BASLANGIC[1])} L${px(0)},${py(-4.65)} L${px(3.85)},${py(-4.65)} L${px(DELIK[0])},${py(DELIK[1])}" fill="none" stroke="#0E1C4F" stroke-width="2" stroke-dasharray="6 6" opacity="0.5"/>`);
  s.push('    ' + daire(BASLANGIC[0], BASLANGIC[1], 0.17, '#F3EFE8', 'stroke="#0E1C4F" stroke-width="2"'));
  s.push(`    <text x="${px(BASLANGIC[0])}" y="${py(BASLANGIC[1]) + 4.5}" text-anchor="middle" font-size="12" font-weight="600" fill="#0E1C4F">B</text>`);
  s.push('    ' + daire(DELIK[0], DELIK[1], 0.11, RENK.delik));
  s.push(`    <line x1="${px(DELIK[0])}" y1="${py(DELIK[1])}" x2="${px(DELIK[0])}" y2="${py(DELIK[1]) - 30}" stroke="#0E1C4F" stroke-width="2"/>`);
  s.push(`    <path d="M${px(DELIK[0])},${py(DELIK[1]) - 30} l14,5 l-14,5 z" fill="${RENK.kenar}"/>`);
  s.push(`  </g>`);

  // Ölçek çubuğu (1 m).
  const oy = UST + planBoy + 30;
  s.push(`  <g font-size="12" fill="#0E1C4F"><line x1="${PAY}" y1="${oy}" x2="${PAY + O}" y2="${oy}" stroke="#0E1C4F" stroke-width="3"/><text x="${PAY + O + 8}" y="${oy + 4}">1 m</text><text x="${PAY + O + 50}" y="${oy + 4}" opacity="0.7">pist eni ${String(PIST.en).replace('.', ',')} m · yaklaşık 12,6 m yol (DENEME)</text></g>`);

  // Lejant: renkler oyundakiyle aynı değer (plan.ts → RENK).
  const lej = [
    ['cim', 'Çim (pist)'],
    ['tas', 'Taş döşeme (pist)'],
    ['tahta', 'Tahta (pist)'],
    ['kenar', 'Kenar'],
    ['avlu', 'Avlu döşemesi (oynanmaz)'],
    ['siva', 'Sıvalı duvar (dipte taş etek)'],
    ['cati', 'Fabrika binası, kiremit çatı'],
    ['dograma', 'Kapı ve pencere'],
    ['degirmen', 'Değirmen taşı'],
    ['kup', 'Toprak küp'],
    ['blok', 'Kesme taş, yalak'],
    ['sandik', 'Tahta sandık, zeytin kasası'],
    ['zeytinTanesi', 'Kasadaki zeytin'],
    ['teneke', 'Yağ tenekesi'],
    ['zeytin', 'Zeytin ağacı'],
    ['toprak', 'Avlunun dışı'],
  ];
  s.push(`  <g font-size="13" fill="#0E1C4F">`);
  s.push(`    <text x="${LEJ_X}" y="${UST + 8}" font-size="15" font-weight="600">Lejant</text>`);
  lej.forEach(([k, ad], i) => {
    const y = UST + 30 + i * 30;
    s.push(`    <rect x="${LEJ_X}" y="${y - 13}" width="26" height="18" rx="3" fill="${RENK[k]}" stroke="#0E1C4F" stroke-opacity="0.35"/><text x="${LEJ_X + 36}" y="${y + 1}">${ad}</text>`);
  });
  const ly = UST + 30 + lej.length * 30;
  s.push(`    <rect x="${LEJ_X}" y="${ly - 13}" width="26" height="18" rx="3" fill="none" stroke="#0E1C4F" stroke-opacity="0.35" stroke-dasharray="3 3"/><text x="${LEJ_X + 36}" y="${ly + 1}">Su: bu delikte yok</text>`);
  s.push(`    <circle cx="${LEJ_X + 13}" cy="${ly + 26}" r="9" fill="#F3EFE8" stroke="#0E1C4F" stroke-width="2"/><text x="${LEJ_X + 36}" y="${ly + 31}">B: başlangıç</text>`);
  s.push(`    <circle cx="${LEJ_X + 13}" cy="${ly + 56}" r="6" fill="${RENK.delik}"/><text x="${LEJ_X + 36}" y="${ly + 61}">Delik ve bayrak</text>`);
  s.push(`    <text x="${LEJ_X}" y="${ly + 96}" font-size="11" opacity="0.75">Engeller pistte, lacivert çizgili:</text>`);
  s.push(`    <text x="${LEJ_X}" y="${ly + 112}" font-size="11" opacity="0.75">değirmen taşı, küp, kesme taş.</text>`);
  s.push(`    <text x="${LEJ_X}" y="${ly + 136}" font-size="11" opacity="0.75">Fabrikanın içi künyede yok:</text>`);
  s.push(`    <text x="${LEJ_X}" y="${ly + 152}" font-size="11" opacity="0.75">avlu, bina, eşya yalnız görünüş.</text>`);
  s.push(`  </g>`);
  s.push(`</svg>`);

  mkdirSync(dirname(CIKTI), { recursive: true });
  writeFileSync(CIKTI, s.join('\n') + '\n');
  console.log(`yazıldı: ${CIKTI.replace(KOK + '/', '')}`);
} finally {
  await sunucu.close();
}
