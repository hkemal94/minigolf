// Renkler tek yerden: src/marka/tema.ts (Düzada Minigolf Club marka kiti, 1 Aralık 2026). Bu dosya yalnız 3B sahnenin
// ve halka renginin kullandığı adları verir; değerleri jeton dosyasından okur. Sahnenin görünüşü değişmedi.
// Sahanın gerçek renkleri (çim, taş, ahşap) dokulardan gelir.
import { PALET, TONLAR } from '../marka/tema';

export const renk = {
  lacivert: PALET.lacivert,
  lacivertAcik: TONLAR.lacivertAcik,
  krem: PALET.krem,
  kremKoyu: TONLAR.kremKoyu,
  kiremit: PALET.kiremit,
  golfYesili: PALET.golfYesili,
} as const;
