import tr from '../metinler/tr.json' with { type: 'json' };
import type { MetinAnahtari } from '../metinler';

// HUKUKİ TASLAK SAYFALAR (çıkışa hazırlık, 8 Aralık 2026): gizlilik politikası, kullanım koşulları, KVKK aydınlatma
// metni; lisanslar ve emeği geçenler. Tek kaynak src/metinler/tr.json ve en.json: bölüm n'in başlığı
// hukuk.<sayfa>.<n>.b, yazısı hukuk.<sayfa>.<n>.m; lisans satırları lisans.<n>.b / lisans.<n>.m. Bölüm eklemek için
// yalnız iki dosyaya yeni anahtar girer. İçerik oyunun gerçekten yaptığından (docs/cikis-hazirlik.json → veriler);
// veri sorumlusu H. Kemal Gündoğdu (Kems Company) · contact@kems.company (Kemal, 14 Aralık 2026); destek e-postası Kems Company'nin kurumsal adresi (10 Aralık 2026). Hepsi "TASLAK · hukuki kontrol bekliyor".
// 14 Aralık 2026: gizlilik ve KVKK metinlerine mağaza sürümünün ödüllü reklamı (AdMob, Avrupa'da onay formu, 13 yaş ve üstü)
// eklendi (DK Lite #109'daki metin; para modeli belge 6.3); web sürümünde reklam yok.
// Oyun içinde Hakkında sayfası (src/menu/Hakkinda.tsx), web'de public/gizlilik.html, kosullar.html, kvkk.html aynı
// yazıları gösterir (scripts/hukuki-sayfalar.mjs üretir; npm run build eskiyse durur).

export type HukukiSayfa = 'gizlilik' | 'kosullar' | 'kvkk';
export const HUKUKI_SAYFALAR: readonly HukukiSayfa[] = ['gizlilik', 'kosullar', 'kvkk'];

type Satir = { b: MetinAnahtari; m: MetinAnahtari };

// Önek ile başlayan numaralı satırlar (1, 2, 3 … boşluksuz), sırasıyla
function numarali(onek: string): Satir[] {
  const satirlar: Satir[] = [];
  for (let n = 1; `${onek}${n}.b` in tr; n++) satirlar.push({ b: `${onek}${n}.b` as MetinAnahtari, m: `${onek}${n}.m` as MetinAnahtari });
  return satirlar;
}

export const sayfaBasligi = (s: HukukiSayfa) => `hukuk.${s}.baslik` as MetinAnahtari;
export const bolumler = (s: HukukiSayfa): Satir[] => numarali(`hukuk.${s}.`);
// Lisanslar ve emeği geçenler (docs/lisanslar.md'den; yeni kaynak eklenince buraya da satır girer)
export const LISANSLAR: Satir[] = numarali('lisans.');

// Herkese açık adres (GitHub Pages; ana dala birleşince yayına çıkar)
export const webAdresi = (s: HukukiSayfa) => `${import.meta.env.BASE_URL}${s}.html`;
