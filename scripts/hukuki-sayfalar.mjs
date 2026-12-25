// HERKESE AÇIK HUKUKİ SAYFALAR (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 5.6).
// src/metinler/tr.json ve en.json'daki hukuk.* yazılarından public/gizlilik.html, public/kosullar.html, public/kvkk.html
// üretir: tek sayfa düz HTML, Türkçe ve İngilizce alt alta, marka renkleri; dış yazı tipi ya da istek yok. Oyundaki
// Hakkında sayfası aynı yazıları okur (src/hukuk/metinler.ts). Her dilin sonunda imza satırı (marka.imza; 10 Aralık 2026, Kemal). Oyun yayınlanınca
// https://hkemal94.github.io/minigolf/gizlilik.html gibi adreslerde açılır. Sayfalar elle düzenlenmez.
// Çalıştırma: node scripts/hukuki-sayfalar.mjs            (sayfaları yeniden yazar; npm run hukuk)
//             node scripts/hukuki-sayfalar.mjs --denetle  (npm run build: sayfalar yazılarla aynı değilse derleme durur)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const oku = (dil) => JSON.parse(readFileSync(join(KOK, `src/metinler/${dil}.json`), 'utf8'));
const TR = oku('tr');
const EN = oku('en');
const SAYFALAR = ['gizlilik', 'kosullar', 'kvkk'];
const denetle = process.argv.includes('--denetle');

const kacir = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Bölümler: hukuk.<sayfa>.1.b, .1.m, 2 … (oyundaki src/hukuk/metinler.ts ile aynı kural)
function bolumler(d, s) {
  const b = [];
  for (let n = 1; `hukuk.${s}.${n}.b` in d; n++) b.push([d[`hukuk.${s}.${n}.b`], d[`hukuk.${s}.${n}.m`]]);
  return b;
}

function dilBolumu(s, d, dil) {
  const govde = bolumler(d, s)
    .map(([b, m]) => `    <h2>${kacir(b)}</h2>\n    <p>${kacir(m)}</p>`)
    .join('\n');
  return `  <section lang="${dil}" id="${dil}">
    <p class="taslak">${kacir(d['hukuk.taslak'])}</p>
    <h1>${kacir(d[`hukuk.${s}.baslik`])}</h1>
    <p class="alt">${kacir(d['oyun.ad'])} · ${kacir(d['oyun.sirket'])} · ${kacir(d['hukuk.sonGuncelleme'])}</p>
    <p class="not">${kacir(d['hukuk.kapaliTest'])}</p>
${govde}
    <p class="imza">${kacir(d['marka.imza'])}</p>
  </section>`;
}

function sayfa(s) {
  return `<!doctype html>
<!-- Üretilen dosya: elle düzenlenmez. Kaynak src/metinler/tr.json ve en.json; üretici scripts/hukuki-sayfalar.mjs (npm run hukuk). -->
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <meta name="robots" content="noindex" />
  <title>${kacir(TR[`hukuk.${s}.baslik`])} · ${kacir(TR['oyun.ad'])}</title>
  <link rel="icon" href="./ikon/favicon.ico" sizes="any" />
  <style>
    :root { --lacivert: #0e1c4f; --krem: #f3efe8; --kiremit: #f26b6f; --yesil: #16432a; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--krem); color: var(--lacivert); font-family: Poppins, system-ui, -apple-system, 'Segoe UI', sans-serif; line-height: 1.55; }
    main { max-width: 640px; margin: 0 auto; padding: 20px 18px 48px; }
    nav { display: flex; justify-content: space-between; align-items: center; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; }
    nav a { color: var(--lacivert); border: 1.5px solid var(--lacivert); border-radius: 999px; padding: 3px 12px; text-decoration: none; letter-spacing: 0; text-transform: none; }
    section { margin-top: 20px; padding: 18px 18px 20px; background: #faf8f5; border: 1.5px solid var(--lacivert); border-radius: 16px; box-shadow: inset 0 0 0 2.5px #faf8f5, inset 0 0 0 3.5px var(--yesil); }
    section + section { margin-top: 28px; }
    .taslak { display: inline-block; margin: 0 0 10px; padding: 3px 12px; border-radius: 999px; background: var(--kiremit); color: var(--krem); font-size: 12px; font-weight: 600; }
    h1 { margin: 0; font-size: 24px; font-weight: 600; line-height: 1.25; }
    .alt { margin: 2px 0 12px; font-size: 12.5px; opacity: 0.7; }
    h2 { margin: 16px 0 2px; font-size: 15px; font-weight: 600; }
    p { margin: 0; font-size: 14.5px; overflow-wrap: anywhere; }
    .not { font-weight: 600; }
    .imza { margin-top: 18px; font-size: 12.5px; opacity: 0.7; }
  </style>
</head>
<body>
  <main>
    <nav><span>${kacir(TR['oyun.sirket'])}</span><a href="#en" lang="en">${kacir(TR['hukuk.dilSecimi'])}</a></nav>
${dilBolumu(s, TR, 'tr')}
${dilBolumu(s, EN, 'en')}
  </main>
</body>
</html>
`;
}

const farkli = [];
for (const s of SAYFALAR) {
  const yol = join(KOK, 'public', `${s}.html`);
  const yeni = sayfa(s);
  if (bolumler(TR, s).length !== bolumler(EN, s).length) farkli.push(`${s}: Türkçe ve İngilizce bölüm sayısı farklı`);
  if (denetle) {
    if (!existsSync(yol) || readFileSync(yol, 'utf8') !== yeni) farkli.push(`public/${s}.html eski`);
  } else {
    writeFileSync(yol, yeni);
    console.log(`yazıldı: public/${s}.html`);
  }
}
// Veri sorumlusu Kemal'in verdiği: H. Kemal Gündoğdu (Kems Company) · contact@kems.company (14 Aralık 2026). Destek e-postası Kems Company'nin kurumsal adresi (10 Aralık 2026);
// metinlerde ondan başka e-posta adresi olmamalı, Türkçe ile İngilizcede aynı olmalı.
const VERI_SORUMLUSU = 'H. Kemal Gündoğdu (Kems Company) · contact@kems.company';
// Köşeli iç not ("[hukuki kontrol: …]") oyuncuya görünmesin (22 Aralık 2026); sorular docs/hukuki-kontrol.md'de durur.
for (const [dil, d] of [['tr', TR], ['en', EN]])
  for (const [k, y] of Object.entries(d)) if (k.startsWith('hukuk.') && y.includes('[')) farkli.push(`${dil}.json ${k}: hukuki metinde köşeli not var (docs/hukuki-kontrol.md'ye taşıyın)`);
if (TR['hakkinda.destekAdres'] !== EN['hakkinda.destekAdres']) farkli.push('destek e-postası Türkçe ile İngilizcede farklı');
for (const d of [TR, EN]) {
  if (d['hukuk.kvkk.1.m'] !== VERI_SORUMLUSU) farkli.push('veri sorumlusu Kemal\'in verdiği değil (H. Kemal Gündoğdu (Kems Company) · contact@kems.company)');
  const adresler = new Set(JSON.stringify(d).match(/[a-z0-9._-]+@[a-z0-9-]+\.[a-z]+/gi) ?? []);
  adresler.delete(d['hakkinda.destekAdres']);
  if (adresler.size) farkli.push('metinlerde destek e-postasından başka e-posta adresi var (Kemal onaylamadan yazılmaz)');
}
if (farkli.length) {
  console.error('Hukuki sayfa denetimi geçmedi ("npm run hukuk" sayfaları yeniden yazar):');
  for (const f of new Set(farkli)) console.error('  - ' + f);
  process.exit(1);
}
console.log(denetle ? 'Hukuki sayfa denetimi: public/ altındaki sayfalar güncel.' : 'Hukuki sayfalar yazıldı.');
