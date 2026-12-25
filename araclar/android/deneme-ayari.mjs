// Emülatör denemesinin bu oyuna özel ayarı. Başka oyuna taşırken yalnız bu dosya ve oyunun akışı (oyun-akisi.mjs) değişir.
export default {
  uygulama: 'company.kems.minigolfclub',
  etkinlik: '.MainActivity',
  // Ana ekran gerçekten çizildi mi: ekranda bunların hepsi yazmalı (oyun ilk açılışta Türkçe).
  girisYazilari: ['Delik seç', 'Turlar', 'Ayarlar'],
  // Paketin içinde kurucusuyla durması gereken, uygulamanın kendi sınıfları (öbürlerini aab-denetimi kendisi bulur).
  siniflar: ['company.kems.minigolfclub.MainActivity'],
  enAzSinif: 3, // ekran, App eklentisi, androidx sağlayıcısı; daha azsa denetim boşa çalışıyor demektir
  // Oyuncunun kaydına bağlı olmayan, bütün Android sürümlerinde aynı çizilmesi gereken ekranlar (goruntu-karsilastir.mjs).
  ayniEkranlar: ['1-ilk-acilis', '2-ikinci-acilis', '3-ucak-modu'],
  akis: './oyun-akisi.mjs',
  // Bu pakette reklam ve satın alma yok. Reklam eklenince ilk iki satır kalkar, ödül akışı eklenir.
  yasak: {
    'reklam kodu': /com[./]google[./]android[./]gms[./]ads|com\.google\.android\.gms\.permission|capacitor-community\/admob|AdMob|googlesyndication|doubleclick\.net/,
    'reklam kimliği izni': /permission\.(AD_ID|ACCESS_ADSERVICES_\w+)/,
    'satın alma': /com[./]android[./]vending[./]BILLING|com[./]android[./]billingclient/,
  },
};
