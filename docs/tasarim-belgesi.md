# Minigolf · Tasarım belgesi

> **TASLAK.** Bu belge oyunun tek kaynağıdır. "Karar (Kemal, tarih)" yazanlar Kemal'in verdiği
> kararlardır; "Öneri" yazan her şey seçenektir, Kemal onaylamadı. Karar değişirse önce bu belge,
> sonra kod değişir. Ad, slogan, kurgu metni yok.

**Proje:** Minigolf (Kems Company). Çalışma adı: depo "minigolf"; KKM'deki başlık da
"Düzada Minigolf Club" (künyedeki Ad alanı). **Oyunun adı: Düzada Minigolf Club** (karar: Kemal,
29 Kasım 2026); depo adı "minigolf" çalışma adı olarak kalır. Logo ailesi ve marka kiti: `docs/marka/` (1 Aralık 2026); arayüzdeki
uygulaması 5.3.
**Depo:** `hkemal94/minigolf` · **Yol haritası:** `docs/yol-haritasi.md` · **Delik şeması:**
`docs/plan/stadyum-delik-plani.svg` (öneri; önizlemesi `docs/plan/plan-onizleme.png`, 4. bölümde).
**Ekran maketleri:** `docs/ekranlar/` (öneri; 11. bölüm).
**Yazan:** Oyun Tasarımcısı (Kems Ajans). Fikir belgesi 15 Kasım 2026; bu sürüm 16 Kasım 2026.
Onay Kemal'in.

**Okuma kuralı:** "[Kemal]" Kemal'in dolduracağı boş alandır. Delik ölçüsü, vuruş sınırı, süre, hız,
fiyat, reklam sıklığı gibi sayılar yazılmaz ("veri yok"). Denemek için konan onaysız değer "DENEME"
diye işaretlenir; bulunduğu yer web denemesidir, onaylayan Kemal'dir.

**Kaynaklar:** Kems Ajans `oneriler/minigolf-fikir-belgesi-15-11-2026.md` (Kemal'in 15 ve 16 Kasım
cevapları işli), Kemal'in 16 Kasım Stadyum soru turu cevapları ve plan üzerine verdiği 8 cevap (16 Kasım, kesin). Düzada bilgisi yalnız KKM'deki
`docs/03-duzada-kunyesi.md`'den. Stat kompleksinin yerleşimi Kemal'in beğendiği 3B Dirlik Stadı
modelinden (Kems Ajans `assetler/3b/binalar/dirlik-stadi.glb`, önizleme `dirlik-stadi-onizleme.jpg`).

**İlham:**
- 3B modelin önizlemesinden: bütün yerleşim alındı (saha, iki tribün, taş duvar, duvar içi toprak
  yol, ışık direkleri, kulüp binası, bayrak direği). Deliklerin yeri buna göre.
- Vikideki suluboya çizimden (KKM `public/viki/cizim-dirlik-stadi.jpg`): statın zeytinlik içinde,
  yukarıda durduğu ve denizin yalnız ufukta göründüğü hava alındı. Çizimde iki tribün aynı kenarda;
  plan 3B modele göre yapıldı, çizime göre değil.
- `assetler/ilham/stadyum/stadyum-01.jpg`'den: sahayı saran toprak yol ve sahanın kenarındaki alçak
  taş yapı fikri alındı (tribün altındaki soyunma odası fikri buradan; yeri Kemal'in 16 Kasım kararı). Görseldeki plaj ve birahane bu
  turda yok.
- Pinterest ve Behance'e bakılmadı. Bu belge oynanış ve yerleşim belgesi; görsel dil İllüstratör'ün işi (5. bölüm).

## Kararların geçmişi

En yeni üstte.

- **22 Aralık (Kemal): kırmızı sınırlı bütün köşeler yumuşak geçişli olur, bütün turlarda.** "Tüm deliklerdeki standların köşeleri eğer kırmızılı sınırsa
  yumuşak geçişli olsun." Motor değişse de her şey net hazır olsun diye. Fener'in 14 deliği yapıldı (`ajans/fener-yumusak-kose`; 3.4), ardından
  Stadyum (`ajans/stadyum-yumusak-kose`; köşesi olan 14 delik, 4.4). Pist verisinin ekrandan bağımsız dosyası da hazır
  (`ajans/pist-verisi`; 6.1).

- **22 Aralık (Kemal; öneri, `ajans/zeytinyagi-yumusak-kose`): yumuşak köşe öbür turlara da gelir, tur tur.** Imperial için "Güzel görünüyor"; ajansın
  önerdiği (a): önce Zeytinyağı, sonra Fener, sonra Stadyum. Zeytinyağı 1'in iki iç köşesi yaylı, kenarı yuvarlak (3, 6 ve 10 zaten öyleydi); 5.2.

- **22 Aralık (Kemal; öneri, `ajans/imperial-yumusak-kose`): köşeler yumuşak.** "Stand köşeleri yumuşak olsun, köşeli halleri içime sinmedi."
  Stand: kurulan pist. Imperial'in yedi deneme deliğinde pist köşeleri yaylı, kenar yuvarlak, pist zeminden biraz yüksek; sonraki
  Imperial delikleri de böyle gelir (kural 5.2'de). Öbür turlar değişmedi; soru 7. bölümde.

- **22 Aralık (Kemal; öneri, `ajans/imperial-13-15`): içerideki çatısız maket görünüşü kalır.** 14 için: "Çok güzel görünüyor", "Yap". Restoran (13)
  ve bankoların önü (15) aynı görünüşle yapıldı; 3.7'nin sonu.

- **22 Aralık (Kemal; öneri, `ajans/imperial-14`): Imperial 17 beğenildi, sırada 14.** Kemal 17'nin taslağı için: "Çok güzel görünüyor."
  Önerilen sıradaki delik (14, lobby bar) yapıldı; 3.7'nin sonu.

- **22 Aralık (öneri, `ajans/zeytinyagi-3-6-10`): Zeytinyağı'nın 3, 6 ve 10. deliği oynanabilir taslak.** 10'un arkasında yükleme yeri, yağ
  depoları ve kamyonet durur (Kemal, 22 Aralık: olur); pistlerin köşeleri yayla döner (Kemal, 22 Aralık: köşeler yumuşak). 3.6'nın sonu.

- **22 Aralık (Kemal; öneri, `ajans/zeytin-imperial-kararlari`): Zeytinyağı ve Imperial turlarının planı.** *Zeytinyağı (3.6):* "İçeri de
  girilsin içeride de bu stand gibi konan deliklerden olsun ekstradan": üç iç delik (yıkama; ezme ve sıkma; dolum) ve 18'lik turun dışında,
  fabrikanın içinde sergi standı gibi küçük ek delikler (sayısı [Kemal]); yağ depoları, yükleme yeri ve kamyonet olur (yalnız oyunda); 17'de
  kasa arabası, 18'de dönen ezme taşı. *Imperial (3.7):* ilk deneme deliği 17; iç delikler restoran, lobby bar, bankoların önü; avluda çeşme
  ve demir kapı (yalnız oyunda). *Stadyum:* geride kalan koyu direkler, keskin kenar uçları ve model renkleri Fener'in tarzına gelir; zemin,
  çim ve delik düzeni değişmez (ayrı iş, `docs/plan/stadyum-tarz-denetimi-22-12.md`). Bu adımda kodda değişen yok.

- **22 Aralık (Kemal; öneri, `ajans/toplu-22-aralik`): iki karar.** (1) **Taraftar birahanesi sonraki bir tur** olur; dördüncü turun yerine
  geçmez, dördüncü tur The Imperial Kemskoy kalır. (2) **Google Play'e çıkış sırası: DK Lite → Cards Club → Minigolf** (Kemal yeniden
  onayladı). Kodda değişen yok.

- **16 Aralık (Kemal; Ajan Kolu iletti; öneri, `ajans/kemal-16-aralik-kararlari`): iki karar.**
  1. **Stadyum'da yumuşak görünüm kalıcı.** 9 Aralık'taki görünüm denemesinin (`?gorunum=yeni`, 3.4 sonu "Görünüm denemesi") Stadyum'daki
     kısmı, yani yumuşak gölge kenarı ve eğik bakışta net doku, adres olmadan her açılışta gelir (Fener'in zemini 9 Aralık'ta nasıl kalıcı
     olduysa: adres kalktı). Değerler tek yerde (`src/oyun/gorunumDenemesi.ts` → `STADYUM_YUMUSAK`; DENEME). Fener, Zeytinyağı ve Merkez
     önizlemesi değişmedi; onlarda yumuşak görünüm yine yalnız `?gorunum=yeni` ile. Stadyum'un delikleri, zemini, fiziği, renkleri aynı.
  2. **Dördüncü tur: The Imperial Kemskoy** (Imperial 1; belki sonra 2. ve 3. Imperial turu). Alternatif fikir: taraftar birahanesi (22 Aralık: sonraki bir tur).
     Zemin: 3.2'deki yüzey tablosu gibi (taş hızlı). İç mekân: 2–3 delik, üstten açık maket (çatı ve kesit yok). Merkez dördüncü tur olarak
     seçilmedi; 9 Aralık'taki Merkez soruları (7. bölüm, "Merkez turu planından") geçersiz. Tur ve delik adları [Kemal]; turun delik sayısı,
     ölçü, par yazılmadı (veri yok). Otelin planı The Imperial Kemskoy deposundan ve künyeden (otel 1954 yapımı); plan dışı yer uydurulmaz
     (3.1). Sıradaki iş: Imperial turunun planı (Oyun Tasarımcısı). Kodda değişen yok.

- **14 Aralık (gizlilik ve KVKK metinlerinde ödüllü reklam; Kems'in işi, DK Lite #109'daki metin; öneri `ajans/reklam-hukuki`):**
  oyundaki ve herkese açık gizlilik ve KVKK metinleri (TR, EN) web ve mağaza sürümünü birlikte anlatır: web'de reklam yok; mağaza
  sürümünde yalnız isteğe bağlı ödüllü reklam (AdMob; karşılığı 6.3'teki üçü), Avrupa'da Google'ın onay formu, 13 yaş ve üstü.
  Satın alma yok (6.3). Veri sorumlusu değişmedi. Metinler "TASLAK · hukuki kontrol bekliyor"; hukuki sebep, Türkiye'de onay ve yurt
  dışı aktarım dayanağı köşeli parantezle açık. Kullanım koşulları değişmedi. Oyunda reklam kodu yok.

- **13 Aralık (Kemal; öneri, `ajans/deneme-kodu-iki-asama`): gizli deneme girişi iki aşamalı.** "7 kere falan basmak istemiyorum.
  Bulması 2 aşamalı olsun: ayarlardan bir yere girelim, onun içinde bir butona basınca şifre alanı gelsin, orada da basit bir şifre
  olsun." DK Lite'taki yöntemle (orada birleşti, DK Lite #108). **Akış:** Ayarlar → Hakkında → **Sürüm** satırı (yanında ok; aynı sayfada
  açılır, ikinci alt seviye yok, 5.5) → **Deneme kodu** düğmesi → kod alanı ve **Aç**. Doğru kodda alan kapanır, "Deneme modu açık · Kapat"
  satırı görünür (telefonda hatırlanır). **Yanlış kodda alan sessizce kapanır**, düğme geri gelir; "Kod yanlış." yazısı ve kod penceresi
  kalktı. Büyük-küçük harf önemsiz. 5 Aralık'taki 7 dokunuş kalktı; deneme modunda açılanlar aynı (turların yıldız kilidi). **Kod:**
  `komuta`, DK Lite'ta Kemal'in 13 Aralık'ta seçtiği kod (anahtar dört oyunda aynı, 5 Aralık); Minigolf için Kemal başka kod seçerse
  yalnız `src/oyun/ayarlar.ts` → `DENEME_KODU` değişir (DENEME). **Gerçek bir kilit değil:** kod kaynakta ve web sürümünün dosyalarında
  okunabilir; yalnız yanlışlıkla açılmasın diye. **Mağaza derlemesinde giriş yok** (DK Lite'taki gibi; "mağaza sürümünden önce kalkar"ın
  yolu): `npm run build:magaza` (`.env.magaza`: `VITE_DENEME_GIRISI=kapali`) Sürüm satırını düz yazı yapar, telefonda kayıtlı deneme modunu
  açmaz, kodu ve girişi pakete koymaz; `araclar/deneme-denetimi.mjs` derlemenin sonunda denetler. Web deneme sürümü (`npm run build`)
  girişi taşır. Ayrıntı `docs/deneme-girisi.md`.
- **10 Aralık (Kemal; öneri, `ajans/duzada-yazim`):** tescil yerine önceki kullanım kanıtı için **tek tip yazım "Düzada"** (ü, D büyük;
  İngilizcede de). İmza satırı Kemal'in metni, harfiyen: TR "Düzada, bir Kems Company markasıdır." / EN "Düzada is a Kems Company brand."
  (`marka.imza`). Yalnız Düzada adının geçtiği yerde konur: Hakkında (logo "Düzada Minigolf Club"), herkese açık hukuki sayfalar
  (başlıkta oyunun adı), mağaza açıklaması yazılınca sonunda. Oyun içi kanon metinleri (delik, tur) ve dosya adları değişmez.
- **10 Aralık (Kemal, Onay bekleyenler'den; "Zemin tablosundan" üç soru; öneri, `ajans/sert-zemin-eski`):** sert zeminler (beton, karo,
  taş, kaya) **eskisi gibi**: yavaşlama 0,65 → **0,4 m/s²** (9 Aralık öncesi; DENEME). Top bu zeminlerde aynı vuruşla çimin ≈ 1,6 katı
  gider. Fener'in %10'luk toprak yokuşları (3, 8, 17) **böyle kalsın**; iki toprak (Stadyum çim kadar, Fener 1,0) **ayrı kalsın**. Çim,
  saha toprağı, patika toprağı, kum, kuru ot, tahta (Fener 7'nin köprüsü, çim kadar) değişmedi; tablo yine tek yerde (`src/oyun/zeminler.ts`).
- **9 Aralık, dördüncü (Kemal oynadı: "top sürtünmesi her bölümde aynı değil; bazı delikler sanki buz üstünde"; öneri,
  `ajans/surtunme-tablosu`):** her delikte her zeminin yavaşlaması fizikle ölçüldü (`plan/surtunme-olcumu-09-12.md`). Kaygan olanlar sert
  zeminler: beton, karo, kaya, taş 0,4 m/s² (çim 0,65; top aynı vuruşla çimin 1,6 katı gidiyordu): Stadyum 6, 7, 8, 12–16; Fener 6, 7,
  14–16, 18. **Bütün zeminler tek tabloda** (`src/oyun/zeminler.ts`); iki turun delikleri yalnız oradan okur. Sert zeminler çim kadar
  (0,65; DENEME); çim, saha toprağı (çimle aynı, Kemal 6 Aralık), patika toprağı (1,0, Kemal 9 Aralık), kum, kuru ot aynı. Delikler
  değişmedi; bot her deliği önce ve sonra par içinde bitirdi. Sorular 7. bölümde ("Zemin tablosundan").
- **9 Aralık, üçüncü (Kemal, Onay bekleyenler'den; 29 soru, "hepsi şimdi"): ayarlar, erişilebilirlik, vuruş sınırı.** Oyunda
  (öneri, `ajans/ayarlar-ve-erisilebilirlik`; 5.8): ses seviyesi ilk açılışta **orta** (50), ortam sesi **daha kısık** (%20, DENEME);
  nişan oku sekmeyi **yalnız kolay modda** gösterir; tribünde **tam güçte top koltukların üstünden aşar** (eşik DENEME); **ayrı duraklat
  ekranı**; **genel renk körlüğü modu**; **delik başına vuruş sınırı** (değeri DENEME 10). Belgede: delik ağzındaki sekme düzeltmesi
  **yalnız yeni turlarda** (Stadyum ve Fener'e dokunulmaz; 2. bölüm); Fener'in toprağı yeni hızıyla kalır; sonraki turların zorluğu
  **testere**; İngilizce adlar kalır; hukuki metinlere Play'den önce bir hukukçu bakar; veri sorumlusu ve emeği geçenler DK Lite'a
  verilecek cevapla aynı olur; tarayıcı yakınlaştırması kapalı kalır; Fener ve Stadyum'un açık soruları kapandı (7. bölüm).
- **8 Aralık (Kemal; soru turu, kesin): 3. tur Merkez.** Tur sırası **Merkez → Çiftlik → Liman** (3., 4., 5. tur). **Merkez turu
  ilkbahar sabahı** geçer; **pazarsız gün** (pazar tezgâhı yok). Uzakta görünebilecekler: jandarma karakolu, Dondurmacı Kızlar, cami,
  Çiftlik'in hayvanları (turun içinde değil, uzak manzara; künyeye göre Merkez'den görünenler). Plan ve kroki 3.5'te (öneri,
  `ajans/merkez-plani`, 9 Aralık); oyunda ve kodda değişen yok.
- **9 Aralık, ikinci (Kemal, Onay bekleyenler'den): ödüllü reklamın minigolfteki karşılığı: "Hepsi".** Üçü de: **delikte ikinci
  şans**, **cezasız geri al** (geri alın +1'i olmadan), **pul ilerlemesini ikiye katlama**. Hangisinin hangi ekranda, ne zaman
  çıkacağı ve sayılar (günde kaç kez, delikte kaç kez) DENEME / [Kemal]. 7. bölümdeki soru kapandı; 6.3'e işlendi. Oyunda ve kodda
  değişen yok (öneri, `ajans/kemal-9-aralik-kararlar`).
- **9 Aralık (Kemal; 8 Aralık soru turu, 9 Aralık'ta ödüllü reklam araştırmasını onayladı): para modeli.** Üç oyunda da (DK Lite,
  Cards Club, Minigolf) **ücretsiz + yalnız isteğe bağlı ödüllü reklam**. Zorunlu reklam yok ("birkaç delikte bir seyrek reklam"
  kalktı); reklamsız paket satışı yok. Ödüllü reklam yalnız oyuncu bir düğmeye basınca gelir; karşılığı oyuna uyanlar (ortak liste:
  ek ipucu ya da geri al, günlük ödülü ikiye katlama, bölümde ikinci şans; minigolfteki karşılığı [Kemal], 7). Reklam ağı **AdMob**;
  mağazada hedef yaş **13 ve üstü**; **web sürümünde ödül reklamsız verilir** (web yalnız deneme, reklam yok). Günlük sınır gibi
  sayılar DENEME / [Kemal]. Eski 15 Kasım kararı 6.3'te üstü çizili. Kaynak: Kems Ajans `mesai/oyun/odullu-reklam-arastirma-08-12.md`.
  Oyunda ve kodda değişen yok (öneri, `ajans/reklam-karari`).
- **8 Aralık (Kemal; istek, Ajan Kolu iletti): oyun ana ekranla açılır, Stadyum ve Fener aynı ekrandan seçilir, geri tuşu oyunu
  kapatmaz.** Uygulama 5.7 (öneri, `ajans/ana-ekran-turlar`). Fener turunun taslak oynanışı 3.4 "Adım 2'den sonra".
- **7 Aralık (Kemal; kesin): Fener Adım 2'nin üç sorusu** (3.4 "Adım 2"). (1) **16'da iniş kısalır:** top merdivenden ≈ 8 sn'de insin
  (seçenek (b); önce ≈ 10 sn). Merdiven 2 turdan **bir buçuk tura** indi: 60 basamak yerine 45, basamağın açısı aynı (12°), yüksekliği
  ≈ 0,25 → ≈ 0,33 m (DENEME). Oyunun fiziğiyle ortanca iniş 10,5 → 8,3 sn; delik hâlâ iki vuruşta girer. (2) **18'de ışığın hızı ve geçidin
  açık kaldığı süre böyle kalır** (ışığın bir turu 8 sn, geçit 2,4 sn açık). (3) **1'in kamerası böyle kalır** (başta deliğin ötesinden
  kapıya bakar). Öneri `ajans/fener-16-sekiz-sn`.
- **6 Aralık (Kemal; kesin): Fener finalinin biçimi ve turun saati; sonraki delikler** (3.4 kararlar 7 ve 8). (1) **Final (18) aday (a):**
  fenerin dönen ışığına bağlı geçit; ışık tepeyi süpürünce kayaların arasındaki geçit açılır, ışık geçince kapanır. Seçilmeyenler: kubbenin
  çevresinde dönen kol, kayan taş blok. (2) **Tur akşam geçer:** fenerin ışığı yanar, gök akşam. İş: "Fener turu: sonraki delikler"; 1, 16 ve 18
  oynanabilir taslak oldu (3.4 "Adım 2"; öneri `ajans/fener-delikler-2`).
- **6 Aralık (Kemal; telefon haftası): çim biraz yavaşladı; güç, çekme ve sekme tamam.** Kemal telefonda denedi: "çimde top çok
  gidiyor", biraz yavaşlasın. Çimdeki yavaşlama **0,55 → 0,65 m/s²** (DENEME): aynı vuruşla top çimde yaklaşık %15 daha kısa yuvarlanır
  (ölçüm %84,6). Yalnız çim; toprak, beton, karo, kum aynı. **Tamam (Kemal):** en güçlü vuruş 8,5 m/s, gücün dolduğu çekme 150 piksel,
  bordürden sekme 0,72 değişmez (değerler yine DENEME işaretli). **Mini kale (2. delik) telefonda henüz denenmedi.** Uygulama ve bot
  ölçümü: 6.4 "Çim yavaşladı"; öneri `ajans/cim-fener-kararlar`.
- **6 Aralık (Kemal; kesin): Fener turunda finalin hareketli engeli ve dönen merdiven** (3.4). (1) **18. delik (final, burnun tepesi)
  hareketli engelli olur**; biçimi **fenerin ışığına bağlı geçit**, tur **akşam** geçer (Kemal 6 Aralık: "Fırıldağın ışığı"). (2) **Fenerin içindeki merdiven deliği (16) dönen
  (helezon) merdiven.** Seçilmeyen: düz merdiven. Koda henüz bir şey eklenmedi; delikler yapılırken uygulanır.
- **5 Aralık gece (Kemal; kesin): 2. delikte sulama başlıkları kalktı, yerine mini kale ve top filesi.** Kemal: "2. delikteki
  sulamalar çok fevri, o bölümü beğenmedim. O kadar yakın sulama olmaz, başka bir şey düşün." Seçimi: **mini kale ve top filesi**.
  Üç sulama başlığı çıktı; deliğin kendisi bir antrenman mini kalesinin içinde (top iki direğin arasından girer; direkler ve üst
  direk engel, yan ve arka file topu yumuşakça tutar), pistin ortasında içi top dolu bir file yuvarlak engel. Ölçüler ve yerler
  DENEME; zorluk eski 2. delikle aynı düzeyde (par 3, bot ölçümü 6.4). 19 Kasım'daki "büyük saha tipi sulama başlığı, üç tane"
  kararı ve Rain Bird ölçüsü bununla kalktı. Uygulama: 4.8 ve 6.4 "Gece ayarları", öneri `ajans/minigolf-ayar-05-12`.
- **5 Aralık gece (Kemal; kesin): gece sorularının beş cevabı** (7. bölüm; öneri `ajans/minigolf-ayar-05-12`).
  (1) **Geri al: +1 ceza daha.** Geri alınan vuruş sayılı kalır, üstüne +1 ceza (geri al iki vuruşa mal olur; `KURAL.geriAlEk = 1`).
  Seçilmeyen: cezasız (yalnız geri alınan vuruş sayılır). (2) **Geri alınan delikte Tertemiz rozeti gelmez** (oyundaki gibi).
  (3) **9. delik kolaylaşsın**; ekip ayar önerir (uygulama 6.4: delik cepte biraz ileri ve kenara yaklaştı). (4) **Seri tamamlanınca
  turu yeniden bitirmek yalnız skor verir**; tur sonunda "Bu turun serisi tamam." (oyundaki gibi; başka ödül yok). (5) **Fener turunun
  İngilizce adı: Lighthouse and Fener Point.**
- **5 Aralık akşam (Kemal; kesin): pul takvimden ayrıldı, her tur kendi pullarını verir.** Kemal: "Bu tur işinin takvimle olması
  canımı sıktı, başka bir yol bulabiliriz" → "Her tur kendi pullarını versin". Her turun kendi pul serisi var: **3 pul + büyük 4. pul.**
  Turu baştan sona her bitirişte o turun sıradaki pulu gelir; 3. pulla birlikte büyük pul. **Hangi ayda oynandığı fark etmez.** "Ayın
  turu", ay–tur eşlemesi (Ocak–Mart Stadyum, Nisan–Haziran Fener) ve "Ocak 2027'de başlıyor" yazısı kalktı. Bu karar aynı gün sabahki
  pul kararının (1) ve (2). maddesini ve "Nisan, Mayıs, Haziran 2027'nin ayın turu yalnız Fener turu" kararını kaldırır. Stadyum Turu'nun
  serisi bugünkü taslak pul görselleri (eski Ocak, Şubat, Mart 2027 ve 1. çeyrek büyük pulu, aynı sırayla). Uygulama: 8. bölüm, öneri
  `ajans/pul-tur-serisi`.
- **5 Aralık akşam (Kemal; kesin): Fener turunun planına dört cevap** (Kems Ajans planı `minigolf-fener-turu-plani-05-12.md`).
  (1) **Fenerin içi: merdiven + fener odası + korkuluklu galeri**; 14–16. delikler içeride. (2) Takvim: yukarıdaki pul kararı. (3) **Tur
  fenerin kapısında başlar, burnun tepesinde biter.** (4) **3B temel: mevcut fener modeli + yeni burun arazisi modeli**; önce önizlemesi
  Kemal'e gösterilir. Ayrıntı 3.4. Oyunda Fener turunun deliği henüz yok.
- **5 Aralık (Kemal; kesin): 2. tur ve ikinci çeyreğin ayın turu.** (1) **2. turun yeri: Deniz Feneri ve Fener Burnu**
  (Liman Mahallesi; künyede fener 19. yüzyıl, Fener Burnu 118 m, ziyarete açık, içine çıkılır). Seçilmeyen adaylar: Merkez Meydanı ve
  çarşı, Liman ve mendirek (sonraki turlar havuzunda kalır). Turun adı [Kemal]. (2) **Nisan, Mayıs, Haziran 2027'nin ayın turu yalnız
  Fener turu.** Kilidi açmayan oyuncu (Stadyum Turu bitmemiş ya da 30 yıldız yok) o ayların pulunu sonradan alır (geçen ayın turu
  sonradan bitirilebilir kuralı, 9. bölüm). Seçilmeyenler: Stadyum'un da sayılması, Stadyum'un Haziran'a kadar sürmesi. Kaynak: Kems
  Ajans planı `minigolf-2-tur-ve-cila-05-12.md` ve Kemal'in cevapları. Oyunda henüz kod yok: Fener turunun delikleri yok, `AYIN_TURU`
  tablosu (`src/pul/kazanma.ts`) ve kilitli karttaki yer adı (`src/oyun/turlar.ts`) tur çizilince güncellenir (yol haritası). **(2) aynı akşam kalktı:**
  takvim yok, her tur kendi pullarını verir (yukarıda).
- **5 Aralık (Kemal; kesin): Stadyum Turu cilası, "hepsi".** Cila listesinin üç ana kalemi birlikte: kaldığı yerden devam ve geri
  al, hareketli engeller (15'ten başlayarak), zorluk ince ayarı (8. delik ve 19 Kasım yerleşimleri). Kemal: "son hâlinde bazı
  çıkaracağım şeyler olacak"; bu yüzden her yeni davranış ayar dosyasından (`src/oyun/ayarlar.ts` → `CILA`, `ZORLUK`) tek satırla
  kapatılır. Uygulama: 6.4 "Stadyum cilası", öneri `ajans/stadyum-cila`.
- **5 Aralık (Kemal; kesin): gizli deneme anahtarı** (telefon haftası: "deneme sürecinde bana tüm bölümler açık olsun, ben olduğumu
  anla"; dört oyunda aynı). Ayarlar'daki **Sürüm** satırına 7 kez art arda dokununca (dokunuşlar arası en çok 1,5 sn) küçük **Deneme
  kodu** penceresi açılır; doğru 4 haneli kodla o telefon "deneme" olur (telefonda hatırlanır), Ayarlar'da "Deneme modu açık · Kapat"
  satırı görünür. Deneme modunda turların yıldız kilidi (3.1) açık sayılır; delikleri henüz olmayan turlar yine oynanmaz, kartlarında
  "Deneme modu: delikleri henüz yok" yazar. Yıldız, tur sonucu, pul normal işler (kilit açmak ilerlemeyi doldurmaz). Kod tek yerde:
  `src/oyun/ayarlar.ts` → `DENEME_KODU` (DENEME). Mağaza sürümünden önce kalkar. Öneri `ajans/deneme-anahtari`.
  8 Aralık: Sürüm satırı ve anahtar Ayarlar → Hakkında'ya taşındı (5.5); davranış aynı.
  *13 Aralık'ta değişti: iki aşamalı giriş (Sürüm satırı → "Deneme kodu" düğmesi → kod alanı), kod `komuta`; yukarıda.*
- **5 Aralık (Kemal; kesin): dil seçimi.** "Minigolf'e dil seçimi ekle." Ayarlar'da **Türkçe / English** seçimi; seçim telefonda
  hatırlanır, ilk açılış Türkçe. Seçince bütün ekranlar o dile geçer. Uygulama: öneri `ajans/dil-secimi` (6.4'teki Ayarlar ekranı).
- **5 Aralık (Kemal; kesin): pul koleksiyonu.** (1) Pul, ayın turu baştan sona bitince o ayın pulu olarak gelir; geçen ayın
  turu sonradan da bitirilip pulu alınabilir. (2) Şimdilik tek tur Stadyum Turu: **Ocak, Şubat, Mart 2027**'nin üçünde de ayın
  turu o; çeyreğin büyük pulu üç ay tamamlanınca. (3) Ocak 2027'den önce (bugünkü web denemesinde) pul ekranı "Ocak 2027'de
  başlıyor" der, pullar soluk durur. Uygulama: 8. ve 9. bölüm, öneri `ajans/pul-koleksiyonu`. **(1)–(3) aynı akşam kalktı:** her tur kendi pullarını verir (yukarıda).
- **1 Aralık (Kemal, KKM; kesin): tur ve rozet adları, kilit kuralı.** (1) Stadyum turunun adı **Stadyum Turu** (ekranda "Tur 1"
  yerine). (2) Kilitli turlar **önceki tur bitince ve belli bir yıldız sayısına ulaşınca** açılır, ikisi birlikte; yıldız sayısı
  30 (Kemal, 1 Aralık; 3.1). (3) Kilitli kartta **yer adı** yazar, yalnız yeri kararlaşmış turda; öbürlerinde "Sonraki tur". (4) Rozet
  adları **Tek Vuruş, Par Altı, Tertemiz** (cezasız rozeti). İngilizceler öneri (7. bölüm). Uygulama: 6.4, öneri `ajans/tur-ve-rozet-adlari`.
- **1 Aralık (Kemal; kesin): PR #19'un 11 sorusu cevaplandı** (7. bölüm). Değişen: **13'te bankların altı açık** (top altından
  geçer, yalnız ayaklar engel; 9'daki gibi), **15'te kapı yarı açık** (hareketli kapı gelene kadar). Şimdiki hâliyle onaylanan: 12'de
  tünel tribünün ortasında, üstü açık; 16'da direkler böyle, engel kayan blok; 17 duvarın içinde, direğin önünde; 18'de delik orta
  noktanın kendisi; kapalı tribünün tamamında tek tek koltuk; hareketli engeller Kemal denedikten sonra tek tek (15, 16, 17, 18);
  par kuralı kalır (kolay 2, orta 3, zor 4). Eski 4.5 kalktı; geçerli tarif 4.8.
- **1 Aralık (Kemal; kesin): marka kiti arayüze uygulanır** ("Bunu oyuna uygulat bakalım"). Yalnız görünüm: oynanış, fizik,
  turlar, delikler, sıralama değişmez. Logo tek renk (açık zeminde lacivert, koyu zeminde krem), logoda bayrak yok; renk
  sürümü yok (Kemal, 1 Aralık: "tek renk yeterli"). Palet: lacivert `#0E1C4F`, krem `#F3EFE8`, golf yeşili `#16432A`, kiremit `#F26B6F` (az).
  **Yazı tipi: Poppins (Kemal, 1 Aralık)**: "Yazı tiplerini değiştirme, UI ve logo işine özen göster, Poppins ile devam
  edebiliriz." Kitteki el yazısı başlık yazı tipi eklenmez; logonun yazısı logonun kendisidir (SVG). Uygulama: 5.3 (öneri, PR).
- **29 Kasım (Kemal, PR #17'nin adım 3 soruları; kesin; işlendi 30 Kasım):** üçü de oyundaki hâliyle kalır.
  1. **11. delikte kum kalır** (seçenek a). Kumun yarıçapı (0,85) ve yavaşlatması (2,5 m/s²) DENEME kalır.
  2. **10. delikte çatının altı şimdiki gibi:** sundurmanın ve binanın çatısı bu delikte hep yarı saydam (seçenek b, makettekiyle
     aynı); engel şeffaflığı öbür eşyalarda aynen.
  3. **Sundurmanın direkleri 2,5 m** (seçenek a; modeldeki gibi). 19 Kasım'daki "2 m" bunun yerine geçer; model değişmez.
- **29 Kasım (Kemal; kesin): oyunun adı Düzada Minigolf Club** (Düzada ü ile, Minigolf bitişik). Ana ekranda ve
  maketteki yer tutucunun yerine bu ad yazar (iki dilde aynı); sayfa başlığı da. Depo adı "minigolf" kalır. Logo yok; arayüzün
  tarzı ve renkleri değişmedi (Kemal: önce ekranlar netleşecek).
- **29 Kasım (Kemal: "Ben sadece 3 delikte oynayabiliyorum ve bir menü yapısı yok"; kesin):**
  1. **Menü ve delikler birlikte** ("ikisi birlikte"): ana ekran gerçek ekran olur (maketteki gibi) ve yeni dille çizimi
     biten bütün delikler (1–9, 14) oynanır. Adım 3'te çizilen 10 ve 11 de aynı kuralla eklendi (öneri, PR #17).
  2. **İki giriş** ("ikisi de olsun"): "Oyna" turu baştan, delik sırasıyla oynatır (çizilmemiş delikler atlanır, turda kaç
     delik olduğu görünür); ayrıca delik listesinden tek delik seçilip oynanır. Uygulama: 6.4 "Ana ekran ve on delik" (öneri).
- **19 Kasım (Kemal, oynanabilir prototip, PR #12 ve #13 cevapları; kesin):**
  1. **Par ve yıldız şimdiki gibi:** par delik 1 → 2, delik 3 → 3, delik 7 → 4; par ya da altı 3 yıldız, par + 1
     vuruş 2 yıldız, daha fazlası 1 yıldız. Artık DENEME değil (3.3, 6.4).
  2. **Rozetler:** üçü kalır (tek vuruşta delik, par altı, cezasız bitirme). Adları sonra (8. bölüm, 7. bölüm); **adlar 1 Aralık'ta: Tek Vuruş, Par Altı, Tertemiz.**
  3. **Sahada gezen insanlar:** "bir müddet gerek yok". Uzaktaki insanlar kapalı; kod duruyor, ileride dönülür
     (`ORTAM.insanlarAcik`). Kuşlar ve esinti aynen kalır (6.4).
  4. **Engel şeffaflığı:** şeffaflaşan yerin opaklığı 0,25 böyle kalır. Topun halkasının rengi ayar menüsünden
     seçilir: krem, lacivert, kiremit; başta krem; seçim telefonda hatırlanır (6.4).
  5. **Kameranın başlangıç yakınlığı** şimdiki gibi (200, maketteki uzaklık).
  6. **Bırakmadan cezasız iptal:** nişan alırken parmak topun üstüne geri getirilip bırakılırsa atış olmaz; vuruş da
     ceza da sayılmaz. Çekerken güç çubuğunun altında kısa ipucu yazar (2. bölüm, 7. bölüm).
  7. **Oyun normal modla başlar:** kolay mod ilk açılışta kapalı; ayar menüsünden açılır, seçim telefonda hatırlanır
     (2. bölüm).
  8. **Delik için de aynı pencere:** delik ve bayrağı kameradan bakınca bir engelin arkasında kalınca deliğin çevresinde de
     aynı yumuşak pencere açılır (aynı saydamlık, süre, halka rengi); top ve delik birlikte gizliyse iki pencere birden (6.4).
- **19 Kasım (Kemal, oynanabilir prototip, görünüş isteği):** top bir duvarın, tribünün, binanın, kenarın arkasında
  kalınca aradaki engel yumuşakça şeffaflaşsın; kamera biraz daha uzaklaşabilsin, çevre daha çok görünsün (uzaklaşınca saha
  dışındaki boşluk görünebilir; gökyüzü ve ada ayrı adım). Uygulama: 6.4 "Engel şeffaflığı ve kamera" (öneri; değerler DENEME).
- **19 Kasım (Kemal, maket kadrajı; kesin):** ana ekran, tur seçimi ve tur sonu maketlerinde stat görüntüsünün kadrajı,
  köşedeki kulüp binası tam görünecek biçimde kaydırılır. Kayma ve uzaklık DENEME (`src/maket/Maket.tsx`).
- **19 Kasım (Kemal, doku kaynağı; kesin):** dokulu gerçekçi görünüşün dokuları yalnız Poly Haven ve ambientCG'den
  (ikisi de CC0); her doku `docs/lisanslar.md`'ye yazılır. Top gerçek, gamzeli golf topu; kale filesi gerçek ağ; delik
  bayrağı donuk durmaz, hafif rüzgârda oynar (büyük kutlama dalgası ayrı adım). Uygulama: 6.4 "Görünüş" (öneri).
- **19 Kasım (Kemal, dışarıdan gelen minigolf raporu belgeyle karşılaştırıldı; kesin):**
  1. **Geri al cezalı:** geri alınan ya da iptal edilen vuruş **+1 vuruş** sayılır (2. bölüm). 16 Kasım'daki "denemeden
     sonra" notunun yerine geçer.
  2. **Tur yapısı aynı kalır:** her lokasyon ayrı 18 delikli tur; ilk tur yalnız stat kompleksi. Liman, iskele, meydan,
     sahil yolu ve zeytinliği bağlayan tek bir "Düzada Turu" kullanılmaz (3.1).
  3. **Nişan yardımı:** yön oku + güç çubuğunda çentikler (25 / 50 / 75) + topun duracağı tahmini yer yalnız **kolay
     modda**. Kolay modun açık ya da kapalı başlaması DENEME. Falso için aşağıda 8. madde.
  4. **Dışarı çıkan top cezalı:** oyun alanından çıkan top (saha dışı, taç çizgisinin ötesi, su, ör. duşlardaki su
     tuzağı) **+1 ceza vuruşu** alır ve son vuruş yerine döner (2. bölüm). "Ek ceza yok" önerisinin yerine geçer.
  5. **Par ve yıldız:** her deliğin hedef vuruş sayısı (par) ve yıldızı olur; değerler DENEME, Kemal oynadıktan sonra
     onaylar (3.3). Top düşünce kısa kutlama (bayrak dalgalanır); maçsız gün ortamı (rüzgâr, kuşlar, uzakta birkaç
     kişi); görsel dil **dokulu gerçekçi** (5.2). Sesler sonra.
  6. **Yüzey tablosu sonraki turlar için** (stat turu için değil): kısa çim, uzun çim, taş ve kaldırım, ahşap, kum,
     deniz; değerler DENEME, veri yok (3.2).
  7. Açık soru: vuruştan önce cezasız iptal (7. bölüm). Raporun öbür önerileri havuzda (6.5).
  8. **Falso (spin): evet, sade.** Tek elle oynanır, kapsamlı olmaz ("inanılmaz kapsamlı olmasın"). Falso seçilince nişan
     oku ona göre kıvrılır ya da değişir, top da ona göre gider. Falsonun miktarı ve nasıl seçildiği DENEME (2. bölüm).
  9. **Dokunmatik titreşim: evet.** Seslerle birlikte, sonra gelir (5.1).
  10. **Rozetler: evet, küçük.** Delik listesinde küçük simgeler: tek vuruşta delik, geri almadan bitirme ve benzerleri.
      Pul koleksiyonunun yerine geçmez (8. bölüm).
- **19 Kasım (Kemal, PR #6'nın soruları; kesin):**
  1. **2. delik, taç:** uç duvarsız kalır, sınır taç çizgisinin kendisi (seçenek A; 7. bölüm).
  2. **8. delik, köprü:** kenarsız ve korkuluksuz düz beton, **en 0,6 m**. En artık Kemal'in değeri, DENEME değil.
  3. ~~**2. delik, sulama başlığı:** daha büyük, futbol sahası tipi bir başlık; gerçek ölçüsünde ve **üç tane**. Seçilen
     ürün Rain Bird 11000 serisi rotor (kaynak 4.8 tablosunda). Yerleri DENEME.~~ **Kalktı (Kemal, 5 Aralık gece):** sulama başlıkları
     yerine mini kale ve top filesi (yukarıda).
  4. **Zorluk:** bazı delikler fazla kolay görünüyor; 1, 2, 4, 5, 6, 8, 9 gözden geçirilsin, kolay görünenler biraz
     zorlaşsın (gerçekçi, yere uygun; hareketli engel yok). Nefes delikleri görece kolay kalabilir. Yeni değerler
     DENEME (4.4, 4.8).
  5. **9. delik:** duvar dibindeki taş sırası yerine **saha kenarı bankları** (gerçek stat bankı gibi; ölçüleri
     DENEME). Köprünün iki ayağı kalır.
- **19 Kasım (Kemal; kesin):**
  1. **Huni, sulama başlığı ve baraj mankeni kalsın, gerçeğe yakın modellensin** (1, 2 ve 5. delik; sulama başlığı 5 Aralık gece
     kalktı, yerine mini kale ve top filesi). Biçim ve
     ölçü gerçek eşyadan; ölçüler kaynağıyla, kaynağı olmayan DENEME (4.8). Yerleri hâlâ DENEME.
  2. **Stat modeli düzeltildi:** sahanın çimi çevre çimle aynı düzeyde, orta yuvarlak sürekli çizgi; köşe ve
     penaltı yayları, penaltı ve orta noktaları, köşe bayrakları modelde. Makette bunlar artık kodla çizilmez.
  3. Açık soru (Kemal sordu): 2. delikte taç çizgisi duvarsız sınır mı olacak? Üç seçenek çizildi (7. bölüm).
- **19 Kasım (Kemal, kulüp binası; kesin):** kulüp binası açık tribün tarafındaki köşeye taşındı (B ucu;
  modelde x 95–102, z -62 … -50); saha yüzünde ~~2 m~~ **2,5 m** direkli (Kemal, 29 Kasım: modeldeki gibi) bir sundurma var, taş duvarda sokağa açılan bir kapı
  var. 10. delik ~~kulüp binasının önünde ve saçağının altında~~ **kulüp binasının sundurmasının altında**
  (4.5). Model Kems-Ajans #182 ile güncellendi (`docs/lisanslar.md`).
- **18–19 Kasım (Kemal, Dirlik Stadı kompleksi; kesin):** köprü açık tribünün kulüp binası ucunda (tribünün
  arkasından taş duvara); kulüp binasının girişi iki tarafta; tünel kapalı tribünün ortasında. 8. delik bu
  köprünün üstünde (4.8).

- **18 Kasım (Kemal, örneklerin ikinci hâline bakınca; kesin):**
  1. Deliğin yeri: kenarda ok ve uzaklık, köşede küçük plan (maketteki gibi).
  2. Kamera: maketteki uzaklık (delik ekranında yaklaşık 1,8 m, atışta yaklaşık 1 m yer görünür); ayrıca
     oyuncu **iki parmakla yakınlaştırıp uzaklaştırabilir ve açıyı çevirebilir**.
  3. **Delik çapı 10,8 cm.**
  4. **Bu dil 18 deliğe yayılır.** Kalan 15 delik aynı dille adım adım, ayrı PR'larda gelir (4.9).
- **18 Kasım (Kemal, örnek deliklere bakınca; kesin):**
  1. Dil 18 deliğe **henüz yayılmaz** ("duşlarda falan top ve delik yine çok büyük"). Yalnız üç örnek
     delik düzeltilir; Kemal yeniden bakar. (Aynı gün ikinci bakışta yayılma kararı çıktı; üstteki madde.)
  2. **Top ve delik gerçek ölçüde**; 4 kat büyütme kalktı. **Kamera topu yakından izler**; delik tek
     ekrana sığmazsa kamera kayar ya da yaklaşır, deliğin yeri işaretle gösterilir (4.8). Bu, 15 Kasım'daki
     "her delik tek ekranda" kararının yerine geçer (2. bölüm).
  3. **Pist kenarı kiremit** (ince bordür).
  4. Tribünde oturma tahtası yerine **tek tek tribün koltukları**; koltuklar engel olarak kullanılır.
     Model dosyasına dokunulmaz; koltuklar kodla çizilir.
- **18 Kasım (Kemal, maketlere bakınca; kesin):**
  1. **Ölçek:** pistler gerçek boyutlarda olur; gerçek minigolf pisti ölçüsünde ve statla oranlı (kale,
     penaltı noktası, tribün basamağı yanında doğru büyüklükte). Eski maketteki pist sahaya göre çok büyüktü.
  2. **Özgün delik:** her delik daha zorlu ve o yere özgü; jenerik düz pist yok. Yerin şekli, eğimi ve
     eşyası deliğin bulmacasını kurar.
  3. **Zemin:** pistin zemini mekânın kendi zeminidir (sahada çim, tribünde beton basamak, tünelde beton
     ya da zift, soyunma odası ve duşlarda karo, kulüp binasında ahşap ya da karo, yolda taş). Ayrı halı
     pist görünmez; sınır ince bir kenarla (yükseltilmiş ince bordür) belli olur.
  4. **Sıra:** önce 2–3 delik bu dille örnek çizilir; Kemal onaylayınca 18'e yayılır. Örnekler: 4.8.
     Öbür 15 delik (4.5) eski dildedir, **yeniden çizilecek**.

- **16 Kasım (Kemal'in plan cevapları, kesin):**
  1. Tünel ve soyunma odası (duşlarıyla) kapalı tribünün altında; tünel oradan sahaya açılır.
     Modelde yok, eklenecek; yeri karar (4.2, 4.5).
  2. Köşedeki kiremit çatılı yapı **kulüp binası**dır (Dirlik Spor Kulübü'nün binası; ad yok).
     10. delik ~~kulüp binasının önünde ve saçağının altında~~ **kulüp binasının sundurmasının altında**
     (Kemal, 19 Kasım; 4.2, 4.5).
  3. 3B Dirlik Stadı modeli oyunda kullanılır (Kems Ajans yaptı; `docs/lisanslar.md`).
  4. Tribün sıraları, köprü, duşlar engel olarak kullanılır (3.2).
  5. Tur orta yuvarlakta başlar ve orada biter (4.3).
  6. Geri alınan vuruşun sayıdan düşüp düşmeyeceği denemeden sonra; o zamana kadar DENEME (2. bölüm).
  7. Oyuncu görünmez; ekranda yalnız top ve pist (1.3).
  8. Stadyum turu şimdilik **Ocak 2027**'nin ayın turu. İleride Ocak'a başka bir şey alınırsa Mart'a
     kayabilir (9. bölüm).
- **16 Kasım (Kemal: "ekranları önden görmek istiyorum"):** oyun yapılmadan önce ekranların maketi
  hazırlanır. Maketler öneridir, oynanış değildir (11. bölüm).
- **16 Kasım (Stadyum soru turu, kesin):** Turlar lokasyona göre, her tur 18 delik. İlk tur yalnız
  stat kompleksi. Her statta olan genel eşya ve bölümler kullanılabilir, ad yok. Pist gerçek
  minigolf pisti. Bütün engel türleri var, hareketliler en son. Zorluk dalgalı. Tur süresi, ortam ve
  görsel dil önerilenle. "Top dışarı kaçarsa" açık, DENEME.
- **16 Kasım:** Bütün ada değil; önce basit bir yer (Stadyum). Plan çizilir, delik delik denenir.
  Imperial'deki uzun tur sonra. Ayın görevi: ayın turunu bitirmek; takvim ayı; geçen ayın turu
  sonradan bitirilebilir.
- **19 Kasım (öneri; Kemal telefonda deneyecek):** ilk oynanabilir prototip, üç delik (3, 1, 7). Fizik yaklaşımı
  seçildi; bütün değerler DENEME (6.4).
- **15 Kasım:** Fikir belgesinin 7 sorusu cevaplandı (kamera, ekran yönü, Düzada bağı, vuruş
  sınırı, delikler, yardımcılar, para modeli). Ödül: ortak pul koleksiyonu.

## 1. Öz ve oyuncu

### 1.1 Oyun bir cümlede

Düzada'nın yerlerine kurulmuş gerçek minigolf pistlerinde, topu tek parmakla çekip bırakarak deliğe
sokulan, sakin bir telefon minigolf oyunu; dışarı çıkan top ve geri al bir vuruş ceza alır.

**Karar (Kemal, 15 Kasım):** telefon önce, dikey, tek elle. Web deneme sürümü önce, telefon
uygulaması sonra.

### 1.2 Ruhu

**Karar (Kemal, 15 Kasım):** turlar Düzada'nın yerlerinde geçer; oyuncu bir yerin farklı
bölümlerinde adım adım ilerler, sanki oralara gerçek minigolf parkurları kurulmuş gibi.

**Öneri:**
- ~~Sakin ve cezasız: süre yok, kaybetme yok, "oyun bitti" yok. Vuruş yalnız sayılır.~~ **Karar (Kemal, 19 Kasım):**
  sakin: süre sınırı yok, kaybetme yok, "oyun bitti" yok. Ceza vuruşu yalnız iki yerde: dışarı çıkan top ve geri al
  (2. bölüm).
- Her delik küçük bir bulmaca: açıyı ve gücü oyuncu kendi hızında dener.
- Ödülün yarısı yerin kendisi: oyuncu adanın bir köşesini maket gibi gezer. Delik ne kadar yerin
  eşyasıyla kurulursa o kadar "Düzada"dır.
- Ekran dolu ve kompakt: boş delik kalmaz, ekrana yayılmaz (öbür oyunlardan taşınan tercih).

### 1.3 Oyuncu

**Karar (Kemal, 16 Kasım)**: oyuncu görünmez; ekranda yalnız top ve pist (yer, pistin çevresinde dekor). Oyuncunun bir
karakteri, adı, yüzü yok.

## 2. Oynanış: kamera ve kontrol

**Karar (Kemal, 15 Kasım):**
- Kamera eğik yukarıdan 3B (izometrik); ~~her delik tek ekranda~~. **Karar (Kemal, 18 Kasım):** top ve
  delik gerçek ölçüde olduğu için kamera topu yakından izler; delik tek ekrana sığmazsa kamera kayar ya
  da yaklaşır, deliğin yeri işaretle gösterilir (4.8). Oyuncu iki parmakla yakınlaştırıp uzaklaştırabilir
  ve açıyı çevirebilir.
- Ekran **dikey**, oyun **tek elle** oynanır.
- Yardımcılar: **nişan çizgisi**, **geri al vuruş**, **kaldığı yerden devam**. Geri al ve kaldığı yerden devam oyunda (5 Aralık;
  öneri, 6.4 "Stadyum cilası").
- ~~Delik başına vuruş sınırı: sonra; web denemesinden sonra Kemal karar verir.~~ **Karar (Kemal, 9 Aralık 2026):** vuruş sınırı
  **olsun**; değeri **10** (Kemal onayladı, 9 Aralık 2026; tek yer: `src/oyun/ayarlar.ts` → `KURAL.vurusSiniri`).
  Sınıra gelince delik ceza olmadan biter, skor = sınır, oyun sürer (5.8).

**Karar (Kemal, 19 Kasım):**
- **Nişan yardımı:** yön oku + güç çubuğunda çentikler (25 / 50 / 75) + topun duracağı tahmini yer **yalnız kolay
  modda**. ~~Kolay modun açık ya da kapalı başlaması DENEME.~~ **Karar (Kemal, 19 Kasım, prototipten sonra):** oyun
  normal modla başlar; kolay mod ayar menüsünden açılır, seçim telefonda hatırlanır.
- **Bırakmadan iptal cezasız** (Kemal, 19 Kasım): nişan alırken parmak topun üstüne geri getirilip bırakılırsa atış
  olmaz; vuruş da ceza da sayılmaz. Çekerken güç çubuğunun altında "Vazgeçmek için parmağını topa geri getir, bırak"
  yazar; parmak topa dönünce güç yazısı "Bırak: iptal" olur. (Geri al cezası atış yapıldıktan sonrası içindir.)
- ~~Falso (spin) eklenirse etkisini gösteren bir nişan çizgisi gerekebilir; falso yalnız öneridir ve o çizgiyle
  birlikte düşünülür (6.5).~~
- **Falso (spin): evet, sade.** Tek elle oynanır, kapsamlı olmaz ("inanılmaz kapsamlı olmasın"). Falso seçilince nişan
  oku ona göre kıvrılır ya da değişir; top da ona göre gider. Falsonun miktarı ve nasıl seçildiği DENEME.
- **Geri al cezalı:** geri alınan vuruş **+1 vuruş** sayılır. **Karar (Kemal, 5 Aralık gece):** üstüne **+1 ceza** daha (geri al iki
  vuruşa mal olur); geri alınan delikte Tertemiz rozeti gelmez.
- **Dışarı çıkan top cezalı:** oyun alanından çıkan top (saha dışı, taç çizgisinin ötesi, su; ör. duşlardaki su
  tuzağı) **+1 ceza vuruşu** alır ve son vuruş yerine döner.
- **Kural: delik ağzındaki sekme düzeltmesi yalnız yeni turlarda** (Kemal, 9 Aralık 2026). Çok hızlı top deliğin ağzından sekip uçtaki
  kenarı aşabiliyor (Fener 3, 10, 11, 12'de ölçüldü). Kemal'in ilk cevabı "delik hızlı topu daha az sektirsin (bütün deliklerde)" idi;
  son kararı: düzeltme **yalnız yeni turlarda** (Merkez, Çiftlik, Liman ve sonrası) yapılır. **Stadyum ve Fener'e dokunulmaz**; bugünkü
  delikleri ve fizikleri olduğu gibi kalır. Kodda henüz değişiklik yok: yeni turun ilk deliği kodlanırken o turun deliğine konur.

**Öneri:**
- **Çek-bırak vuruş:** oyuncu topa dokunur, başparmağını geri çeker (ne kadar çekerse o kadar
  güçlü), bırakınca top atılır. Çekerken topun önünde ince bir nişan çizgisi çıkar. Güç-çekme oranı DENEME.
- ~~Nişan çizgisi yalnız yönü gösterir; sekmeyi gösterip göstermeyeceği DENEME (yardımın boyu Kemal'in).~~ **Karar (Kemal, 9 Aralık
  2026):** nişan oku sekmeyi **yalnız kolay modda** gösterir: çekerken topun yolu noktalarla çizilir, ilk sekmenin yeri büyük nokta,
  sekmeden sonra 0,8 m daha (DENEME); normal modda ok düz kalır (5.8).
- **Geri al:** son vuruştan önceki yere döner. ~~Vuruş sayısından düşüp düşmeyeceği: DENEME; **Karar (Kemal, 16 Kasım)**,
  karar denemeden sonra.~~ **Karar (Kemal, 19 Kasım):** +1 vuruş (yukarıda).
- **Vuruştan önce iptal:** çekerken parmak topa geri getirilip bırakılırsa vuruş olmaz, sayılmaz. ~~Açık soru (7. bölüm).~~
  Karar (Kemal, 19 Kasım): cezasız (yukarıda).
- **Kaldığı yerden devam:** oyun kapanınca tur ve delik hatırlanır; açılınca aynı delikte, aynı vuruş sayısıyla.
- **Kamera:** **Karar (Kemal, 18 Kasım):** topu yakından izler; iki parmakla yakınlaştırma, uzaklaştırma
  ve açıyı çevirme var (tek elle oynamak için gerekmez, isteğe bağlı). Sınırları (en yakın, en uzak) DENEME.
  19 Kasım (Kemal): en uzak hâl daha uzak; top bir engelin arkasında kalınca engel topun çevresinde şeffaflaşır (6.4).
- ~~**Top dışarı kaçarsa** (pistten, köprüden, suya): vuruştan önceki yere döner, o vuruş sayılır, ek ceza yok.
  Durum: açık, DENEME (Kemal, 16 Kasım).~~ **Karar (Kemal, 19 Kasım):** +1 ceza vuruşu, son vuruş yerine döner (yukarıda).
- **Delik sonu:** kısa sonuç (vuruş sayısı), "sonraki delik" ve "yeniden". **Karar (Kemal, 19 Kasım):** top deliğe
  düşünce kısa bir kutlama (bayrak dalgalanır); par ve yıldız 3.3'te.
- **Tur sonu:** 18 deliğin vuruşları; "kaybettin" yok.

**Kamera ve görüş (Kemal, 9 Aralık 2026; öneri, `ajans/kamera-ve-gorus`; değerler DENEME, `ayarlar.ts` → `GORUS`):**
- Top durduktan sonra, bir sonraki vuruştan önce kamera kendiliğinden ve yumuşakça topa döner. Stadyum'da kamera topu zaten
  izler; oyuncu çok uzaklaştırdıysa (en az 120) ya da yere yatırdıysa (en az 38°) geri gelir. Fener'de kamera topa gelir, topa
  uzaklığı 1,8–4,5 m'ye, yerden açısı en az 30°'ye getirilir; top tepe ya da binanın arkasındaysa açı 62°'ye kadar yükselir.
  Oyuncu kamerayı eliyle oynatınca dönüş bırakılır; telefonda "hareketi azalt" açıksa dönüş anında olur.
- Ekranda her an "Topa dön" düğmesi (vizör simgeli, yuvarlak, krem üstüne lacivert): kamera topa ve başlangıç bakışına döner
  (Stadyum: başlangıç yakınlığı ve eğimi, yön aynı; Fener: deliğin başındaki uzaklık ve açı).
- Engelin arkasındaki top: Stadyum'daki şeffaf pencere (6.4) Fener'de de var (arazi, duvarlar, fener, kaya, bitki); iki turda da
  topun silüeti (beyaz daire, lacivert dış hat, en az 7 piksel) engelin önünde çizilir.

**Vuruş göstergesi (Kemal, 9 Aralık 2026: ince kırmızı çizgi beğenilmedi; üç seçenek denendi, karar: "seçenek 1 kalıcı olsun"):** kalın, güçle
dolan ve renk değiştiren ok (yeşil → sarı → kiremit; arkada en çok güçteki boy soluk), adres eki olmadan her delikte; Stadyum ve Fener turunda aynı.
Topun yanında "yaklaşık X m": topun duracağı yere uzaklık, oyunun kendi fiziğiyle hesaplanır (kolay moddaki gibi, sekmeler dahil; hareketli engeller
yer değiştirebilir diye "yaklaşık"); yazı topun okun tersi tarafında durur. Renk körlüğü modunda renkler o modun paletinden (açık mavi → sarı →
turuncu). Eski ince ok ve öbür iki seçenek (duruş halkası, güç çubuğu) koddan silindi. Ölçüler ve renk tonları DENEME (`src/oyun/VurusGostergesi.tsx`).

## 3. Turlar, delikler, engeller, zorluk

### 3.1 Tur ve delik düzeni

**Karar (Kemal, 16 Kasım):**
- Turlar mahalleye göre değil **lokasyona** göre. Her lokasyon bir tur, **her tur 18 delik**. Aynı
  mahallede başka bir lokasyon ayrı bir 18 delikli tur olabilir.
- **İlk tur yalnız stat kompleksi** (Dirlik Stadı). Birahane, plaj, zeytinlik, sokak bu turda yok.
  **Karar (Kemal, 16 Kasım)**: statın köşesindeki kiremit çatılı yapı kulüp binasıdır; tur ~~yalnız önünden ve saçağının
  altından geçer~~ yalnız **sundurmasının altından** geçer (10. delik; Kemal, 19 Kasım), içine girmez.
- Pist gerçek bir minigolf pistidir; yerin eşyası pistin çevresinde ve engel olarak durur.
  **Karar (Kemal, 18 Kasım):** pist gerçek boyutlardadır ve zemini yerin kendi zeminidir; ayrı halı
  yok, sınır ince bordür (4.8).
- Künyede ayrıca yazmayan ama **her statta olan genel eşya ve bölümler** kullanılabilir (kale, köşe
  bayrağı, tünel, soyunma odası, tribün sıraları gibi). Ad yok.
- Ortam: maç olmayan, sakin bir gün. **Karar (Kemal, 19 Kasım):** maçsız günün ortamı görünür: rüzgâr, kuşlar, uzakta
  birkaç kişi (ad ve hikâye yok). **Karar (Kemal, 19 Kasım, sonra):** insanlar bir müddet yok (kod duruyor, ileride
  dönülür); rüzgâr ve kuşlar kalır (6.4).
- **Karar (Kemal, 19 Kasım):** tur yapısı aynı kalır. Liman, iskele, meydan, sahil yolu ve zeytinliği bağlayan tek
  bir "Düzada Turu" kullanılmaz.
- **Kilit kuralı (Kemal, 1 Aralık):** kilitli tur, önceki tur **bitince** ve önceki turda belli bir **yıldız** sayısına ulaşınca
  açılır; ikisi birlikte. Kod: `src/oyun/turlar.ts` (`KILIT.yildiz`, `kosulTamam`). Tur, bütün delikleri oynanınca "bitti" sayılır;
  bitmiş turun en iyi yıldızı telefonda saklanır. Tek delik oyunu ve eksik tur sayılmaz. Delikleri hazır olmayan tur koşul tamam olsa
  da kilitli görünür. Kilitli kartta yer adı yalnız yeri kararlaşmış turda yazar; öbürlerinde "Sonraki tur".
  **Yıldız sayısı: 30 (Kemal, 1 Aralık; kesin).** Önerilen 36'ydı; öneride gerekçe: delik başına en çok 3 yıldız, turda
  18 delik, yani turda en çok 54. Biten her delik en az 1 yıldız verir, turu bitiren en az 18 alır; bu yüzden eşik 18'in üstünde
  olmalı, yoksa "bitince" koşulundan farkı kalmaz. 36 delik başına ortalama 2 yıldız, yani ortalama par + 1 vuruş: turu bitirmek
  yetmez, biraz özen ister; ama par'ı tutturmak gerekmez, oyunun sakin ruhuna (cezasız, kaybetme yok) uyar, tekrar oynayan herkes
  ulaşır. Yıldız aynı turda kazanılır (birkaç turun toplamı değil); her turun eşiği aynı. Seçilmeyenler: 27 (yarısı; bitirmeye çok
  yakın), 45 (delik başına 2,5; zor deliklerde par'ı ister, sakin ruha ağır). Kemal 30'u seçti (1 Aralık).
  Fener kartı (10 Aralık): kilit ayarla açılır, bugün kapalı (`KILIT.fenerKilidi`; 7. bölüm). Açıkken kartta Başla yerine kilit satırı ve
  önceki turun en iyi yıldızı "N / 30 yıldız" ilerleme çubuğuyla.
- Imperial'deki uzun tur sonra; otelin planları (The Imperial Kemskoy deposu ve künye; otel 1954
  yapımı) kullanılır, plan dışı yer uydurulmaz.

**Öneri:**
- **Tur süresi:** 18 kısa delik; her delik tek ekranda biter. Turun toplam süresi DENEME. Tek oturuşta
  bitebilsin; yarıda bırakılırsa kaldığı yerden devam.
- **Tur başında ve sonunda** turun kuşbakışı planı görünür (18 deliğin yeri; Stadyum için şemadaki gibi).
- **Sonraki tur adayları** (yalnız künyede adı ya da tarifi geçen yerler; her biri ayrı 18 delik):
  Deniz Feneri ve Fener Burnu; Liman ve mendirek; Dondurmacı Kızlar; The Imperial Kemsköy ve Sahil
  Merdiveni (uzun tur); Kemsköy Caddesi; Sade Meyhane; Merkez Meydanı; Küçükçetmi Çiftliği; Kuzey Plajı
  ve Taraftar Birahanesi; Ada Tepesi (antik duvarlar Kemal'e sorulmadan kullanılmaz); Sahil Yolu.
  Kullanılmaması önerilen: ibadet ve mezar yerleri. Sırası [Kemal].
- **Karar (Kemal, 5 Aralık 2026): 2. tur Deniz Feneri ve Fener Burnu** (Liman Mahallesi). Künyeden: fener 19. yüzyıl, Fener Burnu'nun
  (118 m) yamacında, limanı yukarıdan görür; 1970'lerde otomatiğe geçti, bekçi evi sahil güvenliğin kullanımına geçti; ziyarete açık,
  içine çıkılır. Turun adı [Kemal]. Planın kaba akışı (öneri, Kems Ajans `minigolf-2-tur-ve-cila-05-12.md`): Sahil Yolu'ndan yamaca,
  yamaçta eğimli kıvrımlar, fenerin çevresi ve avlusu (bekçi evinin içine girilmez), fenerin içi (biçimi künyede yok; vikiye bakılır ya
  da Kemal'e sorulur), final [Kemal]. Planda dikkat: künyedeki eşya 18 deliğe az; hareketli engel bulmak zor. Bu yüzden delik planı
  çizilmeden önce künye ve viki yeniden okunur, eksik yer bilgisi Kemal'e sorulur. **5 Aralık akşam (Kemal):** planın kararları 3.4'te
  (içi merdiven, fener odası, galeri; kapıda başlar, burnun tepesinde biter; mevcut fener modeli + yeni burun arazisi modeli).
- **Karar (Kemal, 8 Aralık 2026): 3. tur Merkez Meydanı ve çarşı** (Merkez Mahallesi), sonra 4. tur Çiftlik, 5. tur Liman. Merkez ilkbahar
  sabahı, pazarsız gün. Kararlar ve plan 3.5'te.
- Her yerin planından önce künyede ve vikide yeri, rakımı, çevresi yeniden okunur; varsa ortak 3B model temel alınır.

### 3.2 Engeller

**Karar (Kemal, 16 Kasım):** engellerin hepsi var: yerin eşyaları; klasik engeller (tünel, rampa,
köprü); su ve kum tuzakları; hareketli engeller. **Hareketli engeller en son deliklerde.**

**Karar (Kemal, 16 Kasım)**: tribün sıraları, köprü ve duşlar engel olarak kullanılır; statın genel eşyası yalnız
çevrede durmaz, engel de olur.

**Öneri:**
- **Yerin eşyası önce gelir.** Bir delikte engel gerekiyorsa önce o yerde zaten olan şeye bakılır
  (direk, sıra, basamak, duvar); klasik engel ancak yerin eşyası yetmezse.
- **Bir delik, bir yeni şey.** Yeni engel türü bir delikte tek başına tanıtılır; sonraki deliklerde
  öncekilerle karışır.
- **Klasik engeller yerin kılığına girer:** rampa tribün önünde, köprü koridorun üstünde, tünel oyuncu
  tünelinde. Yel değirmeni gibi yere yabancı süs yok.
- **Su ve kum:** kum topu yavaşlatır; su "dışarı kaçma" sayılır (2. bölüm, DENEME).
- **Hareketli engeller** (açılıp kapanan kapı, kayan blok, dönen kol): yavaş, düzenli, tahmin
  edilir; oyuncu bekleyip zamanlayabilir. Hızlar DENEME.
- Engeller basit biçimli: top ayaklara, ince parçalara takılmaz.

**Karar (Kemal, 19 Kasım): yüzey tablosu sonraki turlar için** (stat turu için değil; stat turunda zemin 4.8'deki gibi).
Değerler DENEME, veri yok.

| Yüzey | Nasıl davranır (öneri) |
|---|---|
| Kısa çim | Top rahat yuvarlanır; temel yüzey. |
| Uzun çim | Topu belirgin yavaşlatır. |
| Taş ve kaldırım | Hızlı; düşen top daha çok seker. |
| Ahşap | Hızlı ve düz; düşen top seker. |
| Kum | Topu çok yavaşlatır, az seker. |
| Deniz | Dışarı sayılır (+1 ceza vuruşu, 2. bölüm). |

### 3.3 Zorluk eğrisi

**Karar (Kemal, 16 Kasım):** zorluk delikten deliğe ve turdan tura **değişken**; düz artmaz.

**Öneri:**
- **Dalga:** iki-üç delik zorlaşır, ardından bir **nefes deliği** gelir (kısa, kolay, yeni şey
  öğretmez; tek vuruşla bitme sevinci). Turun sonu en zor; final turun başladığı yere döner.
- **Zorluğu artıranlar:** dar geçit, sekme gereği, eğim ve basamak, tuzak, birden çok engel,
  zamanlama. Zorluğu azaltanlar: geniş pist, kısa mesafe, tek engel.
- **Turdan tura:** her tur kendi dalgasını taşır; ikinci tur birincinin sonundan başlamaz. Bir tur
  baştan sona "daha kolay" ya da "daha zor" olabilir (ör. Stadyum yumuşak bir ilk tur, Imperial uzun
  ve zor bir tur). ~~Turların zorluk sırası [Kemal].~~ **Karar (Kemal, 9 Aralık 2026): testere.** Sonraki turlar (Merkez → Çiftlik →
  Liman) zorlukta düz artmaz; turdan tura inip çıkar (bir zor, bir daha yumuşak). Hangi turun hangi basamakta olduğu her turun
  planında önerilir.
- Zorluk kelimeyle yazılır (en kolay, kolay, orta, zor, en zor); ~~"par" ya da sayı yok, denemeden sonra Kemal.~~
  **Karar (Kemal, 19 Kasım):** her deliğin hedef vuruş sayısı (par) ve yıldızı olur. ~~Değerler DENEME; Kemal oynadıktan
  sonra onaylar.~~ **Karar (Kemal, 19 Kasım, prototipi oynadıktan sonra):** değerler şimdiki gibi: kolay 2, orta 3,
  zor 4 (delik 1 → 2, delik 3 → 3, delik 7 → 4); par ya da altı 3 yıldız, par + 1 iki yıldız, daha fazlası 1 yıldız
  (6.4 "Par, yıldız, kutlama, ortam"). Kalan 15 deliğin par'ı o delikler çizilince Kemal'e sorulur.
- Stadyum turunun dalgası 4.4'te.

### 3.4 İkinci tur: Deniz Feneri ve Fener Burnu (kararlar)

Turun adı [Kemal]; belgede "Fener turu" diye anılır (çalışma adı, ekrana yazılmaz). Ekranda yalnız yer adı yazar: **Deniz Feneri ve Fener
Burnu** (künyedeki adlar; İngilizcesi **Lighthouse and Fener Point**, karar: Kemal, 5 Aralık gece). Kod kimliği `fener` (görünmez). Yer bilgisi 3.1'de.
Delik planı Kems Ajans Oyun Tasarımcısı'nın taslağı (`minigolf-fener-turu-plani-05-12.md`, 5 Aralık; öneri): 18 delik, zorluk dalgası, par,
yeni yüzeyler (taş, kuru ot, kaya, deniz), görsel ve model listesi. ~~Planın delik listesi bu belgeye henüz alınmadı~~ Delik listesi
aşağıdaki kararlarla yeniden yerleşti: "Adım 0" (5 Aralık akşam; öneri).

**Kararlar (Kemal, 5 Aralık 2026 akşam):**
1. **Fenerin içi:** kulenin içinde **merdiven**, tepede **fener odası** ve **korkuluklu galeri** (ajansın 3B fener modelindeki gibi).
   **14, 15 ve 16. delikler fenerin içinde** oynanır (planda: 14 galeri, 15 fener odası, 16 merdiven). Bu eşya künyede tarif edilmez;
   her fenerde olan genel eşya olarak kullanılır, ad yok (Stadyum'daki 16 Kasım kuralının eşi). ~~Merdivenin biçimi (dönen ya da düz)
   sonra sorulur.~~ **Merdiven dönen (helezon) merdiven** (Kemal, 6 Aralık; aşağıda karar 5).
2. **Takvim yok:** tur, pul için bir aya bağlı değildir; kendi pul serisini verir (8. bölüm). Kilit kuralı aynı (3.1): Stadyum Turu
   bitince ve Stadyum'da 30 yıldızla açılır.
3. **Tur fenerin kapısında başlar, burnun tepesinde biter.** (Önerilen "kapıda başlar, kapıda biter"di; seçilmedi.) Planın sırası kapıda
   bitecek biçimde kurulmuştu (9'da tepe nefes deliği, 17–18 avlu ve kapı); bu yüzden 18 deliğin sırası yeniden yerleşir: final burnun
   tepesinde (en yüksek yer, 118 m; manzara ödülü). Yeni sıra öneri olarak Kemal'e gelir (yapım adımı 0).
4. **3B temel:** ajansın **mevcut fener modeli** (kule, galeri, fener odası, bekçi evi, avlu; Kems Ajans `assetler/3b/deniz/deniz-feneri.glb`)
   ve **yeni bir burun arazisi modeli** (yamaç, sırt, tepe, kayalık yar, kıyı kayalığı, yola iniş; KKM haritasının yükseltisinden).
   **Önce arazi modelinin önizlemesi Kemal'e gösterilir**, delikler onun üstüne kurulur. Fenerin içi (merdiven, oda, galeri) modelde
   açılır ya da kodla çizilir (yapım sırasında önerilir).

**Kararlar (Kemal, 6 Aralık 2026):**
5. **Merdiven deliği (16) dönen (helezon) merdivende.** Top kulenin içindeki helezon merdivenden iner (galeriden kapının hizasına). Basamak
   sayısı, dönüş sayısı, eğim ve par DENEME; delik yapılırken önerilir. Seçilmeyen: düz merdiven.
6. **Final (18, burnun tepesi) hareketli engelli olur.** Turun ikinci hareketli deliği (ilki 15'teki fener odası). **Seçilen: (a), Kemal
   6 Aralık ("Fırıldağın ışığı"); ışık yanması için tur akşam geçer.** Adaylar (ad yok, ölçü ve süre DENEME):
   - (a) **Fenerin ışığına bağlı geçit:** tepeden görünen fenerin ışığı döner; ışık tepeyi süpürdüğü kısa anda kayalıkların arasındaki
     geçit açılır, ışık geçince kapanır. Oyuncu vuruşu ışığın dönüşüne göre zamanlar. Not: ışık gündüz yanmaz; turun saati (gündüz ya da
     akşam) ayrıca sorulur.
   - (b) **Kubbenin çevresinde dönen kol:** tepedeki kubbenin (plandaki "kayalık ve kubbe") çevresinde tek kol yavaşça döner, deliğe giden
     yolu belli aralıkla keser (Stadyum 17 ve 18'deki dönen kolun eşi, yeni yerde).
   - (c) **Kayalıklarda kayan taş blok:** deliğin önünde iki kayanın arasında bir taş blok sağa sola gider; bir yandaki boşluk açılırken
     öbürü daralır (Stadyum 16'nın eşi; top sıkışmaz).
   Koda Fener için henüz bir şey eklenmedi.

**Yapım sırası (öneri; her adım tek PR, bir sonraki Kemal öncekini görünce):** (0) burun arazisi modelinin önizlemesi ve 18 deliğin yeni
kuşbakışı yerleşimi (kapıda başlayan, tepede biten sıra); (1) üç örnek delik (yokuş ve kuru ot, deniz, galeri); (2–4) kalan delikler yere
göre; (5) final ve turun açılması (`TURLAR`'da `hazir: true`). **6 Aralık:** adım 2'de Kems'in işiyle 1, 16 ve final (18) taslak olarak
öne alındı ("Adım 2"); turun açılması yine sonda. Fener serisinin pul görselleri ayrı iş (İllüstratör taslağı, onay Kemal'in).

**Adım 0 · burun arazisi önizlemesi ve yeni delik sırası (5 Aralık 2026 akşam; `ajans/fener-arazi-onizleme`).** **Kararlar (Kemal, 5 Aralık
akşam, önizlemeyi gördükten sonra):** (1) aşağıdaki delik sırası, kıyı delikleri denize iner; (2) burnun biçimi KKM haritasındaki gibi kalır;
(3) görünüş **Stadyum'daki gibi dokulu** (arazinin biçimi aynı). Ölçüler, zorluk ve par'lar yine DENEME.
Oyunun içinde gizli sayfa: adrese `?fenerOnizleme=1` (bilgisayarda `npm run dev`, sonra `http://localhost:5173/?fenerOnizleme=1`; ana dala
birleşince yayındaki adrese de eklenir). Oynanabilir delik yok. Fenerin modeli ajansınki, değiştirilmedi (`public/modeller/deniz-feneri.glb`);
arazi kodla çizildi (`src/fener/arazi.ts`). ~~Low-poly, düz renkli~~ **Dokulu** (karar 3): Stadyum'un dokuları ve yükleme yolu
(`src/oyun/dokular.ts`; kuru ot ve kaya Fener için eklendi, Poly Haven, CC0, `docs/lisanslar.md`); fenerin modelinin taş, badana, ahşap ve
zemin malzemeleri de Stadyum'daki gibi dokulu yüklenir (model dosyası aynı). Maki ve zeytinin yaprakları düz renk. Görünüşler: Genel,
Üstten, Avlu, Kule, Yamaç, Kıyı, Tepe; "Liste" 18
deliği yeriyle, zorluğuyla, par'ıyla gösterir. Parmakla döndürülür, iki parmakla yakınlaşır. Ekran görüntüleri `docs/galeri/fener-arazi/`
(galeride "Fener turu"); düz renkli ilk hâli `docs/galeri/eski/fener-arazi-duz-renk/`.

*Modelde görülenler (ölçü modelden):* avlunun duvarı üç yanda; **avlunun yola bakan yanı açık** (duvarda ayrı bir açıklık yok). Kulenin kapısı
yola bakar. Bekçi evi kulenin öbür yanında, kapısı avluya bakar. Kule tepedeki süsüyle ≈ 24 m; galeri döşemesi kulenin dibinden ≈ 17,3 m
yukarıda, korkuluk yarıçapı ≈ 3,1 m, fener odasının camı ≈ 1,9 m. Modelin zemini ≈ 24 × 20 m. Bu yüzden plandaki 2. delik ("avlu duvarının
açıklığı") duvarın ucundan dışarı dolanan delik oldu, avlunun kayaları (plan 17) modelde avlunun dışında.

*Yön ve yükseklik (çıkarım; künyede yalnız "Fener Burnu 118 m, yamacında Deniz Feneri" ve "Sahil Yolu'nun üstünde Deniz Feneri" var):* KKM tek
haritasının dosyalarından (`public/harita/`) alındı: fenerin rakımı ≈ 108 m (vikide de 108 m); burnun tepesi fenerin ≈ 95 m doğusunda,
≈ 40 m kuzeyinde; Sahil Yolu fenerle tepenin arasından kuzey-güney geçer; kıyı fenerin ≈ 184 m batısında, deniz batıda. Haritada fenerden
tepeye bir patika da var (çizildi, adı yazılmadı). Yarın, kıyı kayalığının, taş setlerin ve burnun ucunun biçimi öneridir.

*Arazinin ölçüleri (hepsi DENEME):*

| Ne | Ölçü (DENEME) |
|---|---|
| Arazinin kapladığı alan | 372 × 231 m (batıda 55 m deniz dahil); kenarlar maket gibi kesik |
| Izgara | 3 m (her kare iki üçgen) |
| Fenerin avlusu | 108 m'de düz; yarıçap 17 m, çevreye 12 m'de yumuşak geçiş |
| Burnun tepesi | 118 m (künye); tepeden uzaklaştıkça iç arazi metrede 0,1 m alçalır |
| Yar | kıyıdan ilk 7 m'de ≈ 20 m dik kaya |
| Yamaç | kıyıdan 9 ile 175 m arası; ortalama eğim ≈ %50 |
| Burnun ucu | kıyı çizgisinden denize ≈ 24 m çıkıntı (öneri) |
| Kıyı kayalığının sekisi | ~~denizden 3 m yukarıda, yarıçap 12 m~~ 9 Aralık 2026: kıyı çizgisinin üstünde dar kaya sekisi (denizden 0,3 m; kara yanında 2,2 m düz, sonra yar); 7. delik burada. 6. delik de yarın kenarında (seki denizden 4 m; DENEME, Kemal 10 Aralık: "4 m kalsın"). `arazi.ts` → `KIYI_SEKISI` |
| Taş setler | iki set, yarıçap 9 m; denize bakan kenarında alçak kuru taş duvar (≈ 1,4 m) |
| Sahil Yolu | 6 m genişlik (yalnız görünüş) |
| Pistler (kaba çizgi) | 5–14 m (gerçek pistler 6,25 ve 12 m, 4.8); yamaçtaki pistlerin yeri arazinin eğiminden dik (4: ≈ 9 m iniş, 8: ≈ 7 m çıkış); delik yapılırken pist yerinde düzlenir |

*Delik sırası (karar: Kemal, 5 Aralık akşam):* kapıda başlar, yamaçtan denize iner, kıyıdan yamaca döner, avludan fenerin içine girer, merdivenden iner,
yolu geçip sırttan tepeye çıkar. Zorluk dalgası ve par'lar planınki gibi (kolay 2, orta 3, zor 4; DENEME); nefes delikleri 5, 9, 12, 16;
tur iki zor delikle biter. Toplam par 56 (DENEME). Delik adları [Kemal]; aşağıdaki "yer" yalnız yeri anlatır.

| No | Yer | Yükseklik (DENEME) | Zorluk · par (DENEME) | Plandaki karşılığı |
|---|---|---|---|---|
| 1 | Avlu: kulenin kapısı (tur burada başlar) | 108 m | kolay · 2 | 1 |
| 2 | Avlu duvarının dışı (duvarın ucundan dolanır) | 108 m | orta · 3 | 2 (açıklık yerine duvarın ucu) |
| 3 | Avludan yamaca iniş | 108 → 106 m | orta · 3 | 3 (yola değil yamaca) |
| 4 | Yamaç: zeytin ağaçları | 92 → 82 m | zor · 4 | 6 |
| 5 | Yamaç: alt taş set (nefes) | 50 m | kolay · 2 | 5 |
| 6 | Burnun ucu: yarın kenarı (deniz ilk kez) | 18 → 19 m | orta · 3 | 10 |
| 7 | Kıyı kayalığı (deniz ve kaya) | 3 m | zor · 4 | 11 |
| 8 | Yamaç: patika, yokuş yukarı (kuru ot) | 31 → 38 m | zor · 4 | 4 |
| 9 | Yamaç: üst taş set (nefes) | 84 m | kolay · 2 | yeni (5'in ikinci seti) |
| 10 | Avlunun dışındaki kayalar | 108 m | orta · 3 | 17 |
| 11 | Kulenin çevresi | 108 m | zor · 4 | 13 (orta idi) |
| 12 | Bekçi evinin önü (nefes) | 108 m | kolay · 2 | 12 |
| 13 | Avlunun yola bakan yanı | 108 m | orta · 3 | yeni (3'teki Sahil Yolu kenarı) |
| 14 | Fenerin içi: korkuluklu galeri | ≈ 125 m | zor · 4 | 14 |
| 15 | Fenerin içi: fener odası (ilk hareketli; önce sabit) | ≈ 125 m | orta · 3 | 15 |
| 16 | Fenerin içi: merdiven, iniş (nefes) | 125 → 108 m | kolay · 2 | 16 |
| 17 | Burnun sırtı (yolu geçip sırta) | 112 m | zor · 4 | 7 |
| 18 | Burnun tepesi: kayalık ve kubbe (final, en zor) | 116 → 118 m | zor · 4 | 9 ve 8 |

Plandan çıkanlar: 18 (final: fenerin kapısı) ve onun açılıp kapanan kapısı; tur kapıda bitmediği için. ~~Bu sırayla turun tek hareketli engeli
15'teki dönen kol olur (finalin hareketlisi soru, 7. bölüm).~~ **6 Aralık (Kemal):** final (18) de hareketli engelli (karar 6); turda iki
hareketli delik olur (15 ve 18). 14–16'nın çizgisi kulenin içinden geçer, önizlemede kesik çizgiyle duvarın
ardından görünür; merdivenin çizgisi yalnız inişin yeri (biçimi: dönen merdiven, karar 5).

**Adım 1 · üç oynanabilir taslak delik (5 Aralık 2026 akşam; öneri, `ajans/fener-arazi-onizleme`, PR #34; Kemal onaylamadı).**
Planın 1. adımındaki üç örnek: yokuş ve kuru ot, deniz, galeri. Turun yeni sırasında bunlar **8, 6 ve 14** (plandaki eski numaralarıyla 4,
10 ve 14). Yalnız `?fenerOnizleme=1` içinde: altta "Oyna: 6", "Oyna: 8", "Oyna: 14" düğmeleri (ya da adrese `&oyna=8`). Tur listesine, kayda,
pula bağlı değil. Fizik ve vuruş Stadyum'unki (`src/oyun/fizik.ts`; topa dokun, geri çek, bırak; güç sınırı aynı); kamera topu izler, parmakla
döndürülür. Dışarı giden top +1 ceza vuruşuyla son yerine döner; delikte vuruş ve yıldız yazar (Stadyum'un kuralıyla). Kod
`src/fener/deliklerTaslak.ts` (yerleşim ve ölçü), `src/fener/Oyna.tsx` (çizim ve oynanış). Pistler arazinin üstünde her zaman görünür;
arazi pistin altında düzlenir. Ad yok; "yer" yalnız yeri anlatır.

| Delik | Ne var (öneri) | Ölçü (DENEME) | Par · zorluk (DENEME) | Hesapla denenen |
|---|---|---|---|---|
| 6 · burnun ucu | kaya pist; deniz yanı kenarsız (düşen top denize: dışarı); kara yanında kiremit kenar; ortada maki öbeği düz yolu keser; delik deniz yanına yakın | pist 10 × 1,25 m; maki yarıçap 0,34 m, boy 0,55 m; delik deniz kenarından ≈ 0,3 m | 3 · orta | tek vuruşta giren yol var (arka kenardan sekip) |
| 8 · yamaç patikası | toprak patika: yokuş (güç yetmezse top geri yuvarlanır, başlangıcın arka kenarında durur), üstte sağa kıvrım; kıvrımın dış kenarı kuru ot şeridi (yavaşlatır); düzlükten sonra delik | yokuş 6 m'de 0,6 m (%10); kıvrım 2,5 × 2,5 m, kuru ot şeridi 0,6 m; son düzlük ≈ 4 m | 4 · zor | tek vuruşta yok; kıvrıma çıkan top ikinci vuruşta girer (67 farklı atış) |
| 14 · galeri | halka pist: içte fener odasının camı, dışta korkuluk; dikmelerin arasından geçen top dışarı; delik halkanın öbür yanında, başlangıçtan görünmez | korkuluk yarıçapı 3,0 m, cam 1,86 m (modelden), 48 dikme (kalınlık 3,2 cm; modelde sayılmadı); döşeme taş kadar hızlı | 4 · zor | ilk vuruş deliğin yanına gidebiliyor (173°), oradan ikinci vuruşta giren 462 atış |

Yüzeyler (DENEME; 3.2 yüzey tablosu; **9 Aralık'tan beri değerler `src/oyun/zeminler.ts`'te, 6.4 "Tek zemin tablosu"**): kaya ve galeri döşemesi betonun hızında (yavaşlama 0,4 m/s²; 9 Aralık: 0,65; 10 Aralık, Kemal: yine 0,4), toprak Stadyum'daki gibi (0,55; 9 Aralık: 1,0), kuru ot
1,6 (uzun çim gibi; kumdan az). Pistin kenarı Stadyum'daki ince kiremit bordür (8 cm). Galerideki dikmelerin fizikteki yeri modeldeki
dikmelerle birebir değil (modelde sayılmadı); delik yapılırken eşlenir.

**Adım 2 · 1, 16 ve 18 oynanabilir taslak; tur akşam (6 Aralık 2026; öneri, `ajans/fener-delikler-2`; Kemal onaylamadı).** İş (Kems, Kemal'in
6 Aralık isteği "Fener turu: sonraki delikler"): turun açılışı (1), fenerin içindeki dönen merdiven (16) ve final (18). Yapı Adım 1'deki gibi:
yalnız `?fenerOnizleme=1` içinde, altta "Oyna: 1 … Oyna: 18" (ya da adrese `&oyna=16`); tur listesine, kayda, pula bağlı değil. Kod
`src/fener/deliklerTaslak.ts` (yerleşim, ölçü, 18'in saati), `src/fener/Oyna.tsx` (çizim, oynanış, 18'in kanadı),
`src/fener/FenerOnizleme.tsx` (akşam, fenerin ışığı, 16'da kulenin kesiti). Fizik ve vuruş Stadyum'unki; yüzeyler oyunun değerleriyle
(`FIZIK`: toprak 0,55, taş ve kaya betonun 0,4'ü; çim 0,65 bu deliklerde yok). Ad yok; "yer" yalnız yeri anlatır.

| Delik | Ne var (öneri) | Ölçü (DENEME) | Par · zorluk (DENEME) | Hesapla denenen (oyunun fiziğiyle) |
|---|---|---|---|---|
| 1 · kulenin kapısı | avlunun toprağında düz, kısa pist; kapının basamağının dibinden avlunun yola bakan açık yanına; engel yok, delik sonda ortadan biraz sağda; çalıların arasından geçer (modelden ölçüldü). Kamera başta deliğin ötesinden kapıya bakar (topun arkası kulenin duvarı) | pist 5 × 0,9 m | 2 · kolay | tek vuruşta giren 33 atış (2 880 denemede; kenardan sekip); kalan toptan ikinci vuruşta giren 1 861 |
| 16 · dönen merdiven | top galerinin hemen altındaki üst sahanlıktan basamaklara itilir; basamakların üstü inişe doğru hafif eğik, top durmadan basamak basamak dönerek iner; ortada taş direk, dışta kulenin duvarı; alt sahanlık kapının eşiği hizasında, delik kapının önünde; sahanlığın sonunda kiremit kenar. Oynarken kulenin kameraya bakan yarısı kesilir (mimari kesit gibi), kamera kulenin dışında topla döner ve iner | ~~60 basamak (≈ 0,25 m), 2 tur~~ **45 basamak (≈ 0,33 m), bir buçuk tur** (Kemal, 7 Aralık: iniş ≈ 8 sn); basamak 12° (tur başına 30); iç yarıçap 2,05 m, direk 0,3 m; üst sahanlık kulenin dibinden 16,4 m, alt 1,5 m (kapının eşiği, modelden); basamak eğimi %12 | 2 · kolay (nefes) | 432 ilk vuruşun 210'u alt sahanlığa iner (öbürleri zayıf ya da geriye: üstte kalır); ~~iniş 7,3–14,6 sn (ortanca 10,5)~~ **bir buçuk turla (7 Aralık) aynı 210 top iner; iniş 5,3–12,9 sn (ortanca 8,3)**; tek vuruşta giren yok; alt sahanlıkta duran beş ayrı yerin beşinden de ikinci vuruşta giren yol var (bir buçuk turla 32–49 atış; önce 29–48) |
| 18 · burnun tepesi (final) | kaya pist tepeye çıkar; ortada iki kaya, aralarında dar geçit; geçidin önünde menteşeli ahşap kanat (sağdaki kayaya bağlı). Fenerin ışığı döner; ışık tepeye yaklaşınca kanat açılır (kayanın yüzüne yatar), ışık geçince kapanır. Geçitten sonra kısa yokuş (kubbe), delik tam tepede (118 m). Işık tepeyi süpürürken pist aydınlanır | pist 10,2 × 1,3 m; geçit 0,42 m; kanat 0,44 m; kubbe 1,2 m'de 0,12 m; ışığın bir turu 8 sn: kapalı 4,4 sn, açılış 0,6, açık 2,4, kapanış 0,6 | 4 · en zor | geçit zamanlamayı ister: düz vuruşta top yalnız belli anlarda geçer (16 an × 11 güç tablosunda 41 / 176); tek vuruşta giren 12 atış (23 040 denemede, 8 ayrı anda); ikinci vuruşta giren 5 839 (geçidi geçip deliğin 0,14 m yakınında duran toptan) |

*Yerleşim ve belgeyle farklar:* 1 belgedeki yerde (kulenin kapısı, 108 m). 16 belgede "125 → 108 m"; modelde kapının eşiği kulenin dibinden
≈ 1,5 m yukarıda (dışarıdan basamakla çıkılır), bu yüzden iniş ≈ 124,4 → 109,5 m. 18 belgede "116 → 118 m"; pist tepenin düzlenmiş üstünde
(118 m, yarıçap 9,5 m; arazi pistin altında düzlenir, Adım 1'deki gibi), çıkış yalnız kubbenin kısa yokuşu (0,12 m). Haritadaki patika 18'in
pistinin başında biter (pist patikanın son parçasında durur). Kaya ve maki taslak pistlerin üstüne düşmez (önizlemede yerleri biraz değişti).

*18'in kanadı neden döner:* geçidi yana kayan bir kapak kapatsaydı geçitte duran topu kayaya sıkıştırırdı (hesapla denendi: top kayanın
içine itiliyordu). Menteşeli kanat Stadyum 15'teki kapı gibi topu önünden iter; geçitte duran top kapanışta başlangıç yanına itilir.

*Akşam (karar 8; yalnız görünüş, DENEME):* gök ayrı bir kubbe (ufukta kiremidin açık tonu, yukarıda lacivert), güneş batıda denizin üstünde
alçakta, sıcak ışık; fener odasının lambası yanar. Fenerin ışığı lambadan çıkan, uzaklaştıkça sönen bir huzme; tepeye doğru hafif aşağı
eğik (lamba ≈ 127 m, tepe 118 m); yere düştüğü yeri aydınlatır. Işığın açısı 18'in saatine bağlı (`FENER_ISIK`); önizlemede de döner, kanat
açılıp kapanır. Önceki görüntüler (Adım 0 ve 1) gündüz; değiştirilmedi.

*Denenmedi:* gerçek telefon; 16 ve 18'i parmakla baştan sona oynamak (bilgisayardaki tarayıcı yazılımla çizdiği için çok yavaş; görüntüler
zamanı ileri saran deneme kancasıyla alındı, `?bot=1`); telefonda akıcılık (16'nın merdiveni ≈ 300 parça, tek çizime birleştirildi;
7 Aralık'tan beri 45 basamakla ≈ 250).

*Kemal'in cevapları (7 Aralık; 7. bölümdeki üç soru):* (1) **16 kısalır, ≈ 8 sn** (seçenek (b)): merdiven bir buçuk tur, 45 basamak
(`MERDIVEN.basamak`; basamağın açısı 12° ve eğimi %12 aynı, yüksekliği ≈ 0,33 m; hepsi DENEME). Aynı ölçüm (432 ilk vuruş, 36 yön ×
12 güç): alt sahanlığa inen 210 (önce de 210), ortanca iniş 8,3 sn (önce 10,5); tek vuruşta giren yok, alt sahanlıkta duran beş yerin beşinden
ikinci vuruşta giren yol var. Aynı süreyi 60 basamağı 9°'ye sıkıştırmak da veriyordu (ortanca 8,3); basamağın biçimi değişmesin ve parça
azalsın diye basamak sayısı azaltıldı. Görüntüler yenilendi (`docs/galeri/fener-oyna/` 7–9; eskiler `docs/galeri/eski/fener-16-iki-tur/`).
(2) **18'de ışığın hızı ve geçidin süresi böyle kalır** (bir tur 8 sn, geçit 2,4 sn açık). (3) **1'in kamerası böyle kalır.**

**Taslak tur (8 Aralık 2026; öneri, `ajans/ana-ekran-turlar`; Kemal'in isteği).** Ana ekran → Turlar'da Stadyum'un altında **Deniz Feneri ve
Fener Burnu** kartı ("Taslak tur · par DENEME"): 18 kutu, hazır delikler (1, 6, 8, 14, 16, 18) dolu, öbürleri kesik çizgili ve "Yakında:
2–5 · 7 · 9–13 · 15 · 17". "Başla" hazır delikleri sırayla oynatır; yapılmayanlar turda atlanır (Stadyum'un çizilmemiş deliklerindeki gibi).
Sahne ve oynanış `?fenerOnizleme=1`'inki (`src/fener/FenerTuru.tsx` aynı sahneyi kullanır); önizleme sayfası değişmedi. Par ve zorluk
taslak deliklerinki (2, 3, 4, 4, 2, 4; toplam 19; hepsi DENEME). Delik sonunda kart (vuruş, par, yıldız, "Sonraki delik"), sonda skor
listesi. Taslak olduğu için **pul, tur kaydı ve kilit ilerlemesi yok**; yalnız kaldığı delik telefonda hatırlanır (`minigolf.fenerTaslakTur`;
Turlar'da "Kaldığın yer", düğme "Devam et"). Turun asıl açılışı (adım 5, `TURLAR`'da `hazir: true`, 30 yıldız kilidi) değişmedi;
taslak kart kilidin dışında (7. bölümde soru).
9 Aralık 2026 (Kems'in işi, Kemal: Fener yeniden açıldı, taslak değil): oyun ekranının üstündeki "TASLAK TUR · ölçü, par, zorluk DENEME" yazısı
kalktı. Turlar'daki karttaki ve tur sonundaki "taslak" yazıları bu işin dışında kaldı, duruyor (Kemal'e soruldu).

**Plan (8 Aralık 2026, taslak, Kemal onayında):** kalan 12 deliğin (2, 3, 4, 5, 7, 9, 10, 11, 12, 13, 15, 17) planı Kems Ajans Oyun
Tasarımcısı'nın taslağı: `plan/fener-turu-plani.md`; kuşbakışı krokiler ve genel harita `galeri/fener-plan/` (galeride "Fener turu planı").
Sıra, yer, zorluk ve par yukarıdaki Adım 0 tablosuyla aynı; ölçüler DENEME, ad yok. Bayrak kuralı (Kemal): her yeşilde tek delik, tek bayrak,
bayrak deliğin içinde; yeşilin dışında bayrak yok. Soruları 7. bölümde.

**Adım 3 · 5, 9 ve 12 oynanabilir taslak (8 Aralık 2026; öneri, `ajans/fener-plan-5-9-12`; Kemal onaylamadı).** Planın ilk kodlanacak
üç deliği (üç nefes deliği; yeni parça yok). Adım 1 ve 2'deki gibi: `?fenerOnizleme=1` → "Oyna: 5", "Oyna: 9", "Oyna: 12" (ya da `&oyna=9`).
Kod `src/fener/deliklerTaslak.ts` (`delik5`, `delik9`, `delik12`; Fener deliklerinin tek listesi `TASLAK_DELIKLER`). Fizik ayarlarına dokunulmadı.
Turlar'daki taslak Fener kartı da güncellendi (`src/fener/turKaydi.ts` → `FENER_HAZIR`): dolu kutular 1, 5, 6, 8, 9, 12, 14, 16, 18; "Yakında: 2–4 ·
7 · 10–11 · 13 · 15 · 17"; taslak turun par toplamı 25 (DENEME).

| Delik | Ne var (öneri) | Ölçü (DENEME) | Par · zorluk (DENEME) | Hesapla denenen (oyunun fiziğiyle) |
|---|---|---|---|---|
| 5 · alt taş set | düz toprak pist; arka kenarı setin kuru taş duvarı (pistten iki yana 0,4 m taşar); engel yok; pist denize doğru | 4,5 × 1,2 m; delik duvardan 0,8 m; duvar 0,3 m yüksek, 0,12 m kalın | 2 · kolay | 1220 ilk vuruşta 22'si deliğe girer; düz vuruşta güç %39–49 ve %61–80 girer; dışarı yok |
| 9 · üst taş set | düz toprak pist, ucu yarım daire; arkası kavisli kuru taş duvar (12 parça); fazla güçlü top yaydan ortaya döner | 5,65 × 1,3 m; delik yayın merkezinden 0,2 m önde; duvar 5'teki gibi | 2 · kolay | 1220 ilk vuruşta 23'ü girer; düz vuruşta güç %43–53 girer |
| 12 · bekçi evinin önü | 1'in eşi: düz toprak pist, dört yanı kiremit kenar; evin önünden batıya, kapısına doğru; ev yalnız görünüş | 5 × 1,0 m; delik uçtan 0,7 m | 2 · kolay | 1220 ilk vuruşta 29'u girer; çok güçlü vuruş kenarı aşıp dışarı gidebilir (11; 1'de de böyle, 21) |

*Yer:* 5 ve 9 Adım 0'daki taş setlerin düzlüğünde (`DUZLUKLER[0]`, `[1]`), doğrultu haritadaki kaba çizgi. 12'nin yeri modelden ölçüldü: evin önü
(saçak dahil) kulenin ekseninden ≈ 2,5 m güneyde, avlunun güney duvarı ≈ 6,5 m'de; pistin ortası 4,6 m'de, başlangıç kulenin 2,5 m batısında.
Dikey ekranda ev ve pist birlikte sığmadığı için kamera topun arkasından bakar, evin köşesi sağda görünür (parmakla çevrilir).
*Tarayıcıda (390 × 844):* bot üç deliği fareyle oynadı (topa dokun, geri çek, bırak): 5 ve 9 bir vuruşta, 12 iki vuruşta deliğe girdi; zaman
deneme kancasıyla (`?bot=1`) ileri sarıldı. Görüntüler `galeri/fener-oyna/` 16–21. *Denenmedi:* gerçek telefon.

**Adım 4 · 2, 3 ve 4 oynanabilir taslak (8 Aralık 2026 gece; öneri, `ajans/fener-2-3-4`; Kemal onaylamadı).** Kemal (8 Aralık soru turu):
"Minigolf: 3. tur planıyla paralel"; Fener'in kalan delikleri ilerler. Planın sırasıyla turun başı: 2, 3, 4. Krokiler plandaki gibi
(`galeri/fener-plan/delik-02/03/04.svg`), ölçüler kroki ölçeğinden okundu. `?fenerOnizleme=1` → "Oyna: 2", "Oyna: 3", "Oyna: 4" (ya da `&oyna=3`).
Kod `src/fener/deliklerTaslak.ts` (`delik2`, `delik3`, `delik4`; ölçüler `BAS_DELIKLER`). Fizik ayarlarına dokunulmadı. Turlar'daki taslak Fener
kartı: dolu kutular 1–6, 8, 9, 12, 14, 16, 18; "Yakında: 7 · 10–11 · 13 · 15 · 17"; taslak turun par toplamı 35 (DENEME).

| Delik | Ne var (öneri) | Ölçü (DENEME) | Par · zorluk (DENEME) | Hesapla denenen (oyunun fiziğiyle) |
|---|---|---|---|---|
| 2 · avlu duvarının dışı | L pist: avlunun açık yanından güneye, duvarın ucunda sağa (batıya); ikinci kolun iç kenarı avlunun duvarı; duvarın ucu köşede pistin içine 0,4 m taşar, yanında 0,7 m aralık | ilk kol 5,6 m, ikinci kol 3,5 m (kroki 6 m), en 1,1 m; delik kolun ucundan 0,6 m, duvardan 0,3 m; pist avlunun zemininden 0,4 m yüksek toprak yatak | 3 · orta | 9000 ilk vuruşta hiçbiri girmez (düz çizgi kapalı); bot iki vuruşta girdi; dışarı yok |
| 3 · avludan yamaca iniş | düz başlangıç, yokuş aşağı iniş (%10, 8'in oranı), sonra 14° sağa kıvrım; kıvrımda maki öbeği; delik kıvrımdan sonra | ≈ 10,5 m (düz 2 m, iniş 3,66 m, kıvrım 4,9 m), en 1,1 m; iniş 0,37 m; maki yarıçapı 0,3 m | 3 · orta | 9000 ilk vuruşta 34'ü girer; 5'i dışarı (çok hızlı top deliğin ağzından sekip uçtaki kenarı aşıyor) |
| 4 · yamaç, zeytin ağaçları | iki iniş (%8; top yokuşta durmaz), arada düz kıvrım (23° sağa); ilk inişte iki zeytin gövdesi sırayla solda ve sağda; ikinci inişin dış kenarı kuru ot şeridi; delik en alttaki düz yeşilde | ≈ 13,2 m, en 1,24 m; inişler 0,43 ve 0,31 m; gövde yarıçapı 0,26 m; kuru ot 0,3 m | 4 · zor | 9000 ilk vuruşta 29'u girer; 3'ü dışarı (3'teki gibi) |

*Yer:* 2'nin yeri modelden ölçüldü: avlunun güney duvarının dış yüzü kulenin ekseninden 7,03 m güneyde, doğu ucu 7,03 m doğuda, duvar 1,1 m.
Duvarın dışında modelin kayaları zeminden 0,32 m'ye kadar çıkıyor; pist bu yüzden 0,4 m yüksek bir toprak yatak (kayalar yatağın içinde kalır).
Kayalar batıya doğru yükseldiği için (0,4–0,85 m) ikinci kol krokideki 6 m yerine 3,5 m kaldı. 3 avlunun güneybatısındaki düzlükte başlar; iniş ve
yeşil yamaçta. Avlunun düzlüğü 29 m'ye kadar yumuşak geçtiği için 3'ün altına avlunun düzlüğünden sonra uygulanan bir düzlük eklendi
(`src/fener/arazi.ts` → `DUZLUKLER`, `sonra`; yeşilin hemen altı). 4 yamacın ortasında, zeytinlerin arasında; altında 8'deki gibi bir düzlük.
Pistin üstü her yerde arazinin üstünde (en az 5 cm); yokuşların altı toprak dolguyla kapalı (yandan bakınca pist havada durmuyor).
*Tarayıcıda (390 × 844):* bot üç deliği fareyle oynadı (topa dokun, geri çek, bırak): 2 iki vuruşta, 3 ve 4 bir vuruşta deliğe girdi (bot nişanı
kusursuz; insan için 3 ve 4'te tek vuruş nadir). Zaman deneme kancasıyla ileri sarıldı. Görüntüler `galeri/fener-oyna/` 22–27; ana ekran → Turlar →
Fener → Başla ile 1'den sonra 2 açıldı (`ekranlar/ana-ekran-fener-delik-2-390x844.jpg`). *Denenmedi:* gerçek telefon.

**Adım 5 · 7 ve 10 oynanabilir taslak (8 Aralık 2026 gece; öneri, `ajans/fener-7-10`; Kemal onaylamadı).** Kems'in işi: kalan deliklerden
sıradaki ikisi (7, 10). Krokiler plandaki gibi (`galeri/fener-plan/delik-07.svg`, `delik-10.svg`), ölçüler kroki ölçeğinden okundu.
`?fenerOnizleme=1` → "Oyna: 7", "Oyna: 10" (ya da `&oyna=7`). Kod `src/fener/deliklerTaslak.ts` (`delik7`, `delik10`; ölçüler `DELIK_7_10`).
Fizik ayarlarına dokunulmadı. Turlar'daki taslak Fener kartı: dolu kutular 1–10, 12, 14, 16, 18; "Yakında: 11 · 13 · 15 · 17"; taslak turun
par toplamı 42 (DENEME). **7'nin biçimi açık soru** (7. bölüm, "7: kıyı kayalığındaki delik nasıl olsun?"); taslak planın önerdiği (a) ile
kuruldu; Kemal (b) ya da (c) derse kaya dili ya da uzun yol çıkar.

| Delik | Ne var (öneri) | Ölçü (DENEME) | Par · zorluk (DENEME) | Hesapla denenen (oyunun fiziğiyle) |
|---|---|---|---|---|
| 7 · kıyı kayalığı | kaya pist kıyı boyunca kuzeye: sağı kara (kenarlı), solu girinti (kenarsız); kolun ucunda sola dönen bant denize uzanan sekiye çıkar, delik sekide. Uzun yol: kolun ucuna gidip banttan sekiye (kuzeydeki kenar korur). Kısa yol: kolun ortasından girintinin ağzındaki dar ~~kaya dilinin~~ tahta köprünün (9 Aralık 2026, Kemal) üstünden sekiye (iki yanı su, korkuluksuz). Pistten düşen top suya: dışarı (+1, son yerine) | kol 9,06 × 0,9 m; bant 2 × 0,9 m; seki 2 × 3,55 m; köprü 0,28 m eninde, ≈ 2,9 m (iki ucu kola ve sekiye 0,15 m oturur); pistin üstü denizden 0,4 m yukarıda | 4 · zor | 9000 ilk vuruşta hiçbiri girmez; 5855'i suya düşer (her yön sayıldı). Uzun yol: kolun yönündeki vuruşların 191'i kolun ucunda durur, oradan 311 vuruş sekiye, 3'ü deliğe gider. Kısa yol: arka kenardan sekip dilin üstünden sekiye çıkan ilk vuruş var, ikinci vuruşta delik |
| 10 · avlunun dışındaki kayalar | geniş toprak pist avlunun batı duvarının dışında kuzeye, üstte sağa kıvrım; yolun ortasında iki kaya, aralarında dar kapı (18'in geçidinin sabit eşi); sağdaki kayanın yanında yan geçit, ardında kuru ot cebi (topu yavaşlatır). Eğim yok | ≈ 11,5 m (düz 6,5 m, kıvrım 28,5° sağa, 5 m), en 2 m; kapı 0,44 m; yan geçit 0,56 m; kayalar 0,5 m yüksek, 0,9 m derin; kuru ot cebi 0,56 × 1,2 m | 3 · orta | 9000 ilk vuruşta 26'sı girer; 4'ü dışarı (çok güçlü top deliğin ağzından sekip uçtaki kenarı aşıyor; 3 ve 12'deki gibi) |

*Yer (9 Aralık 2026'dan beri):* gerçek kıyıda; kolun deniz kenarı kıyı çizgisinin üstünde, batısı (girinti, bant, seki) sahnenin denizi; aşağıdaki eski yer anlatımı geçmiştir. *Eski yer:* 7 Adım 0'daki kıyı kayalığının sekisinde (`DUZLUKLER[2]`, denizden 3 m), kıyı boyunca; sekinin batı ucu kıyı çizgisinden ≈ 1–2 m içeride.
Arazinin ızgarası (3 m) 2 m'lik girintiyi oyamadığı için pist sekiden 0,4 m yüksek kaya yatak, aradaki girinti ve dış yanlar sekinin üstünde
sığ su olarak çizildi (yalnız görünüş; fizikte su yok, düşen top dışarı). 10 avlunun düzlüğünde; avlunun batı duvarının dış yüzü modelden kulenin
ekseninden 11,03 m batıda, pist duvardan 2,5–3,6 m açıkta (modelin duvar dibindeki kayaları pistle duvarın arasında kalır). Arazi değişmedi.
*Tarayıcıda (390 × 844):* bot iki deliği fareyle oynadı: 7 iki vuruşta (uzun yol: ilk vuruş kolun ucundaki kenardan banda, ikinci deliğe), 10 bir
vuruşta deliğe girdi (bot nişanı kusursuz; insan için 10'da tek vuruş nadir). Zaman deneme kancasıyla ileri sarıldı. Görüntüler
`galeri/fener-oyna/` 28–31; Turlar'daki kart `ekranlar/ana-ekran-fener-turlar-7-10-390x844.png`. *Denenmedi:* gerçek telefon; 7'de kısa yolun
(kaya dili) tarayıcıda parmakla oynanması (yalnız hesapla denendi).

**Adım 6 · 13 oynanabilir taslak (8 Aralık 2026 gece; öneri, `ajans/fener-13`; Kemal onaylamadı).** Kems'in işi: kalan deliklerden sıradaki (13).
Kroki plandaki gibi (`galeri/fener-plan/delik-13.svg`), ölçüler kroki ölçeğinden okundu. `?fenerOnizleme=1` → "Oyna: 13" (ya da `&oyna=13`).
Kod `src/fener/deliklerTaslak.ts` (`delik13`; ölçüler `DELIK_13`). Fizik ayarlarına dokunulmadı; yeni parça yok (6'daki maki, 10'daki kıvrım).
Turlar'daki taslak Fener kartı: dolu kutular 1–10, 12–14, 16, 18; "Yakında: 11 · 15 · 17"; taslak turun par toplamı 45 (DENEME). Planda 13 için
açık soru yoktu.

| Delik | Ne var (öneri) | Ölçü (DENEME) | Par · zorluk (DENEME) | Hesapla denenen (oyunun fiziğiyle) |
|---|---|---|---|---|
| 13 · avlunun yola bakan yanı | toprak pist avlunun doğusunda kuzeye, üstte hafif sola kıvrım; yola bakan (doğu) yanı baştan sona kenarsız, pistten çıkan top dışarı (+1, son yerine); sol yanda kiremit kenar; pistin içinde sol kenara yakın iki çalı (biri düz bölümde, biri kıvrımda) topu açık yana sıkıştırır; delik açık kenara yakın. Eğim yok | ≈ 9 m (düz 4,5 m, kıvrım 15° sola, 4,6 m), en 1,2 m; çalı yarıçapı 0,27 m, 0,55 m yüksek; delik açık kenardan ≈ 0,4 m, uçtan ≈ 0,85 m | 3 · orta | 9000 ilk vuruşta hiçbiri girmez (düz çizgiyi ilk çalı kapatır); 5331'i dışarı (her yön sayıldı). Düz yöne yakın (±10°) vuruşta güç %40'a kadar dışarı yok, %45'ten sonra çoğu dışarı (çalının yanından geçen top kıvrımı aşıp açık yandan düşer); kıvrıma bırakılan 76 ilk vuruşun hepsinden ikinci vuruşta giren yol var |

*Yer:* avlunun düzlüğünde. Modelde avlunun kuzey ve güney duvarı kulenin ekseninden 7 m doğuda biter, doğu yanı açıktır; açık yanın dışında
modelin çalı öbekleri (x ≈ 9,4–11,7 m) durur. Pist bunların doğusunda: başlangıç kulenin ekseninden 13 m doğu, 3,6 m güney; uç 11,8 m doğu,
4,7 m kuzey. Haritadaki kaba çizgi (11–12 m doğu) modelin çalılarının üstüne düştüğü için ≈ 1 m doğuya kaydı. Arazi değişmedi.
*Plandan fark:* krokide pistin solunda "avlu duvarının ucu" var; modelde duvarlar pistin 5 m batısında bitiyor, pistin yanına düşmüyor.
Duvar eklenmedi (modelde olmayan duvar çizilmez); sol yanı kiremit kenar ve modelin çalı öbekleri tutuyor.
*Tarayıcıda (390 × 844):* bot deliği fareyle oynadı (topa dokun, geri çek, bırak): iki vuruşta girdi (ilk vuruş çalının sağından kıvrımın başına,
ikincisi deliğe); zaman deneme kancasıyla ileri sarıldı. Görüntüler `galeri/fener-oyna/` 32–34; Turlar'daki kart
`ekranlar/ana-ekran-fener-turlar-13-390x844.png`. *Denenmedi:* gerçek telefon; insan elinin ilk vuruşta kıvrıma bırakma payı (güç aralığı dar,
yalnız hesapla bakıldı). *Açık soru:* 7. bölüm, "13: kıvrımın dış yanı".

**Adım 7 · 11 oynanabilir taslak (9 Aralık 2026; öneri, `ajans/fener-11`; Kemal onaylamadı).** Kems'in işi: kalan deliklerden sıradaki (11).
Kroki plandaki gibi (`galeri/fener-plan/delik-11.svg`), ölçüler kroki ölçeğinden ve fenerin modelinden. `?fenerOnizleme=1` → "Oyna: 11" (ya da
`&oyna=11`). Kod `src/fener/deliklerTaslak.ts` (`delik11`; ölçüler `DELIK_11`). Fizik ayarlarına dokunulmadı; yeni parça: yarıçap yönünde eğik
döşeme dilimi (`egikDilim`, 16'daki dilimin 90° çevrilmiş hâli). Kamera 16'daki kule kamerası: top kuleyi dolanırken kamera da kulenin dışında
onunla döner (kulenin ya da bekçi evinin içine girmez). Turlar'daki taslak Fener kartı: dolu kutular 1–14, 16, 18; "Yakında: 15 · 17"; taslak
turun par toplamı 49 (DENEME). Planda 11 için açık soru yoktu; eğimin oranı 7. bölümde soru.

| Delik | Ne var (öneri) | Ölçü (DENEME) | Par · zorluk (DENEME) | Hesapla denenen (oyunun fiziğiyle) |
|---|---|---|---|---|
| 11 · kulenin çevresi | toprak pist kulenin dibini kuzeydoğu yanda dolanır (kapının önünden kuzeye, bekçi evinin duvarına kadar); iç kenarı kulenin taş kaidesi (top yüzlerinden seker), dış kenarı kiremit kenar; pist dışa doğru eğik, top kuleden uzaklaşmak ister; delik kulenin ardında, kaideye yakın, başlangıçtan görünmez | 92° yay (orta çizgide ≈ 6,5 m); dış yarıçap 4,7 m; en 1,3 m (kaidenin köşelerinde) – 1,56 m (yüzlerinin ortasında); yan eğim %4 (1,3 m'de 5,2 cm); delik kaidenin yüzünden 0,34 m, uçtan ≈ 10° | 4 · zor | 9000 ilk vuruşta 28'i girer (kaideden ya da dış kenardan sekerek; hepsi güç %64 ve üstü); 8'i dışarı (çok güçlü top deliğin ağzından sekip uçtaki kenarı aşıyor; 3, 10 ve 12'deki gibi). Başlangıca bırakılan top yerinde durur (eğim yavaşlamadan küçük); pistte duran 8964 topun 2785'i dış kenarın dibinde. İkinci vuruş: duran toplardan seçilen 61 yerin hepsinden giren yol var |

*Yer:* avlunun düzlüğünde, kulenin dibinde. Modelde kulenin kapısı 0°'de (doğu, yola bakar; 1'in pisti kapının önünden doğuya gider), bekçi evinin
doğu duvarı ≈ -110°'de (açılar kulenin ekseninde, doğudan kuzeye). Pist ikisinin arasında: -12°'den -104°'ye (krokide ≈ 100°; evin duvarı yüzünden
8° kısa). Arazi değişmedi.
*Plandan fark:* krokide kule 2,85 m yarıçaplı bir daire, iç kenar kavisli duvar. Modelde kulenin dibindeki taş kaide **sekizgen**: köşeleri
kulenin ekseninden 3,4 m, yüzleri 3,14 m, 1,2 m yüksek. Modelde olmayan kavisli duvar çizilmedi; pistin iç kenarı kaidenin kendisi (üç düz yüz,
aralarında iki köşe; köşeden seken top yön değiştirir). Kaide krokidekinden geniş olduğu için pist dışa kaydı (iç kenar 3,14–3,4 m, dış 4,7 m).
*Tarayıcıda (390 × 844):* bot deliği fareyle oynadı (topa dokun, geri çek, bırak). Tek vuruşta giren yol olduğu için botun ilk vuruşu girmeyen
vuruşlarla sınırlandı (insan oynayışına yakın olsun): ilk vuruş dış kenardan sekip deliğin ≈ 7 cm yanına, ikincisi deliğe (2 vuruş). Zaman deneme
kancasıyla ileri sarıldı. Görüntüler `galeri/fener-oyna/` 35–37; Turlar'daki kart `ekranlar/ana-ekran-fener-turlar-11-390x844.png`.
*Denenmedi:* gerçek telefon; eğimin elde nasıl hissettirdiği (yalnız hesapla ve botla bakıldı). *Açık soru:* 7. bölüm, "11: yan eğim".

**Adım 8 · 15 oynanabilir taslak (9 Aralık 2026; öneri, `ajans/fener-15`; Kemal onaylamadı).** Kems'in işi: kalan deliklerden sıradaki (15).
Kroki plandaki gibi (`galeri/fener-plan/delik-15.svg`), ölçüler kroki ölçeğinden ve fenerin modelinden. `?fenerOnizleme=1` → "Oyna: 15" (ya da
`&oyna=15`). Kod `src/fener/deliklerTaslak.ts` (`delik15`; ölçüler `DELIK_15`). Fizik ayarlarına dokunulmadı; yeni parça: lambanın altında dönen
kol (göbeğin ekseninde döner, fizikte 18'deki kanat gibi hareketli kutu). Turun ilk hareketlisi. Turlar'daki taslak Fener kartı: dolu kutular
1–16, 18; "Yakında: 17"; taslak turun par toplamı 52 (DENEME). Ekranda yeni yazı: 15'te ipucu "Kol geçince vur; topa dokun, geri çek, bırak"
(İngilizcesi de eklendi). **Planın sorusu 1 (kolun hızı) cevaplanmadı; taslak önerilen (a) ile kuruldu** (7. bölüm); Kemal (b) ya da (c) derse
yalnız kolun saati değişir.

| Delik | Ne var (öneri) | Ölçü (DENEME) | Par · zorluk (DENEME) | Hesapla denenen (oyunun fiziğiyle) |
|---|---|---|---|---|
| 15 · fener odası | halka taş pist lambanın altındaki göbeğin çevresinde; dış kenarı camlı duvar (top camdan seker); başlangıçla deliğin arasındaki kısa yolu kiremit kenar kapatır, top halkayı uzun yoldan (üç çeyrek) dolanır; göbekten çıkan kol halkanın üst yarısını süpürür: fenerin ışığıyla birlikte ileri gider, yayın sonunda geri döner (8 sn'de bir gidip gelir); kolun ucuyla cam arasında dar aralık; delik kenarın öbür yanında. Eğim yok | camın köşeleri 1,75 m (16 köşe, yüzleri 1,716 m; modelden); göbek 0,55 m, 0,15 m yüksek; kol göbekten 1,6 m'ye, 0,12 m yüksek, 7 cm kalın; kolun ucuyla cam arasında ≈ 0,12 m; başlangıç ve delik eksenden 1,2 m; kolun yayı 180° (başlangıca ve deliğe 40° kala döner) | 3 · orta | 16 an × 360 yön × 25 güç = 144 000 ilk vuruşta 8'i girer (6 ayrı anda), dışarı yok. Kolsuz halkada aynı başlangıçtan kolun yayını aşan 1 336 vuruş var; kolla 16 anda denenince %11 (kol yayın başında, başlangıcın önündeyken) ile %39 (kol ileri giderken, yayın ortasında) arası yine geçiyor, öbürleri kola takılıp geride kalıyor. Top hiçbir anda kolla camın ya da göbeğin arasında sıkışmadı (40 sn'yi bulan vuruş yok). İkinci vuruş: ilk vuruşlardan duran toplardan halka boyunca seçilen 40 yerin 21'inden giren yol var (2 an × 120 yön × 25 güç); kolun yayını geçmiş her yerden var, başlangıcın çevresinden (155–240°) yok ya da çok az |

*Yer:* fenerin tepesindeki camlı oda (fener odası), kulenin dibinden 18,2 m yukarıda (≈ 126 m; Adım 0'daki "≈ 125 m"). Modelden ölçüldü: odanın
döşemesi camın altındaki kırmızı duvarın üstü (galerinin döşemesi 17,3 m); camlı duvar 16 köşeli, 18,2–20,6 m; çerçevenin dikmeleri camın üstünde
(içeri ≤ 7 mm taşar; fizikte yok sayıldı); lamba odanın ortasında, döşemeden 0,2 m yukarıda başlar (18,4–20 m, tabanı 0,70 m yarıçaplı). Açılar
krokiden: krokinin kuzeyi yukarıdan 20° sola, açılar buraya +20° ile geçti; kenar 155°'de, başlangıç 200°'de, delik 100°'de (doğudan güneye doğru).
Modelde odanın camlı bölümü içi dolu bir blok: tabanı odanın döşemesiyle aynı yükseklikte olduğu için pistin taşı 3 mm üstünde çizilir. Oynarken
fener odasının kameraya bakan yarısı (cam, çerçeve, lamba, çatı) döşemenin üstünde kesilir (16'daki kesit gibi; modelin camı koyu ve saydam değil);
kamera camın dışında, topla birlikte lambanın çevresinde döner (16 ve 11'deki kule kamerası; burada odanın ortasına doğru bakar). Arazi değişmedi.
*Plandan fark:* krokide "lamba" bir kaide; modelde lambanın kaidesi yok, lamba döşemeden 0,2 m yukarıda durur. Kaide çizilmedi (modelde olmayan
yapı çizilmez); lambanın altında yalnız kolun alçak göbeği var (minigolf parçası, lambanın altına sığar). Kol krokideki gibi "döner", ama tam tur
dönemez: kısa yolu kapatan kenara çarpar. Bu yüzden halkanın üst yarısında (240°–60°) gidip gelir; ileri giderken ışıkla aynı yönde ve hızda
döner, yayın ortasında ışıkla aynı yöne bakar (15 oynanırken ışığın saati kolunkidir).
*Tarayıcıda (390 × 844):* bot deliği fareyle oynadı (topa dokun, geri çek, bırak). Kolun saati deneme kancasıyla (`?bot=1`) durduruldu, vuruşla
birlikte ileri sarıldı (bot vuruşu hesaplarken kolun yerini bilsin; bu kanca için oyunda saat durunca top da bekler). İlk vuruş kol ileri giderken
onun ardından halkayı dolanıp deliğin ≈ 0,3 m yanına, ikincisi deliğe (2 vuruş; bot nişanı kusursuz). Görüntüler `galeri/fener-oyna/` 38–40;
Turlar'daki kart `ekranlar/ana-ekran-fener-turlar-15-390x844.png`. *Denenmedi:* gerçek telefon; kolu elle zamanlamanın zorluğu (yalnız hesapla ve
botla bakıldı); telefonda kesitin akıcılığı.

**Adım 9 · 17 oynanabilir taslak (9 Aralık 2026; öneri, `ajans/fener-17`; Kemal onaylamadı).** Kems'in işi: Fener'in son kalan deliği (17).
Kroki plandaki gibi (`galeri/fener-plan/delik-17.svg`), ölçüler kroki ölçeğinden (50 piksel = 1 m). `?fenerOnizleme=1` → "Oyna: 17" (ya da
`&oyna=17`). Kod `src/fener/deliklerTaslak.ts` (`delik17`; ölçüler `DELIK_17`). Fizik ayarlarına dokunulmadı; yeni parça yok (8'deki yokuş, 6 ve 7'deki
kenarsız yan, kuru ot). **Bununla Fener'in 18 deliğinin hepsi oynanabilir taslak:** Turlar'daki taslak Fener kartında 18 kutunun hepsi dolu,
"Yakında" yerine "18 deliğin hepsi taslak"; taslak turun par toplamı 56 (DENEME; Adım 0 tablosuyla aynı). Ekranda yeni yazı (İngilizcesi de):
Turlar'daki "18 deliğin hepsi taslak" ve tur sonundaki "Bu turun 18 deliğinin hepsi taslak. Taslak tur: pul ve yıldız kaydı yok." (eski yazı
"öbürleri yakında" diyordu). Planda 17 için açık soru yoktu; sırtın eni 7. bölümde soru. Turun asıl açılışı (`TURLAR`'da `hazir: true`, 30 yıldız
kilidi) değişmedi.

| Delik | Ne var (öneri) | Ölçü (DENEME) | Par · zorluk (DENEME) | Hesapla denenen (oyunun fiziğiyle) |
|---|---|---|---|---|
| 17 · burnun sırtı | dar toprak sırt, tepeye doğru: kısa başlangıç düzlüğü, yokuş yukarı, üstte düzlük ve delik. İki yanı baştan sona kenarsız: sırttan düşen top dışarı (+1, son yerine); kenar yalnız başlangıcın arkasında ve sırtın ucunda. Ortası en dar. Yokuşun sol kenarında kısa kuru ot şeridi (kenardan düşmeden önce topu yavaşlatır). Güç yetmezse top geri yuvarlanır, başlangıcın arka kenarında durur (8'deki gibi) | ≈ 10,8 m; en uçlarda 1,4 ve 1,52 m, ortada (başlangıçtan 5,3 m) 0,92 m; yokuş 7 m'de 0,7 m (%10, 8'in oranı); kuru ot 1,6 m × ≈ 0,3 m; delik uçtan 0,8 m; sırt düzlenmiş arazinin 0,45 m üstünde | 4 · zor | 9000 ilk vuruşta 10'u girer (biri düz vuruşla güç %72'de; dokuzu başlangıcın arka kenarından sekip, güç %92–100); 5919'u dışarı (her yön sayıldı). Düz vuruşta güç %70–80 sırtın üstüne çıkar, azı geri yuvarlanır, fazlası çoğu zaman yandan düşer; düz yöne yakın (±10°) vuruşta güç %48'den sonra çoğu dışarı. Üst düzlükte duran 82 ilk vuruştan seçilen 21 yerin hepsinden ikinci vuruşta giren yol var; başlangıçta bekleyen toptan seçilen yerlerin çoğundan da (40 yerin 31'i) |

*Yer:* Sahil Yolu'nun doğusunda, yoldan tepeye çıkan patikanın üstünde (haritadaki kaba çizgi; patikanın doğrultusu, doğu-kuzeydoğu); başlangıç kulenin
ekseninden 37,2 m doğu, 10,6 m kuzey; delik 45,5 m doğu, 14,8 m kuzey. Sırtın altındaki arazi pist boyunca düzlendi (`src/fener/arazi.ts` →
`DUZLUKLER`, 8'deki gibi; yolun orta çizgisine ≈ 16 m, ona değmez): düzlük ≈ 111 m, pistin üstü 111,5–112,2 m (Adım 0'daki "112 m").
*Plandan fark:* arazide (kodla çizilen burun, `arazi.ts`) burada bir sırt biçimi yok; arazi tepeye doğru düzgün yükselir. "İki yanı yamaç" bu yüzden
sırtın kendisiyle verildi: pist düzlenmiş arazinin 0,45 m üstünde toprak bir yatak, iki yanı açık (7'deki kaya yatak gibi); arazinin biçimi
değiştirilmedi. Sırtın daralıp genişleyen kenarı fizikte 0,5 m'lik dilimlerden (kenarda en çok 1 cm basamak; yakından bakınca yan yüzde ince basamaklar görünür).
*Tarayıcıda (390 × 844):* bot deliği fareyle oynadı (topa dokun, geri çek, bırak). Tek vuruşta giren yol olduğu için botun ilk vuruşu girmeyen
vuruşlarla sınırlandı: ilk vuruş başlangıcın arka kenarından sekip sırtı çıktı, deliğin ≈ 0,3 m yanında durdu; ikincisi deliğe (2 vuruş; bot nişanı
kusursuz). Zaman deneme kancasıyla ileri sarıldı. Kamera başlangıcın arkasında; delik ekranın üstünde kalır (parmakla çevrilir). Görüntüler
`galeri/fener-oyna/` 41–43; Turlar'daki kart `ekranlar/ana-ekran-fener-turlar-17-390x844.png`. *Denenmedi:* gerçek telefon; tur sonundaki yeni yazı
(yalnız derleme denetimi); 18 deliği baştan sona tek turda oynamak. *Açık soru:* 7. bölüm, "17: sırtın eni".

**Renk paleti kararı (Kemal, 9 Aralık 2026): palet 1, "sıcak Ege" kalıcı.** Oyun artık bu renklerle açılır; `?palet=2|3` öbürlerini,
`?palet=0` eski renkleri gösterir (karşılaştırma için). Yumuşak görünüm (`?gorunum=yeni`) hâlâ yalnız adresle; Kemal telefonda bakacak.

**Görünüm denemesi (9 Aralık 2026, karar Kemal'in; öneri, `ajans/gorunum-denemesi`).** Kemal'in endişeleri (nihai karar değil, görünce karar
verecek): oyun fazla pikselli ve köşeli; Fener'de yerin altı görünüyor; toprak buz gibi kayıyor; renkler içine sinmedi.
- *Yalnız adresle açılan deneme* (`src/oyun/gorunumDenemesi.ts`, değerler tek yerde, DENEME): `?gorunum=yeni` → arazi, kaya, maki ve zeytinin
  tacı pürüzsüz gölgelenir (köşeli değil; maki ve taç bir kat ince); Fener arazisi pistlerin çevresinde 1 m'lik, uzakta bugünkü gibi 3 m'lik
  ızgara (ince ve kaba kareler arasında yarık kalmaz); gölge kenarı yumuşak (iki sahnede); eğik bakışta doku daha net (telefonun izin verdiği
  en çok 16). `?palet=1|2|3` → sahnenin renkleri (zemin, kaya, maki, deniz, gök, ışığın tonu; arayüz değil): 1 sıcak Ege, 2 serin sabah,
  3 doygun yaz; Stadyum'da yalnız gök ve ışık (zemini dokulu model). Adreste ikisi de yoksa oyun bugünküyle aynı.
  **16 Aralık (Kemal):** Stadyum'da yumuşak gölge kenarı ve net doku adres olmadan her açılışta (Kararların geçmişi, 16 Aralık); öbür turlarda yine yalnız adresle.
- *Normal oyunda da (hata düzeltmesi):* Fener'de kamera arazinin ve denizin 1,5 m altına inemez (döndürürken 7'de yerin altı, kayaların altı
  görünüyordu); Fener'in toprağı daha az kaygan: yavaşlama 0,65 → 1,0 m/s² (kaya 0,4 < çim 0,65 < toprak 1,0 < kuru ot 1,6 < kum 2,5;
  DENEME). Stadyum'un toprağı çimle aynı kaldı (Kemal, 6 Aralık). Fener'in delikleri (biçim, ölçü, engel) değişmedi; tur taslak kalıyor.
- *Telefon yükü* (bilgisayarda, telefon boyunda; bir karede çizim çağrısı ve üçgen, gölge geçişi dahil): Fener 7 başlangıç 127 çağrı, ≈ 98 bin →
  ≈ 160 bin üçgen; Fener genel 290 çağrı, ≈ 131 bin → ≈ 195 bin üçgen; Stadyum 5 değişmedi. Gerçek telefonda akıcılık denenmedi.
- Görüntüler `galeri/gorunum-denemesi/` (karşılaştırma: `karsilastirma-fener7.png`, `karsilastirma-palet.png`, `yeralti-once-sonra.png`).

**Zemin geçiş denemesi (9 Aralık 2026; öneri; 16 Aralık görünüm kararı için, karar Kemal'in).** Kemal Merkez Meydanı'nın resimli harita
denemesinde yalnız zemini beğendi ("taş, toprak ve çimen kesik geometrik çizgilerle ayrılmıyor, geçişli"). İlk deneme (`ajans/zemin-gecis-denemesi`)
Stadyum'a uygulanmıştı; Kemal (9 Aralık): "Stadyum zeminleri zaten OKEYDİ, onlara dokunma. Yenilenmesi gereken DOĞA zeminleri: Fener tarafı."
Stadyum'daki etkisi kaldırıldı (`ajans/zemin-fener`; Stadyum adresli de adressiz de bugünkü gibi), deneme Fener'e taşındı. Yalnız adresle, doğrudan
bir delik: `?fenerOnizleme=1&oyna=7&zemin=gecis` (oyna 1–18; değerler tek yerde, `src/fener/zeminGecisi.ts`, DENEME). **9 Aralık'tan beri
adres yok, her açılışta bu zemin** (aşağıda "Fener tam tur").
- *Doğa zemini:* kuru ot, toprak, maki, kaya ve kıyı şeridi ayrı keskin üçgenler değil; her noktada her türün payı var, paylar yumuşak geçer, sınır
  gürültüyle titrer. Üstünde çok saydam toprak ve yeşil lekeler, küçük ton farkı, toprakta serpiştirilmiş noktalar, ince kâğıt dokusu. Su kenarında
  kaya ıslak (koyu), suyun değdiği yerde ince açık çizgi; deniz seviyesinin hemen üstünde dar bir çakıl-kum şeridi (öneri; künyede "çıplak kayalık"
  yazıyor, şerit istenmezse kalkar). Renkler aynı (sıcak Ege paleti).
- *Yumuşak rakım:* arazinin yüksekliği 3 m çevresinin ortalamasına doğru çekilir (bir nokta en çok 0,9 m kayar), ızgara 3 m yerine 1,5 m, gölge
  pürüzsüz: yar, sırt ve düzlüklerin kenarı köşesiz. Pistlerin, taş setlerin ve fenerin avlusunun altı ile 1,5 m payı olduğu gibi kalır (ölçüldü:
  pistlerin altında fark yok). Bitki ve kayalar bugünkü yerlerinde, yalnız yeni yüksekliğe oturur.
- *Fizik değişmedi:* Fener'de top yalnız pistin üstünde yuvarlanır; arazi fiziğe ve dokunmaya girmez. Pistin kendisi (basamak, kenar) aynı.
- *Yük:* Fener genel görünüş ≈ 131 bin → ≈ 246 bin üçgen, 7. delik ≈ 98 bin → ≈ 212 bin (çizim sayısı aynı); bilgisayarda ölçüldü.
- Görüntüler `galeri/fener-zemin-gecis/` (6. ve 7. delik aynı kameradan, kıyı görünüşü, yakın plan). Stadyum denemesinin görüntüleri
  `galeri/eski/zemin-gecis-stadyum/`. *Denenmedi:* gerçek telefonda akıcılık; Fener turu ana ekrandan (Turlar) açılınca adres yok, deneme görünmez.

**Fener tam tur ve yeni zemin her açılışta (9 Aralık 2026; öneri, `ajans/fener-tam-tur`; Kemal'in Onay bekleyenler cevapları).**
- *Tam tur:* Turlar'daki Fener kartında "Taslak tur · par DENEME" ve "18 deliğin hepsi taslak", tur sonundaki "Taslak tur: pul ve yıldız kaydı
  yok" yazıları kalktı. Kartın yer adının altında turun pul sayısı ("0 / 3 pul"), sağ altta Stadyum'daki gibi "En iyi tur: 42 / 54 yıldız" (tur
  bitmediyse "En iyi tur: –"; yarım tur varsa "Kaldığın yer: delik N"). Tur sonu skor kartında "Bu turda 18 / 18 delik oynandı." ve Stadyum'daki
  pul satırı: turu baştan sona her bitirişte Fener serisinin sıradaki pulu ("Turun pulu · Deniz Feneri ve Fener Burnu: 1. pul koleksiyona girdi.").
  Kart telefon ekranına sığsın diye tablo Stadyum'daki gibi sık (yer adı kısalır), kurdele uzun yer adı için biraz geniş.
  Kayıt Stadyum'unkiyle aynı yerde: turun bitişi ve en iyi yıldızı (`src/oyun/turlar.ts`, kimlik `fener`), pullar (`src/pul/kazanma.ts`).
  Kaldığı yerin eski kaydı (`minigolf.fenerTaslakTur`) aynı adla okunmaya devam eder; eski kayıtlar bozulmaz.
- *Pul görselleri:* `fener-1` ve `fener-2` Kemal'in 8 Aralık'ta Fener Turu'na bağlayıp onayladığı İllüstratör taslakları (Stadyum pulları gibi
  zemini saydam, 250 × 300 webp; `docs/lisanslar.md`). `fener-3` ve `fener-buyuk` 10 Aralık'tan beri
  Kemal'in onayladığı Antigravity taslakları (aynı biçim; büyük pul 264 × 320); seride boş çerçeve kalmadı. Pullar ekranında Fener serisi artık açık (kart her zaman oynanabildiği için).
- *Yeni zemin normal oyunda:* yukarıdaki geçişli zemin ve yumuşak rakım (kıyıdaki kum şeridi dahil; Kemal onayladı) Fener'de her açılışta, adres
  eki olmadan. `?zemin=gecis` adresi ve eski köşeli arazinin kodu silindi. Değerler DENEME (`src/fener/zeminGecisi.ts`).
- Fener'in 30 yıldız kilidi (7. bölümde 9 Aralık kararı: "tur resmen açılınca") bu işte eklenmedi. **Karar (Kemal, 10 Aralık): şimdilik kilitsiz,
  kilit çıkıştan önce gelir** (7. bölüm).

**Yeni tarz: Zeytinyağı fabrikasının görünüşü Fener'de (14 Aralık 2026; öneri, `ajans/fener-yeni-tarz`).** Kemal (14 Aralık, Zeytinyağı
deneme deliğinin cilasını görünce, Kems iletti): "Bu tarzın aynısını Fener delikleri için de istiyorum; ışığıyla, renkleriyle, tarzıyla."
Aynı gün Antigravity'nin iki Fener tarz görselini onayladı ("müthiş, böyle ilerleyelim"; Kems-Ajans `gece-turu-gorseller` dalı
`gorseller/2026-12-14/antigravity-fener-tarz-1.jpg` ve `-2.jpg`; yapay zekâ taslağı, yalnız yön, kopyalanmadı).
- *Ortak tarz:* renkler ve ölçüler tek yerde, `src/sahne/tarz.ts` (sıva, taş etek, harpusta, kiremit çatı, golf yeşili doğrama, avlu taşı,
  zeytin, tahta, kenar, gök); ışık, gök, parça birleştirme ve zeytin ağacı `src/sahne/GunIsigi.tsx`. Zeytinyağı da bunları kullanır (değerler
  aynı, görünüşü değişmedi). Fener'e özgü renkler `src/fener/renkler.ts`.
- *Işık:* Fener artık **gün ışığında**: Stadyum ve Zeytinyağı'yla aynı güneş, dolgu ve gölge (`GORUNUS`); gök ufukta krem, tepede açık mavi.
  Gölge kutusu oynanan deliğin çevresini kaplar (eskiden bütün burnu tek gölge dokusu kaplıyordu, pistteki gölge bulanıktı); telefon yavaşsa
  gölgeler kapanır (Stadyum gibi). Fenerin lambası yanar, ışığı yine döner; 18'in geçidi aynı saatle açılır, huzme gün ışığında daha soluk
  (yerdeki aydınlanma aynı). Eski akşam görünüşü (6 Aralık kararı) yalnız adresle: `?aksam=1` (soru 7. bölümde).
- *Renkler (DENEME):* pist zeminleri toprak `#C29B6E`, kaya `#C4AF8A` (kum-bej), kuru ot `#CDB777`, taş `#C9BCA2`, tahta `#8A6A48`; kenar marka
  kiremidi. Arazi kuru ot `#CDBC8C`, kaya kum-bej `#CBB38C`, maki `#76824F`, Sahil Yolu `#CFC6B4`, patika `#B69A74`; deniz `#2E86A6` (kıyıda
  açık, saydam, köpüklü; sığ kıyı kuralı aynı, `kiyiSuyu.ts`).
- *Yapılar:* fenerin modeli (`deniz-feneri.glb`, dosya değişmedi) yeni renklere boyanır: kule ve avlu duvarları badanalı sıva, kulenin kaidesi
  taş, bekçi evinin duvarları dipteki taş sıranın üstünde badanalı, kiremitler tek çatı rengi, kepenk ve kapılar golf yeşili, avlu taş döşeme;
  hepsi mat. Taş setlerin duvarı (5, 9'un çevresi) kaba blok sırası yerine kesintisiz alçak duvar: taş etek, badanalı gövde, taş harpusta.
  Künyede olmayan yapı eklenmedi (bekçi evi künyede: "bekçi fenerin yanındaki evde yaşardı").
- *Bitki ve kaya:* zeytinler Zeytinyağı'nın ağacı (eğri gövde, dört öbek taç; dik, bakımlı); maki seyrek (260 → 170); kayalar kum-bej, low-poly;
  kıyıda, yarın dibinde iri kum-bej kaya öbekleri (90; pist ve yol üstüne düşmez). Yerden gelen dolgu ışığı kum-bej (güneşe bakmayan yar koyu
  kahve görünmesin).
- *Görsel ile oyun yan yana:* `ekranlar/fener-yeni-tarz/antigravity-1-ve-oyun-sonra.jpg` (kıyıdaki kaya pist ve köprü; Fener 7) ve
  `-2-` (alçaktan fener ve bekçi evi; Fener 3'ün arkası). Oyunda fener kıyı deliklerinden ≈ 200 m uzakta, 108 m yukarıda: görseldeki gibi
  aynı karede seçilmez (burnun biçimi KKM haritasındaki gibi kalır, 5 Aralık kararı). Görüntü için önizlemede deneme kancası `__fenerBakis`
  ve `&isaretsiz` (oyunda düğmesi yok).
- *Kenar:* aynı ölçü (6 cm), parça uçlarında yuvarlak dikme (Zeytinyağı'ndaki gibi kesintisiz).
- *Akıcılık:* 18 deliğin pistleri bütün deliklerde aynı malzemeli tek çizim; fenerin modelinde kulenin dışındaki aynı renkli parçalar tek
  çizim. Bir karede çizim sayısı (gölge dahil, tarayıcıda sayıldı) delik başına ortalama ≈ 142 → ≈ 57 (en çok 180 → 94); genel görünüş 287 → 193.
- *Değişmeyen:* delik biçimleri, pist yerleşimi, engeller, zemin türleri ve sürtünme, fizik, par, kilitler, pul ve yıldız kayıtları, kamera;
  her yeşilde tek delik, tek bayrak.
- *Kroki:* Fener krokileri elle çizildi; biçimleri aynı kaldı, boyaları ve lejantları oyunun renk dosyasından yazılır
  (`node scripts/fener-kroki-renk.mjs`). Pist eskiden her krokide aynı yeşildi ("zemin: toprak" yazıyordu); artık oyundaki zeminin rengi.
  Eski krokiler `galeri/eski/fener-yeni-tarz-oncesi/`. Kroki, önce ve sonra yan yana: `ekranlar/fener-yeni-tarz/delik-NN-kroki-once-sonra.jpg`.

**Yeni tarz, ikinci tur (14 Aralık 2026; `ajans/fener-yeni-tarz-2`, birinci turun devamı).** Kemal'in cevapları (7. bölümdeki üç soru, Kems iletti) ve Kems'in 18 delik incelemesi:
- *Çim görünüşü* (Kemal: "Platform gibi görünenler yeşil olsun; her bölüm platform olmak zorunda değil"): 2, 3, 4, 5, 7, 8, 9, 10, 13, 17, 18'de
  pistin üstü Zeytinyağı'nın çimi (`TARZ.cim`), yanları toprak pistte arazinin renginde, kaya pistte (7, 18) köşeli kum-bej kaya. **Zemin türü, topun hızı ve
  sesi değişmedi** (toprak toprak, kaya kaya; yalnız görünüş). Kuru ot şeritleri kuru ot görünür. Avlu (1, 11, 12), yarın kenarı (6) ve
  fenerin içi (14–16) kendi görünüşünde. Liste `src/fener/renkler.ts` → `CIM_GORUNUSLU`.
- *Gömülü görünüş:* 2–10, 13, 17, 18'de kenarlı yanların dışına, kenarın dibinden araziye inen eğimli dolgu (0,7 m dışa, 0,6 m aşağı; 7'de kaya;
  rengi arazinin kuru otu ile kayası arası).
  Pist kutu gibi havada durmuyor, zemine oturmuş görünüyor. Yalnız çizim; topun yolu ve yüksekliği aynı (`renkler.ts` → `GOMULU`).
- *Kroki:* pist "pist" diye işaretli; çim görünüşlü delikte lejant "pist: çim görünüşü (zemin toprak / kaya)".
- *Çevre:* deliklerin çevresine kum-bej köşeli küçük kayalar (12), seyrek çalı (9), küçük zeytinler (3); pistlerin 1,2 m yakınına, yollara,
  avluya, suya ve açılış kamerasıyla pist arasına düşmez.
- *Arazi oynarken de doğru boyada* (asıl düzeltme): şeffaflık eki (top bir engelin arkasında kalınca aradaki yüzeyin saydamlaşması,
  `src/oyun/seffaflik.ts`) arazinin kendi boyasının yerine geçiyordu; delik oynanırken arazi yalnız ham kuru ot dokusuyla çiziliyordu (yarlar ve
  kıyı koyu kahverengi, çizgili). Önizlemede doğruydu. Fener'de ikisi artık birlikte çalışır (`seffafYap(m, true)`); Stadyum aynı (değişmedi).
- *Kıyı yarları:* arazinin kayalık yerleri köşeli (low-poly) gölgelenir, dokunun koyu damarları sadeleşti (dik yüzde daha çok); güneşe arkası
  dönük kaya yüzü yansıyan ışıkla hafif aydınlanır (`zeminGecisi.ts` → `geriIsik`, DENEME); ıslak koyu bant suyun hemen üstüne indi (0,9 → 0,25 m).
  Düz kahverengi değil, kum-bej köşeli kaya yüzü.
- *Kıyı kayası (7):* sudan çıkan kaya pistin deniz yanlarına köşeli kum-bej kaya blokları dizildi (üstleri pistin yüzünden aşağıda; yalnız çizim,
  düşen top yine suya); sığlık ve köpük blokların dışından başlar (`kiyiSuyu.ts` → `kayaEtegi`). Krokide de "kıyı kayası, köpük" şeridi.
- *Avlu döşemesi:* arnavut kaldırımı dokusu yerine sade, büyük taş ya da düz badanalı zemin gibi (aynı renk).
- *Ses:* cırcır kısıldı (0,35 + 0,25 → 0,08 + 0,05), dalga (0,85 + 0,6 → 1,0 + 0,75) ve rüzgâr (0,5 + 0,38 → 0,65 + 0,5) öne çıktı. DENEME.
- *Kamera:* açılış kameraları değişmedi. Açılış kareleri pistin arkasından aşağı bakıyor; fener ve bekçi evi hiçbirinde bütün görünmüyor
  (1 ve 11'de kulenin taş kaidesi). İkisi önizlemede (`?fenerOnizleme=1`, Kule görünüşü) ve oyuncu kamerayı çevirince görünür; açılış
  açısını değiştirmek ayrı karar. Antigravity görseli 2 ile yan yana görüntü önizlemede burnun tepesinden alındı.
- Görüntüler: kroki, önce (1. tur), sonra (2. tur) yan yana `ekranlar/fener-yeni-tarz-2/delik-NN-kroki-once-sonra.jpg`; Antigravity görselleri ve
  oyun aynı klasörde. Birinci turun krokileri `galeri/eski/fener-yeni-tarz-2-oncesi/`.

**Yumuşak köşeler (22 Aralık; öneri, `ajans/fener-yumusak-kose`).** İki kiremit kenarın buluştuğu bütün köşeler yaylı (14 delik: 1–13 ve 18; 14, 15, 16 ve
17'de böyle köşe yok). Kaya, yar, kıyı ve taş duvar kenarı doğal hâlinde. Kural 5.2; kod `src/fener/yumusakKose.ts`, köşeler `deliklerTaslak.ts` →
`koseler`.
- *Yayın boyu* pistin eninin %38'i, en çok 45 cm: arka kenarın ortası düz kalır, sektirme çalışır. Bükümlerde yay daha uzun ve hafif. DENEME.
- *Yokuştaki kenar* (3, 4, 8, 11, 18) basamak basamak değil, yokuşla birlikte kesintisiz yükselir (yalnız çizim; topun çarptığı kenar aynı).
- *Kroki ile birebir:* `node scripts/fener-kroki-kose.mjs` köşeli krokiden (`galeri/eski/fener-koseli/`) yaylısını üretir, köşe sayısını oyunla
  karşılaştırır. Yan yana: `galeri/fener-plan/yan-yana/`.
- *Hesapla deneme (aynı yerlerden aynı vuruşlar, delik başına 12.240):* dört yanı kapalı deliklerde dışarı çıkma en çok %0,15 oynadı (1'de 110 → 128,
  3'te 16 → 21, 4'te 8 → 12); açık yanlı 6, 7 ve 13'te %4–5 arttı (yaydan dönen top açık yana gidebilir). Top
  köşede takılmadı; 3'te bir vuruşta top yokuşun dibinde 30 saniyeden geç durdu (köşeden uzakta). 9, 11 ve 12 başka
  yerlerden denendi: 9'da 32 → 32, 11'de 16 → 16, 12'de 95 → 104.

### 3.5 Üçüncü tur: Merkez Meydanı ve çarşı (plan, taslak)

> **16 Aralık (Kemal):** Merkez dördüncü tur olarak seçilmedi; dördüncü tur The Imperial Kemskoy (Kararların geçmişi). 9 Aralık'taki Merkez
> soruları (7. bölüm) geçersiz. Plan ve önizleme olduğu gibi durur.

Turun adı [Kemal]; belgede "Merkez turu" diye anılır (çalışma adı, ekrana yazılmaz). Ekranda yer adı ve İngilizcesi [Kemal]. Kod kimliği
henüz yok. Plan: `plan/merkez-turu-plani.md` (Kems Ajans; taslağı Oyun Tasarımcısı 8 Aralık, oyun deposu biçimine çeviren Oyun Geliştiricisi
9 Aralık; öneri, `ajans/merkez-plani`). Krokiler `galeri/merkez-plan/` (genel harita ve 18 delik; galeride "Merkez turu"). **Koda dokunulmadı.**

**Kararlar (Kemal, 8 Aralık 2026 soru turu):**
1. **Tur sırası:** 3. tur Merkez, 4. tur Çiftlik, 5. tur Liman.
2. **Saat ve mevsim: ilkbahar sabahı.** Alçak, yumuşak ışık; çınar taze yeşil; künyedeki "bahar sabahları sis" yalnız uzakta hafif pus.
3. **Pazarsız gün:** pazar tezgâhı yok. Pazar binası kapalı, kepenkleri inik (kapalı görünüş öneri).
4. **Uzak manzara:** jandarma karakolu, Dondurmacı Kızlar, cami, Çiftlik'in hayvanları turun içinde değil; künyeye ve haritaya göre Merkez'den
   görünenler uzakta görünür. Planın önerisi: karakol (meydanın güneybatı köşesi, ≈ 45 m) ve cami (≈ 175 m batı-güneybatı) görünür;
   Dondurmacı Kızlar (≈ 4,8 km, Liman kıyısı) ve Çiftlik (sınırı ≈ 2 km) seçilmez, görünmez önerisi (7. bölüm, Merkez sorusu 1). Uzaklıklar KKM tek
   haritasından; görüş hattı ölçülmedi.

**Yer (künye ve KKM tek haritası):** meydan ≈ 60 × 60 m, çevresi taş halka yol; kuzeyde belediye, doğuda kahvehane, güneydoğuda pazar binası,
güneybatı köşesinde karakol, batıda eczane ve dükkânlı evler; okul kuzeydoğuda, postane kuzey-kuzeybatıda. Meydanda eski taş çeşme ve yaşlı bir
çınar (künye); **çınar meydanın ortasında** (KKM haritasındaki gibi; Kemal, 9 Aralık 2026). Haritada çeşme yok: meydanın içinde, çınarın ≈ 13 m
güneybatısında (öneri). Çarşının dükkânları adsız (künye: kahvehane, bakkal, fırın,
eczanenin yanında terzi, kasap, berber). Zemin ağırlıkla taş ve kaldırım (3.2 yüzey tablosu; ilk taş ağırlıklı tur); çınarın dibinde toprak,
kahvehanenin karşısında ahşap sahanlık. İnsanlar kapalı (`ORTAM.insanlarAcik`).

**Delik akışı (öneri; ölçü, zorluk, par DENEME; toplam par 54).** Çeşmenin önünde başlar, meydanın ortasında çınarın çevresinde biter (3.3). Nefes delikleri 5, 9, 13, 16;
hareketli delikler **14** (inip kalkan kepenk), **17** (açılıp kapanan kapı), **18** (iki kepenk sırayla; final); üçü de önce sabit gelir.

| No | Yer | Yeni şey | Zorluk · par (DENEME) |
|---|---|---|---|
| 1 | Meydan: çeşmenin önü | taşın hızı | en kolay · 2 |
| 2 | Çeşmenin çevresi | taş hazneden sekme | kolay · 2 |
| 3 | Çınarın dibi | kökler; taştan toprağa | orta · 3 |
| 4 | Meydanın doğu kenarı, kahvehanenin karşısı | masa ve tabure kümesi; ahşap | orta · 3 |
| 5 | Meydanın güneydoğu kenarı (nefes) | — | kolay · 2 |
| 6 | Pazar binasının önü | kaldırımdan yola inen basamak | orta · 3 |
| 7 | Pazar binasının cephesi | sabit kepenk dizisi | zor · 4 |
| 8 | Pazar binasının kuzey yanı | sundurmanın direkleri | zor · 4 |
| 9 | Meydanın güney kenarı (nefes) | — | kolay · 2 |
| 10 | Çarşı sırası, meydanın batısı | karışım: kepenk ve basamak | orta · 3 |
| 11 | Belediyenin önü | basamak kılığında yokuş (rampa) | orta · 3 |
| 12 | Okulun bahçe duvarının dışı | uzun duvar boyunca bant vuruşu | zor · 4 |
| 13 | Belediyenin arkasındaki sokak (nefes) | — | kolay · 2 |
| 14 | Postanenin önü | ilk hareketli: inip kalkan kepenk | orta · 3 |
| 15 | Batıdaki sokak, bahçe duvarları arası | dar S sokak | zor · 4 |
| 16 | Bahçe kapısının önü (nefes) | — | kolay · 2 |
| 17 | Meydana dönen yol, bahçe duvarları arası | ikinci hareketli: açılıp kapanan kapı | zor · 4 |
| 18 | Meydanın ortası, çınarın çevresinde halka (final) | iki kepenk sırayla | en zor · 4 |

**Modeller:** KKM'deki hazır modeller (meydan, çeşme, yaşlı çınar, bank, sokak lambası, kahvehane, pazar binası, belediye, okul, postane,
dükkânlı evler, müstakil evler, bahçe duvarları ve kapıları; uzakta karakol ve cami). Pazar tezgâhı kullanılmaz. Ayrı modeli olmayanlar (bakkal,
fırın, terzi, kasap, berber, itfaiye) dükkânlı ev modelleriyle adsız ya da hiç. Yeni gereken parçalar: ayrı kepenk, masa ve tabure, çınarın
kökleri, rampa, payandalar, posta kutusu (yazısız), gerekirse sundurma direkleri. Ayrıntı ve tablo planda.

**Yapım sırası (öneri; her adım tek PR):** (0) meydanın 3B önizlemesi ve 18 deliğin kuşbakışı yerleşimi (KKM haritasından; Fener Adım 0'ın eşi);
(1) nefes delikleri 5, 9, 13, 16; (2) meydanın içi 1–4 ve 18'in sabit hâli; (3) pazar binası ve çarşı 6–8, 10; (4) 11, 12, 14, 15, 17; (5)
hareketliler ve turun açılması. Pul serisi ayrı iş (İllüstratör). Açık sorular 7. bölümde ("Merkez turu planından").

**Adım 0 · meydanın 3B önizlemesi (9 Aralık 2026; öneri, `ajans/merkez-onizleme`; Kemal onaylamadı).** Oyunun içinde gizli sayfa: adrese
`?merkezOnizleme=1` (bilgisayarda `npm run dev`, sonra `http://localhost:5173/?merkezOnizleme=1`; ana dala birleşince yayındaki adrese de eklenir).
**Delik yok, top yok;** ana ekranda Merkez kartı yok (turlar ekranı değişmedi). Görünüşler: Genel, Üstten, Meydan (göz hizası), Çeşme; "Etiketler"
çeşme ve çınarın "öneri" etiketini açıp kapar. Parmakla döndürülür, iki parmakla yakınlaşır.
- *Yer (KKM tek haritasından, yalnız okundu; `scripts/merkez-veri.py` → `src/merkez/merkezVerisi.json`):* meydanın ortasından 300 m'lik kare zemin (KKM'nin
  10 m'lik rakım ızgarası), 62 yol parçası (asfalt, taş, toprak; haritadaki genişlikle), meydanın karesi (taş döşeme, kenarında bordür), 240 m
  içindeki 250 yapı (yeri, yönü, tabanı, kotu KKM'deki gibi; eğimde taş kaide) ve 107 ağaç (KKM'nin ağaç dosyasından; zeytin, incir, limon).
- *Modeller:* KKM'nin modelleri, değiştirilmeden kopyalandı (`public/modeller/merkez/`, 26 dosya, ≈ 3,7 MB; meshopt ile sıkıştırılmış hâlleri).
  Fener'deki gibi taş, badana, ahşap ve zemin malzemeleri dokulu yüklenir (`src/oyun/dokular.ts`). **Telefon için (DENEME):** aynı modelin bütün
  kopyaları tek çizimde; KKM modeli meydana 130 m'ye kadar, daha uzaktaki evler basit gövde ve çatı (pusun içinde); okul, postane ve cami her
  uzaklıkta kendi modeliyle; gölgeyi yalnız 70 m içindeki evler düşürür. KKM'nin `merkez-meydani.glb`'si (içinde zeytin, tente, saksı var) kullanılmadı:
  meydan haritadaki kareden çizildi.
- *Çınar ve çeşme (Kemal, 9 Aralık 2026: "meydanın ortasına çınar, KKM haritasındaki gibi"):* çınar KKM'nin ağaç dosyasındaki yerinde,
  meydanın ortasında; etiketi "çınar". Çeşme haritada yok: meydanın içinde, çınarın ≈ 13 m güneybatısında; etiketi "çeşme · öneri" (`CESME`,
  DENEME, `src/merkez/MerkezOnizleme.tsx`). Plan ve krokiler buna göre: 1 çeşmenin önünden başlar, 2 çeşmenin çevresinde, 3 ve final 18 çınarın
  dibinde (`ajans/merkez-cinar`; eski hâlleri `galeri/eski/merkez-cinar-oncesi/`).
- *Saat ve gün (karar 2, 3):* ilkbahar sabahı, güneş doğu-güneydoğuda alçakta; uzakta hafif pus (yakın net). Pazar tezgâhı yok; pazar binası
  KKM'deki modeliyle (kepenklerin inik mi açık mı olduğu modelde; ayrıca kapatılmadı). İnsan yok.
- *Uzak manzara (karar 4; Kemal'in cevabı gelmedi):* planın önerisi (a) gibi **karakol ve cami görünür**, Dondurmacı Kızlar ve Çiftlik'in
  hayvanları yok. Kodda tek yerde, `DENEME` işaretli (`UZAK_MANZARA` in `src/merkez/MerkezOnizleme.tsx`); (c) gelirse tek satır (`cami: false`).
  (b) gelirse uzak silüetler için ayrı iş gerekir. Meydan görünüşünde caminin minaresi arkada görünür; karakol (bayraklı) Genel görünüşte meydanın güneybatı köşesinde.
- Ekran görüntüleri `galeri/merkez-onizleme/` (galeride "Merkez turu"). Ölçüler, renkler, ışık DENEME.

### 3.6 Sıradaki tur: Zeytinyağı fabrikası (TASLAK, tek deneme deliği; 14 Aralık 2026, öneri, `ajans/zeytinyagi-deneme`)

Karar (Kemal, 13 Aralık 2026 soru turu, Kems-Ajans `docs/soru-cevap/genel-yon-2.md`): turun yeri **Zeytinyağı fabrikası**; Antigravity'nin
11 Aralık "his" görselleri için "keşke böyle bölüm hazırlayabilsek" → **oyun bu görüntüye yaklaşsın, önce bir delik denenir.** Görseller:
Kems-Ajans `gece-turu-gorseller` dalı `gorseller/2026-12-11/antigravity-is2-fabrika-1.jpg` ve `-2.jpg` (yapay zekâ taslağı; oyuna
konmadı, yalnız yön). Turun adı, delik adı, ekranda yer adının kesin biçimi [Kemal]; bugün ekranda "Zeytinyağı fabrikası · Deneme deliği"
yazar (yer, ad değil).

- *Nasıl açılır:* yalnız adresle, **`?tur=zeytinyagi`** (ör. https://hkemal94.github.io/minigolf/?tur=zeytinyagi). Ana ekranda kartı yok,
  `src/oyun/turlar.ts`'teki tur listesine girmedi; Stadyum ve Fener'e dokunulmadı. Kayıt, yıldız kaydı, pul, ortam sesi yok. Altta
  Yeniden, Topa dön ve Ana ekran düğmeleri. Kod `src/zeytinyagi/` (ayrı yüklenir; `src/main.tsx`).
- *Oynanış:* Fener'in taslak delik sahnesi (`src/fener/Oyna.tsx` → `OynaSahne`; bu iş için "delik" verilebilir oldu, Fener değişmedi):
  aynı fizik, vuruş, vuruş göstergesi, topa dönüş, engel arkasında şeffaflık. Zeminlerin yavaşlaması tek tablodan (`src/oyun/zeminler.ts`:
  çim, taş, tahta).
- *Delik (DENEME):* S biçimli, her yanı kenarlı pist, en 0,9 m, yol ≈ 12,6 m; par 3, orta. Başlangıç düzlüğü (çim) → pistin içinde taş
  döşeme şeridi → sağa dönüş (çeyrek daire) → tahta kesim → çim, iç kenara dayalı dik **değirmen taşı** (top dış yandan, ≈ 0,44 m aralıktan
  geçer) → sola dönüş → taş şeridi → **toprak küp** (solda) ve **kesme taş** (sağda) sırayla, slalom → delik yuvarlak ucun önünde.
  Su yok. Deneme botu: baştan tam güçle 120 yönde top dışarı çıkmıyor, takılmıyor; 1 m'den deliğe giriyor.
- *Görünüş (DENEME):* çatısız taş avlu; arka, sol ve sağ duvar yüksek (pencereler koyu girinti, üstlerinde ahşap lento), sol duvarın
  kameraya yakın yarısı ve ön duvar alçak (pisti örtmesin); arka duvarda üçgen alın, sağ duvarda kapı, avlunun içinde kemerli ara duvar.
  Avluda yatık ve dik değirmen taşları, toprak küpler, sandıklar, taş yalak; duvarların dışında zeytin ağaçları. Sabah ışığı, gök krem →
  açık mavi. Kamera açılışta sol önden, yukarıdan (görsellerdeki gibi köşeden). **Künyede fabrikanın içi tarif edilmiyor**: avlu, duvar,
  eşya yalnız görünüştür, kanon değildir. Görsellerdeki yıkık duvarlar yapılmadı (iki fabrika da künyede sağlam: eskisi bugün Sade Meyhane,
  kooperatifinki faaliyette); soru 7. bölümde.
- *Kroki ile birebir:* deliğin tek kaynağı `src/zeytinyagi/plan.ts`; oyun da kroki de buradan çizilir. Kroki `node scripts/zeytinyagi-kroki.mjs`
  ile üretilir (`galeri/zeytinyagi/delik-01.svg`, lejantlı); lejanttaki renk oyunda dokunun ortalama rengidir. Kroki ve oyun aynı açıdan
  yan yana: `galeri/zeytinyagi/kroki-ve-oyun.jpg`. Bölüm kartı `docs/bolumler.json` → `zeytinyagi` (taslak), görüntüsü
  `bolumler/zeytinyagi-01.jpg` (`npm run bolum-goruntuleri -- zeytinyagi:1`).
- *Yumuşak köşeler (22 Aralık; öneri, `ajans/zeytinyagi-yumusak-kose`):* iki dönüşün iç köşesi de yayla döner (yay köşeden 45 cm önce başlar), kenarın
  üstü yuvarlak; zemin, engeller, par aynı. Kural 5.2. Hesapla 6840 vuruşta top takılmadı, dışarı çıkmadı (köşeliyken de öyleydi).
- *Model ve doku:* yeni dosya yok; biçimler kodla, dokular Stadyum ve Fener'inkiler (`docs/lisanslar.md`).
- *Görünüş cilası (14 Aralık 2026; öneri, `ajans/zeytinyagi-cila`):* Kemal'in cevapları (aynı gün): tur **kooperatifin fabrikasında**
  geçer (Çiftlik; künye: Düzada Ziraat İşletmeleri Kurumu'nun 1950'de kurduğu modern, küçük zeytinyağı fabrikası, faaliyette; zeytin
  hasadı ekim–kasım kooperatifin önünde); duvarlar **sağlam ve bakımlı**; önce bu deliğin cilası, Kemal beğenince kalan 17 delik.
  **Oyunda:** avlunun arka duvarı fabrika binasının cephesi oldu: arkasında kiremit çatılı bina (sıvalı alınlar, mahya), cephede iki kanatlı
  yeşil doğramalı kapı ve üç pencere (taş denizlik, haç kayıt). Bütün duvarlar sıvalı ve badanalı krem, dipte taş etek, üstte düz taş
  harpusta (eski mazgallı taş sırası kalktı; kale gibi görünüyordu); sağ duvardaki aralık kapalı iki kanatlı kapı; ön girişin iki yanında
  taş baba; kemerli ara duvarın kemeri taş çerçeveli. Avluda zeytin kasaları (tahta, en üsttekinin içi zeytin dolu), sol duvar dibinde yağ
  tenekeleri (yazısız), yatık değirmen taşı yerine bakımlı ezme düzeni (taban taşı, dik taş, ahşap mil ve kol); küpler, sandık, yalak
  yerinde. Dışarıda sıra sıra zeytinlik (yeri her açılışta aynı; `plan.ts` → `zeytinlik()`). Işık Stadyum'un gün ışığıyla aynı değerler
  (`GORUNUS`: güneş yönü, rengi, gücü, gök ve yer dolgusu, gölge dokusu); kare hızı düşükse gölgeler kapanır (Stadyum gibi). Renkler planda
  (`RENK`: sıva, harpusta, çatı, doğrama = paletin golf yeşili, zeytin, teneke); kroki aynı renklerle yeniden üretildi, binayı da gösterir.
  **Değişmeyen:** pist, kenar, zemin bölgeleri, engeller, delik, fizik, par, kamera. **Akıcılık:** aynı malzemeli parçalar tek çizimde
  birleşti, ağaçlar tek biçimin kopyası; bir karede çizim sayısı 387'den 44'e indi (tarayıcıda sayıldı). Künyede binanın biçimi yok:
  bina, kapı, eşya yalnız görünüş, kanon değil; tabela, yazı, logo yok. Değerler DENEME.

- **18 delik listesi (22 Aralık 2026; öneri, `ajans/zeytin-imperial-kararlari`):** Kemal deneme deliğinin görünüşünü beğendi, tur bu tarzda
  sürer. Tur avludan başlar, zeytinlikten ve yağ depolarının yanından fabrikanın önüne, yükleme yerine geçer, içeride üç delik oynanır, aynı
  avluda biter. Tur ve delik adları [Kemal]; aşağıdaki "yer" ad değildir. Sıra, engel, zemin ve zorluk **öneri**.

  **Kemal'in kararları (22 Aralık):**
  1. **İçeri girilir:** "İçeri de girilsin içeride de bu stand gibi konan deliklerden olsun ekstradan." Üç iç delik 18'in içinde: yıkama (14),
     ezme ve sıkma (15), dolum (16); çatısız maket gibi yukarıdan bakılır.
  2. **Ek olarak sergi standı gibi duran küçük delikler:** fabrikanın içinde, 18'lik turun dışında (aşağıda "Ek stant delikleri").
  3. **Yağ depoları, yükleme yeri, kamyonet olur** (8, 11, 12, 13); yalnız oyunda, künyeye girmez.
  4. **Hareketliler:** 17'de kasa arabası, 18'de dönen ezme taşı.

| No | Fabrikanın neresi | Ana engel | Zemin | Zorluk | Dayanak |
|---|---|---|---|---|---|
| 1 | Avlu (**oyunda**) | Değirmen taşı, küp ve kesme taş yolu sırayla daraltır. | çim, taş, tahta | orta | Oyunda; fabrika künyede, avlu ve eşya öneri |
| 2 | Avlu: kemerli ara duvar | Top kemerin altından düz geçirilir. | taş | kolay | Kemer 1. delikte var; öneri |
| 3 | Avlu: eski ezme taşının çevresi | Pist duran taşın çevresini döner; top dış kenardan sektirilir. | taş, çim | orta | Ezme taşı 1. delikte var; öneri |
| 4 | Avlu: sol duvarın dibi | Yağ tenekeleri düz yolu kapatır; top duvardan sektirilip arkalarına geçirilir. | taş | zor | Tenekeler 1. delikte var; öneri |
| 5 | Avlunun ön girişi (nefes) | İki taş babanın arasından düz çıkılır. | taş | kolay | Giriş ve taş babalar 1. delikte var; öneri |
| 6 | Zeytinlik: ağaç sıralarının arası | Zeytin gövdeleri sırayla solda ve sağda durur. | toprak | orta | Künye (Çiftlik'te zeytinlikler); ağaç düzeni öneri |
| 7 | Zeytinlik: taş set | Top taş setten alt düzlüğe iner; fazla güç deliği geçirir. | toprak, kenarda uzun çim | zor | Zeytinlik künyede; set öneri |
| 8 | Binanın yanı: iki büyük yağ deposu | Top yuvarlak deponun yüzünden sektirilip ikisinin arasına sokulur. | taş | orta | 3B model; Kemal, 22 Aralık (yalnız oyunda) |
| 9 | Binanın köşesi, öne dönen yol (nefes) | Engel yok; tek, geniş bir dönüş. | toprak | kolay | Öneri |
| 10 | Fabrikanın önü: hasat alanı | Zeytin kasası yığınları iki dar geçit bırakır. | taş | orta | Künye (hasat şenliği kooperatifin önünde); kasalar 1. delikte var, dizilişi öneri |
| 11 | Fabrikanın önü: kamyonetin yanı | Top duran kamyonetin altından, tekerleklerin arasından geçirilir. | taş | orta | 3B model; Kemal, 22 Aralık (yalnız oyunda) |
| 12 | Yükleme yeri: yukarı çıkış | Eğik tahtadan yukarı çıkılır; az güçte top geri iner. | tahta, taş | zor | Yükleme yeri 3B modelde; yükleme yeri Kemal, 22 Aralık (yalnız oyunda); eğik tahta öneri |
| 13 | Yükleme yerinin üstü (nefes) | Engel yok; duvar boyunca uzun, düz vuruş. | taş | kolay | 3B model; Kemal, 22 Aralık (yalnız oyunda) |
| 14 | **İç: zeytinin yıkandığı yer** | Dar köprüden geçilir; suya düşen top bir ceza vuruşu alır. | taş, tahta, su | orta | Kemal, 22 Aralık (iç delik); eşya öneri |
| 15 | **İç: ezme ve sıkma salonu** | Makinelerin arasında iki yol: biri kısa ve dar, öbürü uzun ve geniş. | taş | zor | Kemal, 22 Aralık (iç delik); eşya öneri |
| 16 | **İç: dolum yeri** (nefes) | Yağın tenekeye konduğu masanın altından düz geçilir. | taş | kolay | Kemal, 22 Aralık (iç delik); eşya öneri |
| 17 | Avlu: binanın yeşil kapısının önü | Kasa yüklü küçük araba yavaşça gidip gelir; boş an beklenir. | taş, çim | orta | Kapı ve kasalar 1. delikte var; araba Kemal, 22 Aralık |
| 18 | Avlu: ezme taşı (final) | 3. delikteki taş bu kez yavaşça döner; top o geçerken bekletilir. | taş, çim | zor (en zor) | Ezme taşı 1. delikte var; dönmesi Kemal, 22 Aralık |

  "1. delikte var": oyundaki deneme deliğinde duran eşya. "3B model": ajansın fabrika modeli; künye değildir. Hedef vuruş 3.3'teki gibi
  (kolay 2, orta 3, zor 4; DENEME). Dinlenme delikleri 5, 9, 13, 16. Hareketliler önce sabit hâliyle denenir. Aynı avludaki 1, 2, 3, 4,
  17 ve 18'de yalnız oynanan deliğin pisti görünür (öneri).

  **Ek stant delikleri (plan, öneri):**
  - *Ne:* fabrikanın içinde, sergi standı gibi yerden yükseltilmiş, dört yanı kenarlı, tek ekranlık küçük pistler. Her biri tek fikir taşır;
    konusu yanında durduğu makine ya da eşya (yıkama teknesi, ezme taşı, yağ tenekesi gibi).
  - *Turu bozmaz:* 18'lik turun sayısına, vuruş toplamına, yıldızına ve puluna girmez. İçerideki 14, 15 ve 16 oynanırken arkada stant
    olarak görünür, pisti kesmez.
  - *Nasıl oynanır:* ayrı bir "ek delik" bölümünden, istenince; zorunlu değil. Ne zaman açılacağı (baştan mı, tur bitince mi) ve
    karşılığı olup olmayacağı planla birlikte Kemal'e gelir.
  - *Kaç tane:* **karar yok** [Kemal]. Öneri: her iç mekânda bir stantla başlamak, biri beğenilince çoğaltmak.
  - *Sıra:* önce üç iç delik; stantlar onların mekânını kullanır.

  **İlk yapılacaklar:** 3 (avlu, ezme taşı), 6 (zeytinlik), 10 (fabrikanın önü); üçü de taslak olarak yapıldı (aşağıda). Her delikten önce kroki, sonra yan yana karşılaştırma.

**Deneme delikleri 3, 6 ve 10 (22 Aralık; öneri, `ajans/zeytinyagi-3-6-10`).** Adres: **`?tur=zeytinyagi&delik=3`**, `6`, `10`; `?tur=zeytinyagi`
yine 1'i açar, alttaki listeyle geçilir. Ana ekranda kartı yok. Hepsi par 3, orta; su ve hareketli engel yok. Bütün ölçüler DENEME.
- *3, avlu:* pist (en 0,9 m; çim, dönüşte taş) duran ezme taşının çevresini döner; topu yaylı dış kenar çevirir. Avlu ve taş 1. deliğinkiyle aynı
  yerde; 1'in pisti ve engelleri görünmez, pistin yerindeki bir sandık kalktı.
- *6, zeytinlik:* toprak pist (en 1,5 m; Fener'in patikasıyla aynı yavaşlama), hafif S. Dört zeytin gövdesi sırayla solda ve sağda; gövdeler pistin
  dışına yatar, taçları pisti örtmez. Zeytinlik künyede (Çiftlik); ağaçların yeri, hasat örtüsü, kasalar öneri.
- *10, fabrikanın önü:* taş pist (en 2 m). İki sıra zeytin kasası, geçit önce sağda, sonra solda (≈ 0,45 m); top yan kenardan sektirilir. Hasadın
  kooperatifin önünde olduğu künyede; kasaların dizilişi öneri. Arkada yükleme yeri, yanda iki yağ deposu ve duran kamyonet (Kemal, 22 Aralık; yalnız
  oyunda, künyeye girmez); biçimleri ajansın 3B fabrika modelinden küçültüldü, çatı 1. delikteki gibi kiremit (modelde sac). 11, 12 ve 13 bu cephenin
  üstüne kurulur.
- *Kroki ile birebir:* tek kaynak `src/zeytinyagi/planYeni.ts`; `node scripts/zeytinyagi-yeni-kroki.mjs` → `galeri/zeytinyagi/delik-03.svg`, `-06`,
  `-10`; yan yana `galeri/zeytinyagi/kroki-ve-oyun-03.jpg`, `-06`, `-10`. Kenar ve köşeler fizikte de aynı çizgi. Yeni model, doku, ses yok.
- *Hesapla deneme:* her delikte baştan 2 derece arayla, altı güçte 1080 vuruş: takılan yok; dışarı çıkan 3'te 1, 6'da 2, 10'da 0. Baştan tek vuruşta
  giren 3'te 6, 6'da 2, 10'da yok.

### 3.7 Dördüncü tur: The Imperial Kemsköy (plan, taslak; 22 Aralık 2026, öneri, `ajans/zeytin-imperial-kararlari`)

Kemal'in 16 Aralık kararı dördüncü turdu; 22 Aralık'ta planın üç sorusu cevaplandı. Tur otelin girişinden başlar, denize bakan öne geçer,
Sahil Merdiveni'nden kum cebine ve tahta iskeleye iner, yukarı döner, içeride üç delik oynanır, avluda biter. Tur ve delik adları [Kemal];
"yer" ad değildir. Sıra, engel ve zorluk **öneri**; zemin malzemesi künyede yazmaz.

**Kemal'in kararları (22 Aralık):**
1. **İlk deneme deliği 17:** avlu, cam asansörün yanı.
2. **Üç iç delik:** restoran (13), lobby bar (14), bankoların önü (15); çatısı olmayan maket gibi yukarıdan (16 Aralık kararı).
3. **Avluda çeşme (16) ve demir kapı (18) olur;** ikisi de yalnız oyunda, künyeye girmez.

| No | Otelin neresi | Ana engel | Zemin | Zorluk | Dayanak |
|---|---|---|---|---|---|
| 1 | Dış: otelin girişinin önü | Engel yok; oyuncu taşın hızını öğrenir. | taş | kolay | Giriş katı planı (giriş, sağ kolun ucunda); taş zemin öneri |
| 2 | Dış: Otel Yolu'nun otele vardığı yer | Kıvrımın içindeki taş baba düz vuruşu keser. | taş | orta | Künye (Otel Yolu otele çıkar); taş baba ve zemin öneri |
| 3 | Dış: sağ kolun uzun duvarının yanı | Top taş duvardan sektirilerek köşenin ardına geçirilir. | çim | orta | Giriş katı planı, künye (kesme taş); çim 3B modelde |
| 4 | Dış: sağ kulenin dibi | Yuvarlak kule deliği saklar; top kulenin duvarından doğru açıyla sekmeli. | taş, kenarda çim | zor | Künye ve plan (köşe kuleleri); zemin öneri |
| 5 | Dış: denize bakan ön teras (nefes) | Engel yok; kısa ve düz. | taş | kolay | 3B modelde teras var; künyede yazmıyor |
| 6 | Dış: ön cephedeki sütunlu, üstü kapalı bölüm | Top sütunların arasından geçirilir. | taş | orta | Plan ("revak"); sütunlar 3B modelde |
| 7 | Dış: Sahil Merdiveni'nin üst kolu | Top basamaklardan iner; fazla güç topu kenardan düşürür. | taş | orta | Künye (Sahil Merdiveni, taş) |
| 8 | Dış: merdivenin dönüşü ve alt kolu | Top sahanlıkta durdurulup dönülür, sonra yeniden basamaktan indirilir. | taş | zor | Künye; tek dönüş Kemal'in 25 Kasım sözü (harita) |
| 9 | Dış: otelin kum cebi | Şezlongların arasından geçilir; kum topu çok yavaşlatır. | kum | orta | Künye (kum cebi); şezlonglar 3B modelde |
| 10 | Dış: tahta iskele | Pist dar, iki yanı deniz; hızlı top suya düşer. | ahşap, deniz | zor | Künye (tahta iskele) |
| 11 | Dış: kayalık yamacın dibi (nefes) | Tek bir kaya var, yanından düz geçilir. | taş, kenarda kum | kolay | Künye (kayalık yamaç); kayanın yeri öneri |
| 12 | Dış: personel ve ürün girişinin önü (sol kolun ucu) | Kapının önündeki kasalar iki dar geçit bırakır. | taş | orta | Plan (personel ve ürün girişi); kasalar ve zemin öneri |
| 13 | **İç: restoran** (sol kule dahil) | Masa ayaklarının arasından geçilir, top kulenin yuvarlak duvarından döner. | ahşap | zor | Künye ve plan (restoran sol kulede); masalar ve ahşap öneri |
| 14 | **İç: lobby barın oturma alanı** (sağ kule dahil) | Paravanlar topu bir sağa bir sola yönlendirir. | ahşap | orta | Plan (paravanlı oturma alanı); ahşap öneri |
| 15 | **İç: bankoların önü** (nefes) | Engel yok; banko boyunca uzun, düz vuruş. | taş | kolay | Plan (Reception, Concierge, Bell team yan yana); taş öneri |
| 16 | Dış: iç avlunun ortası | Yuvarlak havuzlu çeşme yolu keser; suya düşen top ceza alır. | taş yol, çim, su | zor | Avlu künyede; çeşme Kemal, 22 Aralık (yalnız oyunda) |
| 17 | Dış: avlunun asansör tarafı | Top cam asansörün yüzünden sektirilip köşeye sokulur. | taş yol, çim | orta | Plan (avluya bakan 2 cam asansör); yol ve çim 3B modelde |
| 18 | Dış: avlunun açık ucu, girişin yanı (final) | Demir kapının iki kanadı sırayla açılıp kapanır; doğru an beklenir. | taş | zor (en zor) | Avlunun açık ucu planda; demir kapı Kemal, 22 Aralık (yalnız oyunda); hareketi öneri |

"Plan": otelin giriş katı planı (Kemal'in 4 Kasım çizimi, taslak). "3B modelde": otelin ajanstaki modeli; künye değildir. Avlunun üstü açık,
dış sayılır. Hedef vuruş 3.3'teki gibi (DENEME). Dinlenme delikleri 5, 11, 15. Hareketli engel yalnız 18'de; önce sabit denenir. Mutfak,
ofisler, soyunma odaları ve oda katları bu turda yok.

**Sıra (öneri):** 17 beğenilirse 14 (içerinin maket görünüşü), sonra kalanlar. Zemin yüzey tablosu gibi (3.2; taş hızlı).

**Deneme deliği 17 (22 Aralık; öneri, `ajans/imperial-17-deneme`).** Yalnız adresle açılır: **`?imperialOnizleme=1`** (ana ekranda kartı yok; kayıt,
yıldız, pul yok). Kod `src/imperial/`, oynanış Fener'in taslak delik sahnesi.
- *Delik (DENEME):* çim başlangıç → taş yol (hızlı) → eğik ayak asansörün köşesine → deliğin olduğu çim köşe (asansörün yan camı ile ana bloğun
  cephesi arası). Düz yolu taş saksı kapatır: top asansörün camından sektirilir ya da camın dibine yatırılıp içeri sokulur. Asansörün
  yanında kiremit kenar yok; duvar camın kendisi. Pist eni 1 m, par 3, orta. Su ve hareketli engel yok.
- *Otel:* avlu 24 × 36 m ve iki cam asansör giriş katı planından; kat yükseklikleri, silmeler, pencereler, çatı, kuleler, çeşme, demir kapı,
  servi ve palmiye 3B modelden. Giriş katı avluya **boydan cam, dikmeli** (Kemal, 30 Kasım, The Imperial Kemskoy `docs/maket-sorulari.md` D3).
  Ana blok ekranda yukarıda, yani plan yarım tur döner. Saksı ve tarhların yeri öneri.
- *Görünüş:* Zeytinyağı deneme deliğinin tarzı (gün ışığı, mat yüzey, kiremit kenar). Üst katlar avluya gölge düşürmez (yoksa delik gölgede
  kalıyordu; DENEME).
- *Kroki ile birebir:* tek kaynak `src/imperial/plan.ts`; kroki `node scripts/imperial-kroki.mjs` → `galeri/imperial/delik-17.svg`, yan yana
  `galeri/imperial/kroki-ve-oyun.jpg`. Yeni model, doku, ses yok.
- *Hesapla deneme:* baştan 1 derece arayla, iki güçte 720 vuruşta top takılmadı, dışarı çıkmadı; dört ayrı yerden tam güçte 5760 vuruşun %1'inden
  azında kenarı aşıp dışarı çıktı (en çok deliğin dibinden tam güçle).

**Deneme deliği 14 (22 Aralık; öneri, `ajans/imperial-14`).** Lobby barın oturma alanı, sağ kule dahil. Adres: **`?imperialOnizleme=1&delik=14`**;
`?imperialOnizleme=1` yine 17'yi açar, alttaki "Delik 14" ve "Delik 17" düğmeleriyle geçilir (KKM'nin çerçevesinde de).
- *Delik (DENEME):* ahşap pist; üç alçak paravan topu sola, sağa, sola yönlendirir; sonra pist bar tezgâhının önünden geçer (orada duvar tezgâhın
  kendisi, top ondan seker) ve kulenin içine döner; delik orada. Pist eni 1,6 m, par 3, orta. Su ve hareketli engel yok.
- *Plandan (Kemal, 4 Kasım):* duvarlar, kule, barın bölgesi, alanın sınırı ("duvarsız, paravanlarla ayrılmış"). *Ajansın 3B modelinden (yer
  tutucu, kanon değil):* L tezgâh, raf, tabure, koltuk grupları, ayıran paravanlar. *Öneri:* pist, pistteki paravanlar, koltukların dizilişi,
  halılar, pencerelerin yeri. Avluya bakan yüz boydan cam, denize bakan pencereler düz üstlü (Kemal, 30 Kasım, D3 ve C1).
- *Kamera ve ışık:* çatı yok, duvarlar kesik (1,1 m); kamera topun arkasından, biraz sağdan bakar, tezgâh pisti örtmez. Pistteki paravanlar 0,42 m:
  top hemen arkalarında dururken de görünür. Işık öbür deliklerin gün ışığı.
- *Kroki ile birebir:* tek kaynak `src/imperial/plan14.ts`; `node scripts/imperial-14-kroki.mjs` → `galeri/imperial/delik-14.svg`, yan yana
  `galeri/imperial/kroki-ve-oyun-14.jpg`. Yeni model, doku, ses yok.
- *Hesapla deneme:* beş ayrı yerden 7200 vuruşta top takılmadı; 48'i (%1'den az) kenarı aşıp dışarı çıktı. Baştan tek vuruşta giren yok; örneklenen
  15 ilk vuruşun 4'ünden ikincide, 14'ünden en geç üçüncüde deliğe girilebiliyor.

**Deneme delikleri 13 ve 15 (22 Aralık; öneri, `ajans/imperial-13-15`).** Adres: `?imperialOnizleme=1&delik=13` ve `&delik=15`. Önizlemenin altında
dört deliğin küçük seçicisi (13 · 14 · 15 · 17); bütün düğmeler 300 piksele kadar tek satırda kalır. Görünüş 14'ün çatısız maketi.
- *Üç iç delik, üç ayrı fikir:* 13 masaların altından geçip yuvarlak duvarı izlemek, 14 paravanların arasından zikzak, 15 engelsiz, yalnız güç ayarı.
- *13 · restoran (DENEME; ahşap, eni 1,6 m, par 4, zor):* pistte iki masa durur, top dört ayağın arasından geçer (tablalar yarı saydam); sonra sol
  kulenin yuvarlak duvarına yaslanıp döner, delik kuşağın ucunda. Kuşağın iç kenarını aşan top dışarı.
  Plandan (Kemal, 4 Kasım): duvarlar, sol kule, kapı, mutfağın yarım duvarı ve camı. Ajansın 3B modelinden (yer tutucu): masa ve sandalyeler.
  Öneri: pist, pistteki iki masa, dizilişler, pencerelerin yeri.
- *15 · bankoların önü (DENEME; taş, hızlı, eni 1,4 m, par 2, kolay):* nefes deliği; engel yok, uzun ve düz tek vuruş. Delik pistin sonunda değil:
  fazla güç deliği geçer, sondaki kenardan geri sektirir. Soldaki duvar bankoların yüzü.
  Plandan: Bell team, Concierge, Reception sırası, koridor, arkadaki duvar. Kemal'in 30 Kasım cevaplarından: iki kademeli banko ve alçak bölme
  (A1), bar tarafındaki anahtar dolabı (B2), avluya boydan cam (D3). Ajansın 3B modelinden: banko renkleri, arka dolaplar. Yazı, tabela yok.
- *Kroki ile birebir:* tek kaynak `src/imperial/plan13.ts`, `plan15.ts`; `node scripts/imperial-ic-kroki.mjs` → `galeri/imperial/delik-13.svg`,
  `delik-15.svg`; yan yana `galeri/imperial/kroki-ve-oyun-13.jpg`, `-15.jpg`. Yeni model, doku, ses yok.
- *Hesapla deneme:* 13'te 5760, 15'te 4320 vuruşta top takılmadı; 6'sı ve 4'ü kenarı aşıp dışarı çıktı. Baştan tek vuruşla 13'te 8400 denemenin
  3'ü, 15'te 45'i girdi. Örneklenen 17'şer ilk vuruştan sonra en iyi oyunla 13'te en geç üçüncüde, 15'te ikincide deliğe girilebiliyor.

**Deneme delikleri 1, 2 ve 3 (22 Aralık; öneri, `ajans/imperial-1-3`).** Otelin girişinin çevresi; `?imperialOnizleme=1&delik=1`, `2`, `3`. Önizlemedeki
delik seçici açılır liste oldu (delik sayısı arttıkça taşmasın); bütün düğmeler 300 piksele kadar tek satırda.
- *1 · otelin girişinin önü (DENEME; taş, par 2, kolay):* turun açılışı. Kısa pistin kenarları deliğe doğru daralır, kaçan topu ortaya toplar;
  oyuncu taşın hızını öğrenir. Engel yok.
- *2 · Otel Yolu'nun son kıvrımı (DENEME; taş, par 3, orta):* beş taş baba kıvrımı iki yola ayırır: içteki kısa ve dar, dıştaki uzun ve geniş.
- *3 · sağ kolun duvarı, köşenin ardı (DENEME; çim, sonunda taş, par 3, orta):* solda kenar yok, duvar otelin kendisi. Girişin yanındaki taş saksı yolu
  daraltır; köşedeki eğik kenar topu sola, köşenin ardındaki deliğe çevirir.
- *Plandan ve Kemal'in 4 Kasım sözünden:* girişin sağ kolun ucunda olması, 8,8 m'lik tek açıklık, bir ucunun acil çıkış, gösterişsiz sundurma.
  *Yayındaki 3B modelden (KKM haritası):* cam kanatlı kapı, düz saçak, sahanlık ve basamaklar, iki saksı, önündeki taş alan, pencerelerin yeri.
  *Künyeden:* Otel Yolu'nun otele çıktığı. *Öneri:* pistler, taş babalar, yolun kıvrımı ve zemini, çalılar. Denize inen merdiven bu yanda değil,
  çizilmedi (eski merdiven kalıntısı kalktı).
- *Kroki ile birebir:* tek kaynak `src/imperial/planDis.ts`; `node scripts/imperial-dis-kroki.mjs` → `galeri/imperial/delik-01.svg`, `-02`, `-03`;
  yan yana `galeri/imperial/kroki-ve-oyun-01.jpg`, `-02`, `-03`. Yeni model, doku, ses yok.
- *Hesapla deneme:* 11.520 vuruşta top hiç takılmadı; 41'i (%1'den az) kenarı aşıp dışarı çıktı (25'i 1'de, tam güçte). Baştan 8400 denemede tek
  vuruşla 1'de 275, 2'de 58, 3'te 35 kez girdi. Örneklenen ilk vuruşların hepsinden, en iyi oyunla, ikincide deliğe girilebiliyor.

**Yumuşak köşeler (22 Aralık; öneri, `ajans/imperial-yumusak-kose`).** Yedi deneme deliğinin pist köşeleri yaylı, kenarı yuvarlak, pisti biraz
yüksek; kural ve ölçüler 5.2'de. Krokiler ve yan yana görüntüler yenilendi, eskileri `docs/galeri/eski/imperial-koseli/`.
- *Hesapla deneme (eski ve yeni köşeler aynı vuruşlarla, yedi delikte 80.640 vuruş):* top hiç takılmadı; 160'ı (%0,2) kenarı aşıp dışarı çıktı
  (eskide 80.280 vuruşta 99; artışın çoğu 1'de ve 3'te). 3'te köşeden sektirme korundu: baştan 2520 vuruşun 311'i köşenin ardına ya da deliğe
  gitti (eskide 269).
- *Kenar 10 cm (22 Aralık; öneri, `ajans/imperial-kenar-duzeltme`; DENEME):* aynı yerlerden aynı vuruşlarla denenince köşenin yaylanması dışarı çıkmayı
  çok az artırmış (1'de 6480 vuruşta 54 → 57, 3'te 7920 vuruşta 30 → 32); asıl neden deliğin ağzına hızlı çarpan topun zıplayıp arkadaki kenarı
  aşması. Turun kenarı 8 yerine 10 cm: 1'de 45, 3'te 24; deliğe giren vuruş azalmadı. Çarpışma hesabı 14, 15 ve 17'de yaklaşık yarıya indi.

## 4. Stadyum turu (Dirlik Stadı, 18 delik)

### 4.1 Yer (künye)

- **Dirlik Stadı:** künye "Ada hayatı · 2" (iki tribünlü), "Ada hayatı · 3" (1980'ler; devlet yaptı,
  eski toprak sahanın yerine). Yukarıda, denize yakın değil; deniz en çok ufukta görünür (Kems Ajans
  ortak kuralları, "Dirlik Stadı'nın yeri"). Haritada `bina_stad_tribun`.
- **Stadyum Mahallesi:** künye "Mahalleler", "Ada hayatı · 4". Bu turda yalnız statın içi.
- Bu turda deniz, kıyı ve plaj yok. Deniz yalnız arka planda, ufukta.

### Delik şeması (4. bölümün eki)

Kuşbakışı düzen ve 18 deliğin kartları (öneri, ölçeksiz; ad ve sayı yok). **18 Kasım:** 3, 7 ve 14
yeni dille örnek çizildi, ardından adım 1'de 1, 2, 4 ve 5; **19 Kasım:** adım 2'de 6, 8 ve 9; **29 Kasım:** adım 3'te 10 ve 11,
adım 4'te 12, 13 ve 15, adım 5'te 16, 17 ve 18 (4.8, 4.9). **18 kartın hepsi** şemada kiremit çerçeveyle işaretli, gerçek ölçüleri
yanlarında; kartların içi yeni dille yeniden çizildi (ölçeksiz). Asıl dosya
`plan/stadyum-delik-plani.svg`, aşağıdaki önizlemesi `plan/plan-onizleme.png`.

![Stadyum turu delik planı (öneri)](plan/plan-onizleme.png)

### 4.2 Temel: 3B model

**Öneri:** tur, Kemal'in beğendiği 3B Dirlik Stadı modelinin üstüne kurulur; delikler modelin gerçek
parçalarına oturur. Modelin önizlemesinde görülenler:

- **Çim saha:** dikdörtgen; orta yuvarlak, orta çizgi, iki ceza sahası, iki kale.
- **Kapalı tribün:** bir uzun kenarda, kiremit renkli çatılı; altında kapalı bir hacim (tribün altı),
  çatıyı taşıyan direkler.
- **Açık tribün:** karşı uzun kenarda, çatısız, birkaç sıra.
- **Taş duvar:** bütün kompleksi saran alçak duvar.
- **Duvar içi toprak yol:** duvarla saha arasında, sahayı saran koridor.
- **Işık direkleri:** önizlemede iki çapraz köşede görünüyor (öbür iki köşe önizlemede yok ya da görünmüyor).
- **Kulüp binası:** sahanın bir kısa ucunda (B ucu), ~~açık tribün tarafına yakın~~ **açık tribün
  tarafındaki köşede** (Kemal, 19 Kasım; modelde x 95–102, z -62 … -50), kiremit çatılı küçük yapı. Saha
  yüzünde ~~2 m~~ **2,5 m** direkli sundurma (Kemal, 29 Kasım: modeldeki gibi); taş duvarda sokağa açılan kapı.
  İçi (Kemal, 19 Kasım: çizimdeki gibi): lokal (≈ 25 m²) ve çay ocağı, yönetim odası, malzeme odası, iki WC,
  giriş holünde kupa vitrini. **Karar (Kemal, 22 Kasım):** odalar oyunun 3B modeline **girmez** (tur binanın
  içine girmez, dışarıdan görünmez); yalnız kesit resmi kalır (`docs/plan/kulup-binasi-ic-kesit.jpg`). Oda ölçüleri DENEME.
  **Karar (Kemal, 16 Kasım)**: Dirlik Spor Kulübü'nün binası; ad yok.
- **Bayrak direği:** kompleksin bir köşesinde, duvarın dibinde.
- **Ağaçlar:** duvarın dışında, bir kısa uçta (dekor; pist yok).

Bu belgede uçlar şöyle anılır: **A ucu** = duvar dışında ağaçların olduğu kısa uç; **B ucu** = köşe
binasının olduğu kısa uç. Kapalı tribün A ucuna yakın durur; açık tribün ortaya ve B ucuna yakın.
Kanonda yön (kuzey, güney) yok; ad yok.

**Modelde olmayanlar (eklenecek):**
- **Soyunma odası (duşlarıyla):** **Karar (Kemal, 16 Kasım)**: kapalı tribünün altındaki kapalı hacmin içinde.
  29 Kasım (adım 4): modele eklenmedi; 13, 14, 15 kendi başına kodla çizilen odalar (stat çizilmez). Yerleri öneri:
  tünelin batısında soyunma odası, onun batısında duşlar (yerleşim şeması).
- **Oyuncu tüneli:** **Karar (Kemal, 16 Kasım)**: soyunma odasından, kapalı tribünün altından sahaya açılır. Ağzının
  tam yeri öneri: kapalı tribünün ortasına yakın, saha kenarında (şemadaki gibi). **29 Kasım (adım 4; öneri):** tam ortada, orta
  çizginin hizasında; modelde tribünün önünde iki yedek kulübesi var (x 34,8–41,2 ve 48,8–55,2), tünel ikisinin arasından sahaya
  çıkar. Tünel modele eklenmedi: oyunda ve makette kodla çizilir, geçtiği yerde tribünün basamakları ve orta merdiven kesilir.

**Modelde 29 Kasım'da görülenler (adım 4–5):** kapalı tribünün çatısı arka duvarın üstündeki direklerle taşınır (direkler üst
sıradan 1,1 m yukarıda başlar, topun yolunda değil); bayrak direkleri iki tane, kompleksin A ucundaki kapının iki yanında, taş
duvarın **dışında** (duvarın dışı arka planda sokak ve evler); tribünün önünde iki yedek kulübesi.
- **Saha eşyası:** köşe bayrakları ve penaltı noktası önizlemede seçilmiyor; her sahada olan eşya
  olarak eklenir.
- Model: **Karar (Kemal, 16 Kasım)**: oyunda kullanılır; kaynağı `docs/lisanslar.md`'de (Kems Ajans yaptı).

### 4.3 Turun akışı

**Karar (Kemal, 16 Kasım)**: tur orta yuvarlakta başlar ve orada biter.

**Öneri** (aradaki yol): tur orta yuvarlaktan A ucunu dolaşır, açık tribüne çıkar, duvar içi koridordan B
ucuna geçer, kapalı tribünün altına (tünel, soyunma odası) iner, kapalı tribünün sıralarından ve A
ucundaki bayrak direğinden geçip orta yuvarlakta biter.

- Saha, A ucu: 1–5
- Açık tribün ve koridor: 6–9
- B ucu (kulüp binası, ışık direği): 10–11
- Kapalı tribünün altı (tünel, soyunma odası): 12–15
- Kapalı tribün, A ucu köşesi, final: 16–18

Kullanılmayan parça: B ucundaki ceza sahası ve kale (yedek; Kemal isterse bir delik oraya taşınabilir).

### 4.4 Zorluk dalgası ve yeni şeyler

**Öneri:**
- Dalga: 1 en kolay · 2 kolay · 3 kolay · 4 orta · **5 kolay (nefes)** · 6 orta · 7 orta · 8 zor ·
  **9 kolay (nefes)** · 10 orta · 11 orta · **12 kolay (nefes)** · 13 zor · 14 zor · 15 orta (ilk
  hareketli) · 16 zor · **17 orta (nefes)** · 18 en zor.
- **Adım 1 sonrası ilk beş delik (öneri):** 1 kolay (hunilerin dışından, dış kenardan sekme) · 2 kolay (güç
  ayarı; açık uç, sulama başlıkları; 5 Aralık gece: mini kale ve top filesi) · 3 orta (dar açı ve köşeden sektirme; 4.8) · 4 orta (direğin çevresinden
  sektirme) · **5 kolay (nefes; baraj, oval kenar)**. İki delik ısınma, iki delik zorlaşma, ardından nefes.
  Kems'in ön elemesinden sonra (18 Kasım) 1, 2 ve 5'e yerin eşyası eklendi; 1 "en kolay" yerine "kolay" oldu.
- **Adım 2 sonrası 6–9 (öneri):** 6 orta (korkuluğun direkleri arasından dar yana geçiş; iki zemin) · 7 zor
  (koltukların arkası, iki basamak iniş; 4.8) · 8 zor (köşeden köprüye, kenarsız ve inişli köprü) · **9 kolay
  (nefes; geniş koridor, taş duvardan tek sekme)**. Tribüne çıkış orta ile başlar, iki zor delik art arda gelir,
  koridorda nefes alınır. Eski dalgada 7 "orta"ydı; 7 ve 8 art arda zor olduğu için 9'un nefes olması önem kazandı.
- **Zorluk düzeltmesi (19 Kasım; Kemal "bazı delikler fazla kolay görünüyor" dedi; öneri):** 1 kolay (huni kapısı
  eklendi; ilk delik olduğu için "kolay" kaldı) · **2 orta** (eskisi kolay; üç büyük başlık, tek yol; 5 Aralık gece: mini kale ve top filesi, aynı düzey) · 3 orta · **4 zor**
  (eskisi orta; pist 0,90 m'ye daraldı) · **5 kolay (nefes; değişmedi)** · 6 orta (kol direğin üstüne iner, dar yanda
  uzun yol; etiket aynı, iş zorlaştı) · 7 zor · 8 zor (oluktaki yol 4,5 m'ye uzadı) · **9 kolay (nefes; bankla
  değişti, zorluk aynı)**. Bu turda nefes delikleri 5 ve 9 (4.4'teki dalga); ikisi de görece kolay kaldı.
- **Adım 3 sonrası 10–11 (29 Kasım; öneri):** 10 orta (sundurmanın altında direklerin hattı; duvardan sekip direğin
  arkasındaki deliğe; kapalı bölüm ilk kez) · 11 orta (dar pist ışık direğinin çevresinde genişler; dibinde kum, kum ilk kez).
  9'daki nefesten sonra iki orta delik, ardından 12 nefes (eski dalga). Etiketler 4.4'teki dalgayla aynı.
- **Adım 4–5 sonrası 12–18 (29 Kasım; öneri):** 12 kolay (nefes; çimden hafif kıvrımla tünele) · 13 zor (soyunma odası; dolaplar
  ve altı açık banklar (1 Aralık), dar geçit) · 14 zor (değişmedi) · 15 orta (kapıdan geçip kanadın arkasına; kanat bugün sabit, yarı açık) · 16 zor (üst
  sıra; kayan blok bugün sabit, iki yanında dar boşluk) · 17 orta (nefes; duvarın dibinde L, kol bugün sabit) · 18 zor ("en zor";
  final, kol ve blok bugün sabit). Etiketler 4.4'teki dalgayla aynı; 18'in "en zor"u etikette "zor" (par kuralı kolay/orta/zor).
  Hareketli engeller gelince 15–18 zorlaşır; dalga o zaman yeniden bakılır. **5 Aralık (Stadyum cilası, 6.4):** hareketli engeller
  geldi; bot ölçümünde dalga korunuyor (17 nefes, 18 en çok vuruş isteyenlerden); gerçek zamanlama telefonda denenir.
- Yeni engel türlerinin ilk geldiği delik: dar geçit (3), bant sektirme (4), yerin sabit eşyası arasından
  geçiş (6: korkuluk direkleri), basamak (7), köprü ve eğim (8: köprü duvara doğru iner), görünmeyen delik (9),
  kapalı bölüm (10), kum (11), tünel (12), dağınık engel (13), su (14), hareketli: kapı (15),
  kayan blok (16), dönen kol (17).

**Yumuşak köşeler ve par (22 Aralık 2026; öneri, `ajans/stadyum-yumusak-kose`).** Kiremit kenarın bütün köşeleri yaylı (14 delik; 5 zaten oval, 7,
13 ve 15'te iki kiremit kenar birleşmiyor). Taş duvar, tribün, bina, kapı kendi köşesinde. Kod tek yerde: `src/maket/ornekDelikler.ts` →
`yumusakKoseli`; oyun, topun çarptığı kenar, şema ve küçük plan aynı çizgiyi okur. **Par değişmedi.** Kural boyu (en çok 45 cm) 3, 4, 9, 11 ve 17'yi
belirgin kolaylaştırıyor ya da zorlaştırıyordu; bunlarda yay kısaldı (DENEME). En duyarlısı eğik sektirme kenarının uçları (4 ve 17).

| Delik | Par | Yay | İlk vuruşta girme (usta el) | (acemi el) | Ortalama yıldız (usta) | (acemi) |
|---|---|---|---|---|---|---|
| 1 | 2 | kural | 0,22 → 0,28 | 0,04 → 0,06 | 2,73 → 2,75 | 2,10 → 2,25 |
| 2 | 3 | kural | 0,30 → 0,30 | 0,12 → 0,12 | 3,00 → 3,00 | 2,63 → 2,60 |
| 3 | 3 | 20 cm | 0,22 → 0,22 | 0,04 → 0,04 | 2,97 → 2,97 | 2,83 → 2,83 |
| 4 | 4 | 30 cm; eğik kenarda 5 cm | 0,30 → 0,30 | 0,09 → 0,10 | 2,98 → 3,00 | 2,72 → 2,90 |
| 6 | 3 | kural | 0,34 → 0,34 | 0,13 → 0,13 | 2,98 → 3,00 | 2,70 → 2,83 |
| 8 | 4 | kural | 0,76 → 0,76 | 0,28 → 0,28 | 3,00 → 3,00 | 2,73 → 2,73 |
| 9 | 2 | 30 cm | 0,42 → 0,42 | 0,18 → 0,18 | 2,92 → 2,87 | 2,20 → 2,30 |
| 10 | 3 | kural | 0,35 → 0,43 | 0,10 → 0,15 | 3,00 → 3,00 | 2,75 → 2,52 |
| 11 | 3 | 20 cm | 0,27 → 0,33 | 0,07 → 0,08 | 2,90 → 2,97 | 2,63 → 2,67 |
| 12 | 2 | kural | 0,30 → 0,31 | 0,12 → 0,13 | 2,92 → 2,98 | 2,27 → 2,63 |
| 14 | 4 | kural | 0,00 → 0,00 | 0,00 → 0,00 | 3,00 → 3,00 | 2,63 → 2,63 |
| 16 | 4 | kural | 0,25 → 0,25 | 0,08 → 0,09 | 3,00 → 3,00 | 2,90 → 2,85 |
| 17 | 3 | 30 cm; eğik kenarda 5 cm | 0,49 → 0,49 | 0,15 → 0,16 | 3,00 → 3,00 | 2,87 → 2,87 |
| 18 | 4 | kural | 0,26 → 0,26 | 0,08 → 0,08 | 3,00 → 2,98 | 2,80 → 2,77 |

Nasıl ölçüldü: *ilk vuruşta girme*, başlangıçtan bütün yön ve güçler denenip el titremesiyle ortalanan en iyi nişanın olasılığı (usta: 2°, acemi: 5°
titreme). *Yıldız*, hesap oyuncusunun 40–60 oyununun ortalaması; oyuncu şanslı bir vuruş bulunca oynar, birkaç onda bir fark ölçüm payıdır. Gerçek
oyuncuyla denenmedi. En belirgin kalan: 4'te hesap oyuncusu eskisinden yarım–bir vuruş az atıyor (ikisinde de çoğunlukla 3 yıldız).

### 4.5 (kalktı)

Eski delik tarifi ve kartlı şema 1 Aralık 2026'da kalktı (Kemal: "4.5 kalksın, geçerli tarif 4.8"); eski hâli git geçmişinde.
Her deliğin geçerli tarifi 4.8'de.

### 4.6 Oda oda deneme sırası

**Karar (Kemal, 16 Kasım):** plan çizilir, delik delik (oda oda) adım adım denenir.

**Öneri:**
- Web denemesine önce yalnız 1. delik çıkar; çek-bırak, nişan çizgisi, geri al ve kamera orada oturur.
- Kemal "tamam" deyince bir sonraki delik eklenir; her delik bir öncekinin üstüne, tek tek.
- Yeni engel türünün ilk geldiği delikte durulur, o tür ayrıca denenir: 3, 4, 6, 7, 8, 10, 11, 12,
  13, 14, 15, 16, 17.
- Her delikte aynı üç soru: tek ekranda mı, tek elle mi, yeni şey anlaşılıyor mu.
- "Kaldığı yerden devam" 5. delikten sonra denenir.
- ~~12–15 (tünel, soyunma odası) için önce bu bölümlerin modele eklenmesi gerekir (yeri karar: kapalı
  tribünün altı, Kemal 16 Kasım); eklenmeden bu deliklere geçilmez.~~ 4.9'daki plan bunu değiştirdi: bu yerler 14 gibi kodla
  çizilir (29 Kasım, adım 4); modele eklenmeleri ayrı bir 3B iş olarak açık. O sırada 16–18 öne alınmaz (hareketliler en son).
- 18 delik bitince bir kez baştan sona oynanır: dalga hissediliyor mu, tur süresi uygun mu (DENEME).
- Vuruş sınırı ve "top dışarı kaçarsa" kuralı bu denemelerden sonra Kemal'in kararı.

### 4.7 Bu turda gerekecek parçalar

**Öneri** (görsel üretimi değil, liste; ad ve marka yok):
- Modelden: saha, iki tribün, taş duvar, toprak koridor, ışık direkleri, kulüp binası, bayrak direği.
- Eklenecek yerler (kapalı tribünün altında): oyuncu tüneli, soyunma odası (dolaplar, banklar), duş
  bölümü, kapı.
- Eklenecek saha eşyası: köşe bayrakları, penaltı noktası, kale ağı (modelde kalelerin ağı seçilmiyor).
- Pist parçaları: ince bordür (halı yok; zemin yerin kendi zemini, Kemal 18 Kasım), rampa, köprü, kum, su, kayan blok, dönen kol, delik ve bayrak, top.

### 4.8 Örnek delikler: yeni dil (18 Kasım)

**Karar (Kemal, 18 Kasım):** gerçek ölçü, mekânın kendi zemini, yere özgü ve daha zorlu delik; önce
örnekler. Kemal üç örneği gördü ve **bu dilin 18 deliğe yayılmasına karar verdi**; kalan 15 delik 4.9'daki
adımlarla gelir. Üç deliğin içindeki DENEME değerleri denemede yeniden bakılır.
Hareketli engel yok (en sona).

**Ölçüler ve kaynakları** (kodda `src/maket/olculer.ts`; birim metre):

| Ne | Ölçü | Kaynak |
|---|---|---|
| Kale: direklerin iç yüzleri arası; üst direğin yerden yüksekliği | 7,32 · 2,44 | IFAB Oyun Kuralları, Kural 1 |
| Kale sahası (direkten yana ve içeri) · ceza sahası · penaltı noktası | 5,5 · 16,5 · 11 | IFAB, Kural 1 |
| Direk ve çizgi genişliği en çok · orta yuvarlak yarıçapı · köşe bayrağı en az | 0,12 · 9,15 · 1,5 | IFAB, Kural 1 |
| Saha: taç çizgisi 90–120, kale çizgisi 45–90 (modelde 90 × 58) | 90 × 58 | IFAB, Kural 1; 3B model |
| Beton norm minigolf pisti (boy × en) | 12 × 1,25 | ÖBGV kural kitabı 2.3 "Minigolf (Concrete)" (WMF-2.4) |
| Minyatür (eternit) norm pist (boy × en) | 6,25 × 0,90 | Almanca Vikipedi "Bahnengolf" (ÖBGV ve WMF kural kitaplarına dayanır) |
| Keçe norm pist (boy; en 0,90) | 9–18 | aynı |
| Başlangıç işareti (beton pist): daire çapı | 0,30 | ÖBGV kural kitabı 2.3 |
| Minigolf topu çapı (aralık) | 0,037–0,043 | Almanca Vikipedi "Minigolf" |
| **Top (oyunda)** | 0,04267 | Golf topu en küçük çap 1,680 inç; R&A ve USGA Ekipman Kuralları (İngilizce Vikipedi "Golf ball") |
| **Delik (oyunda)** | 0,108 | Karar: Kemal, 18 Kasım (golf deliğinin çapıyla aynı, 4,25 inç) |
| Köşe yayı: köşe bayrağından, sahanın içine çeyrek daire | 1 | IFAB, Kural 1 |
| Saha çizgisinin eni (IFAB en çok 0,12) · sahanın çiminin çevre çimden yüksekliği | 0,12 · 0 | 3B model (19 Kasım sürümü; eskisi 0,14 · 0,04) |
| Tribün basamağı: derinlik · yükseklik; oturma tahtası eni | 0,85 · 0,42 · 0,40 | 3B Dirlik Stadı modelinden ölçüldü |
| Açık tribünün taş merdiveni: en | 1,2 | 3B model |
| Açık tribünün önü: çimin kenarından ilk basamağa toprak şerit · korkuluğun basamağa uzaklığı | 1 · 0,4 | 3B model |
| Korkuluk: direk aralığı · direk eni · üst borunun yüksekliği | 2 · 0,08 · 1 | 3B model |
| Açık tribünün arka duvarı ile taş duvar arası (koridor) · taş duvarın kalınlığı · taş boyları | 3,1 · 0,5 · 2,2–2,5 | 3B model |
| Tribünün arka duvarı: kalınlık · yükseklik (üst sıradan 1,1 m yüksek) | 0,3 · 3,62 | 3B model |
| Penaltı ve orta noktası çapı · köşe bayrağı direği (en · boy) | 0,22 · 0,04 · 1,5 | 3B model (19 Kasım sürümü) |
| Antrenman hunisi: boy (en küçük yaygın boy, 12 inç) | 0,305 | İngilizce Vikipedi "Traffic cone" (ABD boyları), 19 Kasım'da okundu |
| ~~Yerden çıkan sulama başlığı~~ (**eski**: 2. delikteki sulama başlıkları 5 Aralık gece kalktı) (saha tipi büyük rotor): görünen gövde çapı · gövdenin dış çapı (yerle bir kapak) · çıkma boyu (memenin ortasına) · gövde boyu (yerin altında) | 0,069 · 0,133 · 0,091 · 0,32 | Rain Bird 11000 serisi rotor ürün sayfası (https://www.rainbird.com/products/11000-series, "Dimensions": exposed diameter 2.7", overall diameter 5.25", pop-up height to mid-nozzle 3.6", overall height 12.6"), 19 Kasım'da okundu. Üretici "spor sahaları ve büyük çim alanlar için" diyor; tek üreticinin tek ürünü, örnek ölçü. Eskisi (Rain Bird 5000 serisi, 0,041 · 0,102) kalktı |
| 5 numara futbol topu (2. delikteki top filesi): çevre · çap | 0,68–0,70 · 0,22 | IFAB Oyun Kuralları, Kural 2 (bu oturumda kaynaktan okunmadı; çap çevreden) |
| Pist eni (4. delik; minyatür norm pist) | 0,90 | Almanca Vikipedi "Bahnengolf" (yukarıdaki minyatür pist satırı) |
| Köprünün eni (8. delik) | 0,6 | **Karar: Kemal, 19 Kasım** |
| Baraj (serbest vuruş) mankeni: boy | 1,8 | Precision Training "Senior Pro Club Mannequin" ürün sayfası, 19 Kasım'da okundu |
| Kulüp binası: boy (saha yüzü) × derinlik × yükseklik · saha yüzündeki kapı (en · boy) | 12 × 7 × 3,4 · 1,4 · 2,2 | 3B model (19 Kasım sürümü, Kems-Ajans #182); 29 Kasım'da ölçüldü |
| Sundurma: direk kesiti · direğin boyu · direk aralığı · direğin iç yüzünden duvara · çatının duvardan çıkışı · çatının altı (dış kenar · duvar) | 0,2 × 0,2 · 2,5 · 3,8–3,9 · 1,8 · 2,15 · 2,47 · 2,90 | 3B model |
| Işık direği: gövdenin kesiti · boyu (dört köşede; 11. delikteki B ucunda, kapalı tribün yanında) | 0,6 × 0,6 · 22 | 3B model |
| Sahayı saran çimin bittiği yer: B ucunda · kapalı tribün yanında (ötesi toprak) | x 94 · z 4 | 3B model |
| Kapalı tribün: boy (x 23–67) · basamak sayısı · ilk basamağın alnı · arka duvarın iç yüzü ve boyu | 44 · 10 · z 5 · z 13,5 ve 5,3 | 3B model (29 Kasım'da ölçüldü) |
| Kapalı tribünün çatısı: z aralığı · altı · üstü önde ve arkada · çatı direkleri (aralık, arka duvarın üstünden) | 7,12–14 · 7,82 · 7,9 ve 9,1 · 8 m, y 5,3–9 | 3B model |
| Kapalı tribünün önündeki korkuluk: z · boy · direk aralığı | 4,55–4,65 · 1,02 · 2 | 3B model |
| Yedek kulübeleri (iki tane): x aralıkları · z · boy | 34,8–41,2 ve 48,8–55,2 · 1,3–3,1 · 2,3 | 3B model |
| A ucundaki kapı: demir kanat (x, boy) · taş ayaklar (x, boy) · taş duvarın iç ve dış yüzü (kapalı tribün yanı) | 6–12, 2,6 · 5,4–6 ve 12–12,6, 3,6 · z 17,5 ve 18 | 3B model |
| Bayrak direkleri: yerleri (duvarın dışında) · kesit · boy | (4; 19,2) ve (14,5; 19,2) · 0,14 × 0,12 · 8 | 3B model |
| Orta yuvarlağın yarıçapı (18. delik) | 9,15 | IFAB, Kural 1 |

Kaynak notları: IFAB sayfası (theifab.com, Kural 1) ve ÖBGV kural kitabı 2.3 (oebgv.at) 18 Kasım'da
okundu. WMF'nin kendi sitesi açılamadı; minyatür ve keçe pist sayıları Almanca Vikipedi'den, birincil
kaynaktan doğrulanmadı. Tribün basamağı için dış standart doğrulanamadı; ölçü modelin kendisinden (model IFAB
ölçüleriyle, metreyle çizilmiş). Kaynağı olmayan her değer DENEME: bordür (yükseklik 0,08, en 0,06),
bayrak boyu, koltuk eni ve aralığı, duş odasının eni ve bölmeleri, karo,
birikinti, kamera yakınlığı. Adım 1'de eklenen DENEME değerleri: başlangıcın (0,45) ve deliğin (0,3) arkasındaki
pay, 1. delikte yayın açısı (45°) ve hunilerin yeri, 2. delikte deliğin taç çizgisine uzaklığı (1), pistin taç
çizgisi boyunca yeri ve sulama başlıklarının yeri, 4. delikte iki kolun bölüşümü ve eğik kenar (0,8; yüksekliği
0,16), köşe bayrağı direğinin kalınlığı ve bayrağın ölçüsü, penaltı noktasının çapı (0,22; IFAB çap vermez),
5. delikte oval pistin eni (2,5) ve barajın yeri. 19 Kasım'da eşyaların boyları kaynağa bağlandı (tablo); kaynağı
bulunamayanlar DENEME: huninin tabanı (0,2) ve ucu, sulama başlığının çim yuvası (5 Aralık gece kalktı), mankenin eni (0,5), kalınlığı,
aralığı (0,55) ve ayak tabanı (0,4). Penaltı noktasının çapı ve köşe bayrağı artık modelden. Adım 2'de eklenen
DENEME değerleri: 6. delikte pistin tribün boyunca yeri ve iki kolun bölüşümü (2,25 + 4); 8. delikte köprünün
biçimi, eni (0,6), kalınlığı, duvarın üstündeki sahanlığın yüksekliği (2,40; iniş 0,12), ayağı (0,3) ve oluktaki
yol (3); 9. delikte başlangıcın ayağa uzaklığı (1,5), cebin ölçüsü (2,2 × 1,4), deliğin cepteki yeri (5 Aralık gece 1,7 × 1,0), köprünün ikinci ayağı ve duvar
dibindeki taş sırası (derinlik 0,3, boşluk 0,9). **19 Kasım düzeltmesi:** köprünün eni (0,6) Kemal'in kararı oldu;
taş sırası kalktı. Zorluk için eklenen DENEME değerleri: 1. delikte huni kapısı (iç aralık 0,30; yolun %60'ında); 2.
delikte üç başlığın yeri (ikisi ortada, başlangıçtan 2 ve 4 m; üçüncüsü pistin ortasından 0,52 m sağda, yolun
yarısında), başlığın çimdeki yuvası (yarıçap 0,10) ve memenin üstü (0,02); 4. delikte eğik kenar (0,6); 6. delikte
pistin yeri (kol x 42'de, direğin üstünde; kollar 3,25 + 3); 8. delikte oluktaki yol (4,5); 9. delikte saha kenarı
bankları (boy 2,0, oturak derinliği 0,30, yüksekliği 0,45, kalınlığı 0,05; uçlardan 0,10 içeride iki ayak, ayak eni
0,05, yerde taban 0,05 yüksek; banklar arası 0,9). Adım 3'te eklenen DENEME değerleri (29 Kasım): 10. delikte pistin eni (2,5;
iki beton pist eni), başlangıcın köşedeki direğe uzaklığı (0,8), deliğin direğin arkasındaki uzaklığı (0,8; pistin boyu 8,45
bunlardan çıkar); 11. delikte genişleyen ortanın eni (2,5) ve düz boyu (2,8; iki yanında 45°
genişleme) ve kumun yarıçapı (0,85). Direğin sekmesi oyuna girince direkle aynı, 0,6 (DENEME; Kemal, 22 Kasım). Kemal'in kararları (29 Kasım): 10'da
çatının yarı saydamlığı şimdiki gibi kalır, 11'de kum kalır (ölçüsü DENEME), sundurmanın direkleri modeldeki gibi 2,5 m (19 Kasım'daki
"2 m" yerine; sundurma duvardan 2,15 m çıkar, model).
Adım 4 ve 5'te eklenen DENEME değerleri (29 Kasım; hepsi `olculer.ts` → `DENEME`): 12'de tünelin eni (2,0), boyu (6,6; ilk
basamaktan), duvarı (0,25), sahadan gelen kolun açısı (30°) ve boyu (4,0), deliğin tünelin ucuna uzaklığı (0,7), soyunma odasının
kapısının tüneldeki yeri; 13'te odanın eni (4,0; boyu 6,25 WMF), dolapların derinliği (0,5) ve boyu (1,8), bankların yeri, eni (0,4) ve
boyu (0,45), aralarındaki geçit (0,7), kapının eni (0,9); 15'te çizilen yerin eni (2,4), kapının açıklığı (0,9), kanadın kalınlığı
(0,04); sabit duruşu yarı açık (karar, Kemal 1 Aralık); 16'da kayan bloğun ölçüsü (0,5 × 0,4 × 0,25) ve yeri, deliğin yeri; 17'de pistin duvarın içinde
oluşu, kolun göbeği ve boyu (0,6), eğik kenar (0,6); 18'de pistin eni (2,5), kolun boyu (1,9) ve başlangıca uzaklığı (4,55), bloğun
ölçüsü (0,6 × 0,25 × 0,25) ve deliğe uzaklığı (0,6). Kapalı tribündeki koltuklar 7. delikteki ölçülerle (DENEME).

**Ortak dil:**
- Pistin eni ve boyu gerçek minigolf pistinden: boy 6–13,4 m; en 1,25 m (sahada; 5. delik oval, 2,5 m), tribünde
  koltukların arkasındaki oluk (0,35 m), duşta odanın kendisi, tribünün önünde toprak şerit (1 m), koridorda
  koridorun kendisi (3,1 m).
- Yerin kendi duvarı varsa kenar oraya konmaz: sınır basamağın alnı, tribünün duvarı, taş duvar ya da ağdır.
  Kiremit kenar yalnız açık yanlarda durur.
- Zemin çizilmez; yerin zemini neyse o. Sınır ince, yükseltilmiş bordür. **Karar (Kemal, 18 Kasım):**
  pist kenarı kiremit.
- **Karar (Kemal, 18 Kasım): top ve delik gerçek ölçüde.** Top 4,27 cm (golf topunun en küçük çapı
  42,67 mm; R&A ve USGA Ekipman Kuralları). **Delik 10,8 cm (Karar: Kemal, 18 Kasım)**; golf deliğinin
  çapıyla aynı.
- **Karar (Kemal, 18 Kasım): kamera topu yakından izler.** Delik ekranında kamera topun yanındadır
  (ekranın eni yaklaşık 1,8 m yer gösterir); atışta daha da yaklaşır (yaklaşık 1 m). Top ilerledikçe kamera
  onunla kayar. **Oyuncu iki parmakla yakınlaştırıp uzaklaştırabilir ve açıyı çevirebilir**; sınırları
  DENEME. Makette bu hareket yok (sabit bir an); ilk delik denemesinde gelir.
- **Karar (Kemal, 18 Kasım): deliğin yeri.** Delik ekranda değilse kenarda deliğe bakan bir ok ve uzaklığı
  çıkar; köşede deliğin tamamını gösteren küçük plan durur (topun ve deliğin yeri). Delik ekrana girince
  ok kalkar, bayrak görünür.

**3 · Kale (A ucu)** · zemin: sahanın çimi · zorluk: orta (öneri; eskisi kolay)
- Yer: A ucundaki kale ve kale çizgisi (modelde var). Pist kale çizgisinin üstünde: kale sahası
  çizgisinin kale çizgisiyle birleştiği yerden (IFAB: direkten 5,5 m) uzak direğe.
- Ölçü: 13,4 m uzun (5,5 + 7,32 + pay), pist eni 1,25 m (beton norm pist); kalenin içi 7,32 × 2 m.
- Bulmaca: top kale çizgisi boyunca gider. Yakın direk pistin tam ortasında durur; top onu saha yanından
  sıyırmalı (dar açı). Direğin arkasına kaçan top yan ağda kalır (çıkmaz). Uzak direkteki 45° köşe topu
  sektirip kalenin içine çevirir; delik ağın içinde, uzak direğin dibinde. Kalenin içinde sınır ağın kendisi.
- Deneme notu: direği sıyırma açısı adil mi; ağ topu yumuşak durduruyor mu.

**7 · Açık tribün sıraları** · zemin: beton basamak · zorluk: zor (öneri; eskisi orta)
- Yer: açık tribünün 5., 4. ve 3. sıraları, ortadaki taş merdivenin doğusu (modelde var). **Karar (Kemal,
  18 Kasım):** oturma tahtası yerine tek tek koltuk; koltuklar engel. Makette modelin tahtaları bu bölgede
  çizilmez, yerlerine koltuklar kodla çizilir (model dosyası değişmedi).
- Ölçü: 6,25 m uzun (minyatür norm pist boyu). Pist, koltukların arkasında bir üst basamağın dibinde kalan
  oluk: 0,35 m (model). İki basamak iniş (2 × 0,42 m). Koltuk eni 0,43 m, aralığı 0,45 m (DENEME).
- Bulmaca: top 5. sıranın oluğunda koltukların arkasından gider. Sıradaki bir koltuk boş; boşluğun
  önündeki 45° köşe topu aradan öne çevirir, top bir basamak düşüp 4. sıranın oluğuna iner. 4. sırada
  aynı şey bir kez daha (boş koltuk başka yerde), top 3. sıraya düşer; delik 3. sıranın oluğunda. Koltuklar
  duvar gibidir: top aralarından geçemez, yalnız boş koltuktan geçer.
- Deneme notu: düşen top alt sıranın oluğunda duruyor mu; köşe doğru güçte topu yoluna devam ettiriyor mu.

**14 · Duşlar** · zemin: duşun karosu · zorluk: zor
- Yer: soyunma odasının duş bölümü, kapalı tribünün altı (**modelde yok, eklenecek**; makette oda kodla
  çizildi, içi görünsün diye duvarlar kesik).
- Ölçü: oda 6,25 m uzun (minyatür norm pist boyu); en 2,7 m, bölmeler 1,7 m, geçitler 1 m (DENEME).
- Bulmaca: üç duş bölmesi iki duvardan sırayla çıkar; top aralarından zikzak geçer (duvardan sektirerek
  daha az vuruş). Zemin süzgece doğru hafif eğimli (eğim DENEME); delik süzgecin kendisi. Açık duşun
  altındaki birikintiye giren top dışarı sayılır (DENEME).
- Deneme notu: eğim topu süzgece adil taşıyor mu; birikinti açıkça "girme" diyor mu.
- 18 Kasım: Kemal "duşlarda top ve delik yine çok büyük" dedi; top ve delik gerçek ölçüye indi.

**Adım 1 (18 Kasım; öneri, Kemal görmedi): 1, 2, 4, 5.** Yer saha, zemin sahanın çimi; pist eni 1,25 m (beton
norm pist; 5. delik oval). Saha çizgileri modelden; modelde olmayan köşe yayı, köşe bayrağı ve penaltı noktası
IFAB ölçüsüyle kodla çizilmişti; **19 Kasım'da model düzeltildi, bunlar artık modelden gelir** (kodla çizilenler
kaldırıldı). Hareketli engel yok.
Kems'in ön elemesi (18 Kasım): 1, 2 ve 5 boş çimde düz kutu gibi duruyordu; üçüne yerin eşyası eklendi.
**Karar (Kemal, 19 Kasım): bu üç eşya (antrenman hunisi, sulama başlığı, baraj mankeni) kalsın, gerçeğe
yakın modellensin.** Künyede ve modelde yoklar; her sahada olan genel eşya. Yeniden çizildiler: huni kare tabanlı,
kesik uçlu, ortası açık kuşaklı (boy 30,5 cm); sulama başlığı yerden çıkan tip, çimdeki yuvasıyla (görünen çap
4,1 cm, çıkma boyu 10,2 cm; **19 Kasım'da büyük saha tipiyle değişti**, 2. delikte); manken baş, omuz ve gövde silüetli düz kalıp, direk ve yuvarlak ayak tabanıyla
(boy 1,80 m; insan yüzü yok). Boylar kaynaktan (tablo), öbür ölçüler ve eşyaların yerleri DENEME. Renkler marka
paletinden (kiremit, krem, lacivert); yazı, logo yok. Sulama başlığı ilk hâlinde topla aynı endeydi (4 cm); 19 Kasım'da
Kemal daha büyük, saha tipi bir başlık istedi (2. delik). **5 Aralık gece (Kemal): sulama başlığı kalktı**, 2. delikte yerine
antrenman mini kalesi ve içi top dolu file (aşağıda, 2).

**1 · Orta yuvarlak** · zemin: sahanın çimi · zorluk: kolay
- Yer: orta yuvarlağın çizgisi (IFAB: yarıçap 9,15 m; modelde var). Tur burada başlar (Kemal, 16 Kasım).
  Başlangıç orta çizginin yuvarlağı açık tribün yanında kestiği yerde; pist çizginin üstünde A ucuna doğru kıvrılır.
- Ölçü: çizgi boyunca 7,19 m (yuvarlağın 45°'lik yayı; açı ve boy DENEME).
- Eşya: çizginin üstünde, yayın başında üç antrenman hunisi (DENEME; yayın 7°, 12° ve 17°'sinde). **19 Kasım
  (zorluk):** deliğin önünde, sekmeden sonraki yolun üstünde iki hunilik bir kapı (antrenmanda kurulan huni kapısı;
  iç aralık 0,30 m, yolun %60'ında; DENEME). **5 Aralık (zorluk ince ayarı, 6.4):** iç aralık 0,40 m (DENEME; `ZORLUK.delik1HuniKapisi`).
- Bulmaca: pist yuvarlağın kavsi. Çizgiyi izleyen top hunilere çarpar; top hunilerin dışından dış kenara
  gider, kenardan bir kez sekip çizgiye geri döner. Dönüşte top huni kapısından geçmeli: sekme açısı tutmazsa
  huniye çarpar. Delik çizginin üstünde, yayın sonunda.
- Öğretir: çek-bırak ve nişan çizgisi.
- Deneme notu: kavisli kenardan sekme tahmin edilir mi; huniler ilk delik için fazla mı (fazlaysa bir huni kalır).

**2 · Kenar çizgisi** · zemin: sahanın çimi · zorluk: orta (19 Kasım; eskisi kolay)
- Yer: açık tribün yanındaki taç çizgisi, A yarısı (modelde var). Pist çizgiye dik: sahanın içinden taç çizgisine iner.
- Ölçü: 6,25 m (minyatür norm pist boyu). Pistin çizgi boyunca yeri DENEME (A yarısının ortası). Delik çizgiden 0,35 m
  içeride, mini kalenin içinde (5 Aralık gece; eskisi 1 m; DENEME).
- Eşya (**5 Aralık gece, Kemal: sulama başlıkları kalktı, "mini kale ve top filesi"**): pistin ucunda bir **antrenman mini
  kalesi**, ağzı başlangıca dönük, arka filesi taç çizgisinin hemen içinde (0,05 m). İç en 0,60 m, yükseklik 1,0 m, derinlik
  0,6 m, boru 4 cm; delik ağızdan 0,3 m içeride. Krem borular (iki direk, üst direk, arkada dikmeler ve yerde arka çubuk), lacivert
  file (yanlar, arka, üst). Ağzın 0,75 m önünde, pistin ortasında **içi top dolu bir file**: yerde 0,40 m çaplı, 0,5 m boyunda
  yuvarlak engel, içinde altı 5 numara futbol topu (çap 22 cm; IFAB Kural 2'deki 68–70 cm çevreden). Topların renkleri marka
  paletinden (krem, lacivert, kiremit); yazı, logo yok. Kaynaktan okunan tek ölçü topun çapı; kalenin ve filenin ölçüleri ve yerleri
  **DENEME** (satılan küçük antrenman kalelerine yakın seçildi, kaynak okunmadı). Kodla çizildi, dış model yok.
- Bulmaca: düz giden top filedeki toplara çarpar (file yumuşak, top az seker; DENEME 0,3). Yol yan kenardan bir kez sekip
  filenin yanından kalenin ağzına dönmek; top iki direğin arasından girmeli. Arka file topu yumuşakça tutar (kale filesiyle aynı,
  0,1). Kalenin iki yanında pistle arasında dar boşluk (0,18 m) kalır: oradan geçen top taç çizgisine gider. **Karar (Kemal,
  19 Kasım):** pistin ucu açık, sınır taç çizgisinin kendisi: çizgiyi geçen top taca çıkar (dışarı sayılır; kural 2. bölümde,
  DENEME).
- Öğretir: güç ayarı ve kenardan sekme.
- Deneme notu: mini kale ve file telefonda yerin eşyası gibi duruyor mu; ağız dar mı (en `DENEME.miniKaleEn`); kalenin yanından
  taca giden top kızdırıyor mu.
- Eski tarifte pist çizgiye paraleldi; açık uç için dik çevrildi. 19 Kasım – 5 Aralık arası tarif (üç sulama başlığı, delik
  çizgiden 1 m) git geçmişinde; çizimleri `galeri/eski/minigolf-ayar-05-12-oncesi/`.

**4 · Köşe (A ucu)** · zemin: sahanın çimi · zorluk: zor (19 Kasım; eskisi orta)
- Yer: A ucunda, açık tribün yanındaki saha köşesi (modelde var); köşe bayrağı ve köşe yayı eklendi (IFAB: direk
  en az 1,5 m, yay 1 m).
- Ölçü: L pist; bir kol taç çizgisinin, öbürü kale çizgisinin üstünde. Yolun toplamı 6,25 m (minyatür norm pist
  boyu); kollar eşit, 3,13 m (bölüşüm DENEME). **19 Kasım (zorluk):** pist bu delikte minyatür norm pistin eninde,
  **0,90 m** (WMF; sahadaki öbür deliklerde 1,25). Dış köşede 45° eğik kenar, dar piste göre 0,6 m (DENEME; eskisi
  0,8); görünsün diye öbür kenarın iki katı yüksek ve üstü krem.
- Bulmaca: köşe bayrağının direği dönüşün tam ortasında durur; çizginin üstünden düz giden top direğe çarpar. Top
  direğin dışından dolanmalı, eğik kenardan sekip kale çizgisi boyunca dönmeli. Dar pistte direkle eğik kenarın arası
  az (yaklaşık 0,15 m): açı tutmalı. Delik kale çizgisinin üstünde.
- Öğretir: banttan sektirme.
- Deneme notu: direğin çevresindeki aralık adil mi; nişan çizgisi sekmeyi göstersin mi (DENEME, karar Kemal'in).

**5 · Penaltı noktası (nefes)** · zemin: sahanın çimi · zorluk: kolay
- Yer: A ucundaki ceza sahası. Başlangıç ceza sahası çizgisinde, delik penaltı noktasının kendisi (IFAB: 16,5 ve
  11 m; aradaki 5,5 m). Nokta eklendi.
- Ölçü: pist oval, 6,04 × 2,5 m (en DENEME). Ovalin iki odağı başlangıç ve delik.
- Eşya: başlangıçla deliğin ortasında yan yana üç baraj mankeni (antrenman eşyası; DENEME). Makette boyları
  kısa tutuldu (arkası görünsün).
- Bulmaca: baraj düz vuruşu keser. Top barajın yanından geçer; oval kenara bir kez değen top penaltı noktasına
  döner (ovalin odak özelliği). Hangi yandan vurulursa vurulsun olur; tek vuruşla bitme sevinci.
- Deneme notu: oval kenar topu gerçekten deliğe getiriyor mu (hız fazlaysa top delikten atlar mı); fazla mı kolay.
- 19 Kasım (zorluk gözden geçirmesi): nefes deliği olduğu için değişmedi.

**Model düzeltildi (19 Kasım, Kems Ajans; Kemal):** sahanın çimi çevre çimle aynı düzeyde (4 cm'lik basamak
kalktı), orta yuvarlak sürekli çizgi, çizgi eni 0,12; köşe ve penaltı yayları, penaltı ve orta noktaları, köşe
bayrakları modelde. Makette çevre çimi yükselten düzlem, orta yuvarlağın üstüne çizilen çizgi, kodla çizilen köşe
bayrağı, köşe yayı ve penaltı noktası kaldırıldı; pistlerin ve deliklerin yüksekliği yeni düzeye göre.

**Adım 2 (19 Kasım; öneri; Kemal baktı, aynı gün cevapları işlendi): 6, 8, 9.** Yer açık tribünün önü, arkası ve üstü. Korkuluk,
basamaklar, merdivenler, tribünün duvarları ve taş duvar modelde var; ölçüleri modelden. Hareketli engel yok.
**Köprü modelde yok:** yeri karar (Kemal: açık tribünün kulüp binası ucunda, tribünün arkasından taş duvara);
**biçimi karar (Kemal, 19 Kasım): kenarsız ve korkuluksuz düz beton, en 0,6 m.** Kalınlığı ve ayakları DENEME. Makette kodla çizildi; tribünün arka duvarında köprünün
eninde bir geçit açıldı (model dosyası değişmedi). Tribünde 7. deliktekiyle aynı koltuklar.

**6 · Açık tribünün önü** · zemin: çim ve toprak · zorluk: orta
- Yer: açık tribünün önü, ortadaki merdivenin A ucu yanı (modelde var). Sahayı saran çim tribünden 1 m önce
  biter; arada toprak şerit var. Şeridin içinde tribün boyunca demir korkuluk durur: 2 m'de bir direk, üstte tek
  boru; direklerin arası boş (model).
- Ölçü: L pist, yol 6,25 m (minyatür norm pist boyu): çimden tribüne inen kol 3,25 m (en 1,25), ilk basamağın
  dibinde merdivene giden kol 3 m (en 1 m: şeridin kendisi). Bölüşüm ve pistin tribün boyunca yeri DENEME.
  **19 Kasım (zorluk):** kol x 41'den 42'ye kaydı; korkuluğun 42'deki direği kolun ağzında, tam ortada durur.
- Bulmaca: top çimden başlar, korkuluğun borusunun altından geçip toprağa girer. Düz giden top ağızdaki direğe
  çarpar. Tribün yanında kenar yok: sınır ilk basamağın alnı (0,42 m), top ondan seker. Korkuluğun direkleri şeridi
  ikiye böler: saha yanı geniş (0,56 m), basamak yanı dar (0,36 m). Önerilen yol: top direğin yanından geçip dar yana
  iner; ikinci vuruşta dar yan boyunca, iki direğin yanından merdivenin ayağındaki deliğe gider (3 m boyunca 0,36 m'lik
  yol). Direğe çarpan top geri gelir. İki zemin: çim ve toprak (hız farkı denemede).
- Öğretir: yerin sabit eşyasının (direk) arasından açıyla geçmek.
- Deneme notu: direkle basamak arasındaki 0,36 m adil mi; üstteki boru topu görmeyi zorlaştırıyor mu; çimden
  toprağa geçiş hissediliyor mu.
- Eski tarifteki rampa kalktı: tribünün önünde eğim yok (model).

**8 · Koridor köprüsü** · zemin: beton basamak ve köprü · zorluk: zor
- Yer: açık tribünün en üst (6.) sırası, B ucundaki merdivenin yanı; köprü oradan arkadaki toprak koridorun
  üstünden taş duvara uzanır. Köprünün yeri karar (Kemal); **biçimi karar (Kemal, 19 Kasım): düz beton döşeme,
  kenarsız, korkuluksuz.**
- Ölçü: üst sıranın oluğunda 4,5 m (oluk 0,35 m, model; boy DENEME; **19 Kasım'da zorluk için 3 m'den uzadı**),
  köprü 3,1 m (koridorun eni, model), **en 0,6 m (karar: Kemal, 19 Kasım)**. Üst sıra 2,52 m, taş duvarın taşları 2,2–2,5 m (model): köprü duvara doğru 0,12 m iner (sahanlık
  2,40 m, DENEME). Duvarın üstündeki sahanlık 0,5 m (duvarın kalınlığı, model).
- Bulmaca: top koltukların arkasındaki dar olukta uzun bir yol gider (koltuğa sürten top yavaşlar). Oluğun ucundaki 45° köşe topu arka duvardaki geçitten
  köprüye çevirir. Köprünün yanları açık: yandan düşen top koridora iner, dışarı sayılır (DENEME). Köprü iner,
  top hızlanır; delik duvarın üstündeki dar sahanlıkta. ~~Sahanlığın üç yanı kenarlı (arkası zeytinlik): fazla
  hızlı top arka kenardan sekip köprüye geri döner.~~ **5 Aralık (zorluk ince ayarı, 6.4; DENEME):** sahanlığın yalnız iki yanı kenarlı,
  arkası açık: fazla hızlı top duvarın arkasına düşer, dışarı sayılır (`ZORLUK.delik8`).
- Öğretir: düz ve kararlı vuruş; inişte güç.
- Deneme notu: 0,6 m tek elle vurulabilir mi (en karar; zorluk denemede bakılır); düşmek kızdırıyor mu; köşeden tek vuruşla geçmek mümkün mü
  (değilse iki vuruşluk delik: önce köprünün ağzına, sonra karşıya).

**9 · Duvar içi koridor (nefes)** · zemin: toprak yol · zorluk: kolay
- Yer: açık tribünün arkasındaki toprak koridor, B ucuna doğru; köprünün altı ve tribünün B ucundaki köşesi (modelde var).
- Ölçü: pist koridorun kendisi, en 3,1 m (model); boy 5,95 m (DENEME). İki yanında kenar yok: bir yan tribünün
  arka duvarı, öbür yan taş duvar. Kiremit kenar yalnız iki uçta ve köşenin arkasındaki cepte (2,2 × 1,4 m, DENEME).
- Eşya: köprünün koridordaki iki ayağı (0,3 m; açıklığın üçte birlerinde; DENEME); **taş duvarın dibinde saha kenarı
  bankları** (Kemal, 19 Kasım; taş sırasının yerine). Statlarda saha kenarında duran sırtsız alüminyum oyuncu bankı:
  oturak, uçlarda iki ayak (önde ve arkada dik direk, yerde bütün derinlik boyunca taban). Üç bank yan yana, aralarında
  0,9 m açıklık. Ölçüler gerçeğe yakın ama kaynaksız: **DENEME** (boy 2,0 m, oturak derinliği 0,30, yüksekliği 0,45 m).
  Modelde ve künyede yok.
- Bulmaca: başlangıç taş duvara yakın; duvar yanındaki ayak 1,5 m ileride düz yolu keser. Delik tribünün
  köşesinin arkasındaki cepte, başlangıçtan görünmez (ok ve küçük plan gösterir). **5 Aralık gece (Kemal: "kolaylaşsın"):** delik
  cepte köşeden 1,4 m yerine 1,7 m ileride, köşenin hizasından 0,8 m yerine 1,0 m içeride: cebin arka ve uç kenarına yaklaştı,
  taş duvardan seken top cebin kenarına dayanıp deliğin yanında durur (DENEME; `ZORLUK.delik9Delik`, eski hâli `[1.4, 0.8]`;
  ölçüm 6.4). Bankların arası değişmedi (ölçümde fark etmedi). Top bankın oturağının altından
  geçer, ama uçlardaki ayaklara gelen top duvara ulaşmaz. İki bankın arasından duvara vurulan top temiz seker,
  ayakla duvarın arasından geçer ve köşeyi döner. Koridor geniş: tutmazsa iki ayağın arasından iki rahat vuruşla da biter.
- Öğretir: yeni şey yok; sektirmenin rahat tekrarı, görünmeyen deliğe ok ve planla oynamak.
- Deneme notu: taş duvar (taşlar tek tek) düzgün sektiriyor mu; banklar nefes deliği için fazla mı (fazlaysa
  aralık genişler); bankın altındaki top görünüyor mu; delik görünmeyince ok ve plan yetiyor mu; yüksek duvarlar topu kapatıyor mu (kamera çevrilebilir).
- Kems'in ön elemesi (19 Kasım): ilk hâlinde delik ekranı düz toprak gibiydi; başlangıç duvara ve ayağa
  yaklaştırıldı, taş sırası ve ikinci ayak eklendi. 19 Kasım (Kemal): taş sırası yerine saha kenarı bankları.

**Adım 3 (29 Kasım; öneri; soruları Kemal cevapladı, 29 Kasım): 10, 11.** Yer B ucu: kulüp binasının sundurması (açık tribün köşesi) ve kapalı
tribün köşesindeki ışık direği. Bina, kapı, sundurma ve direkleri, ışık direği modelde var; ölçüleri modelden (tablo). Stat
modelinin dosyası değişmedi. Hareketli engel yok.

**10 · Kulüp binası (sundurmanın altı)** · zemin: çim ve toprak · zorluk: orta
- Yer: B ucunda, açık tribün yanındaki köşede kulüp binasının saha yüzü; **sundurmanın altı (karar: Kemal, 19 Kasım)**.
  Zemin modelden: direklerin altı sahayı saran çim, binanın dibinde 1 m toprak (çim x 94'te biter).
- Ölçü: pist sundurma boyunca 8,45 m, en 2,5 m (DENEME): dış kenardan binanın duvarına. Bir yanı binanın duvarı (yerin kendi
  duvarı: kenar konmaz), öbür üç yanı kiremit kenar. Direkler pistin içinde: dış yanlarında 0,47 m, iç yanlarında duvara 1,8 m
  (model). Direk aralığı 3,8–3,9 m, boyu 2,5 m (model; **boy karar: Kemal, 29 Kasım**, "2 m" yerine).
- Engel: **sundurmanın direkleri (karar: Kemal, 22 Kasım)**: top direğe çarpıp seker; oyuna girince sekme direkle aynı, 0,6 (DENEME).
- Bulmaca: başlangıç ve delik direklerin hattında. Başlangıç köşedeki direğin 0,8 m önünde; delik başlangıçtan sayınca üçüncü
  direğin 0,8 m arkasında (DENEME), başlangıçtan görünmez. Düz giden top ikinci direğe çarpar. Önerilen yol: binanın duvarından
  bir kez sekmek (kapının hemen yanında); top iki direğin de iç yanından geçip direğin arkasındaki deliğe döner. Dış yandan
  sekmek de olur ama yol dar (0,47 m) ve son direği sıyırır. Tutmazsa iki vuruş: önce iç yana, sonra deliğe.
- Kapalı bölüm (4.4'te ilk 10'da gelir): pistin neredeyse tamamı çatının altında. Makette sundurmanın ve binanın çatısı yarı
  saydam çizildi (model dosyası değişmedi); oyunda da böyle: **çatı bu delikte hep yarı saydam (karar: Kemal, 29 Kasım;
  şimdiki gibi kalsın)**. Engel şeffaflığı (6.4) öbür eşyalarda aynen.
- Öğretir: görünmeyen yerdeki deliğe duvardan sektirmek.
- Deneme notu: direkler topu adil sektiriyor mu; çatının altında top okunuyor mu; dış yan kızdırıyor mu.

**11 · Işık direği, kum** · zemin: toprak · zorluk: orta
- Yer: B ucunda, kapalı tribün yanındaki köşenin ışık direği (modelde var; gövde 0,6 × 0,6 m, 22 m). Çim burada biter; direğin
  çevresi toprak, taş duvara 6,5 m.
- Ölçü: yolun boyu 6,25 m (minyatür norm pist boyu, WMF); dar yeri 0,90 m (minyatür pist eni, WMF); direğin çevresinde 2,5 m'ye
  genişler (düz kısmı 2,8 m, iki yanında 45° genişleme; DENEME). Dört yanı kiremit kenar.
- Eşya: direğin dibinde kum (yarıçap 0,85 m; DENEME). Kum eski planda vardı (4.4: "kum (11)"); künyede ve modelde yok.
  **Kum kalır (karar: Kemal, 29 Kasım).**
- Bulmaca: direk yolun tam ortasında; düz giden top kuma girer, yavaşlar, direğe çarpar. Önerilen yol: dar ağızdan açıyla çıkıp
  geniş yerin yan kenarından bir kez sekmek; top kumun dışından geçip dar çıkıştaki deliğe döner. Ağızdan çıkarken pay az: açı
  tutmalı. Kumda kalan top fazla güç ister (yavaşlatma oyuna girince, DENEME).
- Öğretir: kumda fazla güç; dar ağızdan açıyla çıkmak.
- Deneme notu: kum ekranda ayırt ediliyor mu; kumdan çıkış adil mi; 22 m'lik direk kameranın önüne geçiyor mu (makette kamera
  biraz doğudan bakar; oyunda engel şeffaflığı).

**Adım 4 (29 Kasım; öneri, Kemal görmedi): 12, 13, 15.** Yer kapalı tribünün altı (karar, Kemal 16 Kasım). Tünel, soyunma odası
ve kapı **modelde yok, kodla çizildi**; stat modelinin dosyası değişmedi. Tünel stadın içinde çizilir (tribünün basamakları ve orta
merdiven geçtiği yerde kesilir); soyunma odası ve kapı 14'teki duşlar gibi kendi başına çizilen odalardır. 15'teki kapı hareketli
engeldir: bugün sabit hâli (yarı açık, 45°; Kemal, 1 Aralık), açılıp kapanan kapı sonra (4.9). Adım 4 ve 5'in yerleri, tünelin açık
üstü, kapalı tribündeki koltuklar ve hareketli engellerin sırası Kemal onayladı, 1 Aralık (7. bölüm).

**12 · Oyuncu tüneli (nefes)** · zemin: çim, toprak, tünelin betonu · zorluk: kolay
- Yer: kapalı tribünün ortası, orta çizginin hizası; tünel iki yedek kulübesinin (model) arasından sahaya açılır, tribünün altına
  6,6 m uzanır (DENEME). Ağzının önünde 1 m toprak (model), önü sahayı saran çim.
- Ölçü: tünelin eni 2,0 m (DENEME). Sahadan gelen kol 4,0 m, tünelle 30° açı yapar: tek hafif kıvrım (DENEME). Kiremit kenar
  yalnız sahadaki kolda; tünelin içinde sınır tünelin duvarları (yerin kendi duvarı). Soyunma odasının kapısı tünelin batı
  duvarında (15. delik o kapı; burada kapalı).
- Görüntü: tünelin geçtiği yerde tribün kesik; iki yanı tünelin duvarı, üstleri basamakların hizasında. Tünelin üstü açık
  çizildi, içi görünsün diye (14'teki kesik duvarlar gibi; DENEME, soru). Kapalı tribünün tahtaları yerine tek tek koltuk (Kemal,
  18 Kasım: tribünde tahta yerine koltuk), çatısı yarı saydam (10'daki gibi).
- Bulmaca: düz vuruş kolun kenarına çarpar. Önerilen yol: önce tünelin ağzına, sonra tünelin ucundaki deliğe (iki vuruş); kolun
  kenarından sekip tek vuruşla da girer.
- Öğretir: yeni şey yok; sahadan içeri geçiş.
- Deneme notu: tünelin içi yukarıdan okunuyor mu; açık üst garip duruyor mu.

**13 · Soyunma odası** · zemin: karo · zorluk: zor
- Yer: kapalı tribünün altı (karar); oda kendi başına çizilir. Kapı tünelden (kapalı), uzak uçta duşlara geçit (görüntü).
- Ölçü: oda 6,25 m (minyatür norm pist boyu, WMF) × 4,0 m (DENEME). İki uzun duvar boyunca dolaplar (derinlik 0,5; DENEME): önleri
  kenar gibi seker, aradaki pist 3,0 m.
- Eşya: ahşap banklar (yerleri ve ölçüleri DENEME): biri ortada odanın boyunca (2,0 m), ikisi deliğin önünde enine, aralarında 0,7 m
  geçit. **Altları açık** (Kemal, 1 Aralık: 9. delikteki gibi): top oturağın altından geçer; yalnız uçlardaki ayaklar (0,05 m, ucundan
  0,1 m içeride, bütün derinlik boyunca; 9. delikteki bankla aynı ölçü, DENEME) engel.
- Bulmaca: ortadaki bankın ayakları ve deliğin önündeki bankların ayakları yolu keser; geçit ya da bankların altı açık. Önerilen
  yol: dolapların önünden sekip geçitten deliğe; ayağa çarpmadan bankın altından da geçilir. Altlar açılınca bot tek vuruşta
  soktu (önce 2; bot kusursuz oynar, 1 Aralık).
- Öğretir: birden çok engel arasından yol bulmak.
- Deneme notu: geçit adil mi; açık altla delik fazla kolaylaştı mı.

**15 · Soyunma odasının kapısı (ilk hareketli; bugün sabit)** · zemin: tünelin betonu ve odanın karosu · zorluk: orta
- Yer: soyunma odasının tünele açılan kapısı (modelde yok). Çizilen yer 6,25 × 2,4 m: 2,0 m tünel (12'deki tünelin eni), 0,2 m
  tünelin duvarı ve kapı, gerisi oda.
- Ölçü: kapının açıklığı 0,9 m (DENEME). Kanat bugün **yarı açık** durur (45°, kapalı hâlden; Kemal, 1 Aralık), sabit; açılıp
  kapanan kapı sonra (hareketli engel, 4.9).
  Kiremit kenar açık yanlarda (tünel iki yana, oda bir yana devam eder).
- Bulmaca: delik kanadın arkasındaki köşede, kapıdan görünmez. Önerilen yol: kapıdan geçip kanadın ucunu aşmak, sonra kanadın
  arkasına dönmek (iki vuruş).
- Öğretir: kanadın arkasına dönmek; hareketli kapı gelince zamanlama.
- Deneme notu: kanadın arkası fazla mı dar; kapı hareketli olunca açık kalma süresi (DENEME).

**Adım 5 (29 Kasım; öneri, Kemal görmedi): 16, 17, 18.** Kapalı tribün, çatısı ve direkleri, taş duvar, kapı ve bayrak direkleri,
orta yuvarlak modelde var; ölçüleri modelden (tablo). Stat modelinin dosyası değişmedi. **Hareketli engeller (kayan blok, dönen
kol) bugün sabit hâlleriyle**; hareketli hâlleri sonra (4.9).

**16 · Kapalı tribün** · zemin: beton basamak (üst sıra) · zorluk: zor
- Yer: kapalı tribünün en üst (10.) sırası, iki çatı direğinin arası (x 31–39). Çatının direkleri arka duvarın üstünde durur,
  topun yolunda değil (model; eski tarifte "direklerin arasında" ve "direkler engel" yazıyordu, soru).
- Ölçü: pist 7,72 m (direklerin iç yüzleri arası, model), en 0,85 m (basamağın kendisi, model). Arkası tribünün arka duvarı
  (yerin duvarı), önü açık: alt sıraya düşen top dışarı. İki ucu kiremit kenar. Bu sırada koltuk yok; öbür sıralarda tek tek koltuk.
- Engel: kayan blok **bugün sabit** (ortada; 0,5 × 0,4 m; DENEME): iki yanında yaklaşık 0,2 m boşluk.
- Bulmaca: önerilen yol arka duvardan tek sekme; top bloğun arkasındaki boşluktan geçip deliğe döner. Tutmazsa iki vuruş.
- Görüntü: çatı yarı saydam (12 ile aynı).
- Deneme notu: 0,2 m'lik boşluk adil mi; düşen top kızdırıyor mu; blok kayınca boşluklar nasıl açılsın (DENEME, sonra).

**17 · Bayrak direği (nefes)** · zemin: toprak · zorluk: orta
- Yer: A ucunda, kapalı tribün yanındaki taş duvarın dibi, kompleksin kapısının hemen doğusu. **Not:** bayrak direkleri modelde
  duvarın dışında (kapının iki yanında); duvarın dışı arka planda sokak ve evler (KKM haritası) olduğu için pist duvarın içine,
  doğudaki direğin tam önüne kuruldu. Direk duvarın ardından görünür; topun yolunda değil (soru).
- Ölçü: L pist, en 1,25 m (beton norm pist, WMF); yolun toplamı 6,25 m (minyatür norm pist boyu). Duvar boyunca giden kol kapının
  taş ayağında biter. Dış köşede 0,6 m eğik kenar (DENEME); duvar yanı kenarsız (taş duvarın kendisi).
- Engel: dönen kol **bugün sabit** (göbeği dönüşün ortasında, kol batıya, 0,6 m; DENEME): duvara çıkan kolun batı yanını kapatır.
- Bulmaca: top kolun doğusundan çıkar, eğik kenardan sekip duvar boyunca deliğe döner (tek vuruş yolu var; nefes).
- Deneme notu: eğik kenar topu adil çeviriyor mu; kol dönünce bekleme süresi (DENEME, sonra).

**18 · Final: orta yuvarlak** · zemin: sahanın çimi · zorluk: zor ("en zor")
- Yer: orta yuvarlak; tur başladığı yerde biter (karar, Kemal 16 Kasım). Başlangıç yuvarlağın çizgisinin kapalı tribün yanında orta
  çizgiyi kestiği yer; delik orta noktanın kendisi (5'teki penaltı noktası gibi; soru).
- Ölçü: pist yuvarlağın yarıçapı boyunca 9,15 m (IFAB), en 2,5 m (1. delikten geniş; DENEME). Dört yanı kiremit kenar.
- Engeller (ikisi de **bugün sabit**): ortada enine dönen kol (1,9 m, iki yanında 0,27 m boşluk; başlangıçtan 4,55 m; DENEME) iki
  bölümü ayırır; deliğin önünde kayan blok (0,6 × 0,25 m, deliğe 0,6 m; DENEME).
- Bulmaca: top kolun yanındaki boşluktan geçer, yan kenardan sekip bloğun yanından noktaya döner. Hesapta tek vuruşluk yol yok.
- Öğretir: öncekilerin hepsi; hareketliler gelince iki zamanlamayı sıraya koymak.
- Deneme notu: iki hareketli birlikte haksız mı (sonra); geri al ne kadar kullanılıyor (veri yok).

Üstten şemalar (ölçü çizgili) ve 18 deliğin stattaki yeri (ölçekli):

| | | |
|---|---|---|
| ![12](plan/ornek-delik-12.png) | ![13](plan/ornek-delik-13.png) | ![15](plan/ornek-delik-15.png) |
| 12 · Oyuncu tüneli | 13 · Soyunma odası | 15 · Soyunma odasının kapısı |
| ![16](plan/ornek-delik-16.png) | ![17](plan/ornek-delik-17.png) | ![18](plan/ornek-delik-18.png) |
| 16 · Kapalı tribün | 17 · Bayrak direği | 18 · Final: orta yuvarlak |

| | |
|---|---|
| ![10](plan/ornek-delik-10.png) | ![11](plan/ornek-delik-11.png) |
| 10 · Kulüp binası | 11 · Işık direği, kum |

| | | |
|---|---|---|
| ![6](plan/ornek-delik-6.png) | ![8](plan/ornek-delik-8.png) | ![9](plan/ornek-delik-9.png) |
| 6 · Açık tribünün önü | 8 · Koridor köprüsü | 9 · Duvar içi koridor |


| | | | |
|---|---|---|---|
| ![1](plan/ornek-delik-1.png) | ![2](plan/ornek-delik-2.png) | ![4](plan/ornek-delik-4.png) | ![5](plan/ornek-delik-5.png) |
| 1 · Orta yuvarlak | 2 · Kenar çizgisi | 4 · Köşe | 5 · Penaltı noktası |
| ![3](plan/ornek-delik-3.png) | ![7](plan/ornek-delik-7.png) | ![14](plan/ornek-delik-14.png) | ![Yerleşim](plan/ornek-delikler-yerlesim.png) |
| 3 · Kale | 7 · Açık tribün sıraları | 14 · Duşlar | Stattaki yerleri (ölçekli) |

Modelle ilgili not: modelde toprak zemin ile çimin tabanı aynı yükseklikte olduğu için saha kenarında
titreme oluyordu; makette düzeltildi, modelin kendisinde de düzeltilmesi iyi olur (Kems Ajans).

### 4.9 Kalan 15 delik: adım planı (18 Kasım)

**Karar (Kemal, 18 Kasım):** dil 18 deliğe yayılır; kalan 15 delik aynı dille, adım adım, ayrı PR'larda gelir.

**Öneri** (sıra ve adım başına delik sayısı; Kemal değiştirebilir). Her adım tek PR: o deliklerin üstten
ölçülü şeması, delik ve atış maketi, belgedeki tarifi. Her adım bir öncekini Kemal gördükten sonra başlar.
Delikler yere göre toplandı; turun sırası (1–18) değişmez.

| Adım | Delikler | Yer | Zemin | Not |
|---|---|---|---|---|
| 1 | 1, 2, 4, 5 | Saha: orta yuvarlak, kenar çizgisi, köşe, penaltı noktası | çim | **Çizildi (18 Kasım; birleşti, PR #4).** Tarifleri 4.8'de. Eşyalar 19 Kasım'da gerçeğe yakın çizildi |
| 2 | 6, 8, 9 | Açık tribünün önü, koridor köprüsü, duvar içi koridor | çim ve toprak, beton basamak ve köprü, toprak yol | **Çizildi (19 Kasım; birleşti, PR #6).** Kemal'in aynı gün cevapları işlendi (taç, köprü, sulama, zorluk, banklar). Tarifleri 4.8'de |
| 3 | 10, 11 | Kulüp binası, ışık direği | ~~binanın önü~~ binanın sundurmasının altı (modelden: çim ve toprak), toprak | **Çizildi (29 Kasım; öneri, PR #17).** Sundurmanın direkleri engel (Kemal, 22 Kasım). Kum kalır, çatı yarı saydam kalır, direkler 2,5 m (Kemal, 29 Kasım). Tarifleri 4.8'de |
| 4 | 12, 13, 15 | Oyuncu tüneli, soyunma odası, soyunma odası kapısı | çim, toprak ve beton; karo | **Çizildi ve oynanır (29 Kasım; öneri, `ajans/delikler-adim-4-5`).** Yerler modelde yok, kodla çizildi. 15'in kapısı bugün sabit (tam açık); hareketli hâli sonra. Tarifleri 4.8'de |
| 5 | 16, 17, 18 | Kapalı tribün, bayrak direği, final (orta yuvarlak) | beton basamak ve koltuklar, toprak, çim | **Çizildi ve oynanır (29 Kasım; öneri, aynı PR).** Kayan blok ve dönen kollar bugün sabit; hareketli hâlleri sonra. Tarifleri 4.8'de |

Toplam 4 + 3 + 2 + 3 + 3 = 15 delik; adım 5'ten sonra 18 deliğin hepsi yeni dille (29 Kasım). Her delikte: gerçek ölçü, yerin kendi zemini, kiremit ince kenar, yerin
şekli ve eşyasıyla kurulan bulmaca; kaynağı olmayan değer DENEME. 4.4'teki zorluk dalgası her adımda o
deliklere göre yeniden yazılır. Eski 4.5 1 Aralık'ta kalktı (Kemal); geçerli tarif 4.8.

## 5. Ses ve görsel dil

### 5.1 Ses

**Öneri** (Kemal onaylamadı):
- **Efektler:** vuruş, banttan sekme, deliğe girme, rampa ve basamak, kum, su, kapı ve hareketli
  engellerin hafif mekanik sesi. Az ve yumuşak.
- **Ortam:** boş, sakin stat: rüzgâr, uzaktan zeytinlik hışırtısı (künye "Doğa": zeytinlik). Maç
  olmayan gün; seyirci sesi yok. Tünel ve soyunma odasında ses biraz yankılı.
- **Müzik:** seyrek; ortam sesi önde (The Imperial Kemskoy'daki karara yakın).
- Efektler, ortam ve müzik ayrı kısılır.
- **Karar (Kemal, 19 Kasım):** sesler sonra. Dokunmatik titreşim de olur; seslerle birlikte, sonra gelir.
- **Altyapı (çıkışa hazırlık, 8 Aralık 2026; öneri, `ajans/cikis-hazirligi`):** tek modül `src/ses/ses.ts`: müzik ve efekt iki ayrı kanal,
  ortak ses seviyesi, titreşim. Kanal kapalıysa ya da seviye 0'sa hiçbir şey çalmaz. Olaylar bağlı (vuruş, çarpma, deliğe giriş); ses
  dosyası listeleri boş (DENEME), bu yüzden oyun hâlâ sessiz. Gerçek sesler gelince yalnız ses listeleri (22 Aralık'tan beri `src/ses/turSesleri.ts` ve `ORTAK_SESLER`) dolar;
  kaynak Kemal'e sorulur, `docs/lisanslar.md`'ye girer. Ayarlar 5.4'te. Ortam sesi 8 Aralık'tan beri ayrı kanal (5.1.1).
- **Karar (Kemal, 8 Aralık 2026): titreşim desenleri** (onaylı, DENEME değil; değerler tek yerde: `src/ses/ses.ts` → `TITRESIM`):
  - **Çarpma** (top duvara, engele, kenara çarpınca): şiddete göre hafif **8 ms** ya da orta **18 ms** (çarpma hızı 2,5 m/sn ve
    üstü orta). Çok yumuşak değme (0,6 m/sn altı; duvar boyunca sürtünme) titretmez. Art arda hızlı çarpmalarda iki titreşim
    arasında en az **90 ms** bekleme; üst üste binmez.
  - **Deliğe giriş:** ayrı, belirgin ama abartısız: **25 ms titreşim, 50 ms ara, 45 ms titreşim**.
  - **Vuruş anında titreşim yok** (Kemal saymadı).
  - Hepsi Ayarlar → Titreşim aç-kapa'ya bağlı, varsayılan açık; "Animasyonları azalt" açıkken de çalışır.
  - Web'de iPhone (Safari) titreşimi desteklemez; Android'de ve ileride telefon uygulamasında çalışır.
  (Milisaniye ve hız eşikleri Kems Ajans'ın seçtiği değerler; Kemal telefonda deneyip değiştirebilir.)
- Sesler yalnız ücretsiz ve ticari kullanıma açık kaynaklardan; her biri `docs/lisanslar.md`'ye, kaynağı Kemal'e sorularak.

#### 5.1.2 Efektler ve yuvarlanma (9 Aralık 2026; öneri, `ajans/oyun-sesleri`)

**Kararlar (Kemal, 9 Aralık 2026):**
- **Delikte müzik yok;** yalnız ortam sesi ve efektler. Müzik dosyası eklenmez (`MUZIK_DOSYALARI` boş kalır).
- **Yuvarlanma:** tek CC0 kayıttan her zemin için tonu ayarlanmış hâller: tahta olduğu gibi, taş biraz daha sert ve parlak, çim
  boğuk ve kısık, kum hışırtılı. Hıza göre ses düzeyi ve tonu değişir. Kemal'in seçtiği kayıt (Freesound, LiezelDippenaar, "Marble
  rolling on wooden floor") indirilemedi (Freesound giriş istiyor); yerine OpenGameArt'taki CC0 "Bowling Ball Rolling" (qubodup)
  kullanıldı, golf topu boyuna tizleştirildi. Zemin topun değdiği yüzeyden seçilir: beton, karo, taş, kaya → taş; çim, toprak, kuru
  ot → çim; kum → kum. Bugün oyunda tahta zemin yok; tahta hâli hazır bekler. Değerler `src/ses/yuvarlanma.ts` → `YUVARLANMA` (DENEME).
- **Öbür efektler** aday listesindeki önerilenlerden; indirilemeyen yerde listedeki OpenGameArt yedeği. Kemal dinleyip değiştirebilir.
  - Kenara, engele çarpma: tahta vuruşu (üç ses sırayla); seviyesi çarpma hızına göre (`CARPMA_SESI`, DENEME).
  - Suya düşme: kısa sıçrama (14'teki birikinti; Fener'de deniz).
  - Başarı ezgisi: delik par altında bitince, deliğe giriş sesinden hemen sonra.
  - Tur sonu ezgisi: turun son deliğinden sonra tur sonu açılınca.
  - **Vuruş ve deliğe düşme (Kemal, 9 Aralık, PR #62'ye cevap):** aday listesindeki önerilenlerin Freesound'daki herkese açık önizleme
    kayıtlarından (asıl dosya giriş istiyor). Deliğe düşmede kayıttaki iki ayrı düşüş sırayla çalar.
  - **Menü tık (Kemal, 9 Aralık):** dosya değil, **kodla üretilen** kısa, yumuşak "tahta blok" tıkı (birkaç ms, düşük ses; DENEME);
    menü düğmelerinde çalar (oyun alanı hariç), efekt sesi ayarına uyar.
  - **Ayarlar'daki Müzik anahtarı kalır** (Kemal, 9 Aralık: ileride müzik gelebilir). **Fener taslak turundaki sesler kalır.**
- Efektler ortam sesiyle aynı yoldan (Web Audio) çalar: iPhone'da da seviyeye uyar; ilk dokunuştan önce çalmaz.

#### 5.1.3 Sesler tura göre (22 Aralık 2026; öneri, `ajans/sesler-tura-gore`)

**Karar (Kemal, 22 Aralık; ses adaylarını dinledikten sonra):** "Bunların hepsi farklı lokasyonlara uyabilir, neden hepsini lokasyona göre
kullanmıyoruz ki. Tur sonu sadece tek olabilir, ona da bakarız ama 3 berbat, onu kaldır direkt."

| | Vuruş | Sekme (kenar, engel) | Deliğe düşme | Suya düşme |
|---|---|---|---|---|
| **Stadyum** | bugünkü: çimde gerçek golf vuruşu | bugünkü üç tahta vuruşu: sert kenar, koltuk | bugünkü iki tok düşüş | bugünkü kısa sıçrama: duşlardaki sığ birikinti |
| **Fener** | golf vuruşu, en boğuğu: toprak | balsa tahta: açık hava, hafif | vuruşla aynı kaydın devamı | uzun, parlak sıçrama: deniz |
| **Zeytinyağı** | gerçek minigolf vuruşu: kenarlı küçük pist | tok tahta blok: zeytin kasaları | vuruşla aynı kaydın devamı | uzun damla: yıkama teknesi (sulu delik henüz yok) |
| **Imperial** | yumuşak tahta blok: sessiz iç mekân | ahşap masaya vuruş: masa, banko | misket kaba düşer: sert zemin | tek damla: avludaki çeşme (sulu delik henüz yok) |

- **Zemin turdan önce gelir, yalnız vuruşta (öneri):** top tahtada dururken Fener ve Zeytinyağı'nda da tahta vuruş; Imperial'in avlusunda (taş, çim)
  tahta değil minigolf vuruşu. Sekmede ve delikte zemin değil çarpılan şey duyulur, onlar tura göre kalır.
- **Tur sonu bütün turlarda tek ses** (bugünkü; Fener turu da artık çalar). Adaylar oyuna girmedi; aday 3 kaldırıldı (Kemal).
- **Değişmeyen (9 Aralık kararları):** delikte müzik yok, ses seviyesi orta, yuvarlanma zemine göre, başarı ezgisi, menü tıkı, ortam sesleri.
- **Eşleme tek dosyada:** `src/ses/turSesleri.ts`; bir sesi değiştirmek için dosya adını değiştirmek yeter. Dağılım kayıt adına, süreye ve ölçülen
  tizliğe göre yapıldı; **kulakla denenmedi** (DENEME). Seviyeler bugünkü seslerle eşitlendi.

#### 5.1.1 Ortam sesi (8 Aralık 2026; öneri, `ajans/ortam-sesi`)

**Karar (Kemal, 8 Aralık; Ajan Kolu iletti):** ortam sesi oyuna girer. Kemal 16 adayı dinledi, "çok beğendi"; tek düzeltmesi
Stadyum'da: döngü kısa, kuşlar hep aynı çalıyor, "baş ağrıtır". Müzik değil; müzik kararı ayrı (7. bölüm).

- **Kod:** `src/ses/ortam.ts` (Web Audio). Ayrı "ortam" kanalı: Ayarlar → Ses → **Ortam sesi** aç-kapa ve **Ortam seviyesi**;
  varsayılan **açık, ~~%35~~ %20** (vuruş ve çarpmayı bastırmasın; Kemal 9 Aralık: "daha kısık", %20 DENEME). Gerçek düzey = ortak Ses seviyesi × Ortam seviyesi. Kapalıyken dosya
  da inmez. Efekt çalınca ortam 0,25 sn hafifçe kısılır (×0,6; efekt dosyası gelince işler).
- **Zemin (sürekli):** her zemin sesi iki ayrı dosyadan (aynı kaydın farklı yerinden, farklı uzunlukta) iki katman. Her katman
  dosyanın rastgele bir yerinden 7–16 sn'lik parçalar çalar; parçalar 1,8 sn eşit güçlü çapraz geçişle bağlanır. Aynı yer aynı
  sırayla dönmez; dosyanın kendi dikişi de yumuşak.
- **Seyrek:** kuşlar sabit döngüden çıktı; 6 ayrı kısa kuş kesiti. Her tür kendi rastgele aralığıyla çalar; art arda aynı kesit
  gelmez (türün son kesiti ve en son çalan kesit seçilmez); seviye ±3 dB, sağ-sol konumu −0,6…+0,6, hız (perde) ±%4 oynar;
  aynı anda en çok 2 seyrek ses (doluysa 2–5 sn sonra yeniden dener).
- **Karışımlar** (pay: 1 = dosyanın kendi seviyesi; hepsi Ortam seviyesiyle çarpılır):

  | Tur | Zemin | Seyrek (aralık: iki ses arası en az–en çok) |
  |---|---|---|
  | Stadyum (gündüz) | hafif rüzgâr 0,8 + 0,6 · uzak kalabalık 0,22 + 0,16 (çok kısık) | kuş 15–60 sn (0,7) · yaprak 25–80 sn (0,5) · çocuk 40–120 sn (0,45) · köpek 45–150 sn (0,4) · kedi 45–150 sn (0,45) |
  | Fener (akşam; bütün hazır deliklerde) | kıyı dalgası 0,85 + 0,6 · açık alanda rüzgâr 0,5 + 0,38 · cırcır 0,35 + 0,25 | martı 20–70 sn (0,6) · kedi 45–150 sn (0,4) · köpek 60–180 sn (0,3) |

  Fener'de köpek önerilen 45–150 yerine 60–180 sn: burun ıssız, köpek uzaktan ve az duyulsun. Açık alan rüzgârına tiz
  kısma (3,5 kHz) verildi ve kesitler kuş cıvıltısı en az olan yerlerden seçildi (kuşlar tekrar etmesin).
- **Ana ekran ve menüler: ortam sesi yok.** En sadesi: menü sessiz, ses yalnız delikte. Delik yüklenince 1,5 sn'de yumuşakça girer,
  tur boyunca (delikler arası kartta da) sürer, ana ekrana dönünce 1,5 sn'de susar.
- **Telefon:** iPhone'da ilk dokunuştan önce ses başlamaz, ilk dokunuşta açılır. Sekme arka plana gidince durur, dönünce sürer.
  iPhone'da ortam sesi sessiz anahtarına uyar ve kullanıcının çaldığı müziği kesmez (destekleyen Safari'de). OGG çalabilen tarayıcı
  OGG, öbürü aynı sesin MP3'ünü alır.
- **Dosyalar:** `public/sesler/ortam/`, 31 ses × 2 biçim (tek kanal, 32 kHz; zemin 40 kbps, seyrek 48 kbps), en büyüğü 99 KB,
  toplam 1,73 MB (bir tarayıcı yalnız birini indirir: OGG 0,84 MB ya da MP3 0,89 MB). Hepsi CC0, OpenGameArt; liste `docs/lisanslar.md`.
- **Traktör sesi** (aday listesinde vardı): dosya inmedi (Wikimedia, CC BY 4.0, atıf ister). Gelirse aynı yolla yeni bir
  seyrek tür olarak eklenir; kodda şimdilik yeri yok.

### 5.2 Görsel dil

**Karar (Kemal, 16 Kasım):** İllüstratör 2–3 deneme hazırlar; Kemal seçer. Seçim bu belgeye yazılır.

**Öneri:**
- Denemeler Stadyum turunun bir deliği üzerinden yapılır (öneri: 1. delik ya da 7. delik), dikey
  ekran, eğik yukarıdan; temel 3B modelin yerleşimi korunur.
- Renkler marka kitinden: lacivert, krem, az kiremit; yazı tipi Poppins. Modelin kiremit çatısı ve
  çimi kendi renginde kalır.
- ~~Low-poly, mat yüzey (Dondurmacı Kızlar'daki tasarım dili örnek). Hangi dil olduğu: [Kemal].~~

**Karar (Kemal, 19 Kasım):** görsel dil **dokulu gerçekçi**: çim, beton, ahşap dokuları; gerçekçi ışık ve gölge;
gamzeli golf topu; gerçek ağ. Low-poly önerisinin yerine geçer. Doku kaynağı: Poly Haven ve ambientCG (CC0).
Oynanabilir prototipteki uygulaması: 6.4 "Görünüş". İllüstratör denemesi kararı (yukarıda) geçmiş olarak durur.

**Karar (Kemal, 22 Aralık): Stadyum'un ortak tarza küçük uyumu** (`ajans/stadyum-uyum`). Yalnız geride kalan üç şey düzelir; zemin, çim ve delik
düzeni değişmez. (1) *Koyu direkler:* 10'daki sundurma direkleri (lacivert) ve kapalı tribünün çatı direkleri (neredeyse siyah; 16) ahşap.
(2) *Kenar uçları:* bütün deliklerde kenarın uçları ve köşeleri yuvarlak dikmeli (Fener'deki gibi); yalnız çizim, fizik aynı. (3) *Renkler:*
çatı, dış kapı, badana, zeytin ağaçları `src/sahne/tarz.ts` değerlerinde; içerideki kapılar (12, 13, 15) ahşap (golf yeşili kapalı odada siyaha
yakın göründü). Aynısı ana ekranın stat görüntüsünde ve şemalarda. Model dosyası aynı; boya yüklenirken (`src/sahne/statTarzi.ts`). Renkler DENEME.

**Karar (Kemal, 22 Aralık): köşeler yumuşak** (`ajans/imperial-yumusak-kose`; Imperial, Zeytinyağı, Fener, Stadyum). "Stand köşeleri yumuşak olsun, köşeli
halleri içime sinmedi." Kural ortak yerde durur (`src/sahne/yumusak.ts`), yeni delik de oradan geçer:
- *Pist köşesi yayla döner.* Yay köşeden 45 cm önce başlar (1'in hunisinde 70 cm); açı genişledikçe yay büyür. Kroki, çizim ve topun çarptığı
  kenar aynı yaydır. 3'te eğik kenarın ortası düz kalır, topu köşenin ardına sektirir.
- *Kenar yuvarlak:* üstü yuvarlak kesit, altta pistin yanına sarkan yuvarlak dudak; köşelerde ek yeri yok.
- *Kenarın boyu* Imperial'de 10 cm, öbür turlarda 8 cm.
- *Pist kurulmuş bir stand gibi durur:* üstü çevresindeki zeminden 13 cm yukarıda (önce 6 cm).
- *Eşyada küçük pah:* banko, bar tezgâhı, saksı, basamak, masa, koltuk.
Bütün ölçüler DENEME. Önce ve sonra: `docs/ekranlar/imperial-yumusak-kose/once-sonra.jpg`.

### 5.3 Arayüz: marka kiti (1 Aralık 2026; öneri, `ajans/marka-arayuz`)

Karar (Kemal, 1 Aralık): kit (`docs/marka/`) arayüze uygulanır; yalnız görünüm. **Yazı tipi: Poppins (Kemal, 1 Aralık)**;
yeni yazı tipi yok. Hedef görünüm kitin sayfaları: 07 telefon ana ekranı, 08 skor kartı, 06 arayüz parçaları, 05 ikonlar.

- **Renkler tek yerde:** `src/marka/tema.ts` (palet, tonlar, logo rengi). Açılışta CSS değişkenleri olarak yazılır
  (`--lacivert`, `--krem`, `--yesil`, `--kiremit` …); stil dosyaları yalnız bunları kullanır. 3B sahnenin arayüz renkleri de
  buradan (`src/sahne/renkler.ts`). Logo tek renk kalır (Kemal, 1 Aralık: "tek renk yeterli"); renk sürümü yok. Sahnenin görünüşü değişmedi.
- **Logo ailesi** bileşen (`src/marka/Logo.tsx`): yazı logosu, DMC monogramı (v3), flama, mühür. Şekiller SVG dosyalarından
  aynen (`src/marka/logoYollari.ts`, `scripts/logo-yollari.py` üretir); renk dışarıdan (açık zeminde lacivert, koyu zeminde krem).
- **12 ikon** kodla çizildi (`src/marka/Simge.tsx`; ince çizgi, yuvarlak uç): ana sayfa, ayarlar, oyna, turlar (pusula), pullar,
  bayrak, top, yıldız, kupa, kilit, duraklat, harita. Kullanıldıkları yer: oyunda ana ekrana dönüş (ana sayfa), oyundaki ayar
  düğmesi (ayarlar), Oyna ve Başla (oyna), tur kartı (turlar), Pullar kutusu (pullar), Ayın turu kutusu ve "Deliğe bak"
  (bayrak), vuruş sayacı (top), yıldız rozetleri (yıldız), tur sonu başlığı (kupa), kilitli turlar (kilit), "Delik seç"
  (harita). **Duraklat** oyunda kullanılmadı: oyunda duraklatma yok (ikon hazır).
- **Parçalar** (`src/marka/Parcalar.tsx`, `marka.css`): flama sekmeler (alt menü; seçili olan dolu lacivert, kiremit şerit; yazı flamanın geniş
  gövdesinin ortasında, uzun yazıda dördü birlikte küçülür; ana ekran çerçevesinin iç çizgisi flamaların üstünden geçer, 9 Aralık 2026),
  dolu ve çizgili hap düğmeler, çift çizgili kart çerçevesi (dışta lacivert, içte ince yeşil), yıldız rozetler (kazanılan yıldız
  yeşil rozet), kurdele başlık (alt ekranlar ve delik sonu).
- **Ekranlar:** ana ekran kitin telefon sayfasına yakın (krem zemin, çift çerçeve, yazı logosu, 3B stat vitrini, tur kartı,
  Oyna ve Delik seç hap düğmeleri, Ayın turu ve Pullar kutuları, alt menüde dört flama sekme: Oyna, Turlar, Pullar, Ayarlar).
  Delik listesi, Turlar, Pullar, Ayarlar: başta kurdele ve DMC monogramı; delik listesi skor kartı gibi (yeşil baş satır).
  Oyun içi: künye, plan, "Deliğe bak", alt şerit aynı dille. Delik sonu: çift çerçeveli kart, kurdele, yıldız rozetleri. Tur
  sonu: **skor kartı** (solda flama, ortada yazı logosu, sağda mühür; DELİK, PAR, VURUŞ, YILDIZ tablosu, TOPLAM).
- Parçaların hepsi tek sayfada: `?marka=1` (oyunun bir ekranı değil, bakmak için).

### 5.4 Ayarlar (çıkışa hazırlık, 8 Aralık 2026; öneri, `ajans/cikis-hazirligi`)

Kemal (8 Aralık): menüler **ferah ve kompakt**: az satır, bol boşluk, gruplu başlıklar, tek elle; en fazla bir alt seviye; marka dili
korunur. Ana ekrandaki Ayarlar sekmesi gruplu oldu (her grup küçük yeşil başlık + çift çizgisiz kart):
- **Oynanış:** kolay mod, halka rengi (eskisi gibi; oyunun içindeki küçük ayar menüsü değişmedi).
- **Ses:** Müzik (aç-kapa), Efektler (aç-kapa), Ses seviyesi (0–100, iki kanala ortak; varsayılan ~~en yüksek~~ **orta, 50**: Kemal, 9 Aralık 2026; kayıtlı seçimi olan
  oyuncununki korunur). Ses dosyası yokken
  küçük "Sesler yakında" notu.
- **Titreşim:** aç-kapa (varsayılan açık); küçük not: web'de iPhone Safari titreşimi desteklemez.
- **Görünüm:** Yazı boyu (Normal / Büyük: menü ve bilgi yazıları büyür, 3B saha aynı kalır); Animasyonları azalt (Sistem / Açık /
  Kapalı; Sistem telefonun "hareketi azalt" ayarını izler). Azaltınca pul açılışı yalnız yumuşak geçiş (eskiden yalnız telefon
  ayarıyla), menüdeki küçük geçişler durur, 3B'de ağaç ve çim salınımı durur; oynanış, hareketli engeller, bayrak ve kuşlar aynı.
  Tema seçimi yok (oyunda tek tema). **Renk körlüğü modu** (9 Aralık 2026; 5.8): aç-kapa, kapalı başlar.
- **Dil:** Türkçe / English (eskisi gibi).
- **Yardım:** Nasıl oynanır, Yıldız ve rozet: aynı sayfada açılır kapanır (eskiden açık kartlardı).
- **Hakkında:** tek alt sayfa (5.5).
Hepsi telefonda hatırlanır (`minigolf.ses`, `minigolf.yaziBoyu`, `minigolf.animasyon`). Panel kendi başına duran bir parça (`src/menu/AyarlarPaneli.tsx`):
ana menünün Ayarlar ekranı onu başlık ve alt menüyle sarar; başka bir ekran da aynı paneli açabilir (yalnız "Hakkında"ya basınca ne
olacağını açan ekran verir). Sığmazsa yalnız ayar alanı kayar, alt menü
yerinde kalır. Ayarlar'ın altındaki 3B stat vitrini kalktı (yer açmak için; ana ekran ve Turlar'daki vitrin duruyor). Tarayıcı
yakınlaştırması kapalı kaldı (oyunda iki parmak kamerayı yakınlaştırıyor; 7. bölümde soru).

### 5.5 Hakkında (8 Aralık 2026; öneri, `ajans/cikis-hazirligi`)

Ayarlar → Hakkında (`src/menu/Hakkinda.tsx`; adresle `?ekran=hakkinda`): yazı logosu (oyunun adı), Kems Company, **Sürüm** satırı,
**Destek e-postası** (contact@kems.company, Kems Company'nin kurumsal adresi, 10 Aralık 2026; dokununca e-posta açılır), sonra açılır kapanır dört satır: Gizlilik politikası, Kullanım koşulları, KVKK
aydınlatma metni, Lisanslar ve emeği geçenler. İkinci alt seviye yok. **Gizli deneme anahtarı** (5 Aralık kararı) Ayarlar'ın altından
buradaki Sürüm satırına taşındı. 13 Aralık'tan beri iki aşamalı: Sürüm satırı aynı sayfada açılır, içinde **Deneme kodu** düğmesi;
basınca kod alanı ve **Aç** (yanlış kodda alan sessizce kapanır). Deneme modu açıkken Sürüm satırı düz yazı, altında "Deneme modu açık ·
Kapat". Mağaza derlemesinde ~~Sürüm satırı hep düz yazı~~ Sürüm satırı ve "Deneme sürümü" yazıları yok (22 Aralık; `docs/deneme-girisi.md`).

### 5.6 Hukuki taslak metinler (8 Aralık 2026; öneri, `ajans/cikis-hazirligi`)

Üç metin, hepsi **TASLAK · hukuki kontrol bekliyor**. İçerik yalnız oyunun gerçekten yaptığından (`docs/cikis-hazirlik.json` →
`veriler`): hesap yok, kişisel veri istenmez; ayarlar ve ilerleme yalnız tarayıcının yerel kaydında; internete veri gönderilmez
(analitik, reklam, satın alma yok; yazı tipi, model, doku oyunla gelir); okunan tek cihaz ayarı "hareketi azalt", titreşim kullanılır;
GitHub Pages'in sunucu günlüğü notu. 14 Aralık'tan beri gizlilik ve KVKK metinleri mağaza sürümünün isteğe bağlı ödüllü reklamını
(AdMob) da anlatır; web sürümü için yukarıdakiler aynen geçerli (Kararların geçmişi, 14 Aralık). Veri sorumlusu **H. Kemal Gündoğdu (Kems Company) · contact@kems.company** (Kemal, 14 Aralık 2026; önce `[Kemal: veri sorumlusu]` yer tutucusuydu); destek e-postası contact@kems.company (10 Aralık 2026).
- **Tek kaynak:** yazılar `src/metinler/tr.json` ve `en.json`'da (`hukuk.*`, `lisans.*`; bölüm n: `hukuk.<sayfa>.<n>.b` / `.m`).
  Oyundaki Hakkında ve herkese açık sayfalar aynı yazıyı gösterir.
- **Herkese açık sayfalar:** `public/gizlilik.html`, `kosullar.html`, `kvkk.html` (tek sayfa düz HTML, Türkçe ve İngilizce alt alta,
  marka renkleri; dış yazı tipi ya da istek yok). `npm run hukuk` üretir (`scripts/hukuki-sayfalar.mjs`); `npm run build` sayfalar
  yazılarla aynı değilse, Türkçe ile İngilizcenin bölüm sayısı farklıysa, veri sorumlusu Kemal'in verdiği değilse (H. Kemal Gündoğdu (Kems Company) · contact@kems.company) ya da destek
  e-postasından başka bir e-posta yazılmışsa durur. Birleşince adres: https://hkemal94.github.io/minigolf/gizlilik.html (kosullar, kvkk aynı biçimde).
- **Lisanslar ve emeği geçenler:** `docs/lisanslar.md`'den kısa liste (yapım, Poppins, kütüphaneler, dokular, modeller, kodla
  çizilenler, logo ve pullar "yapay zekâ ile üretildi"). Emeği geçenlerin adları `[Kemal: emeği geçenler]`. Yeni kaynak eklenince
  buraya da satır girer (`lisans.<n>`).

### 5.7 Ana ekran, tur seçimi, geri tuşu (8 Aralık 2026; öneri, `ajans/ana-ekran-turlar`)

Kemal (8 Aralık): "oyun açılınca doğrudan bir delikten başlıyor". **Neden:** KKM'deki oyun bağlantısı `…/minigolf/?oyna=1` idi
(KKM `src/lib/depoBelgesi.ts`); `?oyna=1` ana ekranı atlayıp Stadyum turunu açıyordu. Adressiz açılış zaten ana ekrandı. **Şimdi**
`?oyna=1` yalnız deneme botunda (`&bot=1`) turu açar; her açılış ana ekranla başlar. Ana ekrandaki tur kartı dokununca **Turlar**'a götürür
("Tur seç"); Turlar'da Stadyum Turu ve Fener turu (taslak, 3.4) alt alta.
**Geri tuşu** (Kemal'in kuralı; `src/menu/geriTusu.ts`): geri oyunu hiçbir zaman kapatmaz. Açık pencere ya da açık metin → kapanır;
delik → ana ekran (tur kaydı yazılı, ceza yok); Delik seç, Turlar, Pullar, Ayarlar → ana ekran; Hakkında → Ayarlar; ana ekran → küçük
"Çıkmak istiyor musun?" (Hayır / Evet). Hayır ya da yine geri pencereyi kapatır; Evet geri tuşunu tarayıcıya bırakır (önceki sayfa ya
da telefonun uygulamayı kapatması). Oyun açıkken tarayıcının geçmişinde tek bir ara kayıt durur; geri onu alınca hemen yeniden konur,
art arda hızlı geri de oyundan çıkmaz.

### 5.8 Duraklat, renk körlüğü modu, vuruş sınırı (9 Aralık 2026; öneri, `ajans/ayarlar-ve-erisilebilirlik`)

Kemal'in 9 Aralık kararları (Onay bekleyenler, 29 soru; "hepsi şimdi").

**Duraklat ekranı** ("ayrı ekran olsun"; `src/oyun/Duraklat.tsx`). Deliğin sol üstündeki yuvarlak düğme (eskiden ana ekran evi)
artık duraklat simgesi; dokununca oyunun üstünde duraklat açılır: arkada oyun soluk görünür, ortada kompakt kart (yazı logosu,
"Duraklatıldı" kurdelesi, delik · vuruş · par satırı). Dört düğme: **Devam**, **Deliği baştan**, **Ayarlar**, **Turdan çık** (tek delik
oyununda "Delikten çık"). Turdan çık sorar: "Turdan çıkılsın mı?" (kaldığın yer kaydedilir) · Hayır / Evet. Ayarlar ana menüdeki
panelin aynısı (gruplar, renk körlüğü dahil; Hakkında satırı yok); altında "Devam". Açıkken top ve hareketli engeller durur.
**Geri tuşu** (5.7'nin kuralıyla): delikte geri → duraklat açılır (eskiden doğrudan ana ekran); duraklatta Ayarlar ya da çıkış sorusu
açıksa geri önce onu kapatır, sonra duraklat kapanır, oyun sürer. Geri oyunu yine hiçbir zaman kapatmaz; ana ekrandaki "Çıkmak istiyor
musun?" aynı. Oyundaki küçük ayar menüsü (dişli: kolay mod, halka rengi) yerinde durur. Fener taslak turunun ekranı değişmedi
(alttaki "Ana ekran" düğmesi ve geri tuşu yine doğrudan ana ekrana döner); istenirse ayrı küçük iş.

**Renk körlüğü modu** ("genel bir renk körlüğü modu da olsun"). Ayarlar → Görünüm → **Renk körlüğü modu** (kapalı başlar, telefonda
hatırlanır: `minigolf.renkKorlugu`). Renkler Okabe-Ito paletinden (mavi `#0072B2`, turuncu `#E69F00`; renk körlüğüne uygun, yaygın
palet; DENEME). Açıkken:
- **Pist kenarı (bordür):** kiremit → turuncu; çimin yeşilinden renk körlüğünde de ayrılır (daha açık).
- **Delik bayrağı** ve **nişan oku:** kiremit → turuncu.
- **Kolay moddaki tahmin halkası:** "top dışarı çıkacak" eskiden yalnız renkle (kiremit / krem) ayrılıyordu; şimdi mavi halka ve ortada
  **çarpı** (şekille de ayrılır).
- **Halka rengi seçeneği** "kiremit" turuncu görünür (engelin arkasındaki topun ve deliğin halkası).
- **Küçük plan:** bordür çizgisi ve top turuncu.
- **Uyarı kutusu** (top dışarı, geri alındı): kiremit zemin → mavi zemin, krem yazı.
- **Menüler:** kiremit kullanan her yer turuncu (Tek Vuruş rozeti, flama sekmelerin şeridi, kiremit yıldız rozeti, deneme kodu hata
  yazısı, "taslak" etiketi).
- Etkilenmeyenler: yıldızlar (kazanılan dolu yeşil, kazanılmayan boş çizgi: zaten şekille ayrılıyor), güç çubuğu (tek renk),
  deliği gösteren ok (lacivert), 3B sahanın dokuları (çim, toprak, beton), Fener taslak turu ve önizlemeler (ayrı sahne; dokunulmadı).

**Vuruş sınırı** ("olsun, değeri denedikten sonra"). `KURAL.vurusSiniri` = **10** (Kemal onayladı, 9 Aralık 2026; tek yer, 0 yazılırsa sınır kalkar). Sınıra
gelen vuruştan sonra top durunca (delikte değilse) delik **ceza olmadan biter**: delik sonu kartında "Delik N tamamlandı", sayı = sınır,
altında küçük not "Vuruş sınırı 10: skor sınırda kalır, ceza yok." Ceza vuruşları (dışarı, geri al) sayıyı sınırın üstüne çıkarsa da skor
sınırda kalır. Oyun sürer (Sonraki delik). Tur sonu skor kartında o deliğin vuruşunun yanında küçük **"SINIR"** işareti, tablonun altında
açıklaması; o delikte rozet yok (yıldız kuralla 1). Kaldığı yerden devam işareti de saklar. ~~Fener taslak turunda sınır yok (o turun
oynanışı ayrı dosyada; istenirse ayrı küçük iş).~~ **Fener'de de var** (25 Aralık 2026; öneri, `ajans/test-oncesi-duzeltme`): aynı kural, aynı
değer (`KURAL.vurusSiniri`), aynı not ve işaret. Sınırı önceden geçmiş yarım Fener kaydı açılınca delik sınırda biter.

**Küçük ayarlar:** ses seviyesi ilk açılışta orta (50), ortam sesi %20 (DENEME); kayıtlı seçimi olan oyuncununki korunur. Nişan okunun
sekmesi yalnız kolay modda (2. bölüm). **Tribün koltukları** (Stadyum 7 ve 8): koltuğa (oturak ya da sırtlık) 7,8 m/s'den hızlı çarpan top
(güç çubuğunun ≈ %95'i ve üstü; DENEME `FIZIK.koltukAsmaHizi`) koltuğun üstünden sıçrar, yatay hızının %80'ini korur (DENEME), yere
inince yine koltuklara çarpar. Ölçüm (her yöne 180 vuruş): tam güçte 7'de 77, 8'de 79 vuruş koltuk aşar; %90 güçte hiçbiri. Stadyum'un
başka hiçbir yeri değişmedi.

## 6. Teknik, kapsam ve ilk sürüm

### 6.1 Teknik

**Öneri:**
- Vite + React + TypeScript; 3B için Three.js ve React Three Fiber (Dondurmacı Kızlar gibi). İskelet
  bu öneriyle kuruldu (16 Kasım).
- Fizik: ~~hazır bir fizik kütüphanesi (ör. Rapier)~~ ilk delik denemesinde seçildi (19 Kasım): tek top için
  yazılmış küçük bir çözücü, hazır kütüphane yok (6.4).
- 3B Dirlik Stadı modeli (`dirlik-stadi.glb`) sahnenin temeli; pistler modelin üstüne ayrı parçalar
  olarak konur. **Karar (Kemal, 16 Kasım)**: model oyunda kullanılır (`docs/lisanslar.md`).
- Her delik ayrı bir veri dosyası (pist parçaları, engeller, başlangıç ve delik yeri); kod delik delik büyür.
- Telefonda akıcılık önce: az çokgen, az ışık, ölçülü gölge.
- Telefon uygulaması sonra; paketleme öbür oyunlardaki gibi Capacitor.
- Başka minigolf oyununun görseli, adı, sahası, deliği kopyalanmaz; yalnız tür örnektir.

**Pist verisi motordan bağımsız (Kemal, 22 Aralık 2026; öneri, `ajans/pist-verisi`).** Bütün deliklerin kenar çizgisi (yaylar dahil), yükseklikleri,
zeminleri, engelleri, başlangıcı ve deliği düz veri olarak `docs/pist-verisi/` altında (4 tur, 47 delik; açıklaması aynı klasörde). Oyunun kodundan
`npm run pist-verisi` ile yazılır; **delik değişen her PR'da yeniden çalıştırılır.** Denetim: pist yalnız dosyadan kurulup aynı vuruşlar denendi, 5076
vuruşun 4803'ü (%95) oyundakiyle aynı sonucu verdi; kalanlar çok seken, en küçük farkta yön değiştiren vuruşlar.

### 6.2 İlk oynanabilir sürüm

**Öneri:**
- Stadyum turunun 1. deliği: tek parmak vuruş, nişan çizgisi, geri al, delik sonu.
- Sonra delikler sırayla, her biri Kemal denedikten sonra (4.6).
- Türkçe ve İngilizce metin dosyaları.
- Web deneme sürümü: Kemal ve yakın çevresi bağlantıyla dener; reklam ve satın alma yok.
- İlk sürümde değil: reklam, satın alma, çok oyunculu, mevsim ve saat değişimi, ikinci tur, pul ekranı.

### 6.3 Para modeli

**Karar (Kemal, 8 Aralık soru turu; 9 Aralık'ta ödüllü reklam araştırmasını onayladı):** üç oyunda da (DK Lite, Cards Club,
Minigolf) **ücretsiz + yalnız isteğe bağlı ödüllü reklam**. 15 Kasım kararının yerine geçer.
- **Zorunlu reklam yok:** delik arası, tur sonu, alt şerit reklamı yok. **Reklamsız paket satışı yok.**
- **Ödüllü reklam yalnız oyuncu isteyince:** bir düğmeye basınca gelir; düğmenin üstünde ne kazanılacağı yazar; "Hayır, teşekkürler"
  her zaman görünür; izlemeyen hiçbir şey kaybetmez, oyun sürer. Reklam yüklenemezse düğme sakin bir "şu an reklam yok" yazısına
  döner (araştırmadaki öneri; Google'ın ödüllü reklam kuralları). Yönlendiren yazı ("bizi desteklemek için izle") yok.
- **Karşılığı (Kemal, 9 Aralık: "Hepsi"):** minigolfte ödüllü reklamın üç karşılığı var, üçü de:
  - **Delikte ikinci şans:** deliği baştan oynayıp iyi skoru saklama (öneri: delik bitince bir kez).
  - **Cezasız geri al:** geri alın +1 vuruş cezası o kez yazılmaz (bugün oyunda geri al +1 cezalı).
  - **Pul ilerlemesini ikiye katlama** (8. bölüm; bugün oyunda günlük ödül yok).
  Hangisinin hangi ekranda ve ne zaman çıkacağı, günde ve delikte kaç kez verileceği DENEME / [Kemal]; koda girince `DENEME` diye
  işaretlenir. Ortak listedeki "ek ipucu" minigolfte yok (oyunda ipucu yok).
- **Reklam ağı:** AdMob (Google). **Hedef yaş:** 13 ve üstü (mağazadaki "Hedef kitle").
- **Google Play'e çıkış sırası** (Kemal, 22 Aralık): DK Lite → Cards Club → Minigolf; üçü aynı geliştirici hesabından.
- **Web sürümü:** reklam yok; ödül reklamsız verilir. Web yalnız deneme (`CLAUDE.md`).
- **Sayılar:** günlük ödüllü reklam sınırı DENEME / [Kemal]. Gelir tahmini: veri yok.
- Mağaza sürümünün gizlilik ve KVKK metni 14 Aralık'ta reklamlı hâle göre yazıldı (taslak; Kararların geçmişi); koşullar metni ve
  Play formları sonra (veri sorumlusu 14 Aralık'ta geldi: H. Kemal Gündoğdu, Kems Company; yol haritası).

~~**Karar (Kemal, 15 Kasım):** yalnız telefon uygulamasında; kart oyunu gibi: ipucu gibi yardımcılar
reklamla, birkaç delikte bir seyrek reklam, reklamsız paket. Sıklık ve fiyat [Kemal].~~ (geçersiz, 9 Aralık). Web
denemesinde reklam ve satın alma yok (bu kısmı geçerli).

### 6.4 Oynanabilir prototip (19 Kasım; öneri, Kemal telefonda deneyecek)

Adres: `?oyna=1` (yayında https://hkemal94.github.io/minigolf/?oyna=1). Kod `src/oyun/`; maketlere dokunmaz.
Delikler yeniden yazılmadı: yerleri ve ölçüleri maketin verisinden (`src/maket/ornekDelikler.ts`) okunur.
Sıra: 3 (kale), 1 (orta yuvarlak), 7 (tribün sıraları).

**Fizik yaklaşımı: kendi küçük çözücümüz** (`src/oyun/fizik.ts`), hazır kütüphane yok. Neden:
- Oyunda hareket eden tek şey bir top; dünya düz zemin, basamak, bordür, direk, koltuk gibi kutulardan oluşuyor.
  Bunun için genel bir fizik motoru (Rapier, cannon-es) gereğinden büyük: Rapier telefona yaklaşık 2 MB ek
  indirme getirir; ikisinde de 2 cm'lik hızlı topun ince bordürden geçmemesi ve düz zeminde parçaların birleştiği
  yerde zıplamaması için ayrıca ayar gerekir.
- Aynı vuruş her telefonda aynı sonucu verir (hesap adımı sabit: saniyede 480). Deneme botu da aynı kodu
  çalıştırıp oyundaki sonuçla karşılaştırıyor (fark 0).
- Hareketli engeller ve eğim gelince (rampa, dönen kol) çözücü yetmezse kütüphaneye geçilir; delik verisi
  aynı kalır, yalnız `fizik.ts` değişir.

**Top nasıl davranıyor** (gerçek ölçü: top 42,67 mm, delik 108 mm):
- Top gerçek bir küre: yerçekimiyle düşer (tribünde bir alt sıraya iner), zeminde yuvarlanıp yavaşlar, bordürden,
  direkten, huniden, koltuktan seker; kale ağı topu yumuşak durdurur.
- Delik gerçek bir oyuk (derinlik 10,16 cm): top kenarından döner; yavaşsa düşer, çok hızlıysa karşı kenara
  çarpıp atlar. Hesapta top deliğe yaklaşık 1,8 m/s'ye kadar düşüyor, 2,2 m/s'de atlıyor.
- Tribünde koltuklar gerçek boyunda: tam güçte vurulan top sırtlığın üstünden aşıp alt sıralara kaçabiliyor
  (dışarı sayılır). Deneme notu: bu istenir mi, yoksa güç sınırı mı düşsün.

**DENEME değerleri** (hepsi `src/oyun/ayarlar.ts`; Kemal onaylamadı):

| Ne | Değer | Not |
|---|---|---|
| Güç sınırı (en güçlü vuruşta topun hızı) | 8,5 m/s (19 Kasım; önce 5) | Kemal: "top çok yavaş". 3. delik tarifteki yolla gücün yaklaşık %61–69'unu istiyor (tek vuruşta deliğe giren hızlar 4,1–4,85 m/s); önce %90'dı. Bir hesap adımında top en çok 1,8 cm gider, duvardan geçemez |
| Gücün dolduğu çekme boyu · en kısa çekme (altı iptal) | 150 · 14 piksel | |
| Güç eğrisi (üs) | 1,5 | kısa vuruş daha ince ayarlanır |
| Topa dokunma payı | 44 piksel | |
| Çimde yavaşlama | ~~0,55~~ **0,65 m/s²** (6 Aralık; Kemal: "çimde top çok gidiyor") | 6 Aralık: top aynı vuruşla ≈ %15 daha kısa yuvarlanır (6.4 "Çim yavaşladı"). Önceki değerin kaynağı: orta hızda golf yeşili: Stimpmeter topu 1,83 m/s ile bırakır, 10 fit (3,05 m) giderse 0,55 (İngilizce Vikipedi "Stimpmeter", 19 Kasım'da okundu); "10 fit" seçimi DENEME |
| Betonda yavaşlama | **0,4 m/s²** (10 Aralık, Kemal: "eskisi gibi kalsın"; 9 Aralık'ta bir gün 0,65 idi) | kaynağı yok; 9 Aralık'tan beri bütün zeminler tek tabloda (`src/oyun/zeminler.ts`; 6.4 "Tek zemin tablosu") |
| Sekme: bordür · direk · huni ve koltuk · ağ | 0,72 · 0,6 · 0,5 · 0,1 | çarpmadan sonra kalan hız oranı; kaynağı yok |
| Düşen topun zeminden sekmesi: çim · beton | 0,25 · 0,4 | kaynağı yok |
| Delik: kenardan sekme · tabandan sekme · derinlik | 0,3 · 0,15 · 0,1016 m | derinlik golf kuralındaki en az 4 inç; bu oturumda kaynaktan okunmadı |
| Duvara sürtünme | 0,12 | kaynağı yok |
| Kamera: yakınlık · en uzak · en yakın | 200 · 25 · 420 piksel/m | 200: ekranın eni yaklaşık 1,95 m (maketteki uzaklık; **Karar (Kemal, 19 Kasım)**, artık DENEME değil); en uzak 19 Kasım'da 55'ten 25'e (ekranın eni 7,1 m yerine 15,6 m) |
| Kamera eğimi: başta · en az · en çok | 52° · 20° · 80° | en az: yere yatmaz, yerin altına inmez; en çok: tam tepeden bakmaz |
| Tek parmakla çevirme · eğme hızı | 0,012 · 0,006 radyan/piksel | yaklaşık 520 piksel sağa sola sürükleme bir tam tur |
| Vuruştan sonra izleme: sıkılık · dönme | 12 · 1,2 (top 2 m/s'den yavaşken orantılı az) | kamera topun arkasına döner; oyuncu elle çevirirse o vuruş için bırakır |
| "Deliğe bak" dönüşünün yumuşaklığı | 8 | |
| Kolay mod (topun duracağı yer) başta | kapalı (normal mod) | **Karar (Kemal, 19 Kasım)**; ayar menüsünden açılır, telefonda hatırlanır (`OYUNCU.kolayMod`) |
| Kale filesinin göz aralığı · ip kalınlığı | 0,12 m · 9 mm | kaynağı yok; ip telefonda seçilsin diye gerçeğinden kalın |
| Kamera başlangıç yönü | maketteki bakış | topun arkasından, biraz yandan |
| Top dışarı çıkarsa | son vuruşun yerine döner, vuruş sayılır, +1 ceza vuruşu | **Karar (Kemal, 19 Kasım)**; artık DENEME değil (`KURAL.disariCeza`) |
| Bir vuruşun en uzun süresi | 30 sn | top sıkışırsa oyun kilitlenmesin diye |

Yerçekimi 9,81 m/s² (gerçek). Kale direği 2,44 m (IFAB). Huni boyu maketteki gibi 0,3 m (DENEME).

**Kontroller (19 Kasım, Kemal'in telefon denemesinden sonra; öneri):**
- **Kamera:** tek parmak topun üstünde vurur; tek parmak boşta sağa sola sürüklenince kamera topun çevresinde tam tur
  döner (sınırsız), yukarı aşağı sürüklenince eğilir (20°–80°). İki parmak yakınlaştırır ve çevirir. Vuruştan sonra
  kamera top durana kadar topu izler ve yavaşça topun arkasına döner. "Deliğe bak" düğmesi kamerayı tek dokunuşla topun
  arkasına çevirir; delik topun tam önünde kalır.
- **Güç:** sınır 5'ten 8,5 m/s'ye çıktı; çim yavaşlaması aynı. Güç çubuğunda %25, %50, %75 çentikleri.
- **Kolay mod** (küçük ayar menüsü, sağ alttaki düğme): çekerken topun duracağı yer halkayla gösterilir; aynı fizikle,
  sekmeler dahil hesaplanır (dışarı çıkacaksa halka kiremit). Kapalıyken gösterilmez.
- **Kale filesi:** modeldeki dolu file (cam gibi görünüp çimle titriyordu) oyunda çizilmez; yerine ince çizgilerden ağ:
  iki yan, arka ve üst file, fizikteki ağlarla aynı yerde.

**Görünüş: dokulu gerçekçi (19 Kasım; öneri, PR #11; karar 5.2):**
- **Dokular:** sahanın çimi (modelin iki tonlu biçme şeritleri korunur), toprak zemin, beton (tribün basamakları),
  taş duvar ve ahşap gerçek dokuyla çizilir. Kaynak yalnız Poly Haven ve ambientCG (CC0; `docs/lisanslar.md`).
  Stat modelinin dosyasına dokunulmaz: malzemeleri yüklenirken kodda değişir; doku modelin kendi rengine ayarlanır,
  yani renkler aynı kalır, yüzey dokulu olur. Modelde sahanın çevresinde ayrı bir çim yok (çevre toprak); eklenmedi.
- **Bordür:** kiremit rengi aynı; yüzeyi boyalı beton gibi hafif pürüzlü.
- **Top:** gamzeli beyaz golf topu; yuvarlanırken döner (yalnız görüntü). Gamzeler kodla hesaplanır.
- **Kale filesi:** çizgiler yerine ip dokulu gerçek ağ (arası boş); titremez, uzaktan ipler incelip solar.
- **Delik bayrağı:** donuk durmaz, hafif rüzgârda dalgalanır. Kutlama dalgası: aşağıda "Par, yıldız, kutlama, ortam".
- **Işık:** sakin gün ışığı (maçsız gün): tek güneş, yumuşak gölge, gökten ve yerden dolgu ışığı; topta hafif gök
  yansıması. Gölge veren tek ışık var. Önceki sürümde güneş deliğe değil stadın köşesine bakıyordu, gölgeler
  çoğu delikte görünmüyordu; düzeltildi.
- **Kalite düşürme:** oyun kare hızını ölçer; düşükse gölgeleri kapatır (o açılış için). Eşik DENEME.
- **Fizik değişmedi:** bu adımda yalnız görüntü değişti; `fizik.ts`, delik verisi ve vuruş ayarlarına dokunulmadı.

Görünüşün DENEME değerleri (`src/oyun/ayarlar.ts` → `GORUNUS`; Kemal onaylamadı):

| Ne | Değer | Not |
|---|---|---|
| Dokunun yerde kapladığı kenar: çim · toprak · beton · taş · ahşap | 1,4 · 2,07 · 2,0 · 2,0 · 1,5 m | kaynağın kendi ölçüsü (ambientCG ve Poly Haven sayfalarından) |
| Çim ve beton dokusunun kontrastı | 0,6 · 0,45 | lekeli görünmesin diye azaltıldı (`scripts/dokulari-hazirla.py`) |
| Kabartı gücü: çim · toprak · beton · taş · ahşap · bordür | 0,7 · 0,8 · 0,7 · 1,2 · 0,8 · 0,5 | |
| Güneş: yön (x, y, z) · güç | 22, 40, 26 · 2,8 | yaklaşık 50° yüksekte; renk sıcak beyaz |
| Dolgu ışığı gücü | 1,7 | gök açık mavi, yer toprak rengi |
| Gölge dokusunun kenarı | 2048 piksel | kutu deliğin tamamını kaplar |
| Gölgelerin kapandığı kare hızı | saniyede 30 karenin altı | 2 sn'lik iki ölçüm art arda düşükse; ilk 2 sn sayılmaz |
| Top: gamze sayısı · gamze gücü | 336 · 0,8 | gerçek toplardaki sayı kaynaktan okunmadı |
| Bayrak: dalga genliği · hızı · dalga sayısı | 1,4 cm · 3,2 · 1,3 | |
| Eğik bakışta doku netliği | en çok 4 | |

**Çizim yükü (bilgisayarda, telefon boyutunda 390 × 844, yazılımla çizen tarayıcıda; delik 3 · 1 · 7):**

| | Önce | Sonra (gölge açık) | Sonra (gölge kapalı) |
|---|---|---|---|
| Çizim çağrısı | 41 · 50 · 45 | 48 · 66 · 52 | 24 · 32 · 27 |
| Üçgen | 21 616 · 22 768 · 28 660 | 25 616 · 27 532 · 39 164 | 12 746 · 13 730 · 19 622 |
| Doku belleği (yaklaşık) | 16 MB (yalnız gölge dokusu) | 42 MB (dokular 26 + gölge 16) | 26 MB |
| Saniyedeki kare (yazılımla çizim) | 7,2 · 7,2 · 4,2 | 5,0 · 5,4 · 2,2 | 6,7 · 6,6 · 4,0 |
| İndirilen doku dosyaları | yok | 10 dosya, 0,77 MB | aynı |

Kare sayıları ekran kartı olmayan bir bilgisayarda ölçüldü; telefondaki hızı göstermez, yalnız önce ile sonrayı
karşılaştırır. Üçgen ve çağrı artışının çoğu gölgenin artık deliğin üstünde gerçekten çizilmesinden.
**Gerçek telefonda denenmedi; telefondaki kare hızı ölçülmedi.**

Görüntüler: `ekranlar/oyna-doku-1-delik-3.jpg` … `oyna-doku-7-oncesi-sonrasi.jpg`; önceki hâlleri
`galeri/eski/doku-oncesi/`.

**Par, yıldız, kutlama, ortam, rozetler (19 Kasım; öneri, PR #12; kararlar 3.1, 3.3, 8):**
- **Par ve yıldız:** her deliğin par'ı üstteki bilgide, delik sonu kartında ve tur sonundaki listede yazar. Delik
  bitince vuruş sayısına göre en çok üç yıldız verilir; tur sonunda delik delik yıldızlar ve toplamı görünür.
  "Kaybettin" yok: en kötü sonuç bir yıldız.
- **Kutlama:** top deliğe düşünce bayrak delikten kalkar, bir süre daha geniş dalgalanır; deliğin çevresinde iki ince
  halka açılıp kaybolur (çimde krem, betonda lacivert). Delik sonu kartı kutlamadan sonra açılır. Konfeti, ses,
  titreşim yok (ses ve titreşim sonra; 5.1).
- **Maçsız gün ortamı:** rüzgâr yavaşça artıp azalan bir esinti; delik bayrağının dalgası esintiyle büyür, duvarın
  dışındaki ağaçların (modeldeki zeytinler) yaprakları salınır, çimin üstünden hafif açılıp koyulan bantlar geçer.
  Deliğin üstünde iki küme hâlinde beş kuş döner (kanat çırpar, arada süzülür). Uzakta beş kişi: A ucunda kale
  çizgisinin gerisinde duran bir kişi, orta yuvarlağın içinde duran iki kişi, açık tribünün önünde korkuluğun yanında
  duran bir kişi, A ucunda duvar içindeki toprak yolda yürüyen bir kişi. Ad, yüz, hikâye yok; tür adı yok. İnsanlar
  pistlerin en az 2 m dışında; top onlara ulaşamaz, fizikte yoklar. Hepsi kodla çizilir (`src/oyun/Ortam.tsx`); dış
  model eklenmedi. **Karar (Kemal, 19 Kasım, sonra): insanlar bir müddet yok** ("bir müddet gerek yok"). Tek ayarla
  kapalı (`ORTAM.insanlarAcik: false`): hiç çizilmezler, çizim çağrısı da düşer (4 çağrı). Kod ve yerler duruyor;
  ileride açılınca aynen döner. Kuşlar, bayrak, ağaç ve çim esintisi aynen kalır.
- **Rozetler:** tur sonundaki delik listesinde, delik numarasının yanında küçük simgeler: tek vuruşta delik (kiremit
  daire içinde 1), par altı (aşağı ok), cezasız bitirme (onay işareti). Listenin altında tek satır açıklama. Rozetlere
  ad konmadı; pulun yerine geçmez (8. bölüm). **Karar (Kemal, 19 Kasım):** üçü kalır; adları sonra [Kemal].
- **Kalite düşürme:** kare hızı düşüp gölgeler kapanınca ortam da azalır: 2 kuş, 3 kişi (yürüyen kalkar); ağaç ve çim
  hareketi durur. Bayrak ve kutlama aynı kalır.
- **Fizik değişmedi:** `fizik.ts`, delik verisi ve vuruş ayarlarına dokunulmadı; bot üç deliği aynı vuruşlarla bitirdi.

Kemal'in kararı (19 Kasım; `src/oyun/ayarlar.ts` → `PUAN`, "Karar: Kemal, 19 Kasım 2026"):

| Ne | Değer | Not |
|---|---|---|
| Par: delik 3 · 1 · 7 | 3 · 2 · 4 | zorluk kelimesinden (4.8): kolay 2, orta 3, zor 4 |
| Yıldız | par ya da altı 3 · par + 1 vuruş 2 · daha fazlası 1 | en çok 3, bitmiş delikte en az 1 |
| Rozetler | Tek Vuruş · Par Altı · Tertemiz | üçü kalır; adlar: Kemal, 1 Aralık; "geri almadan bitirme" geri al gelince |
| Uzaktaki insanlar | kapalı (`ORTAM.insanlarAcik: false`) | "bir müddet gerek yok"; kod duruyor |

DENEME değerleri (`src/oyun/ayarlar.ts` → `KUTLAMA`, `ORTAM`; Kemal onaylamadı):

| Ne | Değer | Not |
|---|---|---|
| Kutlamanın süresi (kart bu kadar sonra açılır) | 1,7 sn | |
| Bayrağın kalkışı · süresi | 28 cm · 0,55 sn | |
| Kutlamada dalga genliği · sönmesi | olağanın 3,2 katı · 1,1 sn | |
| Halka: açıldığı çap · süre · ikincinin gecikmesi | 55 cm · 1,1 sn · 0,28 sn | |
| Esintinin bayrağa katkısı | genlik esintiyle en çok %25 büyür ya da küçülür | |
| Ağaç: tepedeki salınım | en çok 6 cm | yaprakların başladığı yükseklik (2,3 m) ve boyu (2,6 m) modelden ölçüldü |
| Çim esintisi: parlaklık · dalga boyu · hız | %7 · 9 m · 2,2 m/sn | |
| Kuş: sayı · kanat açıklığı · yükseklik · hız · dönüş yarıçapı | 5 · 32 cm · 5 ve 8 m · 5 m/sn · 12 ve 17 m | kaynağı yok |
| İnsan: sayı · boy · yürüme hızı | 5 · 1,7 m · 0,9 m/sn | kaynağı yok; yerler yukarıda; 19 Kasım'dan beri kapalı |
| Düşük kalitede kuş · insan | 2 · 3 | insanlar kapalıyken 0 |

**Çizim yükü (bilgisayarda, telefon boyutunda 390 × 844, piksel oranı 1, yazılımla çizen tarayıcıda; delik 3 · 1 · 7):**

| | Önce (ana dal, PR #11) | Sonra |
|---|---|---|
| Çizim çağrısı, gölge açık | 48 · 66 · 52 | 53 · 71 · 57 |
| Üçgen, gölge açık | 25 616 · 27 532 · 39 164 | 26 486 · 28 402 · 40 034 |
| Çizim çağrısı, gölge kapalı (ortam azaltılmış) | 24 · 32 · 27 | 29 · 37 · 32 |
| Üçgen, gölge kapalı | 12 746 · 13 730 · 19 622 | 13 262 · 14 246 · 20 138 |
| Doku belleği (yaklaşık) | 42 MB · gölge kapalı 26 MB | aynı (yeni doku yok) |
| Saniyedeki kare, gölge açık | 6,1 · 6,2 · 2,1 | 9,1 · 7,5 · 2,7 |
| Saniyedeki kare, gölge kapalı | 9,6 · 9,5 · 3,5 | 10,3 · 9,0 · 4,2 |
| İndirilen yeni dosya | yok | yok |

Ortam beş çizim çağrısı ekler (kuşların hepsi 1; insanlar 4: gövde, baş, bacak, yerdeki gölge) ve en çok 870 üçgen.
İnsanlar kapanınca (Kemal, 19 Kasım; PR #14) ortam yalnız 1 çağrı ekler. Ölçüm (aynı bilgisayar, delik 3 · 1 · 7,
başlangıç bakışı): çizim çağrısı gölge açık 53 · 71 · 57 → 49 · 67 · 53, gölge kapalı 29 · 37 · 32 → 25 · 33 · 28;
üçgen gölge açık 840, gölge kapalı 504 azaldı. Kuşlar aynı (5; düşük kalitede 2).
Ağaç ve çim hareketi yeni çizim getirmez. Kare sayıları ekran kartı olmayan bir bilgisayarda, art arda 6 saniyelik
ölçümlerle alındı (önce sonra, hemen ardından önce) ve çok oynak: aynı "önce" sürümü gün içinde 13,9 · 14,2 · 5,3 ve
8,6 · 8,1 · 2,8 de ölçüldü (gölge açık). Bu ölçümle önce ile sonra arasında güvenilir bir fark gösterilemedi; sayılar
telefondaki hızı göstermez.
**Gerçek telefonda denenmedi; telefondaki kare hızı ölçülmedi.**

Görüntüler: `galeri/eski/insan-oncesi/oyna-par-1-ortam.jpg` (delik 3, biraz uzaklaştırılmış ve eğilmiş bakış; insanlar kapanmadan önce), `oyna-par-2-kutlama.jpg`,
`oyna-par-3-delik-sonu.jpg`, `oyna-par-4-tur-sonu.jpg`, `oyna-par-5-kolaj.jpg`; delik sonu ve tur sonu kartlarının
önceki hâlleri `galeri/eski/par-oncesi/`.

**Engel şeffaflığı ve kamera (19 Kasım; öneri, PR #13; Kemal'in isteği):**
- **Engelin arkasındaki top:** top kameradan bakınca bir engelin arkasında kalırsa (tribünün taş duvarı, basamak,
  koltuk, kulüp binası, sundurma, kale direği, bordür, huni; stat modelinde zemin olmayan her şey) engel topun çevresinde
  yuvarlak, yumuşak kenarlı bir pencerede şeffaflaşır; top görünür ve çevresine ince bir halka çıkar (rengi ayar
  menüsünden; başta krem). Engel açılınca
  pencere yumuşakça kapanır. Zemin (çim, toprak, saha çizgisi), kale filesi (zaten ağ), top ve işaretler şeffaflaşmaz.
- **Neden bütün engel değil, pencere:** stat modeli malzemeye göre birleşik (bütün taş duvarlar tek parça, bütün
  basamaklar tek parça); engel tek tek soldurulursa bütün stadın duvarları birden solardı. Pencere yalnız topun
  önündeki ve topun üstündeki yüzeyi şeffaflaştırır; topun üstünde durduğu basamak şeffaflaşmaz.
- **Telefonda ucuz:** topun engelin arkasında olup olmadığına saniyede 10 kez bakılır (her karede değil); top da
  kamera da yerinde duruyorsa (nişan alırken) hiç bakılmaz. Malzeme kopyalanmaz; ek çizim yalnız halka (1 çağrı).
- **Kamera:** en uzak hâl 55'ten 25 piksel/m'ye indi (telefonun eninde 7,1 m yerine yaklaşık 15,6 m görünür).
  Kamera eğik yukarıdan dik izdüşümle bakar; "görüş açısı" ayrı bir ayar değil, görünen alanı bu sınır belirler.
  Başlangıç yakınlığı (200, maketteki uzaklık; Kemal 18 Kasım) değişmedi. Uzaklaşıp yere yaklaşınca ekranın alt
  ucundaki yer kesiliyordu (eski en uzak hâlde de 20°'de oluyordu); kamera o zaman kendi bakış çizgisinde geri çekilir,
  görüntü küçülmez. Saha dışındaki boşluk görünebilir; gökyüzü ve ada ayrı adım.
- **Fizik değişmedi:** `fizik.ts`, delik verisi ve vuruş ayarlarına dokunulmadı; bot aynı vuruşlarla (1, 1, 4) bitirdi.
- **Delik için de (Kemal, 19 Kasım; öneri, PR #14):** delik ve bayrağı kameradan bakınca bir engelin (taş duvar,
  basamak, koltuk, bina…) arkasında kalınca deliğin çevresinde aynı yumuşak pencere açılır; pencere delik ağzından
  yukarısını, bayrakla birlikte kapsar. Saydamlık, süre ve pencere boyu topunkiyle aynı; deliğin çevresine de aynı
  renkte halka çıkar. Top ve delik birlikte gizliyse iki pencere birden açıktır. Delik yerinden oynamadığı için ışın
  (üç ışın: delik ağzı, bayrağın ortası, ucu) yalnız kamera oynayınca atılır, en çok saniyede 10 kez. Malzeme
  kopyalanmaz; ek çizim yalnız deliğin halkası (pencere açıkken 1 çağrı). Engeller aynı (`seffaflik.ts`).
- **Halkanın rengi** (Kemal, 19 Kasım): ayar menüsünde krem, lacivert, kiremit; başta krem; hem topun hem deliğin halkası.
- Görüntüler (PR #14): `ekranlar/oyna-karar-1-ortam-insansiz.jpg`, `oyna-karar-2-ayarlar.jpg`, `oyna-karar-3-iptal.jpg`,
  `oyna-karar-4-delik-oncesi-sonrasi.jpg`, `oyna-karar-5-kolaj.jpg`. Bot (19 Kasım): hepsi tamam; delik 7'de duvarın
  gerisinden bakınca iki pencere birden açıldı, bakış dönünce deliğinki kapandı.

Kemal'in kararı (19 Kasım; `src/oyun/ayarlar.ts`, "Karar: Kemal, 19 Kasım 2026"):

| Ne | Değer | Not |
|---|---|---|
| Şeffaflaşan yerin opaklığı | 0,25 | böyle kalır (`SEFFAFLIK.opaklik`) |
| Kameranın başlangıç yakınlığı | 200 piksel/m | maketteki uzaklık, şimdiki gibi (`KAMERA.yakinlik`) |
| Halkanın rengi | krem · lacivert (#0E1C4F) · kiremit (#F26B6F); başta krem | ayar menüsünden seçilir, telefonda hatırlanır (`OYUNCU.halkaRengi`) |

DENEME değerleri (`src/oyun/ayarlar.ts` → `SEFFAFLIK` ve `KAMERA`; Kemal onaylamadı):

| Ne | Değer | Not |
|---|---|---|
| Açılma ve kapanma süresi | 0,3 sn | |
| Engelin arkasında mı diye bakma sıklığı | saniyede 10 | yerinde dururken bakılmaz |
| Pencerenin yarıçapı | 110 ekran pikseli | yakınlaşınca da uzaklaşınca da ekranda aynı boy |
| Halkanın opaklığı · boyu | 0,9 · top yarıçapının 1,9 katı | uzaklaşınca küçülmez |
| Kamera en uzak | 25 piksel/m | önce 55 |
| Uzaklaşınca kesilme payı | 10 m | yüksek duvarlar ekranın altında kesilmesin |

Çizim yükü (bilgisayarda, telefon boyutunda, yazılımla çizen tarayıcıda, gölge açık; delik 3 · 1 · 7): çizim çağrısı
önce ve sonra aynı (48 · 66 · 52); top engelin arkasındayken +1 (halka). Üçgen aynı, halkayla +64. Bir bakışın süresi
(iki ışın) bilgisayarda ortada 1,3 ms, en çok 5,4 ms. Saniyedeki kare yazılımla çizimde, dört ölçümün aralığı: önce
5,7–8,1 · 5,7–8,3 · 2,2–3,5; sonra 6,2–8,7 · 4,9–15,1 · 1,9–2,7. Makine o sırada başka işlerle yüklüydü, ölçümler çok
oynak; 7. delikte sonrası biraz düşük görünüyor ama aralıklar üst üste biniyor, kesin bir fark söylenemez.
**Gerçek telefonda denenmedi; telefondaki kare hızı ölçülmedi.**

Görüntüler: `ekranlar/oyna-seffaf-1-tas-duvar.jpg` … `oyna-seffaf-4-oncesi-sonrasi.jpg`; önceki hâlleri
`galeri/eski/seffaf-kamera-oncesi/`.

**Bu prototipte yok:** geri al, kaldığı yerden devam, ses, vuruş sınırı, zorluk yazısı (oyun ekranında; delik listesinde
var), skor kartı ekranı, pul. Ana ekran 29 Kasım'da geldi (aşağıda). Nişan oku yalnız yönü ve gücü gösterir; sekmeyi yalnız kolay moddaki durma yeri halkası hesaba katar.

**Nasıl denendi:** bilgisayarda telefon boyutunda (390 × 844), dokunmatik olarak; bot gerçek parmak hareketiyle
üç deliği de deliğe soktu, sekmeyi, güç sınırını, kamerayı ve dışarı çıkıp geri dönmeyi doğruladı
(`scripts/oyna-bot.mjs`). Tarifteki yollar hesapta çalışıyor: 3. delikte yakın direği sıyırıp köşeden dönen top
deliğe 0,3 m kalıyor ya da giriyor; 1. delikte dış kenardan seken top deliğe 0,45 m kalıyor; 7. delikte oluk
boyunca vurulan top köşeden dönüp bir alt sıranın oluğuna iniyor. **Gerçek telefonda denenmedi**; akıcılık
ölçülmedi (çizim yükü hafif: karede 44 çizim, yaklaşık 28 bin üçgen).

Görüntüler: `ekranlar/oyna-1-delik-3-baslangic.png` … `oyna-6-delik-7-disari.png` (delik sonu ve tur sonu kartlarının o günkü
hâli `galeri/eski/par-oncesi/` altında).
Kontroller (19 Kasım): bot ayrıca tam tur çevirmeyi, eğmenin sınırlarını, izlemeyi, "Deliğe bak"ı, kolay mod halkasının
topun durduğu yerle aynı olduğunu (sapma 0) ve dışarı çıkan vuruşta sayacın 2 arttığını doğruladı. Tarifteki yolla 3. delik
tek vuruşta gücün %62–68'iyle deliğe giriyor (hesap). Görüntüler: `ekranlar/oyna-v2-1-baslangic.png` … `oyna-v2-9-disari-ceza.png`.

**Arka plan (19 Kasım; öneri, Kemal'in isteği: sahanın dışında boşluk yerine gökyüzü, ada, mahalle, ağaçlar).**
Stadın çevresi KKM haritasının 3B parçalarından (`duzada-harita`, `parca/*.glb`) gerçek yerinde alındı: saha merkezi ve
yönü haritadaki saha çizgilerinden. Stattan 150 m içinde ayrıntılı arazi, sokaklar, ağaçlar; 100 m içinde evler ve
duvarlar; ötesinde 900 m'ye kadar kaba arazi ve evler; en dışta deniz. Haritadaki stadın kendisi alınmadı, yerinde oyunun
kendi stat modeli duruyor. Çevre gerçek ölçüde; saha oyunda 90 × 58 kalır. Arabalar ve sokak eşyası alınmadı. Renkler
haritanın renkleri, uzaklaştıkça pusa karışır; gökyüzü ekranın üstünden altına açık maviden puslu açık griye geçer.
Arka plan engel sayılmaz (şeffaflık ona işlemez), gölge almaz ve vermez, fiziğe girmez. Oyun yavaşlayıp gölgeleri
kapatınca evler, duvarlar ve ağaçlar da gizlenir, arazi ve deniz kalır. Kameranın çizim mesafesi 200 m'den 600 m'ye çıktı.
Değerler DENEME (`src/oyun/ayarlar.ts` → `ARKA_PLAN`; dosya `public/modeller/arka-plan.glb`, 186 KB; üretim
`scripts/arka-plani-uret.mjs`). Bot üç deliği aynı vuruşlarla (1, 1, 4) bitirdi.
Çizim yükü (bilgisayarda, telefon boyutunda, piksel oranı 2, yüksek kalite, yazılımla çizen tarayıcıda; önce → sonra):
delik 3 başlangıç 49 → 53 çizim, 25,6 bin → 62,9 bin üçgen; delik 7 53 → 57 çizim, 39,2 bin → 76,5 bin üçgen.
Yazılımla çizen tarayıcıda kare süresi yaklaşık 2–4 kat uzadı (ekran kartı yok; telefondaki hızı göstermez). İndirilen
toplam 4,32 → 4,46 MB. **Gerçek telefonda denenmedi; telefondaki kare hızı ölçülmedi.** Görüntüler:
`ekranlar/oyna-arka-plan-kolaj.jpg`, `oyna-arka-plan-1-uzak-egik.jpg`.

**Ana ekran ve on delik (29 Kasım; öneri, PR #18, `ajans/menu-ve-delikler`; karar: Kemal, 29 Kasım).**
- **Ana ekran** (adressiz açılış; kod `src/menu/`): maketteki ana ekran (11. bölüm, 1) gerçek ekran oldu. Oyunun adı yer
  tutucu, 3B stat vitrini, tur kartı (Dirlik Stadı, tur adı yer tutucu, 18 delik; 18 parçalı çubukta oynanabilir delikler
  dolu; "Oynanabilir: 10 / 18 delik", "Delikler 1–9 · 14"), "Oyna" (tur baştan, delik sırasıyla) ve "Delik seç", ayın turu
  (Ocak 2027) ve pullar (– / 3) kutuları, alt menü: Oyna, Turlar, Pullar, Ayarlar. "Yakında" gibi söz verilmez; boş yerler
  `[YER TUTUCU: …]`.
- **Turlar** maketteki tur seçimi gibi: Stadyum turu kartı ("Başla" turu açar), üç kilitli yer tutucu (açılma kuralı [Kemal]).
  **Pullar** yer tutucu: 3 + 1 pul yuvası (`[YER TUTUCU: ayın pulu]`), ayın turu ve pul kuralı (8, 9. bölüm). **Ayarlar:** oyundaki
  küçük menünün iki seçeneği (kolay mod, halka rengi; aynı yere yazar, telefonda hatırlanır), kısa "nasıl oynanır", yıldız
  kuralı ve rozetler (adları [Kemal]), sürüm.
- **Delik listesi** ("Delik seç"): 18 delik, yeri, zorluğu ve par'ı; oynanabilir deliğe dokununca yalnız o delik açılır, delik
  sonunda "Delik listesi" düğmesi listeye döndürür. Çizilmemiş delikler (10–13, 15–18) soluk: "yeni dille çizilmedi".
- **Tur:** "Oyna" on deliği delik sırasıyla oynatır (1, 2, 3, 4, 5, 6, 7, 8, 9, 14); üstte "1 / 10", delik sonunda "Sonraki delik:
  N", tur sonunda on satırlık sık liste ve "Bu turda 10 / 18 delik oynandı" notu. Eski sıra (3, 1, 7) kalktı; tur 1. delikte
  (orta yuvarlak) başlar (Kemal, 16 Kasım: tur orta yuvarlakta başlar). `?oyna=1` turu doğrudan açar.
- **Ana ekrana dönüş:** oyunun içinde sol üstte ev simgeli düğme; delik sonu ve tur sonu kartlarında "Ana ekran".
- **Yeni deliklerin fiziği** (`src/oyun/dunya.ts`; yer ve ölçüler maketin verisinden, yeniden yazılmadı):
  2 · sulama başlıklarının yükselen gövdesi yuvarlak engel (gerçek ölçü, 6,9 cm; 5 Aralık gece kalktı, yerine mini kalenin direkleri
  ve filesi, top filesi), taç çizgisini tamamen geçen top dışarı;
  4 · köşe bayrağının direği ve eğik kenar; 5 · mankenlerin topun boyundaki kısmı (yuvarlak ayak tabanı ve direk) engel;
  6 · çim ve toprak, ilk basamağın alnı (0,42 m) kenar, korkuluğun direkleri engel; 8 · üst sıranın oluğu ve koltuklar,
  arka duvardaki geçit, köprü **gerçekten iner** (2,52 → 2,40 m; fiziğe hafif eğimli yüzey eklendi), kenarsız: düşen top
  dışarı; delik taş duvarın üstündeki sahanlıkta; 9 · tribünün arka duvarı ve taş duvar, köprünün iki ayağı, bankların
  ayakları engel (top oturağın altından geçer); 14 · oda kodla çizilir (stat ve arka plan çizilmez), üç bölme engel,
  birikintiye giren top dışarı (DENEME). Çözücü aynı; yalnız iki yeni engel biçimi geldi (dik silindir, eğik yüzey).
  1, 3, 7'nin fiziği değişmedi.
- Görüntü: 2'de sulama başlıkları (5 Aralık gece: mini kale ve top filesi), 4'te öne çıkarılan eğik kenar, 5'te mankenler, 6 ve 8'de tribün koltukları, 8 ve 9'da
  köprü (arka duvarda geçit açılır), 9'da banklar, 14'te duş odası ve birikinti: maketteki çizimlerin aynısı; top
  arkalarında kalınca şeffaflaşırlar.

DENEME değerleri (Kemal onaylamadı):

| Ne | Değer | Not |
|---|---|---|
| Par: delik 2 · 4 · 5 · 6 · 8 · 9 · 14 | 3 · 4 · 2 · 3 · 4 · 2 · 4 | aynı kural, zorluk kelimesinden (kolay 2, orta 3, zor 4; 3.3); belge: "kalan deliklerin par'ı Kemal'e sorulur". Ekranda "deneme" yazar (`PUAN.parZorluk`) |
| Toprakta yavaşlama (6, 9) | 0,65 m/s² | çimle aynı (Kemal 6 Aralık: "çimle aynı olsun"; önce 0,55); kaynağı yok (`zeminler.ts` → saha toprağı) |
| Karoda yavaşlama (14) | **0,4 m/s²** (10 Aralık, Kemal; 9 Aralık'ta bir gün 0,65 idi) | betonla aynı; kaynağı yok (`zeminler.ts` → karo) |
| Tribün basamağı, duvarlar, taş duvar, köprü ayağı, duş bölmesinden sekme | 0,4 | 7. delikteki basamakla aynı (`FIZIK.betonZeminSekme`) |
| Korkuluk direği ve bank ayağından sekme | 0,6 | kale direğiyle aynı (`FIZIK.direkSekme`) |
| 14 · birikinti | top merkezi birikintiye girince dışarı | birikintinin çizilen biçimi (yatayda 1,25, derinlikte 0,85 katı basık daire) |
| 14 · süzgece eğim | yok | belgede değeri yok; zemin düz |

**Nasıl denendi:** bilgisayarda telefon boyutunda (390 × 844), dokunmatik olarak; yeni bot (`scripts/delik-bot.mjs`) ana
ekranı, alt menüyü, delik listesini, tek deliği (5) ve "Oyna" ile on deliğin hepsini gerçek parmak hareketiyle oynadı,
tur sonu listesine ve ana ekrana dönüşe baktı. Sonuç: hepsi tamam. Vuruşlar: 1 → 1, 2 → 1, 3 → 1, 4 → 1, 5 → 1, 6 → 1, 7 → 2, 8 → 1, 9 → 1, 14 → 1 (tek delik olarak 5 → 1); oyundaki sonuç hesapla aynı (sapma 0). Bot fizikle arayıp en iyi vuruşu bulan kusursuz bir oyuncudur: bu sayılar deliklerin zorluğunu göstermez, yalnız her deliğin bitirilebildiğini gösterir. Hesapta tek vuruşta giren yol sayısı (2°'lik yön ve %2'lik güç adımlarıyla taranınca) 8'de ve 5'te çok, 14'te az. Eski bot (`scripts/oyna-bot.mjs`, kontroller) `?tur=3,1,7`
ile üç delikte: hepsi tamam, vuruşlar önceki gibi (3 → 1, 1 → 1, 7 → 4; ilki dışarı çıkan vuruş). **Gerçek telefonda denenmedi; telefondaki kare hızı ölçülmedi.**
Görüntüler: `ekranlar/menu-1-ana-ekran.png` (ana ekran), `menu-2-delik-listesi.png`, `menu-3-turlar.png`, `menu-4-pullar.png`,
`menu-5-ayarlar.png`, `oyna-on-delik-kolaj.jpg` (on deliğin başlangıcı), `oyna-tur-sonu.png`, `oyna-tek-delik-sonu.jpg`.

| | | |
|---|---|---|
| ![Ana ekran](ekranlar/menu-1-ana-ekran.png) | ![Delik listesi](ekranlar/menu-2-delik-listesi.png) | ![Tur sonu](ekranlar/oyna-tur-sonu.png) |
| Ana ekran | Delik listesi | Tur sonu (on delik) |

![On delik](ekranlar/oyna-on-delik-kolaj.jpg)

**10 ve 11 oynanır (29 Kasım; öneri, PR #17, `ajans/delikler-adim-3`).** Adım 3'te çizilen iki delik #18'in kalıbıyla oynanır
listesine girdi (`OYNANABILIR`: 1–11, 14); tur, delik listesi ve ana ekrandaki "Oynanabilir: 12 / 18 delik" kendiliğinden değişti.
- **10 · kulüp binası:** zemin çim, binanın dibinde 1 m toprak; binanın duvarı (yerin kendi duvarı) kenar gibi seker, kapı duvardan
  3 cm taşar (maketteki gibi); öbür üç yan kiremit kenar; sundurmanın direkleri çarpışan engel (Kemal, 22 Kasım). Görüntü: modelin
  çatıları kesilir, yerine makettekiyle aynı yarı saydam çatılar (**karar: Kemal, 29 Kasım; şimdiki gibi kalır**. Seçilmeyen (a),
  yalnız engel şeffaflığı, pisti çatının altında bırakıyordu: `ekranlar/oyna-delik-10-cati-secenek-a.jpg`).
- **11 · ışık direği:** zemin toprak; direğin gövdesi (modelde 0,6 × 0,6 m beton) engel; dibinde kum (kum kalır: Kemal, 29 Kasım;
  yarıçap 0,85 m, DENEME) topu yavaşlatır. Fizik çözücüsü değişmedi: kum toprağın üstünde aynı düzeyde yuvarlak ayrı bir zemin parçası, listede toprağın
  önünde durur; top kumdayken yavaşlatmayı kum verir. Hesapta düz vurulan top orta güçte kumda durur, biraz daha güçlüsü direğe
  çarpıp geri seker.

| Ne | Değer | Not |
|---|---|---|
| Par: delik 10 · 11 | 3 · 3 | aynı kural (orta → 3; `PUAN.parZorluk`); "deneme" işareti 1 Aralık'ta kalktı |
| Kumda yavaşlama (11) | 2,5 m/s² | kaynağı yok; toprağın (0,55) birkaç katı, kum belirgin yavaşlatsın diye (`zeminler.ts` → kum) |
| Binanın duvarından ve kapıdan sekme (10) | 0,72 | kiremit kenarla aynı (`FIZIK.bordurSekme`) |
| Sundurma direği ve ışık direğinden sekme | 0,6 | kale direğiyle aynı (`FIZIK.direkSekme`; 10 için Kemal'in 22 Kasım notundaki değer) |

**Nasıl denendi:** `scripts/delik-bot.mjs` telefon boyutunda (390 × 844), dokunmatik olarak ana ekranı, delik listesini, tek deliği
(5) ve "Oyna" ile on iki deliğin hepsini oynadı: hepsi tamam (1 → 1, 2 → 1, 3 → 1, 4 → 1, 5 → 1, 6 → 1, 7 → 2, 8 → 1, 9 → 1,
10 → 1, 11 → 1, 14 → 1; oyundaki sonuç hesapla aynı, sapma 0). Bot kusursuz oynar; sayılar zorluğu göstermez. Hesapta tek vuruşta
giren yol 10'da ve 11'de az (1°'lik yön ve %2'lik güç adımlarıyla taranınca 16 920 vuruşun 51'i ve 47'si; ikisi de en az bir sekme
ister). `scripts/oyna-bot.mjs` (`?tur=3,1,7`): hepsi tamam, vuruşlar önceki gibi (3 → 1, 1 → 1, 7 → 4). **Gerçek telefonda denenmedi.**

| 10 · başlangıç | 10 · bütün delik | 11 · başlangıç | 11 · bütün delik |
|---|---|---|---|
| ![10 başlangıç](ekranlar/oyna-delik-10-baslangic.jpg) | ![10 genel](ekranlar/oyna-delik-10-genel.jpg) | ![11 başlangıç](ekranlar/oyna-delik-11-baslangic.jpg) | ![11 genel](ekranlar/oyna-delik-11-genel.jpg) |

**18 delik oynanır: adım 4 ve 5 (29 Kasım; öneri, PR #19, `ajans/delikler-adim-4-5`).** Çizilen altı delik (12, 13, 15, 16, 17, 18)
aynı kalıpla oynanır listesine girdi (`OYNANABILIR`: 1–18); tur, delik listesi ve ana ekrandaki "Oynanabilir: 18 / 18 delik" kendiliğinden
değişti; tur sonunda "Bu turda 18 / 18 delik oynandı." yazar. Hareketli engellerin olduğu deliklerde (15–18) üstteki bilgide "Hareketli
engel bugün sabit" yazar.
- **12 · tünel:** sahayı saran çim, toprak şerit, tünelin zemini beton; tünelin duvarları (betondan sekme, 0,4) kenar gibi; kenar yalnız
  sahadaki kolda. Tribünün basamakları ve yedek kulübeleri tünelin dışında çarpışan kutu (oyun alanının dışı).
- **13 · soyunma odası:** zemin karo; dolapların önü (sekme 0,6, direkle aynı) engel; banklar (1 Aralık) altı açık: oturak 0,40–0,45 m'de
  (0,5, eşya gibi), uçlardaki ayaklar direk gibi (0,6); kapı kapalı.
- **15 · kapı:** tünelin parçası beton, oda karo; tünelin duvarı ve açıklık; kanat (0,5) bugün sabit, yarı açık (45°, eğik ince
  duvar; 1 Aralık). Açık yanlarda kiremit kenar.
- **16 · kapalı tribün:** üst sıra (y 4,2) beton; arka duvar; alt sıra 0,42 m aşağıda: oraya düşen top dışarı. Kayan blok (kenar gibi,
  0,72) bugün sabit.
- **17 · bayrak direği:** zemin toprak; taş duvar (0,4) ve kapının taş ayağı; dönüşteki kol ve göbeği (0,6) bugün sabit.
- **18 · final:** sahanın çimi (1'deki gibi); kol ve göbeği (0,6), blok (0,72) bugün sabit; delik orta noktada.
- Fizik çözücüsü değişmedi (yeni engel biçimi yok). Kenarı olmayan 13'te kenar çizimi atlanır (boş liste ekranı kilitliyordu, düzeltildi).

| Ne | Değer | Not |
|---|---|---|
| Par: delik 12 · 13 · 15 · 16 · 17 · 18 | 2 · 4 · 3 · 4 · 3 · 4 | aynı kural (`PUAN.parZorluk`); 18'in "en zor"u "zor" sayıldı; "deneme" işareti 1 Aralık'ta kalktı |
| Sekmeler | yukarıda | hepsi var olan değerlerden (`FIZIK`); yeni değer yok |
| Hareketli engeller | sabit | kapı yarı açık (1 Aralık), blok ortada, kollar sabit açıda; hız ve süre sonra |

**Nasıl denendi:** `scripts/delik-bot.mjs` telefon boyutunda (390 × 844), dokunmatik olarak ana ekranı ("Oynanabilir: 18 / 18"), delik
listesini (18 delik, hepsi oynanır), tek deliği (5) ve "Oyna" ile 18 deliğin hepsini gerçek parmak hareketiyle oynadı, tur sonu listesine
("Bu turda 18 / 18 delik oynandı.") ve ana ekrana dönüşe baktı: hepsi tamam. Vuruşlar: 1 → 1, 2 → 1, 3 → 1, 4 → 1, 5 → 1, 6 → 1, 7 → 2,
8 → 1, 9 → 1, 10 → 1, 11 → 1, 12 → 1, 13 → 2, 14 → 1, 15 → 1, 16 → 1, 17 → 1, 18 → 2 (toplam 21; oyundaki sonuç hesapla aynı, sapma 0).
Bot kusursuz oynar; sayılar zorluğu göstermez. Hesapta tek vuruşta giren yol (1°'lik yön ve %2'lik güç adımlarıyla 17 640 vuruş): 12'de
58, 15'te 9, 16'da 79, 17'de 80; 13'te ve 18'de hiç yok (en az iki vuruş). Botun kendisinde bir düzeltme: oyunda en kısa çekmenin
(14 piksel) altı vuruş sayılmaz; bot 18'de delik ağzındaki topa bundan kısa çekiyordu, artık çekmez. `scripts/oyna-bot.mjs`
(`?tur=3,1,7`): hepsi tamam, vuruşlar önceki gibi (3 → 1, 1 → 1, 7 → 4). Tur sonu listesi 18 satırda tek satırlık sık hâle geçer (yerin adı
numaranın yanında), kart ekrana sığar. **Gerçek telefonda denenmedi; telefondaki kare hızı ölçülmedi.**

| 12 · başlangıç | 12 · bütün delik | 13 · başlangıç | 13 · bütün delik | 15 · başlangıç | 15 · bütün delik |
|---|---|---|---|---|---|
| ![12](ekranlar/oyna-delik-12-baslangic.jpg) | ![12 genel](ekranlar/oyna-delik-12-genel.jpg) | ![13](ekranlar/oyna-delik-13-baslangic.jpg) | ![13 genel](ekranlar/oyna-delik-13-genel.jpg) | ![15](ekranlar/oyna-delik-15-baslangic.jpg) | ![15 genel](ekranlar/oyna-delik-15-genel.jpg) |

| 16 · başlangıç | 16 · bütün delik | 17 · başlangıç | 17 · bütün delik | 18 · başlangıç | 18 · bütün delik |
|---|---|---|---|---|---|
| ![16](ekranlar/oyna-delik-16-baslangic.jpg) | ![16 genel](ekranlar/oyna-delik-16-genel.jpg) | ![17](ekranlar/oyna-delik-17-baslangic.jpg) | ![17 genel](ekranlar/oyna-delik-17-genel.jpg) | ![18](ekranlar/oyna-delik-18-baslangic.jpg) | ![18 genel](ekranlar/oyna-delik-18-genel.jpg) |

**Tur ve rozet adları, kilit kuralı (1 Aralık; öneri, `ajans/tur-ve-rozet-adlari`; karar: Kemal, 1 Aralık).**
- Tur kartlarında (ana ekran, Turlar, maket) "Tur 1" yerine **Stadyum Turu**.
- **Turlar:** kilitli kartların altında "Önceki tur bitince ve 30 yıldızla açılır" (sayı: Kemal, 1 Aralık; 3.1); başlık "Sonraki tur" (yeri
  kararlaşmış tur yok). Stadyum kartında "En iyi tur: N / 54 yıldız" (tur hiç bitmediyse "–"). Kural kodda (`src/oyun/turlar.ts`):
  tur sonu ekranı açılınca, bütün delikleri oynanmış turun yıldızı telefonda saklanır (en iyisi kalır; `minigolf.turlar`).
- **Rozetler:** Tek Vuruş, Par Altı, Tertemiz; tur sonu listesinin altındaki açıklamada ve Ayarlar'da (yeni küçük liste: simge, ad,
  ne olduğu). Simge tek yerde (`src/oyun/RozetSimgesi.tsx`), oyun ve menü aynısını kullanır.
- Oynanış değişmedi. **Gerçek telefonda denenmedi**; tam turun sonunda kaydın yazılması tarayıcıda denenmedi (yalnız Turlar ekranı
  elle yazılan kayıtla denendi: 36'da koşul tamam, 35'te değil; 30'a inince denenmedi).

**Stadyum cilası (5 Aralık 2026; öneri, `ajans/stadyum-cila`; karar: Kemal, 5 Aralık "hepsi").** Üç kalem, üç ayrı commit. Kemal
"son hâlinde bazı çıkaracağım şeyler olacak" dediği için her yeni davranış `src/oyun/ayarlar.ts`'ten tek satırla kapatılır:
`CILA.kaldigiYerdenDevam`, `CILA.geriAl`, `CILA.hareketli` (delik delik: 15, 16, 17, 18), `ZORLUK.delik8` (`'yok'` bugünkü hâl),
`ZORLUK.delik1HuniKapisi` (`0.3` eski hâl).

1. **Kaldığı yerden devam** (karar: Kemal, 15 Kasım; 2. ve 9. bölüm). Tur oynarken her değişiklik telefona yazılır (`src/oyun/kayit.ts`):
   hangi delik, her deliğin vuruşu ve cezası, top duruyorsa yeri. Ana ekranda yarım tur varsa büyük düğme **Devam et** olur ("Kaldığın
   yerden · delik 7 · 17 vuruş"), altında **Baştan başla** ve **Delik seç** yan yana; tur kartında "Kaldığın yer: delik 7" (maketteki
   satır). Turlar'da da düğme **Devam et**. Top yoldayken oyun kapanırsa top o vuruşun başladığı yere döner, vuruş sayılı kalır. Delik
   bitince kayıt sıradaki deliğin başını gösterir; tur sonu açılınca kayıt silinir (son delikten sonra kapanırsa açılışta doğrudan tur
   sonu, yıldız ve pul işlenir). Tek delik oyunu saklanmaz. Baştan başla kaydı siler.
2. **Geri al** (karar: Kemal, 19 Kasım: "+1 vuruş"). Oyunda "Deliğe bak"ın solunda **Geri al** düğmesi; vuruştan sonra top pistte
   durunca açılır, bir kez kullanılır. Basınca top son vuruşun yerine döner, "Vuruş geri alındı: top son vuruşun yerine döndü, vuruş
   sayıldı." yazar. Ajansın okuması: geri alınan vuruş sayıdan düşmez (o vuruş +1 olarak kalır), üstüne ayrıca ceza yok
   (`KURAL.geriAlEk = 0`; Kemal "üstüne bir daha" derse 1; 7. bölüm). **5 Aralık gece (Kemal): üstüne +1** (aşağıda, "Gece ayarları"). Geri alınan delikte **Tertemiz** gelmez (`KURAL.geriAlTertemiziBozar`,
   DENEME; Ayarlar'daki tanım "ceza vuruşu ve geri al yok"). Dışarı çıkan top zaten son yerine döndüğü için o vuruşta geri al kapalı.
   Ayarlar → Nasıl oynanır'a iki satır eklendi (geri al, devam). Yeni simge: geri al oku (kodla çizildi, `src/marka/Simge.tsx`).
3. **Hareketli engeller** (karar: Kemal, 16 Kasım ve 1 Aralık; 3.2; `src/oyun/hareketli.ts`). Engelin yeri ve ölçüsü sabit hâliyle
   aynı; yalnız hareket eklendi. Hepsi yavaş, düzenli, yumuşak kalkıp durur. Değerler `HAREKETLI` (DENEME):
   - **15 · kapı:** açık bekler (2,5 sn), kapanır (1,5 sn), kapalı bekler (1,5 sn), açılır; açı kapalıdan tam açığa (0°–90°).
   - **16 · kayan blok:** pistin enine öne arkaya gidip gelir (bir tur 4 sn); bir yandaki boşluk açılırken öbürü daralır, en dar boşluk
     top çapının 1,4 katı (top sıkışmaz).
   - **17 · dönen kol:** çeyrek tur döner (1,2 sn), bekler (1,8 sn); başta bugünkü yerinde.
   - **18 · final:** iki kanatlı kol durmadan döner (bir tur 8 sn); deliğin önündeki blok sağa sola gider (bir tur 5 sn; kenara top
     çapının 1,4 katı kalır).
   Çarpma engelin o anki hızıyla hesaplanır (kapı topu iter, kol topa vurur). Engel duran topa çarparsa top yola çıkar: vuruş sayılmaz;
   bu yolla dışarı çıkarsa ceza yok, top son vuruşun yerine döner (DENEME). Kolay moddaki tahmin engellerin hareketini hesaba katar ve
   saniyede dört kez yenilenir (DENEME). Hareket açıkken "Hareketli engel bugün sabit" yazısı görünmez.
4. **Zorluk ince ayarı** (7. bölümdeki "8. delik zor mu?" ve 19 Kasım yerleşimleri). Ölçüm: oyunun fiziğiyle oynayan bot, her vuruşta
   en iyi vuruşu arar, parmağın kusuru yerine açıda 1,5°, güçte %4, hareketli engelde zamanlamada 0,3 sn rastgele sapma ekler; delik
   başına 12–16 deneme. Bot oyuncu değildir; aynı delikte iki ölçüm arasında ortalama 0,4 vuruş kadar oynar. Değişen iki delik:
   - **8 (zor, par 4): sahanlığın arka kenarı kalktı.** Hızlı gelen top duvarın arkasına düşer (dışarı, +1). Ölçümde ortalama
     2,1–2,4 → 2,5–3,1 vuruş. Denenip seçilmeyenler: alçak arka kenar (1–2 cm) ve topu yavaşlatan köşe, ikisi de fark etmedi
     (`ZORLUK.delik8 = 'kose'` ile köşe hâli de seçilebilir). Maket, şema ve tarif de değişti (`maket.bulmaca.8.arkaKenarYok`).
   - **1 (kolay, ilk delik, par 2): huni kapısı 0,30 → 0,40 m.** Ölçümde en zor tutturulan par'dı (ortalama 3,6 → 2,8–2,9).
   - **15–18 hareketle:** ortalama 15 → 2,9, 16 → 2,5–2,8, 17 → 2,3–2,7, 18 → 2,9–3,1 (sabit hâlleri 3,3 · 2,7 · 2,5 · 2,9). Bot engellerin
     zamanını tam bildiği için hareket onu belirgin zorlaştırmadı; gerçek parmakla zamanlama telefonda denenir. Dalga korunuyor: 17
     nefes, 18 en çok vuruş isteyenlerden.
   - Öbür 19 Kasım yerleşimleri (2, 4, 6, 9) değişmedi. Göze çarpan: **9 (nefes, par 2)** ölçümde 2,8 vuruş, par'ı tutturma %25; nefes
     için zor olabilir (7. bölüm, soru). **5 Aralık gece:** Kemal "kolaylaşsın"; ölçümün bir kısmı botun deliğin dibindeki kısa vuruş
     hatasıydı (aşağıda, "Gece ayarları"). 7'nin yüksek sayısı (5,2) botun o delikteki zayıflığı: tarif koltuk sırasını izler, bot zorlanır.
- Ekran görüntüleri (390 × 844, telefon boyu): `ekranlar/cila-*.png|jpg`; maket ve şema 1 ve 8 yenilendi, eski hâlleri
  `galeri/eski/stadyum-cila-oncesi/`.
- **Denendi:** `npm run build` temiz; bot tarayıcıda 390 × 844, dokunmatik: vuruş, Geri al (top yerine döndü, sayı 1 kaldı), ikinci vuruş,
  ana ekrana dönüş, sayfa yenilendikten sonra Devam et (aynı delik, aynı vuruş, top aynı yerde), Turlar'da Devam et, bütün delikler
  bitmiş kayıtla açılışta tur sonu ve kaydın silinmesi, Baştan başla. 15–18'in hareketi ekran görüntüleriyle. **Gerçek telefonda
  denenmedi**; hareketli engelli deliklerde tarayıcıda baştan sona oynanmadı (yalnız fizik hesabında).

| Kaldığın yerden (ana ekran) | Geri al | 15 · kapı açık | 15 · kapı kapalı | 18 · kol ve blok | 8 · arka kenar yok |
|---|---|---|---|---|---|
| ![devam](ekranlar/cila-1-ana-ekran-devam.png) | ![geri al](ekranlar/cila-4-geri-al.jpg) | ![15 açık](ekranlar/cila-6-delik-15-kapi-acik.jpg) | ![15 kapalı](ekranlar/cila-7-delik-15-kapi-kapali.jpg) | ![18](ekranlar/cila-10-delik-18-kol-ve-blok.jpg) | ![8](ekranlar/cila-12-delik-8-sahanlik.jpg) |

**Gece ayarları (5 Aralık 2026 gece; öneri, `ajans/minigolf-ayar-05-12`; karar: Kemal, gece soruları ve 2. delik).**
1. **Geri al +1 ceza** (`KURAL.geriAlEk = 1`; eski hâli 0). Geri alınan vuruş sayılı kalır, üstüne +1: geri al iki vuruşa mal olur.
   Geri al düğmesinin yanında küçük kiremit "+1" rozeti; geri alınca "Vuruş geri alındı: top son vuruşun yerine döndü; vuruş sayıldı,
   üstüne +1 ceza." Ayarlar → Nasıl oynanır: "Geri al: top son vuruşun yerine döner; vuruş sayılır, üstüne +1 ceza". İngilizcesi de.
   Geri alınan delikte Tertemiz gelmez (karar; `KURAL.geriAlTertemiziBozar`).
2. **9. delik kolaylaştı** (`ZORLUK.delik9Delik = [1.7, 1.0]`; eski hâli `[1.4, 0.8]`): delik cepte köşeden 0,3 m daha ileride ve
   0,2 m daha içeride, cebin arka ve uç kenarına yakın (arka kenara 0,4 m, uca 0,5 m). Seken top kenara dayanıp deliğin yanında durur.
   Maket, şema, küçük plan ve tarif aynı değeri okur.
3. **2. delik: mini kale ve top filesi** (4.8). Sulama başlıkları ve kodları silindi (git geçmişinde).
4. **Ölçüm** (bot; oyunun fiziğiyle, her vuruşta en iyi vuruşu arar, sonra parmağın kusuru yerine rastgele sapma ekler; delik başına
   4 × 32 deneme). Bot oyuncu değildir. Bu ölçümde bot düzeltildi: deliğin dibindeki (0,1 m) topu da uzun aramayla vurup kaçırıyordu
   (tarayıcıdaki dümdüz kısa vuruş giriyordu); artık yakın topu önce deliğe dümdüz vurur. Önceki "9: ortalama 2,8, par %25" ölçümünün
   büyük kısmı bu hataydı. İki sapma düzeyi: **ince** (açıda 1,5°, güçte %4; önceki ölçümlerle aynı) ve **kaba** (3°, %8; parmağa daha
   yakın, farkı daha iyi gösterir).

   | Delik | Sapma | Önce: ortalama · par ya da altı · tek vuruş | Sonra |
   |---|---|---|---|
   | 9 (par 2) | ince | 1,99 · %92 · %9 | 1,92 · %96 · %14 |
   | 9 (par 2) | kaba | 2,51 · %56 · %2 | **2,28 · %66 · %13** |
   | 2 (par 3) | ince | 2,03 · %91 · %22 | 1,98 · %98 · %19 |
   | 2 (par 3) | kaba | 2,84 · %75 · %6 | 2,78 · %81 · %6 |

   9'da denenip seçilmeyenler (kaba sapma): bankların arası 0,9 → 1,5 m (fark yok: top bankın altından geçiyor, ayağa nadiren
   değiyor), delik koridora yakın (köşenin hizasından 0,5 ya da 0,3 m; daha zor: 2,7–3,1 vuruş, çünkü cebin kenarı arkada kalmıyor),
   cebin derinliği 1,0 (daha zor), başlangıç 0,7 m ileride (2,28 · %70; yerin değişmesine değmedi). 2'de denenen ara hâller: ağız
   0,8 m ve file başlangıçtan 2,5 m (çok kolay: 2,4 · %94), ağız 0,6 m ve file kaleye yakın ama kalenin arkasında 0,7 m boşluk (top kalenin
   arkasına geçip sıkışıyordu; arka file taç çizgisine alındı). 2'nin yeni hâli ince sapmada biraz kolay, kaba sapmada eskiyle aynı
   düzeyde. 9'da par'ı tutturma kaba sapmada %56'dan %66'ya çıktı; ince sapmada zaten %92 idi.
- Görüntüler (390 × 844, telefon boyu): `ekranlar/ayar-geri-al-1-dugme.png`, `ayar-geri-al-2-geri-alindi.png`,
  `ayar-geri-al-3-nasil-oynanir.png`, `ayar-oyun-delik-2.png`, `ayar-oyun-delik-9.png`; maket ve şema 2 ve 9 yenilendi
  (`ekranlar/ornek-delik-2-*.png`, `ornek-delik-9-*.png`, `plan/ornek-delik-2.png`, `plan/ornek-delik-9.png`), eski hâlleri
  `galeri/eski/minigolf-ayar-05-12-oncesi/`.

| Geri al +1 | Geri alındı | Nasıl oynanır | 2 · mini kale ve top filesi | 9 · delik cepte |
|---|---|---|---|---|
| ![geri al](ekranlar/ayar-geri-al-1-dugme.png) | ![geri alındı](ekranlar/ayar-geri-al-2-geri-alindi.png) | ![nasıl](ekranlar/ayar-geri-al-3-nasil-oynanir.png) | ![2](ekranlar/ornek-delik-2-atis.png) | ![9](plan/ornek-delik-9.png) |

**Çim yavaşladı (6 Aralık 2026, telefon haftası; öneri, `ajans/cim-fener-kararlar`; karar: Kemal).**
Kemal telefonda denedi: "çimde top çok gidiyor", biraz yavaşlasın. Güç (8,5 m/s), çekme (150 piksel) ve bordür sekmesi (0,72) **tamam**,
değişmedi. Mini kale (2. delik) telefonda henüz denenmedi.
1. **Çimde yavaşlama 0,55 → 0,65 m/s²** (`FIZIK.cimYavaslama`; DENEME). Hedef: top aynı vuruşla ≈ %15 daha erken dursun. Yuvarlanma yolu
   yavaşlamayla ters orantılı; tam %15 için 0,647 gerekir, yuvarlak 0,65 alındı. Ölçüm (oyunun fiziğiyle düz çimde, 1–8,5 m/s'lik
   vuruşlar): yeni yol eskisinin %84,6'sı (ör. 2 m/s'de 3,64 → 3,08 m). Çim ve toprak (toprak da 0,65, çimle aynı; Kemal 6 Aralık); beton ve karo (0,4), kum (2,5) aynı.
   Fener'in taslak delikleri çim kullanmıyor, değişmedi.
2. **Ölçüm** (bot; "Gece ayarları"ndaki yöntem, yakın topu önce deliğe dümdüz vurma düzeltmesiyle; kaba sapma: açıda 3°, güçte %8;
   delik başına 4 × 32 deneme; hareketli deliklerde bot engelin zamanını tam bilir). Sayılar: ortalama vuruş · par ya da altı · tek vuruş.
   Bot oyuncu değildir; aynı delikte iki ölçüm arasında birkaç onda bir vuruş oynar.

   | Delik (par) | 0,55 | 0,65 | | Delik (par) | 0,55 | 0,65 |
   |---|---|---|---|---|---|---|
   | 1 (2) | 2,60 · %50 · %3 | 2,55 · %50 · %8 | | 10 (3) | 2,82 · %82 · %5 | 2,53 · %93 · %7 |
   | 2 (3) | 2,91 · %79 · %6 | 2,88 · %77 · %5 | | 11 (3) | 2,48 · %90 · %7 | 2,55 · %88 · %5 |
   | 3 (3) | 2,23 · %100 · %2 | 2,17 · %100 · %2 | | 12 (2) | 2,27 · %66 · %12 | 2,27 · %68 · %11 |
   | 4 (4) | 2,45 · %98 · %11 | **2,75** · %98 · **%2** | | 13 (4) | 2,30 · %100 · %7 | 2,23 · %100 · %7 |
   | 5 (2) | 2,69 · %45 · %9 | 2,71 · %41 · %11 | | 14 (4) | 3,82 · %74 · %2 | 3,76 · %74 · %2 |
   | 6 (3) | 2,33 · %92 · %9 | 2,39 · %93 · %5 | | 15 (3) | 2,67 · %86 · %5 | 2,77 · %84 · %5 |
   | 7 (4) | 4,16 · %69 · %0 | 4,22 · %67 · %0 | | 16 (4) | 2,66 · %94 · %12 | 2,69 · %94 · %12 |
   | 8 (4) | 4,23 · %62 · %3 | 4,12 · %63 · %5 | | 17 (3) | 2,29 · %95 · %9 | 2,24 · %95 · %12 |
   | 9 (2) | 2,31 · %66 · %7 | 2,36 · %64 · %5 | | 18 (4) | 2,91 · %95 · %4 | 2,76 · %99 · %4 |

   **Par'ı bozulan delik yok:** her delikte top deliğe ulaşıyor (en güçlü vuruş düz çimde ≈ 66 m yerine ≈ 56 m gider; en uzun pist
   bunun çok altında), par'ı tutturma oranları birkaç puan içinde. Göze çarpan iki delik: **4** biraz zorlaştı (tek vuruşta giriş %11 → %2;
   ortalama 2,45 → 2,75), **10** biraz kolaylaştı (2,82 → 2,53). İkisi de par'ın altında ya da par'da; delik değiştirilmedi.
   Kolay deliklerde (1, 5, 9, 12; par 2) par'ı tutturma bugünkü gibi %41–68 (bu ayardan önce de böyleydi).
- **Denenmedi:** gerçek telefon; botla tarayıcıda baştan sona oynanmadı (yalnız fizik hesabında). Ekranda görünen bir şey değişmedi,
  ekran görüntüsü yok.

**Tek zemin tablosu (9 Aralık 2026; öneri, `ajans/surtunme-tablosu`; değerler DENEME).** Topun yuvarlandığı her zeminin yavaşlaması
`src/oyun/zeminler.ts`'te: çim 0,65 · saha toprağı (Stadyum) çimle aynı · patika toprağı (Fener) 1,0 · beton, karo, taş, kaya 0,4 (9 Aralık
önerisi 0,65; 10 Aralık, Kemal: "eskisi gibi kalsın") · kum 2,5 · kuru ot 1,6 · tahta çim kadar (m/s²). Sert zeminler çimden hızlıdır (top aynı
vuruşla ≈ 1,6 katı gider) ve düşen topu daha çok sektirir. 9 Aralık önerisindeki "hiçbir zemin çimden hızlı değil" kuralı 10 Aralık kararıyla kalktı. Eğimde aynı kural: eğimin payı (≈ 9,81 × eğim oranı) yavaşlamadan büyükse duran top kayar (Fener 16'nın basamakları bilerek
öyle). Ölçüm, delik delik önce / sonra tablo, topun izi ve par denetimi: `plan/surtunme-olcumu-09-12.md`.

### 6.5 Öneri havuzu (19 Kasım raporundan)

**Öneri** (Kemal onaylamadı; karara bağlananlar ayrıca yazılı). Dışarıdan gelen rapordaki fikirler. ✓ = prototipte (#7, ana dalda) var; "1. PR'da" =
kamera ve güç PR'ında geliyor.

- Çekişin parmağın dokunduğu yerden ölçülmesi (dinamik çekme ölçeği).
- ~~Falso (topspin / backspin): köşede küçük top simgesiyle; etkisini gösteren nişan çizgisiyle birlikte (2. bölüm).~~
  **Karar (Kemal, 19 Kasım):** falso evet, sade ve tek elle; nişan oku ona göre değişir (2. bölüm). Nasıl seçildiği
  (ör. köşedeki küçük top simgesi) DENEME.
- Tek dokunuşla kuşbakışı ("Deliğe bak"ın yanında): 1. PR'da.
- Kamera duvara ve binaya girmesin (yaylı kol).
- Çekerken eğim ızgarası ve akış işaretleri (ayarlardan kapatılabilir).
- Engelin arkasında kalan top için röntgen gibi siluet.
- Havadaki topun altında dikey gölge.
- Top ince duvarlardan geçmesin (sürekli çarpışma denetimi). Prototipte hesap adımı sabit 1/480 sn; 5 m/s'de top adımda
  yaklaşık 1 cm gider. Güç artınca yeniden bakılır.
- Eğim gelince dikişsiz çarpışma yüzeyleri ve topun zemine oturtulması.
- Akıllı durma eşiği ✓.
- Gerçek çukur delik, kenardan dönüp atlama ✓.
- Sıkışan top: 3 sn sonra (DENEME) cezasız, en yakın düz yere. Bugün prototip topu ancak 30 sn sonra durduruyor.
- Anında yeniden başlat ✓ ("Deliği baştan", "Yeniden").
- Hayalet top (en iyi oyun).
- ~~Delik bazında rozetler (tek vuruş, geri alsız, riskli kestirme). Ortak ödül pul koleksiyonudur (Karar, 15 Kasım;
  8. bölüm); rozetler pulların yerine geçmeyen küçük işaretler olabilir.~~ **Karar (Kemal, 19 Kasım):** rozetler evet,
  küçük: delik listesinde küçük simgeler (tek vuruşta delik, geri almadan bitirme ve benzerleri); pulların yerine
  geçmez (8. bölüm).
- Delik arası kamera süzülmesi.
- ~~Dokunmatik titreşim (Kemal'e sorulacak).~~ **Karar (Kemal, 19 Kasım):** evet; seslerle birlikte, sonra (5.1).
- Yüzeye göre sesler (sesler sonra).

**Mühendislik taraması ve kıyı düzeltmesi (9 Aralık 2026; öneri, `ajans/muhendislik-taramasi`; Kemal onaylamadı).** Kemal oynadı: nesneler havada,
duvarlar titriyor, "su kenarı" deliklerinde su yok. Tablo ve ölçüm: `plan/muhendislik-taramasi-09-12.md`.
- **Fener 7:** delik gerçek kıyıya taşındı (eskiden iç taraftaki bir düzlükte, ince mor bir "su" levhasıyla). Kolun deniz kenarı kıyı çizgisinde,
  girinti, bant ve sekinin çevresi sahnenin kendi denizi; kayanın suya değdiği yerde ince köpük. Kısa yol tahta köprü (Kemal); köprünün zemini
  `tahta` (yavaşlaması çim kadar, sesi tahta; `zeminler.ts`'e yeni satır, öbür değerler aynı). Kroki güncellendi (eski hâli `galeri/eski/fener-7-kaya-dili/`).
  Pistin ölçüsü, par, delik yeri ve fizik aynı (pistin yerel ölçüleri değişmedi; yalnız dünyadaki yeri ve yönü).
- **Fener 6:** "Burnun ucu: yarın kenarı" iç taraftaki bir düzlükteydi (kıyıdan ≈ 14 m, deniz görünmüyordu). Krokideki gibi pistin deniz kenarından
  0,45 m sonra yar iner, altı deniz (seki denizden 4 m; DENEME). Pist, par, fizik aynı.
- **Duvar boyunca kayma (fizik, iki tur):** kavisli duvarlar kısa düz parçalardan kurulu; boyunca kayan top her parçada yeniden sekiyordu (titreme).
  Aynı yöne bakan duvara az önce değmiş topun sığ açılı değmesi artık sekme değil kayma (`ayarlar.ts` → `kaymaSuresi`, `kaymaBenzerlik`, `kaymaOrani`; DENEME).
- **Fener'in bitki ve kayaları:** eğimde ortadaki yüksekliğe konduğu için yokuş aşağı yanı havadaydı; artık tabanının çevresindeki en alçak yere oturur.
- **Dar aralık (fizik; 10 Aralık 2026, `ajans/dar-aralik-titreme`; Kemal onaylamadı):** her değme ayrı sekme olarak çözülünce top birbirine bakan
  iki yüzün arasında (maki, çalı, bank ucu ya da blok ile kenar) birkaç santimde 4–6 kez gidip geliyordu. Top karşı yüze bakan (≈ 120°'den çok
  fark) bir yüzeyden son 0,4 sn içinde ve 20 cm'den yakında sekmişse ikinci gidip gelmede sekmez, dayanır; 10 cm'den yakındaysa ilkinde
  (`ayarlar.ts` → `darKarsi`, `darAralik`, `darSiki`; DENEME). Ölçüm `scripts/titreme-olcumu.mjs`: Stadyum 13, 16 ve Fener 6, 13'te titreme
  125 → 0; 36 delikte 248 → 67. Hız, sürtünme, sekme katsayıları, delikler aynı.

## 7. Açık sorular

Kemal'in kararını bekleyenler.

- ~~**Fener'in yeni tarzı: üç soru**~~ **Kapandı (Kemal, 14 Aralık; Kems iletti):** (1) pistin rengi: "Platform gibi görünenler yeşil olsun;
  her bölüm platform olmak zorunda değil" (yalnız görünüş, zemin ve fizik aynı; 3.4 "Yeni tarz, ikinci tur"); (2) **gün ışığı kalır**
  (`?aksam=1` yedek); (3) **cırcır kısılsın**, deniz ve rüzgâr öne çıksın.
- ~~**Fener'in kilidi, tam tur olunca**~~ **Kapandı (Kemal, 10 Aralık): (a) şimdilik kilitsiz, kilit çıkıştan önce gelir.** (9 Aralık,
  `ajans/fener-tam-tur`.) Fener kartı bugün kilitsiz kalır; Stadyum'u bitirme ve 30 yıldız kilidi mağaza çıkışından önceki bir adımda gelir.
  Seçilmeyenler: (b) şimdi gelsin; (c) kilit hiç olmasın.
  Kilit hazır, ayarla kapalı (10 Aralık, `ajans/fener-yildiz-kilidi`): `src/oyun/turlar.ts` → `KILIT.fenerKilidi`; çıkıştan önce `true` yapılır.
- ~~**Mühendislik taramasının soruları**~~ **Kapandı (Kemal, 10 Aralık; PR #70'in soruları, önerilen seçenekler):**
  1. ~~Fener 6 ve 7'nin krokisinde pist yeşil, zemin kaya~~ **(a) "Kaya kalsın, kroki rengi düzeltilsin"**: iki krokide pist krokinin kaya
     rengiyle (`#C9C1B5`) çizildi; oyun değişmedi (`ajans/fener-pullar-kroki`; eski krokiler `galeri/eski/fener-6-7-yesil-pist/`).
  2. ~~Fener 6'da yarın yüksekliği~~ **(a) 4 m kalsın.** Değer DENEME olarak kalır (`src/fener/arazi.ts`, 6. deliğin sekisi `y: 4`); kod değişmedi.
  3. ~~Dar aralıklarda titreme~~ **(a) böyle kalsın, ayrı işte bakılsın** (Fener 6 maki ile kenar, Fener 13 çalı ile kenar, Stadyum 13 ve 16
     dar koridor; `plan/muhendislik-taramasi-09-12.md`). Ayrı iş geldi (10 Aralık, `ajans/dar-aralik-titreme`; aşağıda "Dar aralık").
- ~~**Zemin tablosundan**~~ **Kapandı (Kemal, 10 Aralık; Onay bekleyenler'den):** (9 Aralık; `plan/surtunme-olcumu-09-12.md`)
  1. ~~Sert zeminlerin hızı~~ **"Eskisi gibi kalsın"**: beton, karo, taş, kaya 0,4 (çimin ≈ 1,6 katı gider; `ajans/sert-zemin-eski`).
  2. ~~Karo~~ birinci cevapla birlikte: karo da 0,4 (Stadyum 13, 14, 15).
  3. ~~Fener'in %10'luk toprak yokuşları (3, 8, 17)~~ **"Böyle kalsın"** (yokuş ve toprak değişmedi).
  4. ~~İki toprak~~ **"İki ayrı kalsın"** (Stadyum'un toprağı çim kadar, Fener'in patika toprağı 1,0).
- ~~**Para modeli: reklam sıklığı ve reklamsız paketin fiyatı**~~ (6.3, 15 Kasım'dan "Sıklık ve fiyat [Kemal]") **Kapandı (Kemal,
  9 Aralık):** zorunlu reklam ve reklamsız paket yok; yalnız isteğe bağlı ödüllü reklam, AdMob, hedef yaş 13 ve üstü, web'de ödül
  reklamsız (6.3).
- **Ödüllü reklamın minigolfteki karşılığı** (6.3; 9 Aralık'tan açık) **Kapandı (Kemal, 9 Aralık): "Hepsi"**; üçü de (a, b, c),
  hangisinin nerede çıkacağı ve sayılar DENEME / [Kemal] (6.3). Soru, önerilen ilk sırada: (a) **delikte ikinci şans**: delik
  bitince bir kez, deliği baştan oynayıp iyi skoru saklama; (b) geri alın +1 cezasız olması (bir delikte bir kez); (c) pul ya da ayın
  görevinde ilerlemeyi ikiye katlama (bugün oyunda günlük ödül yok). Birden fazlası seçilebilir. Günlük sınır DENEME.
- ~~**Fener taslak turu ve kilit**~~ **Kapandı (Kemal, 9 Aralık): taslakken kilitsiz; tur resmen açılınca 30 yıldız kilidi gelsin** (a).
  Oyundaki taslak kart bugün de kilitsiz (Turlar → Fener → Başla); kod değişikliği gerekmedi. Kilit, turun resmen açıldığı adımda gelir.
- ~~**KKM'deki oyun bağlantısı**~~ **Kapandı (Kemal, 9 Aralık): (a) düzeltilsin** (küçük KKM işi; KKM'ye Kod Geliştiricisi yazar, bu depoda
  değişen yok).
- ~~Yeni oynanan deliklerin par'ı~~ Cevaplandı (Kemal, 1 Aralık; PR #19'un soruları): **(a) kural kalsın**: kolay 2, orta 3, zor 4
  (2 → 3, 4 → 4, 5 → 2, 6 → 3, 8 → 4, 9 → 2, 10 → 3, 11 → 3, 12 → 2, 13 → 4, 14 → 4, 15 → 3, 16 → 4, 17 → 3, 18 → 4). Seçilmeyen: (b) delik
  delik. Oyunda par'ın yanındaki "deneme" işareti bu PR'da duruyor (Kems'e iletildi: onaylandığı için kalkabilir, ayrı küçük iş).
- ~~Adım 4 ve 5'in soruları~~ Cevaplandı (Kemal, 1 Aralık; PR #19). İkisi değişti, öbürleri şimdiki hâliyle onaylandı:
  1. ~~12. delikte tünelin yeri~~ **Kemal onayladı, 1 Aralık:** (a) kapalı tribünün ortası, orta çizginin hizası, iki yedek kulübesinin arası.
  2. ~~Tünelin üstü~~ **Kemal onayladı, 1 Aralık:** (a) açık, içi görünür.
  3. ~~13. delikte bankların altı~~ **Değişti (Kemal, 1 Aralık): (b) açık**; top oturağın altından geçer, yalnız uçlardaki ayaklar
     engel (9. delikteki gibi). Oyunda uygulandı (4.8, 6.4; öneri, `ajans/marka-arayuz`).
  4. ~~15. delikte kapının sabit hâli~~ **Değişti (Kemal, 1 Aralık): (b) yarı açık (45°)**, hareketli kapı gelene kadar. Oyunda
     uygulandı (4.8, 6.4; öneri, `ajans/marka-arayuz`).
  5. ~~16. delikte çatının direkleri~~ **Kemal onayladı, 1 Aralık:** (a) böyle kalsın; engel kayan blok.
  6. ~~17. deliğin yeri~~ **Kemal onayladı, 1 Aralık:** (a) pist duvarın içinde, direğin önünde.
  7. ~~18. delikte delik~~ **Kemal onayladı, 1 Aralık:** (a) orta noktanın kendisi.
  8. ~~Kapalı tribünde tahta yerine koltuk~~ **Kemal onayladı, 1 Aralık:** (a) bütün kapalı tribünde tek tek koltuk.
  9. ~~Hareketli engellerin sırası~~ **Kemal onayladı, 1 Aralık:** (a) Kemal denedikten sonra tek tek: 15, 16, 17, 18.
  10. ~~4.5 ve eski kartlı şema~~ **Kemal onayladı, 1 Aralık:** (a) eski 4.5 kalktı (git geçmişinde); geçerli tarif 4.8.
- ~~**14. delikte süzgece eğim**~~ **Kapandı (Kemal, 9 Aralık): (a) düz kalsın** (oyundaki gibi).
- ~~**8. delik zor mu?** (29 Kasım): hesapta oluk boyunca orta güçte vurulan top çoğu açıda köşeden köprüye dönüp tek vuruşta
  sahanlıktaki deliğe giriyor (6.4, bot sonucu). Seçenekler: (a) böyle kalsın, (b) zorlaşsın (ör. sahanlığın arka kenarı
  alçalır ya da köşe topu yavaşlatır).~~ Kemal, 5 Aralık: cila "hepsi" (zorlaşsın). Uygulandı (öneri, 6.4): **arka kenar kalktı**
  (alçak kenar ve yavaşlatan köşe ölçümde fark etmedi). ~~Telefonda denedikten sonra Kemal: kalsın mı (`ZORLUK.delik8`).~~ **Kapandı
  (Kemal, 9 Aralık): böyle kalsın (kenarsız).**
- **Stadyum cilasından sorular** (5 Aralık; 6.4; öneri `ajans/stadyum-cila`):
  1. ~~**Geri alınan vuruş nasıl sayılsın?**~~ Cevaplandı (Kemal, 5 Aralık gece): **(b) üstüne +1** (geri al iki vuruşa mal olur).
     Seçilmeyen: (a) cezasız. Uygulama 6.4 "Gece ayarları".
  2. ~~**Geri alınan delikte Tertemiz rozeti gelsin mi?**~~ Cevaplandı (Kemal, 5 Aralık gece): **(a) gelmez** (oyundaki gibi).
  3. ~~**Hareketli engellerin süreleri**~~ **Kapandı (Kemal, 9 Aralık): hepsi şimdilik böyle kalsın** (`HAREKETLI` değerleri aynı).
  4. ~~**9. delik (nefes) zor mu?**~~ Cevaplandı (Kemal, 5 Aralık gece): **(b) kolaylaşsın.** Uygulama 6.4 "Gece ayarları" (delik cepte
     kenara yaklaştı; DENEME, `ZORLUK.delik9Delik`). **Kapandı (Kemal, 9 Aralık): böyle kalsın.**
- ~~**2. delikte mini kale ve top filesi**~~ **Kapandı (Kemal, 9 Aralık): şimdilik böyle kalsın** (ölçüler oyundaki gibi).
- ~~**Toprak ve karonun hızı**~~ **Kapandı (Kemal, 9 Aralık):** Stadyum'da toprak ve karo şimdilik böyle kalsın; Fener'in toprağı **yeni
  hızıyla kalır** (çimden yavaş, kuru ottan hızlı; Kemal: "uygun").

- ~~2. delik: taç çizgisi duvarsız sınır mı olacak?~~ Cevaplandı (Kemal, 19 Kasım): **(a)**, uç duvarsız, sınır taç
  çizgisinin kendisi. Çizgiyi geçen top dışarı sayılır (kuralın ayrıntısı 2. bölümde, DENEME). Seçilmeyenler: (b) uca
  alçak kenar, (c) delik çizgiden 1,5–2 m uzak. Çizim: `plan/delik-2-tac-secenekleri.png` (karar hâli).

  ![2. delik taç kararı](plan/delik-2-tac-secenekleri.png)
- ~~8. delik: köprünün biçimi~~ Cevaplandı (Kemal, 19 Kasım): kenarsız ve korkuluksuz düz beton, en 0,6 m. Kalınlığı
  ve koridordaki iki ayağı DENEME.
- ~~9. delik: duvar dibindeki taş sırası~~ Cevaplandı (Kemal, 19 Kasım): taş sırası yerine saha kenarı bankları.
- ~~**Zorluk düzeltmesindeki yeni yerleşimler**~~ **Kapandı (Kemal, 9 Aralık): uygun.** (19 Kasım; 4.4, 4.8): huni kapısı (1), üç başlığın yeri (2), dar pist (4),
  direğin üstüne inen kol (6), uzun oluk (8), bankların ölçüsü ve yeri (9). Hepsi DENEME; uygun mu, Kemal'in kararı. 5 Aralık
  ince ayarı (6.4): 1'de kapı 0,40 m'ye genişledi, 8'de sahanlığın arka kenarı kalktı; 2, 4, 6, 9 değişmedi. 5 Aralık gece: 9'da delik cepte kenara yaklaştı, 2'de sulama
  başlıkları yerine mini kale ve top filesi (6.4 "Gece ayarları").
- ~~Huni, sulama başlığı, baraj mankeni kalsın mı?~~ Cevaplandı (Kemal, 19 Kasım): kalsın, gerçeğe yakın (4.8).
- ~~3B model eksikleri (çim basamağı, orta yuvarlak, yaylar, noktalar, köşe bayrakları)~~ Düzeltildi (19 Kasım; model).
- ~~Adım 3'ün soruları~~ Cevaplandı (Kemal, 29 Kasım; PR #17'nin soruları). Üçü de oyundaki hâliyle kalır:
  1. ~~11. delikte kum kalsın mı?~~ **(a) kalsın.** Seçilmeyenler: (b) beton temel kaidesi, (c) yalnız direk. Kumun yarıçapı (0,85)
     ve yavaşlatması (2,5 m/s²) DENEME kalır (6.4).
  2. ~~10. delikte çatının altındaki top nasıl görünsün?~~ **Şimdiki gibi kalsın: (b)** sundurmanın ve binanın çatısı bu delikte
     hep yarı saydam (makettekiyle aynı). Seçilmeyenler: (a) yalnız engel şeffaflığı (`ekranlar/oyna-delik-10-cati-secenek-a.jpg`),
     (c) top çatının altında görünmesin.
  3. ~~Sundurmanın direkleri~~ **(a) model böyle kalsın: 2,5 m** (19 Kasım'daki "2 m" yerine). Seçilmeyen: (b) 2 m.
- ~~Kalan 6 deliğin adım sırası (4.9)~~ Adım 4 ve 5 tek PR'da geldi (29 Kasım; Kemal: "önce oyunun büyük oranda bitmesini istiyorum").
- ~~**İki parmakla yakınlaştırma ve çevirmenin sınırları:**~~ **Kapandı (Kemal, 9 Aralık): şimdilik böyle kalsın.** DENEME, ilk delik denemesinde. 19 Kasım: en uzak 25'e indi;
  engel şeffaflığının süresi (0,3 sn) ve penceresi (110 piksel) de DENEME (6.4). Opaklık (0,25), başlangıç yakınlığı
  (200) ve halka rengi seçimi karar (Kemal, 19 Kasım).
- ~~Örnek delikler (3, 7, 14) onay~~ Cevaplandı (Kemal, 18 Kasım): bu dil 18 deliğe yayılır (4.9).
- ~~Kameranın yakınlığı ve deliğin işareti~~ Cevaplandı (Kemal, 18 Kasım): maketteki uzaklık, ok ve uzaklık
  ve küçük plan; ayrıca iki parmakla yakınlaştırma ve çevirme (4.8).
- ~~Delik çapı~~ Cevaplandı (Kemal, 18 Kasım): 10,8 cm.
- ~~Top ve delik ne kadar büyük çizilsin?~~ Cevaplandı (Kemal, 18 Kasım): gerçek ölçü, kamera topu izler.
- ~~Bordürün rengi~~ Cevaplandı (Kemal, 18 Kasım): kiremit.
- ~~Tribünde oturma tahtaları~~ Cevaplandı (Kemal, 18 Kasım): tahta yerine tek tek koltuk, engel olarak.
- ~~**Vuruştan önce cezasız iptal** (19 Kasım): seçenekler (a) ceza yok, (b) her bırakış vuruş sayılır.~~ Cevaplandı
  (Kemal, 19 Kasım): **(a)**, cezasız; parmak topa geri getirilip bırakılır, ekranda kısa ipucu (2. bölüm).
- ~~**Geri al vuruşu sayıdan düşer mi?** DENEME; karar denemeden sonra (Kemal, 16 Kasım; 2. bölüm).~~ Cevaplandı
  (Kemal, 19 Kasım): +1 vuruş.
- ~~**Top dışarı kaçarsa:** öneri "vuruştan önceki yere döner, vuruş sayılır"; DENEME, karar denemeden sonra.~~
  Cevaplandı (Kemal, 19 Kasım): +1 ceza vuruşu, son vuruş yerine döner.
- ~~**Vuruş sınırı:** web denemesinden sonra.~~ **Kapandı (Kemal, 9 Aralık): olsun, değeri 10** (Kemal onayladı; 5.8).
- ~~**Nişan çizgisi sekmeyi göstersin mi?**~~ **Kapandı (Kemal, 9 Aralık): yalnız kolay modda** (2. bölüm, 5.8; oyunda).
- ~~**Kolay modun açık ya da kapalı başlaması:** DENEME (2. bölüm).~~ Cevaplandı (Kemal, 19 Kasım): kapalı başlar,
  ayar menüsünden açılır.
- ~~**Par ve yıldız değerleri:** DENEME; Kemal oynadıktan sonra (3.3).~~ Cevaplandı (Kemal, 19 Kasım): şimdiki gibi;
  par 3 · 2 · 4 (delik 3 · 1 · 7), yıldız eşikleri par, par + 1 (3.3, 6.4).
- ~~**Rozetler:** hangi rozetler olsun~~ Cevaplandı (Kemal, 19 Kasım): üçü kalır (tek vuruş, par altı, cezasız).
  ~~Rozetlerin adları~~ Cevaplandı (Kemal, 1 Aralık): **Tek Vuruş, Par Altı, Tertemiz** (8. bölüm).
- **Ortam:** ~~kuşların sayısı (6.4; DENEME).~~ Kuş sayısı: **şimdilik böyle kalsın** (Kemal, 9 Aralık). ~~Uzaktaki insanların sayısı ve yerleri; CC0 modelle değiştirilsin mi?~~
  Kemal, 19 Kasım: insanlar bir müddet yok (kod duruyor); dönülünce bu soru yeniden açılır.
- **Delik ölçüsü, tur süresi, hızlar, eğimler:** DENEME, denemeden sonra.
- ~~**Görsel dil:** İllüstratör'ün 2–3 denemesinden hangisi.~~ Cevaplandı (Kemal, 19 Kasım): dokulu gerçekçi (5.2).
- **Oynanabilir prototipten (6.4), telefonda denedikten sonra:** ~~güç sınırı ve çekme boyu elde nasıl; çim hızlı mı
  yavaş mı;~~ (cevaplandı, Kemal 6 Aralık: güç, çekme ve sekme tamam; çim biraz yavaşladı, 0,55 → 0,65, DENEME; yeni hâli telefonda denenir); ~~top dışarı çıkınca ek ceza olsun mu~~ (cevaplandı: +1, Kemal 19 Kasım); ~~tribünde tam güçte top koltukların üstünden aşabilsin mi~~ (**Kemal, 9 Aralık:
  evet, tam güçte aşsın**; oyunda, 5.8); ~~kamera başta bu kadar yandan mı baksın~~ (**Kemal, 9 Aralık: böyle kalsın**).
- **Sonraki turların sırası** ve Imperial uzun turunun zamanı. Sıra 8 Aralık'ta: Merkez → Çiftlik → Liman. ~~Turların zorluk sırası.~~
  **Kapandı (Kemal, 9 Aralık): testere** (3.3). ~~Imperial'in zamanı açık.~~ **Kemal, 16 Aralık: dördüncü tur The Imperial Kemskoy**
  (Imperial 1; Merkez dördüncü tur olarak seçilmedi). Merkez'in ve Liman'ın sırası açık [Kemal].
- **Dördüncü tur: The Imperial Kemskoy** (Kemal, 16 Aralık; Kararların geçmişi). Kararlar: Imperial 1, belki sonra 2. ve 3. Imperial turu;
  taraftar birahanesi sonraki bir tur (Kemal, 22 Aralık); zemin yüzey tablosu gibi (3.2; taş hızlı); iç mekân 2–3 delik, üstten açık maket (çatı ve kesit yok).
  ~~Otelin hangi bölümleri; iç mekân deliklerinin hangileri ve turda nerede; ilk deneme deliği; avluda çeşme ve demir kapı.~~ **Cevaplandı
  (Kemal, 22 Aralık; 3.7):** ilk deneme 17; iç delikler restoran, lobby bar, bankoların önü; çeşme ve demir kapı olur (yalnız oyunda).
  Açık kalanlar: turun ve deliklerin adları [Kemal]; 2. ve 3. Imperial turunun olup olmayacağı.
- ~~**Yumuşak köşe öbür turlara da uygulansın mı?**~~ **Cevaplandı (Kemal, 22 Aralık): (a)** "Güzel görünüyor"; tur tur: Zeytinyağı, Fener ve Stadyum yapıldı.
  Kural 5.2.
- ~~**Imperial deneme deliği 17'den: Deneme deliği nasıl?**~~ **Cevaplandı (Kemal, 22 Aralık): (a)** "Çok güzel görünüyor"; sıradaki 14 yapıldı (3.7).
- ~~**Imperial deneme deliği 14'ten: İçerideki maket görünüşü nasıl?**~~ **Cevaplandı (Kemal, 22 Aralık): (a)** "Çok güzel görünüyor", "Yap":
  çatısız maket görünüşü kalır, 13 (restoran) ve 15 (bankoların önü) de böyle yapıldı (3.7).
- ~~**Imperial deneme delikleri 13 ve 15'ten: Sırada ne olsun?**~~ **Kapandı (22 Aralık): (a)** Kemal iç delikleri beğendi ("Çok güzel görünüyor",
  "Yap"), turun kalanı ajansın önerdiği sırayla sürer; 1, 2 ve 3 yapıldı (3.7). Sıradaki öneri: 4 (sağ kule), 5 (ön teras), 6 (sütunlu bölüm).
  ~~Taraftar birahanesinin yeri (dördüncü turun yerine mi, sonraki bir tur mu).~~ Kapandı (Kemal, 22 Aralık): sonraki bir tur. Par, ölçü gibi sayılar: veri yok.
- ~~**Öbür ayların turu:** Stadyum Ocak, Şubat, Mart 2027'nin (Kemal, 5 Aralık); Nisan 2027 ve sonrası [Kemal].~~ Cevaplandı
  (Kemal, 5 Aralık): Nisan, Mayıs, Haziran 2027 yalnız Fener turu (9. bölüm). Temmuz 2027 ve sonrası [Kemal].
- ~~**2. tur hangi mekânda?**~~ Cevaplandı (Kemal, 5 Aralık): **Deniz Feneri ve Fener Burnu** (3.1). Seçilmeyenler: Merkez Meydanı ve
  çarşı, Liman ve mendirek.
- ~~**Pul: bir tur bitişi hangi ayın pulunu verir?**~~ Kalktı (Kemal, 5 Aralık akşam): pul takvimden ayrıldı; her bitiş o turun serisinde
  sıradaki pulu verir (8. bölüm).
- **Pul görselleri** (5 Aralık): oyunda dört taslak pul var; 5 Aralık akşamdan beri **Stadyum Turu serisinin** 1., 2., 3. ve büyük pulu
  (eski Ocak, Şubat, Mart 2027 ve 1. çeyrek büyük pulu; yapay zekâ taslağı). Kemal onaylar ya da değiştirir; beğenilmeyen pul
  `src/pul/pullar.ts`'ten tek satır silinerek yer tutucuya döner. Fener serisinin görseli yok.
- ~~**Seri tamamlanınca**~~ Cevaplandı (Kemal, 5 Aralık gece): **yalnız skor.** Stadyum'un üç pulu ve büyük pulu alınınca turu
  yeniden bitirmek pul vermez, başka ödül de yok; tur sonunda "Bu turun serisi tamam." yazar (oyundaki gibi).
- ~~**Fener turunun İngilizce yer adı**~~ Cevaplandı (Kemal, 5 Aralık gece): **Lighthouse and Fener Point** (oyundaki gibi).
- ~~**Fener turu:** merdivenin biçimi (dönen ya da düz); 18 deliğin yeni sırası (tepede biten); burun arazisi modelinin önizlemesi (3.4).~~
  Cevaplandı: sıra ve önizleme 5 Aralık akşam; merdiven **dönen (helezon)** (Kemal, 6 Aralık).
- ~~Oyunun yayın adı~~ Cevaplandı (Kemal, 29 Kasım): **Düzada Minigolf Club**. Tur adları: [Kemal]; ilk tur **Stadyum Turu** (Kemal, 1 Aralık). Logo: henüz yok (konuşulacak).
- ~~Stadyum turunun yerleri, engel türleri, zorluk, ortam~~ Cevaplandı (Kemal, 16 Kasım): 3. ve 4. bölüm.
- ~~Tünel ve soyunma odasının yeri~~ Cevaplandı (Kemal, 16 Kasım): kapalı tribünün altı; tünel oradan sahaya (4.2).
- ~~Köşe yapısı ne?~~ Cevaplandı (Kemal, 16 Kasım): kulüp binası, ad yok (4.2).
- ~~Modelin kaynağı ve lisansı~~ Cevaplandı (Kemal, 16 Kasım): oyunda kullanılır (`docs/lisanslar.md`).
- ~~Genel stat bölümleri engel olsun mu?~~ Cevaplandı (Kemal, 16 Kasım): evet; tribün sıraları, köprü, duşlar (3.2).
- ~~Tur orta yuvarlakta başlayıp bitsin mi?~~ Cevaplandı (Kemal, 16 Kasım): evet (4.3).
- ~~Oyuncunun karakteri~~ Cevaplandı (Kemal, 16 Kasım): oyuncu görünmez; yalnız top ve pist (1.3).
- ~~Ayın turu~~ Cevaplandı (Kemal, 16 Kasım): Stadyum, Ocak 2027; ileride Mart'a kayabilir (9. bölüm).

- ~~**Marka kitinin arayüze uygulanması** (1 Aralık; 5.3): ana ekran resmi, alt menü, skor kartı.~~ Cevaplandı (Kemal, 1 Aralık):
  ana ekranda 3B Dirlik Stadı kalır; alt menü dört flama sekme kalır; tur sonu skor kartı tek tablo kalır. Ayrıca par
  sayılarının yanındaki "deneme" işareti kalktı (par kuralı onaylı).

- **Ekrandaki yer tutucular** (1 Aralık; öneri, `ajans/yer-tutucular`): yer tutucu yazılar düz metne döndü, adlar boş kaldı.
  Dört soru cevaplandı (Kemal, 1 Aralık):
  1. ~~Stadyum turunun adı~~ **Stadyum Turu.**
  2. ~~Kilitli turların açılma kuralı~~ **Önceki tur bitince ve belli bir yıldız sayısıyla, ikisi birlikte** (3.1). Seçilmeyen öneri:
     ayın turu takvimiyle.
  3. ~~Kilitli kartlarda ne görünsün~~ **Yer adı, yalnız yeri kararlaşmış turda;** öbürlerinde "Sonraki tur".
  4. ~~Üç rozetin adı~~ **Tek Vuruş, Par Altı, Tertemiz.**
- ~~Kilit kuralının yıldız sayısı~~ (1 Aralık; 3.1): **cevaplandı, Kemal 1 Aralık: 30** (öneri 36'ydı; seçenekler 36, 27, 45).
- **Çıkışa hazırlık (8 Aralık; 5.4–5.6), Kemal'in kararını bekleyenler** (oyunda şimdilik yer tutucu ya da eski hâli):
  1. ~~Veri sorumlusu (ad, adres, iletişim): `[Kemal: …]`.~~ **Cevaplandı (Kemal, 14 Aralık 2026): H. Kemal Gündoğdu (Kems Company) · contact@kems.company**
     (öneri, `ajans/veri-sorumlusu`; gizlilik, KVKK metinlerinde). (Destek e-postası cevaplandı: contact@kems.company, 10 Aralık 2026.)
     Kemal, 9 Aralık: DK Lite'a vereceği cevap Minigolf'e de geçer.
  2. Emeği geçenlerin adları (Lisanslar ve emeği geçenler → Yapım). **Kemal, 9 Aralık: DK Lite'ınkiyle aynı** (1 gibi; cevap bekleniyor). 22 Aralık'ta bakıldı: DK Lite'ta da
     henüz ad yok, aynı yer tutucu duruyor (yayına yakın dolacak).
  3. ~~Hukuki metinlerin hukuki kontrolü (kim bakar).~~ **Kapandı (Kemal, 9 Aralık): Play'den önce bir hukukçu baksın.** Yol haritasında
     "Yayından önce".
  4. Seslerin kaynağı (efekt, müzik; lisanslar.md'ye girer). **Kemal, 9 Aralık: ajans ücretsiz ve ticari kullanıma açık (CC0) seslerden
     aday listelesin** (açık iş; Kemal seçer). **Kemal, 9 Aralık (sonra): delikte müzik yok; efektler önerilen adaylardan, yuvarlanma
  tek kayıttan zemine göre** (5.1.2; öneri `ajans/oyun-sesleri`, Kemal dinleyip değiştirebilir). ~~Ortam sesi ayrı kanal mı~~ (8 Aralık: ortam sesi oyuna girdi, ayrı
     kanal ve ayrı anahtar; 5.1.1). ~~Ortam seviyesinin varsayılanı %35 (öneri)~~ **Kemal, 9 Aralık: daha kısık**; oyunda %20 (DENEME).
  5. ~~Ses seviyesinin varsayılanı: (a) en yüksek (şimdiki); (b) orta.~~ **Kapandı (Kemal, 9 Aralık): (b) orta** (oyunda 50).
  6. ~~Duraklat ekranı (ayrı ekran yok; oyun içi küçük ayar menüsü var).~~ **Kapandı (Kemal, 9 Aralık): ayrı ekran olsun** (oyunda; 5.8).
  7. ~~Renk körlüğü için biçim (halka rengi seçimi var; genel mod yok).~~ **Kapandı (Kemal, 9 Aralık): genel bir renk körlüğü modu da
     olsun** (oyunda; 5.8).
  8. ~~Tarayıcı yakınlaştırması~~ **Kapandı (Kemal, 9 Aralık): (a) kapalı kalsın** (Yazı boyu "Büyük" var).
- ~~**İngilizce adlar**~~ **Kapandı (Kemal, 9 Aralık): böyle kalsın**: tur "Stadium Course"; rozetler "Hole in One", "Under Par",
  "Clean Round".

- ~~**Fener turu, adım 0**~~ Cevaplandı (Kemal, 5 Aralık akşam; 3.4): **1 (a)** sıra kesin, denize inilir; **2 (a)** haritadaki gibi;
  **3 (a)** Stadyum'daki gibi dokulu. Sorular:
  1. Delik sırası: (a) 3.4'teki sıra (kapı → yamaç → deniz kıyısı → yamaç → avlu → fenerin içi → sırt → tepe); (b) aynı sıra, ama kıyı
     delikleri (6, 7) yarın üstünde kalır, denize inilmez; (c) deniz kıyısı turdan çıkar, 6 ve 7 yamaçta olur (deniz yalnız manzara).
  2. Burnun biçimi: (a) KKM haritasındaki gibi: deniz yalnız batıda, burnun ucu hafif çıkıntı; (b) daha belirgin burun: deniz iki yanda
     (haritadan ayrılır; KKM haritasının da değişmesi gerekir); (c) haritadaki gibi, ama yar daha yüksek ve dik.
  3. Arazinin görünüşü: (a) Stadyum'daki gibi dokulu (taş, toprak, kuru ot, kaya dokuları; 5.2, Kemal 19 Kasım); arazinin biçimi aynı
     kalır; (b) bu önizlemedeki gibi low-poly düz renk (fener modeliyle aynı dil); (c) yakında dokulu, uzakta düz renk.
- ~~**Fener turu, sonra sorulacak:** finalin (18) hareketli engeli olsun mu (planda hareketli kapı kapıdaki finaldeydi); merdivenin biçimi (dönen ya da düz).~~
  Cevaplandı (Kemal, 6 Aralık; 3.4 kararlar 5 ve 6): **final hareketli engelli olur; merdiven dönen (helezon).**
- ~~**Fener turu, finalin (18) hareketli engelinin biçimi** (3.4 karar 6; öneri, sıra önerilen): (a) fenerin dönen ışığına bağlı açılıp kapanan
  geçit (ışık tepeyi süpürünce açılır); (b) kubbenin çevresinde dönen kol; (c) kayalıkların arasında sağa sola kayan taş blok. (a) seçilirse:
  turun saati gündüz mü akşam mı (ışık gündüz yanmaz).~~ Cevaplandı (Kemal, 6 Aralık; 3.4 kararlar 7 ve 8): **(a) ışığa bağlı geçit; tur akşam.**
- ~~**Fener turu, Adım 2'den** (3.4 "Adım 2"; öneri, önerilen ilk sırada): (1) 16'da top merdivenden ≈ 10 sn'de iner: (a) böyle kalsın (nefes
  deliği, izlenir); (b) kısalsın (bir buçuk tur, ≈ 8 sn); (c) uzasın (üç tur). (2) 18'de ışığın bir turu 8 sn, geçit 2,4 sn açık: (a) böyle;
  (b) daha yavaş (12 sn, geçit daha uzun açık); (c) daha hızlı. (3) 1'de kamera başta deliğin ötesinden kapıya bakar (topun arkası kulenin
  duvarı): (a) böyle; (b) yandan bakar.~~ Cevaplandı (Kemal 7 Aralık; 3.4 "Adım 2"): **(1) (b) kısalsın, ≈ 8 sn** (merdiven bir buçuk tur);
  **(2) (a) böyle; (3) (a) böyle.**
- **Fener turu planından** (8 Aralık; 3.4 "Plan", `plan/fener-turu-plani.md`; önerilen ilk sırada):
  1. ~~**15: fener odasındaki dönen kol hangi hızla dönsün?**~~ **Kapandı (Kemal, 9 Aralık): (a) fenerin ışığıyla aynı turda (8 sn).** (ilk sürümde sabit) (a) fenerin ışığıyla aynı turda (8 sn; 18'deki ışığı
     önceden öğretir); (b) kendi yavaş hızıyla (Stadyum 17'deki kol gibi); (c) bu turda sabit kalsın, hareketli yalnız 18.
     9 Aralık: oynanabilir taslak (a) ile kuruldu (3.4 "Adım 8"): kol kısa yolu kapatan kenar yüzünden tam tur dönemez, halkanın üst yarısında
     8 sn'de bir gidip gelir, ileri giderken ışıkla birlikte döner; cevap gelince yalnız kolun saati değişir.
  2. ~~**7: kıyı kayalığındaki delik nasıl olsun?**~~ **Kapandı (Kemal, 9 Aralık): (a) kısa yol ve uzun yol birlikte (taslaktaki gibi).** (a) kısa yol ve uzun yol: girintinin ağzında dar kaya dili (risk) ya da kara yanından
     dolanmak (güvenli); (b) yalnız uzun yol, deniz bir yanda (6'ya yakın, daha sakin); (c) yalnız kaya dili (köprü gibi, daha zor).
     8 Aralık gece: oynanabilir taslak (a) ile kuruldu (3.4 "Adım 5"); cevap gelince değişir.
  3. **Önce hangi delikler kodlansın?** (a) 5, 9, 12: üç nefes deliği (bu PR'da yapıldı, Adım 3); (b) 2, 3, 5: turun başından sırayla;
     (c) 10 ve 15: finali hazırlayan kapı ve dönen kol.
- ~~**Fener 13: kıvrımın dış yanı**~~ **Kapandı (Kemal, 9 Aralık): (a) açık kalsın (krokideki gibi).** (8 Aralık gece; 3.4 "Adım 6"; önerilen ilk sırada). Krokideki gibi yola bakan yan baştan sona kenarsız;
  düz yöne yakın vuruşta güç %45'i geçince top çoğunlukla kıvrımı aşıp dışarı düşüyor. (a) böyle kalsın: orta delik, ölçülü vuruş ister;
  (b) kıvrımın dış yanına kısa bir kenar (≈ 2 m) konsun, düz bölüm açık kalsın (daha bağışlayıcı; krokiden ayrılır).
- ~~**Fener 11: yan eğim**~~ **Kapandı (Kemal, 9 Aralık): (a) %4 kalsın.** (9 Aralık; 3.4 "Adım 7"; önerilen ilk sırada). Pist dışa doğru eğik, oranı planda açık bırakılmıştı; taslak %4 ile
  kuruldu. (a) %4 kalsın: top yuvarlanırken dışa kıvrılır, durduğu yerde kalır; (b) daha dik (≈ %7 ve üstü): yerçekimi toprağın
  yavaşlamasını (0,65) aşar, top eğimde hiç durmaz, hep dış kenara iner; delik ancak top yuvarlanırken girer (daha zor; denenmedi);
  (c) eğim olmasın: yalnız kaideden ve dış kenardan sekme (daha kolay).
- ~~**Fener 17: sırtın eni**~~ **Kapandı (Kemal, 9 Aralık): (a) böyle kalsın.** (9 Aralık; 3.4 "Adım 9"; önerilen ilk sırada). Krokideki gibi iki yanı kenarsız, ortası 0,92 m; ilk vuruşların
  çoğu (9000'de 5919) yandan düşüyor. Planın notu: "yorucu gelirse en genişletilir". (a) böyle kalsın: 18'den önce ikinci zor delik, ölçülü
  vuruş ister; (b) sırt 0,2 m genişlesin (ortası ≈ 1,1 m; daha bağışlayıcı, denenmedi); (c) yalnız başlangıç düzlüğünün iki yanına kısa kenar
  konsun (geri yuvarlanan top yandan düşmesin; krokiden ayrılır, denenmedi).
- ~~**Merkez turu planından**~~ **Geçersiz (Kemal, 16 Aralık): Merkez dördüncü tur olarak seçilmedi; bu üç soru beklemiyor.** Merkez yeniden
  sıraya girerse sorular yeniden açılır. (9 Aralık; 3.5, `plan/merkez-turu-plani.md`; önerilen ilk sırada):
  1. **Uzak manzara: Kemal'in listesinden hangileri görünsün?** (a) karakol ve cami görünür; Dondurmacı Kızlar (≈ 4,8 km) ve Çiftlik'in hayvanları
     (≈ 2 km) görünmez, sabah pusu; (b) dördü de görünür: uzaktakiler ufukta küçük silüet, gerçek uzaklıklarından yakına çekilir (haritadan
     ayrılır); (c) yalnız karakol.
  2. **Final (18): hareketli engel ne olsun?** (ilk sürümde sabit) (a) iki kepenk sırayla iner kalkar, 14'teki kepengin ikilisi; (b) tek kepenk
     ve çınarın köklerinden sekme; (c) çınarın çevresinde dönen kol (Stadyum 17–18'in eşi). (9 Aralık: final çınarın çevresinde.)
  3. **8: pazar binasının yanı pazarsız günde nasıl olsun?** (a) sundurmanın altında direk sırası (modelde sundurma yoksa direkler kodla
     çizilir); (b) binanın köşesiyle kenar arasında dar geçit, direk yok; (c) pazar binası turdan çıkar, 8 çarşının arka sokağına taşınır.
- ~~**Merkez Adım 0: çeşme ve çınarın yeri**~~ **Kapandı (Kemal, 9 Aralık 2026):** (b) çınar KKM haritasındaki gibi meydanın ortasında;
  çeşme meydanın içinde, çınarın ≈ 13 m güneybatısında (yeri öneri), final 18 çınarın çevresinde (3.5).

- **Zeytinyağı fabrikası deneme deliğinden** (14 Aralık; 3.6, `ajans/zeytinyagi-deneme`; önerilen ilk sırada):
  1. **Tur hangi fabrikada geçsin?** (a) Çiftlik'teki kooperatifin fabrikası (1950, faaliyette; avlu ve zeytinlik); (b) İskele'deki eski
     fabrikanın taş binası (bugün Sade Meyhane); (c) ikisi de değil, adsız bir fabrika avlusu (künyeye bağlanmaz).
  2. **Görsellerdeki yıkık duvar görünüşü olsun mu?** (a) hayır, duvarlar sağlam kalsın (deneme böyle; künyede iki fabrika da sağlam);
     (b) evet, yıkık ve çatısız (görsellere daha yakın; künyede böyle bir yer yok, Kemal'in kararı gerekir); (c) yarı: duvar sağlam, avluda
     eski ekipman kalıntıları çok.
  3. **Deneme deliği nasıl?** (a) bu dille kalan 17 delik planlansın; (b) önce görünüş düzeltilsin (not ile), sonra plan; (c) başka bir
     delik biçimiyle ikinci deneme.
  **Cevaplandı (Kemal, 14 Aralık 2026):** 1 (a) kooperatifin fabrikası; 2 (a) duvarlar sağlam ve bakımlı; 3 (b) önce görünüş cilası
  (`ajans/zeytinyagi-cila`, 3.6), Kemal beğenince kalan 17 delik.
- **Zeytinyağı turunun planından** (22 Aralık; 3.6). ~~İçeri girilsin mi; depolar, yükleme yeri, kamyonet olsun mu; son iki delikte ne hareket
  etsin.~~ **Cevaplandı (Kemal, 22 Aralık):** üç iç delik ve ek stant delikleri; üçü de olur; 17'de kasa arabası, 18'de dönen ezme taşı.
  Açık kalanlar: turun ve deliklerin adları [Kemal]; ek stant deliklerinin sayısı, ne zaman açılacağı ve karşılığı [Kemal]
  (stant planı hazırlanınca sorulur).

## 8. Ödül: pul koleksiyonu

**Karar (Kemal, 15 Kasım):** minigolfün ödül sistemi bütün oyunların ortak pul koleksiyonudur: her ay
bir pul, çeyrekte üç pul toplanınca büyük 4. pul ("3+1"), her pul ayrı tasarım ve yazısız, ortak
koleksiyon sayfası (Kems Ajans `docs/pul-koleksiyonu.md`). Ayın pulu o ayın görevi bitince gelir.

**Karar (Kemal, 19 Kasım): rozetler küçük.** Delik listesinde (skor kartı, 11. bölüm) her deliğin yanında küçük
simgeler: tek vuruşta delik, geri almadan bitirme ve benzerleri. Rozetler pul koleksiyonunun yerine geçmez; ödül
yine puldur. Hangi rozetlerin olacağı ve simgeleri DENEME. Prototipte (PR #12) üç rozet var: tek vuruşta delik,
par altı, cezasız bitirme; yalnız tur sonundaki delik listesinde, küçük simge olarak. **Karar (Kemal, 19 Kasım):** üçü
kalır; adları sonra. "Geri almadan bitirme" geri al
gelince eklenir. **Adlar (Kemal, 1 Aralık): Tek Vuruş, Par Altı, Tertemiz** (cezasız bitirme). Simgeler DENEME kalır.

**Öneri:** kod yapısı kart oyunundaki `src/pul/` klasörü örnek alınarak kurulur. Pulların tasarımı
İllüstratör'ün, onayı Kemal'in.

**Uygulandı (5 Aralık 2026; öneri, `ajans/pul-koleksiyonu`):** kart oyunundaki `src/pul/` buraya kopyalandı (3+1 hesabı, pul
çerçevesi, açılış, koleksiyon sayfası; `src/pul/BENIOKU.md`). Alt menü → **Pullar** artık koleksiyon sayfası: 2027 yılı, her çeyrek
bir satır (üç aylık pul ve büyük pul, altında ayların adı, çeyrek ve yıl), üstte kaç pul toplandığı, altta ayın turu ve kural.
Ocak 2027'den önce üstte "Pul koleksiyonu Ocak 2027'de başlıyor." yazar, bütün pullar soluk ve kilitli. Ana ekrandaki Pullar kutusu
başlamadan önce "Ocak 2027", sonra bu çeyrekte kazanılan aylık pul sayısını gösterir ("1 / 3"). Tur sonunda pul kazanılınca skor
kartında küçük pul ve "Ocak 2027 pulu koleksiyona girdi." satırı çıkar (çeyrek tamamsa büyük pul da); pulun açılışı Pullar'da bir kez
oynar. Kazanılan pullar telefonda saklanır. **Pul görselleri taslak:** Ocak, Şubat, Mart 2027 ve 1. çeyreğin büyük pulu
Kems Ajans İllüstratör'ünün yapay zekâ taslağı (Kemal onaylamadı; `docs/lisanslar.md`); öbür aylar kodla çizilen yer tutucu.
~~**Deneme (DENEME):** adrese `?pulDeneme=1` (sahte tarih 15 Ocak 2027) ya da `?pulDeneme=2027-02` eklenirse o açılışta tarih
oymuş gibi davranır; ekranın altında kiremit renkli "Deneme tarihi" yazar.~~ Kalktı (5 Aralık akşam): takvim olmadığı için sahte tarihe
gerek yok.

**Karar (Kemal, 5 Aralık 2026 akşam): her tur kendi pullarını verir.** "Bu tur işinin takvimle olması canımı sıktı" → "Her tur kendi
pullarını versin". Her turun bir **pul serisi** var: **3 pul + büyük 4. pul**. Turu baştan sona (18 deliğin hepsi) her bitirişte o turun
**sıradaki** pulu gelir; 3. pulla birlikte serinin büyük pulu. Hangi ayda oynandığı fark etmez. Yukarıdaki "her ay bir pul, çeyrekte üç
pul" düzeni minigolfte kalktı (Kems Ajans `docs/pul-koleksiyonu.md`'deki ortak standart öbür oyunlar için sürer; pulun görünüşü, 3+1 ve
açılış aynı).

**Uygulandı (5 Aralık 2026 akşam; öneri, `ajans/pul-tur-serisi`):**
- **Pullar** ekranı tur tur: her tur bir lacivert kutu; başta turun adı (adı yoksa yeri) ve "1 / 3 pul", altında üç pul ("1. pul", "2. pul",
  "3. pul") ve büyük pul. Bugün iki kutu: **Stadyum Turu** ve **Deniz Feneri ve Fener Burnu** (kilitli: delikleri yok; kutu soluk, pullar
  kilitli çerçeve, "Tur açılınca"). Üstte toplam ("1 pul · 0 büyük pul"), altta "Nasıl kazanılır" kutusu. "Ocak 2027'de başlıyor" ve ayın
  turu yazısı kalktı.
- **Ana ekran:** "Ayın turu · Ocak 2027" kutusu yerine **Sıradaki pul**: serisi bitmemiş ilk turun adı (Stadyum bitince "Deniz Feneri ve
  Fener Burnu"). Pullar kutusu o turda kaç pul toplandığını gösterir ("1 / 3"). İki kutu da Pullar'ı açar.
- **Turlar:** büyük kartın köşesinde "Ayın turu: Ocak 2027" yerine turun pul sayısı ("1 / 3 pul"). İkinci kilitli kartta "Sonraki tur"
  yerine yer adı **Deniz Feneri ve Fener Burnu** (1 Aralık kuralı: yeri kararlaşmış turda yer adı).
- **Tur sonu:** skor kartında "Turun pulu · Stadyum Turu: 2. pul koleksiyona girdi." (seri tamamlandıysa büyük pul da: "Serinin büyük pulu
  da geldi."). Seri zaten tamamsa "Bu turun serisi tamam." (**karar: Kemal, 5 Aralık gece:** seri tamamken bitiş yalnız skor verir,
  başka ödül yok). Pulun açılışı Pullar'da bir kez oynar.
- **Eski ilerleme korunur:** takvimli düzende kazanılmış her ay pulu bir Stadyum bitişiydi; telefondaki eski kayıttaki ay sayısı kadar
  Stadyum pulu sırayla verilir (3'üyle büyük pul), açılışları yeniden oynamaz. Eski kayıt silinmez; taşıma bir kez olur.
- **Kayıt yapısı (KKM ile uyum):** pul anahtarları artık ay değil, tur ve sıra: `stadyum-1`, `stadyum-2`, `stadyum-3`, `stadyum-buyuk`
  (Fener: `fener-1` … `fener-buyuk`). Görseller `public/pullar/stadyum-*.webp`; 9 Aralık'tan beri `fener-1.webp`, `fener-2.webp`, 10 Aralık'tan beri `fener-3.webp`, `fener-buyuk.webp` de (3.4). Kems Ajans `kkm/pullar.json` → `minigolf` hâlâ ay
  anahtarlı (`2027-01` … ); eşleme: `2027-01` → `stadyum-1`, `2027-02` → `stadyum-2`, `2027-03` → `stadyum-3`, `2027-Q1` → `stadyum-buyuk`.
  Oradaki öbür ayların (Nisan 2027 ve sonrası) taslakları oyuna girmedi. KKM'deki kaydın yeni yapıya geçişi ajansın ayrı işi (bu depoya
  yazılmaz).
- Kod: `src/pul/seri.ts` (seri hesabı), `kazanma.ts` (tur bitişi, taşıma), `pullar.ts` (görseller, `PUL_TURLARI`: serisi olan turlar),
  `KoleksiyonSayfasi.tsx`; `src/pul/BENIOKU.md`.

## 9. Ayın görevi

> **Kalktı (Kemal, 5 Aralık 2026 akşam):** pul takvimden ayrıldı; "ayın turu" ve ay–tur eşlemesi yok. Her tur kendi pul serisini verir
> (8. bölüm). Aşağıdaki kararlar geçmiş olarak duruyor.

**Karar (Kemal, 16 Kasım):** ayın büyük görevi **ayın turunu baştan sona bitirmek**. Ayın pulu tur
bitince gelir. Ay takvim ayına bağlıdır; **geçen ayın turu sonradan bitirilebilir**. Turun içeriği
(hangi delikler) oyun yapılırken sorulur.

**Öneri:**
- Tur 18 deliğiyle bitince sayılır; vuruş sayısının önemi yok (cezasız ruh).
- Yarıda bırakılan tur ay bitse de kaldığı yerden sürer; bitince o ayın pulu gelir.
- **Karar (Kemal, 16 Kasım)**: Stadyum turu şimdilik **Ocak 2027**'nin ayın turu. Not: ileride Ocak'a başka bir şey
  alınırsa Mart'a kayabilir.
- Öbür ayların turu: [Kemal]. Turlar 18 delik olduğu için her ay yeni tur gerekmez; bir tur birden çok
  ay kullanılabilir ([Kemal]).
- **Karar (Kemal, 5 Aralık 2026):** şimdilik tek tur Stadyum Turu; **Ocak, Şubat, Mart 2027**'nin üçünde de ayın turu o. Çeyreğin
  büyük pulu üç ay tamamlanınca. Geçen ayın turu sonradan da bitirilip pulu alınabilir. Kodda tablo: `src/pul/kazanma.ts` → `AYIN_TURU`
  (Nisan 2027'den sonrası boş: o ayların pulu şimdilik kazanılamaz).
- **Karar (Kemal, 5 Aralık 2026): Nisan, Mayıs, Haziran 2027'nin ayın turu yalnız Fener turu** (2. tur, 3.1). Kilidi açmayan oyuncu
  (Stadyum Turu bitmemiş ya da 30 yıldız yok) o ayların pulunu sonradan alır; Stadyum Turu bu aylarda sayılmaz. Çeyreğin büyük pulu
  yine üç ay tamamlanınca. Kodda henüz yok: `AYIN_TURU` tablosuna Fener turu, turun delikleri oyuna girince eklenir.
- **Uygulama (öneri, ajansın yorumu; Kemal'e soru, 7. bölüm):** bir tur bitişi tek pul verir: önce bu ayın pulu; o alınmışsa ayın
  turu aynı olan, henüz alınmamış en yakın geçmiş ayın pulu. Tur 18 deliğin hepsi oynanınca sayılır (kilit kuralıyla aynı).
  ~~Yarıda bırakılan turun kaldığı yerden sürmesi henüz yok (oyun turu her açılışta baştan başlatır).~~ 5 Aralık (öneri, 6.4):
  yarım tur ana ekrandaki **Devam et** ile kaldığı yerden sürer.

## 10. Sıra (öneri)

Her adım bir öncekinin onayıyla başlar; tarih yazılmaz.

1. **Stadyum delik planı** (Oyun Tasarımcısı): bu belge ve şema. Kemal onaylar ya da düzeltir.
2. **Tünel ve soyunma odası** modele eklenir (yeri karar: kapalı tribünün altı, Kemal 16 Kasım; 3B iş).
3. **İlk delik denemesi** (Oyun Geliştiricisi): 1. delik, fizik, vuruş, nişan çizgisi, delik sonu. Ölçüler DENEME.
4. **Görsel dil denemeleri** (İllüstratör, ayrı iş): 2–3 deneme; Kemal seçer.
5. Delikler sırayla (4.6), her biri Kemal denedikten sonra; hareketliler en son.
6. ~~Ayın turu ve pul~~ Pul (her tur kendi serisi, 5 Aralık akşam); sonra ikinci tur (3.4); telefon uygulaması.

## 11. Ekran maketleri (öneri)

**Karar (Kemal, 16 Kasım):** ekranlar önden görülür. Aşağıdakiler **maket**tir: oynanış değil, düğmeler
çalışmaz, top atılmaz. Her ekranın köşesinde "MAKET · öneri" yazar. Vuruşlar, ilerleme ve pul sayısı
boştur ("–"); ad yerine `[YER TUTUCU: …]` ya da `[Kemal]` durur. Ölçüler (pist, top, nişan çizgisi,
güç halkası) DENEME. Renkler marka kitinden, yazı Poppins; 3B stat, Kems Ajans'ın Dirlik Stadı modeli
(oyunda kullanımı Kemal'in 16 Kasım onayıyla). Ayın turu kutusunda "Ocak 2027" yazar (Kemal, 16 Kasım).

Uygulamada adresin sonuna `?maket=<ekran>` yazınca açılır (bilgisayarda ve telefonda); oyunun kendi
ekranına karışmaz. Görüntüler iPhone 13 boyutunda çekildi.

1. **Ana ekran** (`?maket=ana-ekran`): oyunun adı (29 Kasım: Düzada Minigolf Club), 3B stat vitrini, tur kartı (Dirlik Stadı,
   18 delik, ilerleme boş), "Oyna", ayın turu ve pullar kutuları, alt menü (Oyna, Turlar, Pullar, Ayarlar).
   **29 Kasım: gerçek ekran oldu** (6.4 "Ana ekran ve on delik"); maket olduğu gibi duruyor.
2. **Tur seçimi** (`?maket=tur-secimi`): Stadyum turu kartı 3B statın küçük görüntüsüyle; sonraki turlar
   kilitli, yer tutucu (açılma kuralı: 3.1, Kemal 1 Aralık; kartta "Önceki tur bitince ve 30 yıldızla açılır").
3. **Delik ekranı** (`?maket=delik&no=1`–`18`): **18 Kasım'da yeniden yapıldı.**
   Yeni dille çizilen 18 delik (4.8; 29 Kasım'dan beri hepsi). Üstteki numara şeridi 18 deliği gösterir; zemin yazısı sahnenin sol üst köşesinde. Kamera topun yanında; top ve delik gerçek ölçüde. Delik ekranda değilse kenarda ok ve uzaklığı,
   köşede deliğin tamamını gösteren küçük plan. Zemin yerin kendi zemini, kenar kiremit ince bordür.
4. **Atış ve nişan** (`?maket=atis&no=…`, aynı numaralar): kamera topa daha da yaklaşır; parmakla geri çekme
   göstergesi, kiremit kesik nişan çizgisi, topun çevresinde güç halkası. 2 ve 4'te atış ekranı ikinci
   vuruşun anıdır (top deliğin ya da dönüşün yakınında), yerin eşyası görünsün diye.
   6 ve 8'de de atış ekranı ikinci vuruşun anıdır (6: dar yanda, nişan dar yan boyunca; 6'da kamera sahadan bakar ki korkuluğun borusu topu örtmesin; 8: köprünün üstü); 9'da ilk vuruş (nişan iki bankın arasına).
   10 ve 11'de ilk vuruş: 10'da nişan direğin yanından binanın duvarına (kamera nişanın arkasından; sundurmanın ve binanın çatısı
   makette yarı saydam), 11'de nişan dar ağızdan geniş yerin yan kenarına (kamera biraz doğudan, direk deliği örtmesin).
   12–18'de ilk vuruş (12: kolun boyunca tünele; 13: dolapların önüne; 15: kapının açıklığından; 16: arka duvara; 17: kolun
   doğusundan eğik kenara; 18: kolun yanındaki boşluğa). 13 ve 15 odalar (14 gibi stat çizilmez); 12 ve 16'da kapalı tribünün
   tahtaları yerine koltuk, çatısı yarı saydam. Şemalarda hareketli engelin bugün sabit olduğu yazar.
   Ayrıca **üstten şema** (`?maket=sema&no=…`; `no=0` 18 deliğin stattaki yeri): ölçü çizgili.
5. **Skor kartı** (`?maket=skor-karti`): 18 deliğin listesi (plandaki yerleriyle), vuruşlar "–", DENEME.
6. **Tur sonu** (`?maket=tur-sonu`): toplam vuruş "–", ayın turu ilerlemesi (18 parça, boş), ayın pulu yer
   tutucusu ve 3+1 pul dizisi.

Kamera notu: örnek deliklerde kamera tam izometrik ve topu yakından izler; yakınlık maketteki gibi
(Kemal, 18 Kasım). Oyunda iki parmakla yakınlaştırılır ve çevrilir; makette bu hareket yok.
Eski 3. ve 4. maket (büyük krem pist) 18 Kasım'da kaldırıldı.

| | | |
|---|---|---|
| ![Ana ekran](ekranlar/maket-1-ana-ekran.png) | ![Tur seçimi](ekranlar/maket-2-tur-secimi.png) | ![Skor kartı](ekranlar/maket-5-skor-karti.png) |
| 1 · Ana ekran | 2 · Tur seçimi | 5 · Skor kartı |
| ![Tur sonu](ekranlar/maket-6-tur-sonu.png) | | |
| 6 · Tur sonu | | |

Adım 3 (29 Kasım; kulüp binasının sundurması, ışık direği): üstte delik ekranı, altta atış ekranı.

| 10 · Kulüp binası | 11 · Işık direği, kum |
|---|---|
| ![10 delik](ekranlar/ornek-delik-10-delik.png) | ![11 delik](ekranlar/ornek-delik-11-delik.png) |
| ![10 atış](ekranlar/ornek-delik-10-atis.png) | ![11 atış](ekranlar/ornek-delik-11-atis.png) |

Adım 2 (19 Kasım; açık tribünün önü, köprü, koridor): üstte delik ekranı, altta atış ekranı.

| 6 · Açık tribünün önü | 8 · Koridor köprüsü | 9 · Duvar içi koridor |
|---|---|---|
| ![6 delik](ekranlar/ornek-delik-6-delik.png) | ![8 delik](ekranlar/ornek-delik-8-delik.png) | ![9 delik](ekranlar/ornek-delik-9-delik.png) |
| ![6 atış](ekranlar/ornek-delik-6-atis.png) | ![8 atış](ekranlar/ornek-delik-8-atis.png) | ![9 atış](ekranlar/ornek-delik-9-atis.png) |

Adım 1 (18 Kasım; saha, çim; 19 Kasım'da eşyalar gerçeğe yakın ve yeni modelle yeniden alındı): üstte delik ekranı, altta atış ekranı.

| 1 · Orta yuvarlak | 2 · Kenar çizgisi | 4 · Köşe | 5 · Penaltı noktası |
|---|---|---|---|
| ![1 delik](ekranlar/ornek-delik-1-delik.png) | ![2 delik](ekranlar/ornek-delik-2-delik.png) | ![4 delik](ekranlar/ornek-delik-4-delik.png) | ![5 delik](ekranlar/ornek-delik-5-delik.png) |
| ![1 atış](ekranlar/ornek-delik-1-atis.png) | ![2 atış](ekranlar/ornek-delik-2-atis.png) | ![4 atış](ekranlar/ornek-delik-4-atis.png) | ![5 atış](ekranlar/ornek-delik-5-atis.png) |

Örnek delikler (18 Kasım): üstte delik ekranı, altta atış ekranı.

| 3 · Kale | 7 · Açık tribün sıraları | 14 · Duşlar |
|---|---|---|
| ![3 delik](ekranlar/ornek-delik-3-delik.png) | ![7 delik](ekranlar/ornek-delik-7-delik.png) | ![14 delik](ekranlar/ornek-delik-14-delik.png) |
| ![3 atış](ekranlar/ornek-delik-3-atis.png) | ![7 atış](ekranlar/ornek-delik-7-atis.png) | ![14 atış](ekranlar/ornek-delik-14-atis.png) |
