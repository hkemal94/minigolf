// FENER TURU · krokilerin renkleri oyunun renklerinden (14 Aralık 2026; Fener'e Zeytinyağı'nın tarzı geldi). Kural (Kemal, 9 Aralık
// 2026): krokiden oyuna aktarım birebir, renkler krokinin lejantıyla aynı. Fener krokileri elle çizildi (Oyun Tasarımcısı, 8 Aralık);
// biçimlerine dokunulmaz, yalnız boyaları oyunun renk dosyasından yazılır (src/fener/renkler.ts, src/sahne/tarz.ts) ve her krokiye
// lejant eklenir. Renk değişince bu betik yeniden çalıştırılır:
//
//   node scripts/fener-kroki-renk.mjs          → docs/galeri/fener-plan/delik-01.svg … delik-18.svg (yerinde)
//
// İlk çalışmada eski renkler anlamlarına göre işaretlenir (data-zemin); sonraki çalışmalar yalnız işarete bakar (eski rengi aramaz).
// Pistin kendisi "pist" diye işaretlenir; rengi oyundaki görünüşünden: çim görünüşlü deliklerde (renkler.ts → CIM_GORUNUSLU; Kemal,
// 14 Aralık 2026) çim, öbürlerinde o deliğin pist parçalarında en geniş yer kaplayan zemin (src/fener/deliklerTaslak.ts). Lejant
// çim görünüşlü delikte zemin türünü de yazar (topun hızı zeminden).
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const KLASOR = join(KOK, 'docs/galeri/fener-plan');

const sunucu = await createServer({ root: KOK, logLevel: 'error', server: { middlewareMode: true, hmr: false } });
try {
  const { PIST_RENGI, ARAZI_RENGI, CIM_GORUNUSLU } = await sunucu.ssrLoadModule('/src/fener/renkler.ts');
  const { TARZ } = await sunucu.ssrLoadModule('/src/sahne/tarz.ts');
  const { TASLAK_DELIKLER } = await sunucu.ssrLoadModule('/src/fener/deliklerTaslak.ts');

  // Anlam → renk ve lejant yazısı. Lejantta yalnız o krokide geçenler görünür.
  const ANLAM = {
    toprak: { renk: PIST_RENGI.toprak, yazi: 'pist: toprak' },
    kaya: { renk: PIST_RENGI.kaya, yazi: 'kaya' },
    kuruOt: { renk: PIST_RENGI.kuruOt, yazi: 'kuru ot' },
    kuruOtCizgi: { renk: koyult(PIST_RENGI.kuruOt, 0.82), yazi: null },
    tas: { renk: PIST_RENGI.tas, yazi: 'pist: taş' },
    tahta: { renk: PIST_RENGI.tahta, yazi: 'tahta' },
    yamac: { renk: ARAZI_RENGI.kuruOt, yazi: 'yamaç (kuru ot)' },
    avlu: { renk: TARZ.avlu, yazi: 'avlu, set' },
    yol: { renk: ARAZI_RENGI.sahilYolu, yazi: 'yol' },
    deniz: { renk: ARAZI_RENGI.deniz, yazi: 'deniz' },
    maki: { renk: ARAZI_RENGI.maki, yazi: 'maki' },
    zeytin: { renk: TARZ.zeytin, yazi: 'zeytin' },
  };
  const PIST_ANLAMI = { toprak: 'toprak', kaya: 'kaya', kuruOt: 'kuruOt', tas: 'tas' };

  // Krokilerdeki eski boya → anlam (yalnız ilk çalışmada). '#9CBF86' pistin kendisi: anlamı deliğe göre.
  const ESKI = { '#9CBF86': 'pist', '#C9C1B5': 'kaya', '#D8C27C': 'kuruOt', '#B59A4A': 'kuruOtCizgi', '#8A6A48': 'tahta', '#D9CBA8': 'yamac', '#E8DFCF': 'avlu', '#CFCAC2': 'yol', '#8FB3CC': 'deniz', '#6E9B5A': 'maki', '#5E7F4A': 'zeytin' };

  function anaZemin(no) {
    const d = TASLAK_DELIKLER.find((t) => t.no === no);
    const alan = {};
    for (const p of d?.parcalar ?? []) {
      const z = PIST_ANLAMI[p.gorunus] ?? (p.gorunus === 'gizli' && p.kutu.zemin === 'tas' ? 'tas' : null);
      if (!z) continue;
      alan[z] = (alan[z] ?? 0) + 4 * p.kutu.hx * (p.kutu.hz ?? p.kutu.hx);
    }
    return Object.entries(alan).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'toprak';
  }

  for (let no = 1; no <= 18; no++) {
    const yol = join(KLASOR, `delik-${String(no).padStart(2, '0')}.svg`);
    let svg = readFileSync(yol, 'utf8');
    const pist = anaZemin(no);
    // 1. İşaretle (ilk çalışma): fill ya da stroke'u eski boyalardan biri olan öğeye data-zemin.
    svg = svg.replace(/<(rect|path|circle|line|polyline|polygon|ellipse)\b([^>]*?)(\/?)>/g, (tam, ad, ozellik, kapa) => {
      if (/data-zemin=/.test(ozellik)) return tam;
      const boya = (ozellik.match(/\b(?:fill|stroke)="(#[0-9A-Fa-f]{6})"/) ?? [])[1]?.toUpperCase();
      // 6 ve 7'de pist krokinin kaya rengiyle çizilmişti (10 Aralık); çizgili (stroke-width 1.5) olan kaya yüzeyi pistin kendisi.
      const anlam = boya === '#C9C1B5' && /stroke-width="1\.5"/.test(ozellik) ? 'pist' : ESKI[boya];
      if (!anlam) return tam;
      return `<${ad}${ozellik} data-zemin="${anlam}"${kapa}>`;
    });
    // 2. Boya: işaretli öğenin eski rengi (fill ya da stroke; hangisi eski boyaysa) anlamının rengi olur.
    const kullanilan = new Set();
    const ZY = { toprak: 'toprak', kaya: 'kaya', kuruOt: 'kuru ot', tas: 'taş' };
    const cimli = CIM_GORUNUSLU.includes(no);
    ANLAM.pist = cimli ? { renk: PIST_RENGI.cim, yazi: `pist: çim görünüşü (zemin ${ZY[pist]})` } : { renk: ANLAM[pist].renk, yazi: `pist: ${ZY[pist]}` };
    svg = svg.replace(/<(rect|path|circle|line|polyline|polygon|ellipse)\b([^>]*?)data-zemin="(\w+)"([^>]*?)(\/?)>/g, (tam, ad, on, anlam, arka, kapa) => {
      const r = ANLAM[anlam];
      if (!r) return tam;
      kullanilan.add(anlam);
      let oz = `${on}data-zemin="${anlam}"${arka}`;
      const doluMu = /\bfill="#[0-9A-Fa-f]{6}"/.test(oz) && !/\bfill="#(0E1C4F|FAF8F5|F3EFE8|F26B6F)"/i.test(oz);
      if (doluMu) oz = oz.replace(/\bfill="#[0-9A-Fa-f]{6}"/, `fill="${r.renk}"`);
      else oz = oz.replace(/\bstroke="#[0-9A-Fa-f]{6}"/, `stroke="${r.renk}"`);
      return `<${ad}${oz}${kapa}>`;
    });
    // Desen içindeki çizgi (kuru ot deseni) de boyandı; lejantta görünmez.
    kullanilan.delete('kuruOtCizgi');
    // 3. Alt satırdaki "zemin: toprak" yazısı oyundaki zemine göre.
    const ZEMIN_YAZISI = { toprak: 'toprak', kaya: 'kaya', kuruOt: 'kuru ot', tas: 'taş' };
    svg = svg.replace(/>zemin: [^<·]+?( ·|<)/, (_, son) => `>zemin: ${ZEMIN_YAZISI[pist]}${son}`);
    // 4. Lejant: başlığın altında tek satır (renk kutusu + yazı); kenar her zaman.
    svg = svg.replace(/\n?\s*<g id="lejant"[\s\S]*?<\/g>\n?/, '\n');
    const sira = ['pist', 'toprak', 'kaya', 'kuruOt', 'tas', 'tahta', 'yamac', 'avlu', 'yol', 'deniz', 'maki', 'zeytin'].filter((a) => kullanilan.has(a));
    let x = 30;
    const parcalar = [];
    let satir = 0; // lejant iki satıra kadar (başlıkla çizimin arası)
    const ekle = (renk, yazi, cizgi = false) => {
      if (x + 19 + yazi.length * 6.4 > 572) {
        satir++;
        x = 30;
      }
      x = Math.round(x * 10) / 10;
      const y = 75 + satir * 17;
      parcalar.push(cizgi ? `<rect x="${x}" y="${y + 5}" width="14" height="4" fill="${renk}"/>` : `<rect x="${x}" y="${y}" width="14" height="14" rx="2" fill="${renk}" stroke="#0E1C4F" stroke-opacity="0.35"/>`);
      parcalar.push(`<text x="${x + 19}" y="${y + 11.5}" font-size="11.5" fill="#0E1C4F">${yazi}</text>`);
      x += 19 + yazi.length * 6.4 + 12;
    };
    for (const a of sira) ekle(ANLAM[a].renk, ANLAM[a].yazi);
    ekle(TARZ.kenar, 'kenar', true);
    const lejant = `  <g id="lejant" data-kaynak="src/fener/renkler.ts">\n    ${parcalar.join('\n    ')}\n  </g>\n`;
    svg = svg.replace(/(<text[^>]*>TASLAK · DENEME<\/text>\n)/, `$1${lejant}`);
    writeFileSync(yol, svg);
    console.log(`delik-${String(no).padStart(2, '0')}.svg · pist: ${pist}${cimli ? ' (çim görünüşü)' : ''} · lejant: ${sira.join(', ')}`);
  }
} finally {
  await sunucu.close();
}

function koyult(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k);
  const g = Math.round(((n >> 8) & 255) * k);
  const b = Math.round((n & 255) * k);
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}
