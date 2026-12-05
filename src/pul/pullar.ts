// Pul görsellerinin kaydı (kart oyunundaki src/pul/pullar.ts ile aynı biçim). Anahtar oyundan bağımsız:
// "YYYY-AA" aylık pul, "YYYY-Q1".."YYYY-Q4" çeyreğin büyük pulu. Değer görselin yolu (public/ altından) ya da
// null. Kayıtta olmayan ya da null olan pul yer tutucu çerçeveyle çizilir (Pul.tsx).
//
// Her pul ayrı tasarlanır (Kemal, 15 Kasım 2026). Görsel pulun tamamıdır: dişli kenar içinde, dışı saydam webp;
// oran Pul.tsx'teki çerçeveninki (aylık 50:60, büyük 66:80). Kaynağı ve lisansı docs/lisanslar.md'de.
//
// TASLAK (5 Aralık 2026): aşağıdaki dört pul Kems Ajans İllüstratör'ünün yapay zekâ taslağıdır (Cloudflare Workers AI;
// Kems Ajans kkm/pullar.json → minigolf, durum "taslak"). Kemal henüz onaylamadı. Kemal bir pulu beğenmezse
// yalnız buradaki satırı silmek yeter: o pul yer tutucu çerçeveye döner. Yalnız Stadyum Turu'nun ayları (2027 Ocak, Şubat,
// Mart) ve çeyreğin büyük pulu girdi; öbür ayların turu yok, pulları da girmedi.
export const PUL_GORSELLERI: Record<string, string | null> = {
  '2027-01': 'pullar/2027-01.webp',
  '2027-02': 'pullar/2027-02.webp',
  '2027-03': 'pullar/2027-03.webp',
  '2027-Q1': 'pullar/2027-Q1.webp',
};

export const pulGorseli = (anahtar: string): string | null => PUL_GORSELLERI[anahtar] ?? null;

// Koleksiyonun ilk ayı (Kems Ajans kkm/pullar.json → minigolf "baslangic"; Kemal, 5 Aralık 2026: Ocak 2027).
// Bu aydan önce Pullar ekranı "Ocak 2027'de başlıyor" der, bütün pullar soluk ve kilitli durur.
export const PUL_BASLANGIC = '2027-01';
