// Mağaza derlemesinde gizli deneme girişi kalmış mı (DK Lite'taki yöntem, docs/deneme-girisi.md; Kemal, 13 Aralık 2026:
// iki aşamalı giriş). `npm run build:magaza` derledikten sonra çalışır: dist/ içindeki dosyalarda deneme kodu, kod alanı
// ya da Sürüm satırının açılan kutusu kalmışsa hata verir ve derleme başarısız sayılır. Taslak turlar, önizlemeler ve maketler de
// (src/main.tsx) pakette kalmamalı (25 Aralık 2026).
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(KOK, 'dist');
const KOD_DOSYASI = 'src/oyun/ayarlar.ts';

const kaynak = readFileSync(join(KOK, KOD_DOSYASI), 'utf8');
const kod = kaynak.match(/export const DENEME_KODU\s*=\s*'([^']+)'/)?.[1];
if (!kod) {
  console.error(`deneme-denetimi: ${KOD_DOSYASI} içinde DENEME_KODU bulunamadı`);
  process.exit(1);
}
// Pakette bulunmaması gerekenler: kodun kendisi, "Deneme sürümü" yazısını çizen yerler (web-deneme-yazisi) ve girişin ekrandaki parçalarının kimlikleri (src/menu/Hakkinda.tsx).
const ARANANLAR = [`"${kod}"`, `'${kod}'`, `\`${kod}\``, 'deneme-kodu-dugme', 'deneme-kodu-ac', 'deneme-kodu-giris', 'surum-kutu', 'web-deneme-yazisi'];

function dosyalar(klasor) {
  const liste = [];
  for (const ad of readdirSync(klasor)) {
    const yol = join(klasor, ad);
    if (statSync(yol).isDirectory()) liste.push(...dosyalar(yol));
    else if (/\.(js|html|css)$/.test(ad)) liste.push(yol);
  }
  return liste;
}

// Taslak ekranların derlenmiş parçaları, açan adresleri ve yalnız onların modelleri.
const TASLAK_PARCA = /^(Maket|MarkaSayfasi|FenerOnizleme|MerkezOnizleme|ZeytinyagiTuru|ImperialTuru)-/;
const TASLAK_YAZILARI = ['fenerOnizleme', 'merkezOnizleme', 'imperialOnizleme', 'fo-liste'];
const TASLAK_KLASORLERI = ['modeller/merkez'];

const bulunan = TASLAK_KLASORLERI.filter((k) => existsSync(join(DIST, k))).map((k) => `dist/${k}: taslak modelleri`);
for (const yol of dosyalar(DIST)) {
  const ic = readFileSync(yol, 'utf8');
  const ad = yol.slice(KOK.length + 1);
  for (const a of ARANANLAR) if (ic.includes(a)) bulunan.push(`${ad}: ${a}`);
  if (TASLAK_PARCA.test(ad.split(/[\\/]/).pop())) bulunan.push(`${ad}: taslak ekran`);
  if (ad.endsWith('.js')) for (const a of TASLAK_YAZILARI) if (ic.includes(a)) bulunan.push(`${ad}: ${a} (taslak ekran)`);
}
if (bulunan.length) {
  console.error('deneme-denetimi: mağaza paketinde deneme girişi, deneme yazısı ya da taslak ekran kalmış:\n  ' + bulunan.join('\n  '));
  process.exit(1);
}
console.log('Mağaza paketinde deneme girişi, deneme yazısı ve taslak ekran yok');
