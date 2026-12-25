// YER TUTUCU DENETİMİ (Kemal, 1 Aralık 2026: ekrana "[YER TUTUCU: …]" ve "[Kemal]" yazıları çıkıyordu).
// Derlemeden önce ekranda görünen yazı dosyalarını tarar; "[YER TUTUCU", "[PLACEHOLDER", "[Kemal]" ("[Kemal: …]" dahil) bulursa
// açık bir UYARI yazar. Derlemeyi durdurmaz (her zaman 0 ile biter). Ad ve kurgu ekranda gizlenir, adayları Kemal'e sorulur.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Taranan dosyalar: ekrandaki yazıların tek kaynağı ve sayfa başlığı.
const KLASORLER = ['src/metinler'];
const TEK_DOSYALAR = ['index.html'];
const KALIP = /\[(YER TUTUCU|PLACEHOLDER)|\[(ad: ?)?Kemal\b[^\]]*\]/i;

const dosyalar = [];
for (const k of KLASORLER) {
  if (!existsSync(k)) continue;
  for (const ad of readdirSync(k)) if (ad.endsWith('.json')) dosyalar.push(join(k, ad));
}
for (const d of TEK_DOSYALAR) if (existsSync(d)) dosyalar.push(d);

const bulunan = [];
for (const d of dosyalar) {
  readFileSync(d, 'utf8')
    .split('\n')
    .forEach((satir, i) => {
      if (KALIP.test(satir)) bulunan.push(`  ${d}:${i + 1}  ${satir.trim()}`);
    });
}

if (bulunan.length) {
  console.warn(`\nUYARI: ekranda görünen yazılarda ${bulunan.length} yer tutucu var (derleme sürüyor):`);
  console.warn(bulunan.join('\n'));
  console.warn('Düz metni yaz; ad ve kurgu ise ekranda gizle, adaylarını Kemal\'e sor.\n');
} else {
  console.log('Yer tutucu denetimi: ekrandaki yazılarda yer tutucu yok.');
}
process.exit(0);
