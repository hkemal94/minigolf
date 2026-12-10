// Pul görsellerinin kaydı. Anahtar turun pul serisine göre (Kemal, 5 Aralık 2026 akşam: "Her tur kendi pullarını versin"):
// "<tur>-1", "<tur>-2", "<tur>-3" serinin üç pulu, "<tur>-buyuk" serinin büyük 4. pulu (<tur>: src/oyun/turlar.ts'teki kimlik).
// Değer görselin yolu (public/ altından) ya da null. Kayıtta olmayan ya da null olan pul yer tutucu çerçeveyle çizilir (Pul.tsx).
//
// Her pul ayrı tasarlanır (Kemal, 15 Kasım 2026). Görsel pulun tamamıdır: dişli kenar içinde, dışı saydam webp;
// oran Pul.tsx'teki çerçeveninki (küçük 50:60, büyük 66:80). Kaynağı ve lisansı docs/lisanslar.md'de.
//
// TASLAK (5 Aralık 2026): Stadyum Turu'nun dört pulu Kems Ajans İllüstratör'ünün yapay zekâ taslağıdır (Cloudflare Workers AI).
// Takvimli düzende Ocak, Şubat, Mart 2027 ve 1. çeyreğin büyük pulu olarak geldiler (Kems Ajans kkm/pullar.json → minigolf
// "2027-01", "2027-02", "2027-03", "2027-Q1"; durum "taslak"); şimdi aynı sırayla Stadyum serisinin 1., 2., 3. ve büyük pulu.
// Kemal henüz onaylamadı. Beğenilmeyen pulun satırı silinirse o pul yer tutucu çerçeveye döner.
// Deniz Feneri ve Fener Burnu (9 Aralık 2026): 1. ve 2. pul Kemal'in 8 Aralık'ta Fener Turu'na bağladığı, onayladığı İllüstratör
// taslakları (Kems Ajans kkm/pullar.json → minigolf "fener-1", "fener-2"; eski aday anahtarları "2027-11", "2027-04").
// 3. pul ve büyük pul (10 Aralık 2026): Kemal'in onayladığı Antigravity taslakları (Kems Ajans gece-turu-gorseller dalı
// gorseller/2026-12-10/antigravity-pul-mg-fener-3-fener-yamaci.jpg, antigravity-pul-mg-fener-buyuk-fener-burnu.jpg). Seri tamam.
export const PUL_GORSELLERI: Record<string, string | null> = {
  'stadyum-1': 'pullar/stadyum-1.webp',
  'stadyum-2': 'pullar/stadyum-2.webp',
  'stadyum-3': 'pullar/stadyum-3.webp',
  'stadyum-buyuk': 'pullar/stadyum-buyuk.webp',
  'fener-1': 'pullar/fener-1.webp',
  'fener-2': 'pullar/fener-2.webp',
  'fener-3': 'pullar/fener-3.webp',
  'fener-buyuk': 'pullar/fener-buyuk.webp',
};

export const pulGorseli = (anahtar: string): string | null => PUL_GORSELLERI[anahtar] ?? null;

// Pul serisi olan turlar, ekrandaki sırasıyla (src/oyun/turlar.ts'teki kimlikler). Yeni bir turun yeri kararlaşınca serisi buraya
// eklenir; delikleri hazır olmayan turun serisi kilitli görünür.
export const PUL_TURLARI = ['stadyum', 'fener'] as const;
