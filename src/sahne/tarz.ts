// ORTAK TARZ · Zeytinyağı fabrikasının deneme deliğiyle Fener turunun paylaştığı görünüş dili (14 Aralık 2026).
// Kemal (14 Aralık 2026, Zeytinyağı cilasını görünce): "Bu tarzın aynısını Fener delikleri için de istiyorum; ışığıyla,
// renkleriyle, tarzıyla." Renkler Zeytinyağı cilasında (#87) seçilenler; burada tek yerde durur, iki tur da buradan okur.
//
// Saf veri: three ve React yok (kroki betikleri Node'da okur). Bütün değerler DENEME (göz kararı, ölçülmedi).
// Dil: sıvalı ve badanalı krem duvar, dipte taş etek, üstte düz taş harpusta; kiremit çatı; golf yeşili doğrama; mat yüzeyler;
// ince kiremit pist kenarı; Stadyum'un gün ışığı (src/oyun/ayarlar.ts → GORUNUS). Sağlam ve bakımlı: kırık, yıkık, kirli yok.

export const TARZ = {
  siva: '#EFE7D6', // badanalı sıva (marka kreminden bir ton koyu)
  tasEtek: '#C9BCA2', // duvar dibindeki taş etek, üstteki taş harpusta, kesme taş
  cati: '#C25B3C', // kiremit çatı
  dograma: '#16432A', // kapı, pencere, kepenk (paletin golf yeşili)
  cam: '#2F3A44',
  koyu: '#4A4238', // aralık, delik içi gibi koyu yerler
  avlu: '#D9C9A8', // avlu taş döşemesi
  cim: '#6E9E4C', // pistin yeşili (çim)
  tasDoseme: '#B5A891', // pistin içindeki taş döşeme şeridi
  toprak: '#C9B386', // yapıların dışındaki kuru toprak
  zeytin: '#7D8758', // zeytin tacı
  govde: '#5E4A34', // ağaç gövdesi
  tahta: '#8A6A48', // tahta (kesim, köprü, kasa)
  kenar: '#F26B6F', // pist kenarı (marka kiremidi)
  gokUfuk: '#F3EFE8', // gök: ufukta krem
  gokTepe: '#AFC8D8', // gök: tepede açık mavi
} as const;

// Yüzeylerin pürüzü: hepsi mat (parlama yok). Dokulu yüzeyler 0,95; boyalı tahta 0,7; kiremit kenar 0,6.
export const PURUZ = { mat: 0.95, toprak: 1, boyali: 0.7, kenar: 0.6 } as const;

// Duvarın taş eteği ve harpustası (m).
export const ETEK = 0.45;
export const HARPUSTA = { boy: 0.1, tasma: 0.05 } as const;
