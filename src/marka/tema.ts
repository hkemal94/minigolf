// RENK JETONLARI · tek yer (Düzada Minigolf Club marka kiti, 1 Aralık 2026; docs/marka/sayfalar/03-renk-paletleri.png).
// Arayüzdeki bütün renkler buradan gelir: CSS değişkenleri (--lacivert, --krem …) açılışta bu dosyadan yazılır
// (temayiUygula, src/main.tsx), 3B sahnenin arayüz renkleri de buradan (src/sahne/renkler.ts).
// Renk değiştirmek için yalnız bu dosya değişir.

// Palet (Kemal onayladı, 30 Kasım / 1 Aralık): lacivert, krem, golf yeşili, kiremit (az).
export const PALET = {
  lacivert: '#0E1C4F',
  krem: '#F3EFE8',
  golfYesili: '#16432A',
  kiremit: '#F26B6F',
} as const;

// Aynı renklerin ışık farkı (yeni renk değil; önceden de vardı).
export const TONLAR = {
  lacivertAcik: '#2C3C72',
  kremKoyu: '#E2DACB',
  kagit: '#FAF8F5',
} as const;

// Logonun rengi (Kemal, 1 Aralık: şimdilik tek renk). Açık zeminde lacivert, koyu zeminde krem.
// Renk sürümleri gelince yalnız burası değişir.
export const LOGO_RENGI = {
  acikZemin: PALET.lacivert,
  koyuZemin: PALET.krem,
} as const;

// CSS değişkenleri: ad → değer. Stil dosyaları yalnız bu adları kullanır.
export const CSS_JETONLARI: Record<string, string> = {
  '--lacivert': PALET.lacivert,
  '--krem': PALET.krem,
  '--yesil': PALET.golfYesili,
  '--kiremit': PALET.kiremit,
  '--lacivert-acik': TONLAR.lacivertAcik,
  '--krem-koyu': TONLAR.kremKoyu,
  '--kagit': TONLAR.kagit,
  '--logo': LOGO_RENGI.acikZemin,
  '--logo-koyu': LOGO_RENGI.koyuZemin,
};

export function temayiUygula(kok: HTMLElement = document.documentElement): void {
  for (const [ad, deger] of Object.entries(CSS_JETONLARI)) kok.style.setProperty(ad, deger);
}
