// Mağaza derlemesinde gizli deneme girişi kalmış mı (DK Lite'taki yöntem, docs/deneme-girisi.md; Kemal, 13 Aralık 2026:
// iki aşamalı giriş). `npm run build:magaza` derledikten sonra çalışır: dist/ içindeki dosyalarda deneme kodu, kod alanı
// ya da Sürüm satırının açılan kutusu kalmışsa hata verir ve derleme başarısız sayılır.
import { readFileSync, readdirSync, statSync } from 'node:fs';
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

const bulunan = [];
for (const yol of dosyalar(DIST)) {
  const ic = readFileSync(yol, 'utf8');
  for (const a of ARANANLAR) if (ic.includes(a)) bulunan.push(`${yol.slice(KOK.length + 1)}: ${a}`);
}
if (bulunan.length) {
  console.error('deneme-denetimi: mağaza paketinde deneme girişi ya da deneme yazısı kalmış:\n  ' + bulunan.join('\n  '));
  process.exit(1);
}
console.log('Mağaza paketinde deneme girişi ve deneme yazısı yok');
