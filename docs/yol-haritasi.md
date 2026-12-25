# Minigolf · Yol haritası

**Kısaca:** Stadyum turu oynanıyor, Fener turu taslak; Imperial'in yedi, Zeytinyağı'nın dört deneme deliği var.  
**Sırada:** Imperial'in yeni delikleri telefonda denenecek; sonra otelin ön yüzündeki delikler (sağ kule, ön teras, sütunlu bölüm) yapılacak.

> **TASLAK · Kemal onaylamadı.** Sıra tasarım belgesindeki kararlardan
> (`docs/tasarim-belgesi.md`). Tarih ve süre yazılmadı (veri yok). Her adım küçük, tek PR'la gelir;
> her adımın sonunda Kemal'in telefonda açıp deneyebileceği bir şey olur. Kemal "şimdi" derse bir
> adım öne geçer.

**Kural (Kemal, 24 Aralık 2026):** hiçbir paket Android simülatöründe (13–16) açılış denemesinden geçmeden imzalanmaz ve testçilere gitmez: iki açılış, internetsiz açılış, varsa reklam/ödül akışı, ekran görüntüsü. Her Play yüklemesinden sonra lansman öncesi rapora bakılır. Bu oyunda deneme iş akışı kuruldu (25 Aralık; `docs/magaza/android-paketi.md`).

## Fener 6'nın yarı basamaksız (25 Aralık 2026; öneri, `ajans/fener-6-yar-kenari`)

**Oyunda:** 6. deliğin deniz yanındaki yar kenarı testere dişi gibi basamaklı görünüyordu; şimdi krokideki gibi kesintisiz bir kenar, altında denize dik inen
köşeli kaya yüzü. Yarın yüksekliği (4 m) aynı; pist, delik, maki, par, zorluk, topun yolu aynı (`npm run pist-verisi` birebir). Arazinin çizimi hafifledi
(görünmeyen dokular okunmuyor): Fener'de kare süresi kısaldı, öbür deliklerin görüntüsü aynı. Yarın yüzünün eğimi DENEME. Görüntü:
`docs/ekranlar/fener-6-yar-kenari/`. **Denenmedi:** gerçek telefon.

## Mağaza görüntülerinde görülen kusurlar (25 Aralık 2026; öneri, `ajans/goruntu-kusurlari`)

**Oyunda:** (1) Fener 7'nin kıyısı kesintisiz: beyaz boş lekeler, testere dişi kenar ve suyun üstünde kalan sivri levha kalktı, sığ yerde dip görünür;
(2) Fener 18'in çimindeki ince ek yeri çizgisi kalktı (sebep bütün Fener yokuşlarında aynıydı, hepsinde düzeldi); (3) ana ekranda sol üst ışık direğinin
tepesi kesilmez: kısa telefonda stat biraz aşağı iner, çok kısa telefonda küçülüp bütün görünür; (4) "Oyna" altındaki yazıya değmez; (5) İngilizcede tek
vuruşta "Stroke". Top, delik, par, zorluk, sınırlar aynı. **Denetim:** `npm run denetim:hata` → "Tekil çoğul", "Ana ekran kadrajı". Görüntü:
`docs/ekranlar/goruntu-kusurlari/`. **Denenmedi:** gerçek telefon. ~~**Kaldı:** Fener 6'nın yar kenarı köşeli (eskiden de öyle).~~ Geldi (yukarıda).

## Sahne ekranı dondurmadan açılıyor (25 Aralık 2026; öneri, `ajans/paket-oncesi-eksikler`)

**Oyunda:** Stadyum ve Fener açılırken bütün sahne tek karede hazırlanıyordu: o kare olağan karenin 11 katı sürüyor, yavaş telefonda ekran donuyordu (Android 14
simülatöründe 5 saniye, telefon "yanıt vermiyor" diyordu). Artık "yükleniyor" yazısının arkasında parça parça hazırlanır (`src/sahne/Isinma.tsx`). Yavaş
telefonda gölgeler kapanırken oyun ortasındaki donma da böyle kalktı. Fener'de arazi en son çizilir: 1. delikte kare süresi üçte bire indi. Kare 100 ms'den uzunsa çizim kuyruğu biriktirilmez. Görüntü aynı
(eski ve yeni ekran görüntüleri nokta nokta karşılaştırıldı). Titreşimdeki "Web'de iPhone Safari…" notu telefon uygulamasında yok. **Denetim:** `npm run
denetim:hata` → "Isınma". **Denenmedi:** gerçek telefon.

## Paketten önce dört eksik (25 Aralık 2026; öneri, `ajans/paket-oncesi-eksikler`)

**Oyunda:** (1) Lisanslar ve emeği geçenler'de yer tutucu yerine yalnız "Kems Company" (Kemal, 23 Aralık); (2) gizlilik, KVKK ve koşulların başında "Kapalı test
sürümünde reklam yoktur; reklam bölümleri reklamlı sürümle geçerli olur." (Cards Club'ın cümlesi; hukukçu bakmadı); (3) telefon uygulamasında Hakkında → Sürüm "1.0"
yazar, Android paketinden okunur; (4) tarayıcısı çok eski telefonda (Chrome 88 öncesi) boş ekran yerine "Tarayıcını güncelle" sayfası çıkar. Chrome 111'den
eskisinde kilitli pullar siyah görünüyordu, düzeldi. Ana ekrandaki ve Turlar'daki stat görüntüsü artık yalnız gerekince çizilir (görüntü birebir aynı, telefon boşuna yorulmaz). **Denetim:** `npm run denetim:hata` → "Eski tarayıcı", "Hakkında"; mağaza derlemesi yer tutucu kalırsa
uyarır, uyarı sayfası yoksa durur. **Denenmedi:** gerçek telefon.

## Android paketi iskeleti ve simülatör denemesi (25 Aralık 2026; öneri, `ajans/android-iskelet`)

Telefon uygulamasının iskeleti geldi (Cards Club'daki yöntem): dikey, tam ekran, çentik payı, titreşim, geri tuşu; "Çıkmak istiyor musun? → Evet"
uygulamayı kapatır. Reklam ve satın alma yok. İmza yok, Play'e yüklenen yok. Paket kimliği ve telefondaki ad **geçici**, Kemal onaylayacak.
Ayrıntı `docs/magaza/android-paketi.md`. Her paket Android 13–16 simülatöründe açılır, Stadyum ve Fener'de vuruş yapılır; yeşil olmadan imzalanmaz.
**Denemenin bulduğu iki kusur, web'de de düzeldi:** telefon yavaşken hızlı çekip bırakınca vuruş kısa kalıyor ya da hiç olmuyordu; eski Chrome'da ana
ekrandaki tur kartının çubuğu görünmüyordu. **Metin:** telefonun Google yedeklemesi (gizlilik, koşullar, KVKK; Cards Club'ın cümleleri, hukukçu bakmadı).
Görüntü: `docs/ekranlar/android-iskelet/`. **Denenmedi:** gerçek telefon (hız, titreşim, çentik, simge), imza.

## Kapalı testten önce küçükler (25 Aralık 2026; öneri, `ajans/test-oncesi-kucukler`)

**Oyunda:** (1) Fener'in delik sonu kartındaki "Par 2 (DENEME)" ve web'de tur sonundaki "Rozetler (deneme)" yazılarından "deneme" kalktı (değerler kodda
DENEME işaretli); (2) 320 enli telefonda menü başlıklarındaki DMC işareti çerçeveden taşmıyor; (3) gizlilik ve KVKK metninde DK Lite'ın cümleleri: oyun
hiçbir ülkede kişiselleştirilmiş reklam istemez (Kemal, 24 Aralık), "henüz belirlenmedi" yazan üç yer doldu. **Hukukçu bakmadı** (sorular
`docs/hukuki-kontrol.md`). Oyunda reklam kodu yok. **Denetim:** `npm run denetim:hata` → "Başlık". Görüntü: `docs/ekranlar/test-oncesi-kucukler/`.
**Denenmedi:** gerçek telefon.

## Kapalı testten önce dört düzeltme (25 Aralık 2026; öneri, `ajans/test-oncesi-duzeltme`)

**Oyunda:** (1) Fener'de de delik başına vuruş sınırı 10 (Kemal'in 9 Aralık kararı, Stadyum'daki kural): delik cezasız biter, skor 10, kartta not, tur
sonunda "SINIR" işareti; eskiden sayaç sınırsız artıyor, oyuncu delikte kalabiliyordu. (2) Turlar → Fener kartında yarım tur varsa "Devam et"in yanında
"Baştan başla". (3) Telefon ya da tarayıcı 3B'yi açamazsa "internet bağlantını kontrol et" yerine "3B çizim açılamadı" yazar, ana ekrana dönülür.
(4) Mağaza paketinde taslak turlar (Imperial, Zeytinyağı), Merkez ve Fener önizlemeleri, maketler ve onların modelleri yok; web'deki deneme adresleri
çalışıyor. Paket 10,9 → 7,0 MB. Saha, par, fizik, 30 yıldız kilidi aynı. **Denetim:** `npm run denetim:hata` → "Fener sınır", "Fener baştan", "3B";
`npm run build:magaza` pakette taslak kalırsa hata verir. Görüntü: `docs/ekranlar/test-oncesi-duzeltme/`. **Denenmedi:** gerçek telefon, Android paketi.

## Fener'in üç küçük kusuru (24 Aralık 2026; öneri, `ajans/fener-kucukler`)

Her biri önce eski sürümde görüldü. **Oyunda:** (1) Fener açılırken sahne gelene kadar boş gök ve deniz görünüyordu, artık "Fener burnu yükleniyor"
yazar ve görünmeyen topa vurulamaz; (2) 15'te delik ağzından sıçrayıp lambanın altındaki göbeğin üstünde duran top orada kalıyordu, artık dışarı
sayılır (var olan kural: +1, son vuruşun yerine); (3) sayfa yenilenince ya da ana ekrana çıkıp dönünce delik sıfır vuruşla açılıyor, ceza siliniyordu;
artık Stadyum'daki gibi aynı vuruşla aynı yerden sürer. "Yeniden" iki turda da eskisi gibi deliği sıfırdan açar. Saha, delik yeri, par, kilit aynı.
**Denetim:** `npm run denetim:hata` → "Fener…", `npm run denetim:kenar` (15). Görüntü: `docs/ekranlar/fener-kucukler/`. **Denenmedi:** gerçek telefon.
**Açık soru:** 15'te sert vuruş kısa yolu kapatan kenarın üstünden atlayıp top pistin başlangıç yanında durabiliyor; oyun sürüyor, dokunulmadı.

## Üst paneldeki uzaklık yazısı taşmıyor (24 Aralık 2026; öneri, `ajans/uzaklik-yazisi`)

**Oyunda:** vuruş, par ve deliğe uzaklık satırı panelin dışına taşıyordu: İngilizcede 320, 360 ve 390 enli telefonda, Türkçede 320'de ve 360'ta
10 vuruşta. İngilizce yazı kısaldı ("10.5 m to go"); 360'ta aralar biraz sıkılaştı, satır tek kaldı; 320'de uzaklık kendi satırında. Sığmayan parça
artık kesilmez, alta iner. Türkçe yazı aynı. **Denetim:** `npm run denetim:hata` → "Panel" (320, 360, 390, 412, 430; iki dil; 18 deliğin adı, 10 vuruş,
10.5 m; alt düğmeler). Görüntü: `docs/ekranlar/uzaklik-yazisi/`. **Denenmedi:** gerçek telefon.

## Teste gitmeden dört hazırlık (24 Aralık 2026; öneri, `ajans/test-oncesi-dort-hazirlik`; yalnız belge, oyunda değişen yok)

Kemal'in kuralı, her oyunda aynı: AdMob kaydı ve test modu, testçi listesi, Testers Community siparişi, paketin Kemal'in telefonunda açılması.
Yayın listesine ve yeni `docs/magaza/kapali-test.md` dosyasına yazıldı. Bu oyunda dördü de yapılmadı.

## Yayın listesinde sıra kimde yazıyor (24 Aralık 2026; öneri, `ajans/yayin-listesi-24-aralik`; yalnız belge, oyunda değişen yok)

## Yayın listesi bugüne getirildi (24 Aralık 2026; öneri, `ajans/durum-24-aralik`)

**Oyunda** değişen yok, yalnız `docs/cikis-hazirlik.json`: emeği geçenler kararı DK Lite'ta geldi (yalnız Kems Company, 23 Aralık), bu oyuna
işlenmesi bekliyor; bölüm görüntüsü sayısı 47; bağlantılar eklendi.

## Hata avı (23 Aralık 2026; öneri, `ajans/hata-avi-23-12`)

Yeni özellik yok; delik, par, yıldız, kilit aynı. **Düzelen (her biri önce eski sürümde görüldü):** (1) menüdeyken ya da ortam sesi kapalıyken
başka uygulamaya gidip dönünce oyun sessiz kalıyordu; (2) delik ağzından zıplayıp kiremit kenarı aşan top dışarıda kalıyor, dışarı sayılmıyordu
(Stadyum); (3) tur sonunda geri tuşu biten turu yeniden açıyor, aynı turdan ikinci pul alınabiliyordu; (4) Fener'in son deliği bitip kart açıkken
çıkılınca turun tamamı ve pulu kayboluyordu; (5) nişan alırken duraklatınca kalkan parmak topa vuruyordu; (6) eski kayıtta pistin dışında kalan top
orada açılıyordu; (7) internet yokken Oyna boş ekran veriyordu, şimdi "Oyun yüklenemedi"; (8) kısa telefonda (360 × 640) tur sonu kartının başı
görünmüyor, büyük yazıda Turlar'daki Başla öbür kartın altında kalıyordu; "Delik 18 tamamlandı" kesiliyordu; (9) dil değişince başlık ve alt menü eski
dilde kalıyordu. **Denetim:** `npm run denetim:kenar` (derlemede de çalışır), `npm run denetim:hata`. Önce ve sonra
`docs/ekranlar/hata-avi-23-12/once-sonra.jpg`. **Denenmedi:** gerçek telefon, kulakla ses, gerçek kare hızı.
**Kemal'den:** "Oyun yüklenemedi" yazısına bakmak.

## Oyun her adreste açılır (23 Aralık 2026; öneri, `ajans/her-adreste-acilir`)

**Oyunda** değişen yok; bugünkü bağlantı aynı. Aynı derleme artık yalnız `/minigolf/` klasöründe değil, kendi adresinin kökünde de açılır (ileride
taşınırsa hazır; bugün taşınan bir şey yok, yeni adres seçilmedi). Görüntü: `docs/ekranlar/her-adreste-acilir/alt-klasor-ve-kok.jpg`. **Denendi:**
`npm run build` ve mağaza paketi temiz; bilgisayarda 390 × 844, alt klasörde ve kökte açılış, menüler, turlar, ses, model, yazı tipi, ana ekrana ekleme
dosyası, hukuki sayfalar, yenileme; bulunamayan dosya yok. **Denenmedi:** gerçek telefonda; Cloudflare'da.

## Pist verisi motordan bağımsız (22 Aralık 2026; öneri, `ajans/pist-verisi`)

Kemal: motor değişse bile her şey net olarak hazır olsun. **Oyunda** değişen yok. 47 deliğin (Stadyum 18, Fener 18, Zeytinyağı 4, Imperial 7) kenar
çizgisi, yüksekliği, zemini, engeli, başlangıcı ve deliği `docs/pist-verisi/` altında düz dosya; açıklaması aynı klasörde. `npm run pist-verisi` ile
yazılır. **Denendi:** dosyadan kurulan pistte vuruşların %95'i oyundakiyle aynı yere gitti. **Denenmedi:** başka bir motorda kurmak.

## Stadyum: köşeler yumuşak (22 Aralık 2026; öneri, `ajans/stadyum-yumusak-kose`)

Kemal: kırmızı sınırlı bütün köşeler yumuşak geçişli olsun. **Oyunda** (yayındaki ana tur): köşesi olan 14 delikte kiremit kenar yayla döner, üstü
yuvarlak; küçük plan ve şemalar aynı. Par, yıldız kuralı, engeller aynı; 3, 4, 9, 11 ve 17'de yay, zorluk değişmesin diye daha küçük. Delik delik
etki tablosu belge 4.4'te. Şemalar `docs/plan/ornek-delik-*.png`, eskileri `docs/galeri/eski/stadyum-koseli/`; yan yana `docs/galeri/stadyum-yan-yana/`.
**Denendi:** `npm run build` ve mağaza paketi temiz; deneme botu turun ilk 17 deliğini telefon boyunda dokunarak oynadı, hepsinde top deliğe düştü; oyundaki
sonuç hareketli engeli olan 15 ve 16 dışında hesapla birebir; delik delik fizik ölçümü. **Denenmedi:** gerçek telefonda, gerçek oyuncuyla; kare hızı. **Kemal'den:** telefonda 4 ve 11'i oynamak.

## Fener: köşeler yumuşak (22 Aralık 2026; öneri, `ajans/fener-yumusak-kose`)

Kemal: "Tüm deliklerdeki standların köşeleri eğer kırmızılı sınırsa yumuşak geçişli olsun." **Oyunda** (Fener taslağı): 14 delikte (1–13, 18) kiremit
kenarların buluştuğu köşeler yaylı, kenar yuvarlak; yokuştaki kenar basamaksız. Kaya, yar, kıyı, taş duvar aynı; kısa yollar yerinde. 14 kroki yenilendi,
eskileri `docs/galeri/eski/fener-koseli/`; yan yana `docs/galeri/fener-plan/yan-yana/`. Belge 3.4 ve 5.2. **Denendi:** `npm run build` temiz; telefon
boyunda bilgisayarda 14 deliğin görüntüsü; 3'te fareyle vuruş, 3 ve 12'de deliğe giriş; fizik hesabı. **Denenmedi:** gerçek telefonda, parmakla; kare hızı.
**Sonra:** Stadyum'un 18 deliği, ardından pist verisinin ekrandan ve motordan bağımsız dosyası.

## The Imperial Kemsköy: kenar 2 cm yükseldi (22 Aralık 2026; öneri, `ajans/imperial-kenar-duzeltme`)

**Oyunda** (yalnız önizlemede): yedi deneme deliğinde kiremit kenar 8 yerine 10 cm; deliğin ağzına hızlı çarpıp zıplayan top daha az dışarı çıkar (1 ve
3'te köşeli hâlinden de az). Topun hareket hesabı 14, 15 ve 17'de hafifledi. Belge 3.7. **Denendi:** `npm run build` temiz; bilgisayarda görüntü; fizik
hesabı. **Denenmedi:** gerçek telefonda; kare hızı.

## Zeytinyağı fabrikası: köşeler yumuşak (22 Aralık 2026; öneri, `ajans/zeytinyagi-yumusak-kose`)

Kemal Imperial'in yumuşak köşeleri için "Güzel görünüyor" dedi; öbür turlara tur tur geliyor. **Oyunda** (yalnız `?tur=zeytinyagi`, taslak): 1. deliğin iki
iç köşesi yaylı, kiremit kenarı yuvarlak; 3, 6 ve 10 zaten öyleydi. Topun sekme hesabı hızlandı (yumuşak köşeli bütün deliklerde). Önce ve sonra
`docs/ekranlar/zeytinyagi-yumusak-kose/once-sonra.jpg`. Belge 3.6 ve 5.2. **Denendi:** `npm run build` temiz; telefon boyunda bilgisayarda görüntü, fareyle
vuruş ve deliğe giriş; fizik hesabı. **Denenmedi:** gerçek telefonda, parmakla; kare hızı. **Sonra:** Fener.

## The Imperial Kemsköy: köşeler yumuşak (22 Aralık 2026; öneri, `ajans/imperial-yumusak-kose`)

Kemal: "Stand köşeleri yumuşak olsun, köşeli halleri içime sinmedi." **Oyunda** (yalnız önizlemede, `?imperialOnizleme=1`): yedi deneme deliğinde
pistin köşeleri yayla döner, kiremit kenar yuvarlak, pist zeminden biraz yüksek, kurulmuş bir stand gibi; top da yaydan döner. Banko, bar, saksı ve
masada küçük pah. Fener, Zeytinyağı ve Stadyum aynı; onlar için yalnız örnek görüntü var, soru belgenin 7. bölümünde. Önce ve sonra
`docs/ekranlar/imperial-yumusak-kose/once-sonra.jpg`. Kural belge 5.2. Ölçüler DENEME.
**Denendi:** `npm run build` ve mağaza paketi temiz; bilgisayarda telefon boyunda (390 × 844) yedi deliğin görüntüsü; 3 ve 17'de fareyle vuruş ve deliğe giriş; fizik hesabı (belge
3.7). **Denenmedi:** gerçek telefonda, parmakla; KKM'nin kendi çerçevesinde; kare hızı. **Kemal'den:** telefonda bakmak, 7. bölümdeki soru.

## Zeytinyağı fabrikası: deneme delikleri 3, 6 ve 10 (22 Aralık 2026; öneri, `ajans/zeytinyagi-3-6-10`)

**Oyunda** (yalnız önizlemede, `?tur=zeytinyagi&delik=3`, `6`, `10`; oyuncuya kapalı): **3** pist avludaki duran ezme taşının çevresini döner; **6**
zeytinlikte toprak pist, gövdeler sırayla solda ve sağda; **10** fabrikanın önünde iki sıra zeytin kasası iki dar geçit bırakır, arkada yükleme yeri,
yağ depoları ve kamyonet. Pist köşeleri yaylı. Altta delik listesi geldi; 1. delik aynı. Kroki ve oyun yan yana
`docs/galeri/zeytinyagi/kroki-ve-oyun-03.jpg`, `-06`, `-10`; bölüm kartları `docs/bolumler.json` (taslak). Belge 3.6. Ölçü, par, zorluk DENEME.
**Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844) açılış, nişan, vuruş, delikler arasında geçiş; 320 piksel ende düğmeler tek
satırda; fizik hesabı (belge 3.6). **Denenmedi:** gerçek telefonda, parmakla; kare hızı. **Kemal'den:** telefonda bakmak.
**Sonra (öneri):** 11, 12 ve 13 (kamyonet, yükleme yeri) aynı cepheyle.

## Yayın öncesi küçükler (22 Aralık 2026; öneri, `ajans/yayin-oncesi-kucukler`)

**Oyunda:** gizlilik metninin "Cihazında saklananlar" bölümüne renk körlüğü modu girdi (oyunda ve herkese açık sayfada, TR ve EN). **Yalnız mağaza paketinde**
"Deneme sürümü" yazıları ve Hakkında'daki Sürüm satırı yok; tur sonunda "Tur bitti" ve "Rozetler" yazar. Web sürümünde bu yazılar aynı. Önce ve sonra
`docs/ekranlar/yayin-oncesi-kucukler/once-sonra.jpg`. **Değişmeyen:** Ayarlar'daki Müzik anahtarı (Kemal, 9 Aralık: kalır); Lisanslar'daki emeği geçenler
(DK Lite'ınkiyle aynı olacak, orada da henüz ad yok). **Denendi:** `npm run build` ve mağaza paketi temiz; bilgisayarda 390 × 844. **Denenmedi:** gerçek
telefonda. **Kemal'den:** emeği geçenler, mağaza sürümünün numarası (yayına yakın).

## The Imperial Kemsköy: deneme delikleri 1, 2 ve 3 (22 Aralık 2026; öneri, `ajans/imperial-1-3`)

Kemal iç delikleri beğendi; turun başı geldi, otelin girişinin çevresi. **Oyunda** (yalnız önizlemede, `?imperialOnizleme=1&delik=1`, `2`, `3`): **1**
kısa ve kolay açılış, kenarlar deliğe doğru daralır; **2** Otel Yolu'nun kıvrımında taş babalar biri kısa ve dar, biri uzun ve geniş iki yol
ayırır; **3** top otelin duvarı boyunca gider, köşedeki eğik kenardan sekip köşenin ardına döner. Delik seçici açılır liste oldu. Kroki ve oyun
yan yana `docs/galeri/imperial/kroki-ve-oyun-01.jpg`, `-02`, `-03`; bölüm kartları `docs/bolumler.json` (taslak). Belge 3.7. Ölçü, par DENEME.
**Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844) açılış, vuruş, deliğe giriş; çerçeve içinde delikler arasında geçiş,
300–390 piksel ende düğmelerin tek satırda kalması; fizik hesabı (belge 3.7). **Denenmedi:** gerçek telefonda, parmakla; KKM'nin kendi
çerçevesinde; kare hızı. **Kemal'den:** telefonda bakmak.

## The Imperial Kemsköy: deneme delikleri 13 ve 15 (22 Aralık 2026; öneri, `ajans/imperial-13-15`)

Kemal 14'ün çatısız maket görünüşü için "Çok güzel görünüyor", "Yap" dedi; öbür iki iç delik geldi. **Oyunda:** önizlemede (`?imperialOnizleme=1`)
altta 13 · 14 · 15 · 17 seçicisi; açılışta yine 17, ana ekranda kartı yok. **13, restoran:** top masaların ayaklarının arasından geçer, sol
kulenin yuvarlak duvarını izleyerek döner. **15, bankoların önü:** engelsiz, uzun, hızlı taş; iş gücü ayarlamak. Kroki ve oyun yan yana
`docs/galeri/imperial/kroki-ve-oyun-13.jpg` ve `-15.jpg`; bölüm kartları `docs/bolumler.json` (taslak). Belge 3.7. Ölçü, par, zorluk DENEME.
**Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844) açılış, vuruş, deliğe giriş; çerçeve içinde dört delik arasında geçiş ve
300–390 piksel ende düğmelerin tek satırda kalması; fizik hesabı (belge 3.7). **Denenmedi:** gerçek telefonda, parmakla; KKM'nin kendi
çerçevesinde; kare hızı. **Kemal'den:** telefonda bakmak.

## The Imperial Kemsköy: deneme deliği 14, lobby bar (22 Aralık 2026; öneri, `ajans/imperial-14`)

Kemal 17 için "Çok güzel görünüyor" dedi; sıradaki delik 14. **Oyunda:** **`?imperialOnizleme=1&delik=14`** ile ya da önizlemedeki "Delik 14"
düğmesiyle açılan taslak; `?imperialOnizleme=1` yine 17'yi açar, ana ekranda kartı yok, öbür turlar aynı. Çatısız maket gibi yukarıdan: ahşap
pist üç alçak paravanın arasından bar tezgâhına gelir, tezgâhın yüzünden sekip kuleye döner. Kroki ve oyun yan yana
`docs/galeri/imperial/kroki-ve-oyun-14.jpg`; bölüm kartı `docs/bolumler.json` (taslak). Belge 3.7. Ölçü, par (3), zorluk, renk DENEME.
**Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844) açılış, vuruş, deliğe giriş, topun paravan arkasında ve barın dibinde
görünmesi; 360 × 640 çerçeve içinde iki delik arasında geçiş; fizik hesabı (belge 3.7). **Denenmedi:** gerçek telefonda, parmakla; KKM'nin kendi
çerçevesinde; kare hızı. **Kemal'den:** telefonda bakmak.

## Sesler tura göre (22 Aralık 2026; öneri, `ajans/sesler-tura-gore`)

Kemal ses adaylarını dinledi: hepsi farklı yerlere uyabilir, tura göre kullanılsın; tur sonu tek ses. **Oyunda:** Stadyum'un sesi aynı; Fener,
Zeytinyağı ve Imperial'in kendi vuruş, sekme, delik ve su sesi var; vuruşta topun durduğu zemin (tahta, taş) turdan önce gelir. Fener turu
bitince de tur sonu ezgisi çalar. Eşleme tek dosyada (`src/ses/turSesleri.ts`), gerekçeler belge 5.1.3'te, kaynaklar `docs/lisanslar.md`'de.
**Düzeltilen hata:** Zeytinyağı deneme deliğinde top deliğe girse de dışarı sayılıyordu, delik bitmiyordu; düzeldi.
**Denendi:** `npm run build` temiz; dört turdan birer vuruşta hangi sesin, ne zaman, hangi seviyede çaldığı tarayıcıdan okundu. **Denenmedi:**
kulakla dinlenmedi; gerçek telefon ve hoparlör; su sesi (Zeytinyağı ve Imperial'de sulu delik yok). **Kemal'den:** telefonda dinlemek.

## Hukuki metinlerdeki iç notlar kalktı (22 Aralık 2026; öneri, `ajans/hukuki-ic-notlar`)

Hakkında'daki gizlilik ve KVKK metinlerinde ve herkese açık sayfalarda köşeli hukukçu notları görünüyordu; çıktı. Sorular `docs/hukuki-kontrol.md`'de.
Belli olmayan yerde metin "henüz belirlenmedi" der; TASLAK işareti durur. Köşeli not yeniden girerse derleme durur. Oyunda başka değişen yok.

## The Imperial Kemsköy: deneme deliği 17 (22 Aralık 2026; öneri, `ajans/imperial-17-deneme`)

Kemal (22 Aralık): ilk deneme deliği 17, avlu, cam asansörün yanı. **Oyunda:** yalnız **`?imperialOnizleme=1`** adresiyle açılan taslak; ana ekranda
kartı yok, öbür turlar aynı. Taş yol avludan asansöre gelir; saksı düz yolu kapatır, top asansörün camından sekip arkadaki çim köşeye
girer. Otel giriş katı planı ve 3B modelden. Kroki ve oyun yan yana `docs/galeri/imperial/kroki-ve-oyun.jpg`; bölüm kartı `docs/bolumler.json`
(taslak). Belge 3.7. Ölçü, par (3), zorluk, renk DENEME.
**Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844) açılış, nişan, vuruş ve deliğe giriş; fizik hesabı (belge 3.7).
**Denenmedi:** gerçek telefonda, parmakla; kare hızı. **Kemal'den:** telefonda açıp bakmak; beğenirse sırada 14 (lobby bar).

## Zeytinyağı ve Imperial turlarının planı (22 Aralık 2026; öneri, `ajans/zeytin-imperial-kararlari`)

Oyunda değişen yok; yalnız belge. İki turun 18'er deliklik listesi tasarım belgesine girdi (Zeytinyağı 3.6, Imperial 3.7), Kemal'in 22 Aralık
kararlarıyla: Zeytinyağı'nda üç iç delik, ek olarak sergi standı gibi küçük delikler, yağ depoları, yükleme yeri, kamyonet, 17'de kasa arabası,
18'de dönen ezme taşı; Imperial'de ilk deneme 17, üç iç delik, avluda çeşme ve demir kapı. 7. bölümde bu sorular kapandı.

**Sıradaki:** (1) Stadyum'un küçük tarz düzeltmesi (koyu direkler, kenar uçları, model renkleri); (2) Imperial 17 deneme deliği, oyuncuya
kapalı; (3) Zeytinyağı 3, 6 ve 10 (öneri).
**Kemal'den:** listelere bakmak. Tur ve delik adları, ek stant deliklerinin sayısı açık; acelesi yok.

## Toplu küçük işler: çıkış listesi güncel, iki karar, Stadyum tarz denetimi (22 Aralık 2026; öneri, `ajans/toplu-22-aralik`)

Oyunda değişen yok; yalnız belge ve liste.

1. **Çıkışa hazırlık listesi bugünkü oyuna göre** (`docs/cikis-hazirlik.json` → `gruplar`; 8 Aralık'ta kalmıştı): duraklat ekranı, efekt ve
   kazanma sesleri, renk körlüğü modu artık **var**; müzik **yok, çünkü karar** (Kemal, 9 Aralık: delikte müzik yok); gizlilik ve KVKK ödüllü
   reklamı anlatıyor, koşullar yalnız web'i. Kayıt anahtarları ve veri listesi koda göre yazıldı.
2. **Kemal'in kararları:** taraftar birahanesi sonraki bir tur; Google Play'e çıkış sırası DK Lite → Cards Club → Minigolf.
3. **Stadyum'un Fener'in yeni tarzına uyumu, yalnız tespit** (sahne değişmedi): `docs/plan/stadyum-tarz-denetimi-22-12.md`, yan yana görüntü
   `docs/plan/stadyum-fener-yan-yana-22-12.jpg`. Hangisinin yapılacağı Kemal'in kararı.

**Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844) 5 Stadyum ve 5 Fener deliğinin açılışı; 6 Stadyum deliğine 16 Aralık'ın bölüm görüntülerinden bakıldı. **Denenmedi:** gerçek telefonda.
**Kemal'den:** tarz listesindeki sıraya bakmak.

## Stadyum: koyu direkler, kenar uçları, renkler (22 Aralık 2026; öneri, `ajans/stadyum-uyum`)

Kemal (22 Aralık): yalnız geride kalan koyu direkler, keskin kenar uçları ve renkler düzelir; zemin, çim ve delik düzeni değişmez.
**Oyunda:** 10'daki lacivert direkler ve 16'daki neredeyse siyah çatı direği ahşap; bütün deliklerde kenarın uçları ve köşeleri yuvarlak; çatı,
kapı, badana ve zeytin ağaçları Fener ve Zeytinyağı'nın renklerinde (ana ekranın stat görüntüsünde de). **Aynı kalan:** zemin, çim, duvar
taşları, koltuklar, pist, engellerin yeri, fizik, par, kamera. Önce ve sonra yan yana `docs/ekranlar/stadyum-uyum/`; 18 bölüm görüntüsü ve 5
şema (10, 12, 13, 15, 16) yenilendi. Belge 5.2. Yeni model, doku yok; renkler DENEME.
**Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844) 18 deliğin açılışı önce ve sonra. **Denenmedi:** gerçek telefonda,
kare hızı. **Kemal'den:** telefonda 10 ve 16'ya bakmak.

## Kemal'in 16 Aralık kararları: Stadyum'da yumuşak görünüm kalıcı, dördüncü tur Imperial (16 Aralık 2026; öneri, `ajans/kemal-16-aralik-kararlari`)

**Sıradaki (22 Aralık: plan hazır, belge 3.7):** **Imperial turunun planı** (Oyun Tasarımcısı): The Imperial Kemskoy deposundaki otel planından ve künyeden; tur ve delik adları
[Kemal], sayılar veri yok. Merkez'in 9 Aralık soruları geçersiz (Merkez dördüncü tur seçilmedi).

1. **Stadyum'da yumuşak görünüm her açılışta.** **Önce:** yumuşak gölge kenarı ve eğik bakışta net doku yalnız `?gorunum=yeni` adresiyle.
   **Oyunda:** Stadyum adres olmadan böyle açılır (Fener'in zemininin 9 Aralık'ta kalıcı olduğu gibi; adres Stadyum için kalktı). Fener,
   Zeytinyağı, Merkez önizlemesi değişmedi (onlarda yine yalnız adresle). Delik, zemin, fizik, renk, kamera aynı. Fark ince: gölge kenarı ve
   uzaktaki çim dokusu. Değerler DENEME (`src/oyun/gorunumDenemesi.ts` → `STADYUM_YUMUSAK`). Önce ve sonra yan yana (Stadyum 1, 6, 8, 13)
   `docs/ekranlar/stadyum-yumusak-gorunum/`, eski hâl `docs/galeri/eski/stadyum-yumusak-oncesi/`; 18 Stadyum bölüm görüntüsü yenilendi.
2. **Dördüncü tur: The Imperial Kemskoy** (yalnız belge; belge "Kararların geçmişi" 16 Aralık ve 7. bölüm). Imperial 1, belki sonra 2. ve
   3. Imperial turu; alternatif fikir taraftar birahanesi; zemin yüzey tablosu gibi (taş hızlı); iç mekân 2–3 delik, üstten açık maket (çatı ve
   kesit yok). Merkez dördüncü tur seçilmedi.

**Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844) Stadyum 1, 6, 8, 13 açılışı önce ve sonra (gölgeler açık).
**Denenmedi:** gerçek telefonda (net doku ve yumuşak gölge telefonun ekran kartına bağlı; kare hızı ölçülmedi); bölüm görüntüleri betiği
bilgisayarda gölgesiz çekebilir (ekran kartsız tarayıcıda kare hızı düşük olunca gölgeler kapanır), bu yüzden o görüntülerde fark az.
**Kemal'den:** telefonda Stadyum'a bakmak.

## "Düzada Games" imzası (22 Aralık 2026; öneri, `ajans/duzada-games-imzasi`)

Kemal (22 Aralık): "muhakkak olmalı". Ana ekranın altında, alt menünün hemen üstünde marka kitindeki yatay "Düzada Games" logosu:
küçük, solda; "Deneme sürümü" yazısı aynı satırın sağına geçti. Düğmelerin yeri değişmedi. Görüntü: `docs/ekranlar/duzada-games-imzasi/`.
**Denenmedi:** gerçek telefonda.

## Yayın listesi: ortak Play hesabı (16 Aralık 2026; öneri, `ajans/yayin-listesi-play-hesabi`)

Kemal (15 Aralık): Minigolf DK Lite ile aynı Google Play geliştirici hesabından çıkar, app-ads.txt kems.company'den gelir. Yayın listesinde hesap düzeyindeki dört madde **yapıldı** oldu: Play geliştirici hesabı, tacir beyanı, app-ads.txt, reklam ödeme profili (aynı AdMob hesabı). KKM → Oyunlar → Yayın: 1/25 → 5/25 (5 yapıldı, 3 taslak, 17 yapılmadı). Oyunda değişen yok.

## Tanıtım için telefon ekran görüntüsü (15 Aralık 2026; öneri, `ajans/tanitim-ekrani-2026-12-15`)

15 Aralık: tanıtım dokümanı için telefon ekran görüntüsü (kod değişikliği yok). Dirlik Stadı, Delik 3, oyun içi:
`docs/ekran-goruntuleri/tanitim-2026-12-15/dirlik-stadi-delik-03-oyun-ici.png` (galeriye de girdi). Oyunda değişen yok.

## Yayın hazırlığı listesi (15 Aralık 2026; öneri, `ajans/yayin-hazirligi-listesi`)

`docs/cikis-hazirlik.json`'a KKM'nin ortak listesi `yayin.maddeler` geldi: 25 maddenin durumu, kanıtı ve notu (1 yapıldı, 3 taslak, 19 yapılmadı, 2 bilinmiyor); KKM → Oyunlar → Yayın okur. Oyunda değişen yok.

## Fener: yeni tarz, ikinci tur (14 Aralık 2026; öneri, `ajans/fener-yeni-tarz-2`; birinci turun devamı)

Kemal'in üç cevabı (pist "platform gibi görünenler yeşil, her bölüm platform olmak zorunda değil"; gün ışığı kalır; cırcır kısılsın) ve Kems'in
18 delik incelemesi. **Oyunda:** platform gibi duran 11 delikte (2, 3, 4, 5, 7, 8, 9, 10, 13, 17, 18) pistin üstü çim görünüşü, yanları arazinin
renginde ya da köşeli kum-bej kaya (zemin türü, topun hızı, fizik aynı); kenarlı yanlardan araziye eğimli dolgu (pist zemine oturmuş görünür);
**arazi oynarken de önizlemedeki açık kum-bej boyasıyla** (eskiden şeffaflık eki boyayı siliyordu, yarlar ve kıyı koyu kahverengi çizgili
görünüyordu); kıyı yarları köşeli kum-bej kaya yüzü; 7'nin deniz yanlarında sudan çıkan köşeli kayalar, dışında köpüklü sığ su; deliklerin
çevresinde küçük kayalar, seyrek çalı, küçük zeytinler (oynanmayan yerde); avlunun döşemesi sade; cırcır kısıldı, dalga ve rüzgâr öne çıktı.
Krokilerde pist "çim görünüşü" lejantıyla, 7'de kıyı kayası şeridi. Delik, pist, engel, fizik, par, kilit, pul, açılış kameraları **aynı**.
Görüntüler `docs/ekranlar/fener-yeni-tarz-2/` (18 delik kroki, önce, sonra; Antigravity görselleri ve oyun), 18 bölüm görüntüsü yenilendi,
birinci turun krokileri `docs/galeri/eski/fener-yeni-tarz-2-oncesi/`. Değerler DENEME.
**Denendi:** `npm run build`, `npm run build:magaza` temiz; tarayıcıda telefon boyunda (390 × 844) 18 deliğin açılışı önce ve sonra, önizlemenin
genel, kule ve üstten görünüşü. **Denenmedi:** gerçek telefonda, kare hızı (tarayıcı burada ekran kartsız), parmakla oynama, sesin yeni dengesi
kulakla. **Açık kalan:** açılış karelerinde fener ve bekçi evi bütün görünmüyor (kamera değişmedi; ayrı karar). **Kemal'den:** telefonda bakmak.

## Fener: Zeytinyağı'nın tarzı, 18 delikte (14 Aralık 2026; öneri, `ajans/fener-yeni-tarz`)

Kemal (14 Aralık): Zeytinyağı deneme deliğinin görünüşü "müthiş bir tarz", **aynısı Fener delikleri için**; aynı gün Antigravity'nin iki Fener
tarz görselini onayladı. **Önce:** akşam ışığı, koyu kızıl toprak pistler, koyu lacivert deniz, kaba taş blok duvarlar, bütün burnu kaplayan tek
bulanık gölge. **Oyunda (18 delik ve önizleme):** Stadyum ve Zeytinyağı'nın gün ışığı (gölge oynanan deliğin çevresinde, keskin); açık, sıcak
renkler (toprak pist, kum-bej kaya, turkuaza yakın deniz, sığ kıyıda köpük); fener ve bekçi evi badanalı, kulenin kaidesi taş, kiremit çatı, yeşil
kepenk; taş setlerin duvarı taş etekli, badanalı, harpustalı; Zeytinyağı'nın zeytin ağaçları; seyrek maki; kıyıda iri kum-bej kayalar;
kenar uçları yuvarlak. Delik, pist,
engel, zemin türü, fizik, par, kilit, pul, kamera **aynı**. Bir karede çizim sayısı delik başına ortalama ≈ 142 → ≈ 57. Ortak tarz tek yerde
(`src/sahne/tarz.ts`, `GunIsigi.tsx`); Zeytinyağı da onu kullanır (görünüşü değişmedi). Krokilerin boyası ve lejantı oyunun renk dosyasından
(`scripts/fener-kroki-renk.mjs`); eski krokiler `docs/galeri/eski/fener-yeni-tarz-oncesi/`. Her delik için kroki, önce, sonra yan yana
`docs/ekranlar/fener-yeni-tarz/`; Antigravity görseli ve oyun yan yana aynı yerde. 18 bölüm görüntüsü yenilendi. Belge 3.4 "Yeni tarz",
7. bölümde üç soru (pistin rengi, turun saati, ortam sesi). Eski akşam ışığı `?aksam=1`. Bölüm görüntüsü betiği Fener'de artık sahnenin
çizildiğini bekliyor (ağ durulunca sahne bazen daha kuruluyordu, görüntü boş çıkıyordu). Yeni model, doku, ses yok. Renkler DENEME.
**Denendi:** `npm run build` temiz; tarayıcıda telefon boyunda (390 × 844) 18 deliğin açılışı önce ve sonra, önizlemenin genel ve kule
görünüşü; çizim sayısı tarayıcıda. **Denenmedi:** gerçek telefonda, kare hızı (tarayıcı burada ekran kartsız), parmakla oynama.
**Kemal'den:** telefonda bakmak. (7. bölümdeki üç soru 14 Aralık'ta kapandı; ikinci tur yukarıda.)

## Zeytinyağı fabrikası: deneme deliğinin görünüş cilası (14 Aralık 2026; öneri, `ajans/zeytinyagi-cila`)

Kemal (14 Aralık): tur **kooperatifin fabrikasında** (Çiftlik; 1950, modern ve küçük, faaliyette), duvarlar **sağlam ve bakımlı**, sırada
**önce deneme deliğinin görünüşü**, beğenince kalan 17 delik. **Önce:** mazgallı taş duvarlı çatısız avlu (kale gibi), koyu pencere girintileri.
**Oyunda (`?tur=zeytinyagi`):** arka duvar fabrika binasının cephesi (kiremit çatı, yeşil doğramalı iki kanatlı kapı, üç pencere); duvarlar sıvalı
krem, dipte taş etek, üstte düz taş harpusta; sağ duvarda kapalı kapı; avluda zeytin kasaları, yağ tenekeleri, bakımlı ezme düzeni; dışarıda sıra
sıra zeytinlik. Işık Stadyum'un gün ışığıyla aynı; kare hızı düşükse gölgeler kapanır. Pist, engeller, delik, fizik, par, kamera **aynı**. Bir
karede çizim sayısı 387 → 44 (telefonda akıcılık için). Kroki aynı plandan yeniden üretildi (bina, kasalar, zeytinlik lejantta); kroki ve oyun
yan yana `docs/galeri/zeytinyagi/kroki-ve-oyun.jpg`, önce / sonra `docs/ekranlar/zeytinyagi-cila/`, eski hâli `docs/galeri/eski/zeytinyagi-cila-oncesi/`;
bölüm görüntüsü yenilendi. Belge 3.6 ve 7. bölüm (üç soru cevaplandı). Yeni model, doku, ses yok; ad, tabela, logo yok. Değerler DENEME.
**Denendi:** `npm run build` temiz; tarayıcıda telefon boyunda (390 × 844) açılış, kuşbakışı, alçaktan, arkadan. **Denenmedi:** gerçek telefonda,
kare hızı (tarayıcı burada ekran kartsız çalışıyor), parmakla oynama. **Kemal'den:** telefonda bakmak; beğenirse kalan 17 deliğin planı.

## Zeytinyağı fabrikası: tek deneme deliği (14 Aralık 2026; öneri, `ajans/zeytinyagi-deneme`)

Kemal (13 Aralık soru turu): sıradaki tur **Zeytinyağı fabrikası**; oyun Antigravity'nin 11 Aralık "his" görsellerine yaklaşsın, **önce bir
delik denenir**. **Oyunda:** yeni, ayrı bir TASLAK tur; yalnız adresle açılır: **`?tur=zeytinyagi`**. Ana ekranda kartı yok, Stadyum ve
Fener değişmedi. Çatısız taş avluda S biçimli, kenarlı tek delik: çim, pistin içinde taş döşeme şeritleri, tahta kesim; engeller değirmen
taşı, toprak küp, kesme taş; avluda değirmen taşları, küpler, sandık, yalak, dışarıda zeytinler. Kamera açılışta yukarıdan, köşeden.
Ölçü, par (3), zorluk, renk, ışık DENEME; tur ve delik adı yok. Plan, kroki ve oyun tek kaynaktan (`src/zeytinyagi/plan.ts`): kroki
`docs/galeri/zeytinyagi/delik-01.svg`, yan yana görüntü `docs/galeri/zeytinyagi/kroki-ve-oyun.jpg`; bölüm kartı `docs/bolumler.json`
(taslak). Yeni model, doku, ses yok. Belge 3.6. **Denendi:** `npm run build` temiz; tarayıcıda telefon boyunda (390 × 844) açılış ve
kuşbakışı; deneme botuyla fizik (baştan tam güçle 120 yön: dışarı 0, takılma 0; 1 m'den deliğe giriyor). **Denenmedi:** gerçek telefonda,
parmakla vuruş, kare hızı; deliğin baştan sona elle oynanması. **Kemal'den:** telefonda açıp bakmak; belgenin 7. bölümündeki üç soru
(hangi fabrika, yıkık görünüş, sonraki adım).

## Gizlilik ve KVKK metinlerinde ödüllü reklam (14 Aralık 2026; öneri, `ajans/reklam-hukuki`)

Kems'in işi; örnek DK Lite #109'daki reklamlı metin (kems.company/dk-lite/gizlilik), para modeli belge 6.3. **Oyunda:** Ayarlar → Hakkında →
Gizlilik politikası ve KVKK aydınlatma metni (oyunda ve herkese açık `public/gizlilik.html`, `kvkk.html`; Türkçe ve İngilizce) artık web ve
mağaza sürümünü birlikte anlatır: web'de reklam yok; mağaza sürümünde yalnız oyuncu isterse ödüllü reklam (AdMob; karşılığı delikte ikinci
şans, cezasız geri al, pul ilerlemesini ikiye katlama), AdMob'un aldığı bilgiler, Avrupa'da Google'ın onay formu, yurt dışına aktarım,
13 yaş ve üstü. KVKK'ya Hukuki sebep, Toplama yöntemi, Seçimleriniz geldi. Gizlilik 13, KVKK 9 bölüm; son güncelleme 14 Aralık. Hukuki
boşluklar köşeli parantezle açık (hukuki sebep, Türkiye'de onay, yurt dışı aktarım dayanağı; `[Gizlilik seçenekleri]` düğmesi oyunda henüz
yok). Uzun adresler artık kutudan taşmıyor. Kullanım koşulları ve Play formları değişmedi; oyunda reklam kodu yok. Metinler yine **TASLAK ·
hukuki kontrol bekliyor**. Görüntüler `docs/ekran-goruntuleri/reklam-hukuki/`. **Denendi:** `npm run build` temiz; tarayıcıda 390 × 844,
iki dilde. **Denenmedi:** gerçek telefonda. **Kemal'den:** hukuki kontrol.

## Veri sorumlusu yazıldı (14 Aralık 2026; öneri, `ajans/veri-sorumlusu`)

Kemal (14 Aralık): veri sorumlusu **H. Kemal Gündoğdu (Kems Company) · contact@kems.company** (destek e-postası da aynı adres). **Önce:** gizlilik ve KVKK
metinlerinde `[Kemal: veri sorumlusu]` yer tutucusu. **Oyunda:** Ayarlar → Hakkında → Gizlilik politikası (Kapsam) ve KVKK aydınlatma
metni (Veri sorumlusu) bu satırı gösterir; herkese açık `public/gizlilik.html` ve `kvkk.html` Türkçe ve İngilizce aynı. Derleme denetimi
artık yer tutucuyu değil bu satırı arar (`scripts/hukuki-sayfalar.mjs`). Belge 5.6 ve 7. bölüm (soru cevaplandı), çıkış tablosundaki iki
not güncellendi. Metinler yine **TASLAK · hukuki kontrol bekliyor**. Görüntüler `docs/ekran-goruntuleri/veri-sorumlusu/`.
**Denendi:** `npm run build` temiz; tarayıcıda telefon boyunda (390 × 844) Hakkında → Gizlilik politikası ve KVKK aydınlatma metni.
**Denenmedi:** gerçek telefonda; İngilizce görünüş (yalnız dosyada bakıldı). **Kemal'den:** hukuki kontrol (Play'den önce bir hukukçu).

## Gizli deneme girişi iki aşamalı (14 Aralık 2026; öneri, `ajans/deneme-kodu-iki-asama`)

Kemal (13 Aralık): "7 kere falan basmak istemiyorum; ayarlardan bir yere girelim, onun içinde bir butona basınca şifre alanı gelsin,
orada da basit bir şifre olsun." DK Lite'taki yöntemle (#108). **Önce:** Hakkında'daki Sürüm satırına 7 kez art arda dokununca kod
penceresi. **Oyunda:** Ayarlar → Hakkında → **Sürüm** satırı (yanında ok, aynı sayfada açılır) → **Deneme kodu** düğmesi → kod alanı ve
**Aç**. Doğru kodda "Deneme modu açık · Kapat" satırı gelir (telefonda hatırlanır); yanlış kodda alan sessizce kapanır, düğme geri gelir.
Deneme modunda açılan aynı: turların yıldız kilidi. Kod `komuta` (DK Lite'ta Kemal'in seçtiği; anahtar dört oyunda aynı), tek yerde
`src/oyun/ayarlar.ts` → `DENEME_KODU` (DENEME). Gerçek kilit değil: kod web sürümünün dosyalarında okunabilir. **Mağaza derlemesi:**
`npm run build:magaza` girişi ve kodu pakete koymaz, sonunda denetler (`docs/deneme-girisi.md`). Görüntüler
`docs/ekran-goruntuleri/deneme-girisi/`. **Denendi:** `npm run build` ve `npm run build:magaza` temiz; tarayıcıda telefon boyunda
(390 × 844, 360 × 640) Sürüm satırı, düğme, yanlış kod, doğru kod (büyük harf ve boşlukla), yenilemeden sonra hatırlanma, Turlar'da
"Deneme modu: delikleri henüz yok", Kapat. **Denenmedi:** gerçek telefonda (klavye açılınca görünüş). **Kemal'den:** Minigolf'ün kodu
`komuta` kalsın mı, başka bir kod mu (seçerse tek satır değişir).

## Fener 7: su kenarı sığ kıyı (12 Aralık 2026; öneri, `ajans/fener7-su-kiyi`)

Kemal'in 9 Aralık kuralı ("su kenarı sığ kıyı, renk geçişi, dalga ve köpükle; küvet yok"). **Önce:** deniz tek renk, neredeyse opak, düz;
7'nin kaya yatağı sudan dik bir kutu gibi çıkıyordu. **Oyunda:** kayanın dibinde su altında eğimli kaya sığlığı (yalnız görünüş); suyun rengi
derinliğe göre (sığ açık ve saydam, derin koyu), yüzeyde hafif kıpırtı, kayaya ve kıyıya değdiği yerde titrek köpük, sığda kıyıya gelen ince
çizgiler. "Hareketi azalt" açıkken su durur. Yeni yöntem (Minigolf'te başka su yoktu) `src/fener/kiyiSuyu.ts`; bütün Fener denizi bununla
çizilir, sığlık bugün yalnız 7'de (sudan çıkan tek pist). Pist, köprü, kenar, delik, fizik, par aynı. Değerler DENEME. Görüntüler
`docs/ekranlar/fener7-su-kiyi/`; bölüm görüntüsü yenilendi. **Denendi:** `npm run build` temiz; tarayıcıda telefon boyunda (390 × 844) açılış,
üstten, yandan ve Fener genel görünüşü. **Denenmedi:** gerçek telefonda, kare hızı. **Kemal'den:** yok.

## Bölüm görüntüleri: Fener 1, 7, 12, 14 yeniden çekildi (11 Aralık 2026; öneri, `ajans/bolum-goruntuleri-fener`)

KKM → Minigolf → Bölümler'deki dört Fener görüntüsü çoğu boş lacivert bir leke gibiydi. **Neden:** görüntü betiği top ve kamera hazır
olunca 2,5 sn bekleyip çekiyordu; Fener'de arazi, pist, duvar ve fener (dokular, model) ayrıca yükleniyor, yavaş kalınca sahne gelmeden
boş arka plan çekiliyordu. **Düzeltme:** `araclar/bolum-goruntuleri.mjs` dokular ve model inene dek bekliyor. Oyunun kodu değişmedi.
**Denendi:** dört görüntü telefon boyunda (390 × 844) yeniden alındı ve bakıldı; `npm run build` temiz. **Kemal'den:** yok.

## Kalan titremeler: Stadyum 5 ve 7 bitti (11 Aralık 2026; öneri, `ajans/titreme-kalan`)

#77 ve #78'den sonra 36 delikte kalan 17 titreyen atışın en çok olduğu delikler tek tek incelendi (Fener 15 hariç; ona ayrı bakılıyor).
**Neden titriyordu, ne yapıldı:**
- **Stadyum 7 (2 → 0):** yan yana iki koltuğun arasında 2 cm aralık var (top 4,3 cm; geçemez). Koltukların önü boyunca giden top bu aralığın
  köşesine takılıp yön değiştiriyor, aynı anda iki koltuğa birden çarpmış sayılıyordu; ardından basamağın köşesinde iki sekme daha. **Oyunda:**
  fizikte yan yana koltukların oturakları tek parça (boş koltuğun yeri açık kalır); sırtlıklar tek tek. Koltukların çizimi, yeri, eni aynı.
- **Stadyum 5 (2 → 0):** oval kenar fizikte 96 kısa kutudan (≈ 9 cm). Ovalin sivri ucuna tam güçle çarpan top kısa kutunun ucundaki köşeye de
  değiyor, tek çarpma iki sekme oluyordu. **Oyunda:** her kutu fizikte komşusunun arkasına 15 cm uzanır (önceden 3 cm; `FIZIK.ovalBindirme`,
  DENEME). Uzantı ovalin dışında kalır; kenarın çizimi, yeri, yüksekliği, sekmesi aynı.
- **Dokunulmayanlar (gerçek sekme, titreme değil):** Stadyum 4 (3 atış): top 45° kenar ile köşe bayrağının direği arasında (16 cm) 0,06–0,07 sn
  arayla dört ayrı yere çarpıyor; yuvarlak direk ve direkte az sekme denendi, kesmedi; ancak direğin ya da kenarın yeri değişirse biter.
  Stadyum 18 (2): kayan blok topu yan kenara birkaç kez itiyor. Fener 16 (2): kulenin duvarı ile kiremit kenarın dik köşesi. Kalan birer
  atışlık delikler (Stadyum 2, Fener 1, 4, 9) de ayrı yüzeylere ayrı çarpmalar.
- **Ölçüm** (`scripts/titreme-olcumu.mjs`, delik başına 1584 atış; titreme = 0,25 sn içinde 4+ sekme): Stadyum 5: 2 → 0, Stadyum 7: 2 → 0;
  36 delikte toplam 17 → 13; öbür 34 deliğin satırları birebir aynı. Daha geniş örnekte (delik başına 15 624 atış, 5° aralık, 7 hız) Stadyum 5:
  15 → 7, Stadyum 7: 14 → 2.
- **Par:** başlangıçtan 5760 atışta (1°, 16 hız) deliğe giren Stadyum 5: 82 → 83, Stadyum 7: 0 → 0; deliğe en yakın 30 duruştan ikinci vuruşla
  biten Stadyum 5: 30 / 30 (önce de), Stadyum 7: 29 / 30 (önce de). Deneme botu iki delikte de önceki vuruşlarla bitiriyor (5'te 1, 7'de 2 vuruş).
  Par 2 ve 4 değişmedi. Bölüm görüntüleri değişmedi (açılış görüntüsü önce ve sonra piksel piksel aynı).

Görüntüler `docs/ekranlar/titreme-kalan/` (galeride: topun izi önce / sonra; kroki ve oyun yan yana). **Denendi:** `npm run build` temiz;
36 delikte titreme ölçümü önce ve sonra; Stadyum 5 ve 7'nin açılış görüntüsü tarayıcıda telefon boyunda (390 × 844). **Denenmedi:** gerçek
telefonda; iki deliğin parmakla oynanması. **Kemal'den:** yok.

## Fener 15: lambanın yerindeki beyaz dikdörtgen gitti (11 Aralık 2026; öneri, `ajans/fener15-lamba`)

**Ne görünüyordu:** Fener 15'in açılışında (ve oynarken) odanın ortasında, lambanın yerinde düz beyaz bir dikdörtgen. **Sebep oyunun kendisi,
görüntü betiği değil:** 15 oynanırken fener odasının kameraya bakan yarısı kesiliyor (kol görünsün diye); lamba da bu kesite giriyordu. Yarısı
kesilen lambanın içi kameraya dönüyor; o yüz akşam için verilen parıltıyla (1,8) ve lambanın tam ortasındaki ışıkla rengi taşacak kadar
aydınlanıyor, gölgesi kalmıyor: düz beyaz bir yüzey. Ayrı ayrı denendi: parıltı kapalıyken de, lambanın içindeki ışık kapalıyken de yine beyaz
(ikisi de tek başına taşırıyor); lamba kesilmeyince bütün bir silindir olarak görünüyor. Tarayıcının iki ayrı çizim yoluyla (SwiftShader ve
ANGLE) piksel piksel aynı çıktı; yani tarayıcıya özgü bir bozulma değil. **Oyunda:** yalnız 15'te lamba kesilmez, odanın ortasında bütün durur
(krokideki gibi ortada yuvarlak lamba) ve parıltısı 0,3'e kısılır (`LAMBA_ODADA`, DENEME, yalnız görünüş): lamba 16 köşeli, gölgeli, sarımsı
görünür, yine yanar. Öbür deliklerde lamba aynı (uzaktan yanan lamba); fizik, kol, kenar, pist, delik ve par aynı (fizik dosyasına dokunulmadı).
Öbür fener deliklerine bakıldı: lamba yalnız 15'in görüntüsünde görünüyor (14'te fener odasının camı koyu, lamba seçilmiyor; 16'da kamera
aşağıda). Yalnız Fener 15'in görüntüsü yeniden alındı.

Görüntü `docs/ekranlar/fener15-lamba/kroki-once-sonra.jpg` (galeride: kroki, önce, sonra yan yana); eski açılış görüntüsü
`docs/galeri/eski/fener-15-lamba-oncesi/`. **Denendi:** `npm run build` temiz; tarayıcıda telefon boyunda (390 × 844) açılış ve kol dönerken
bir an. **Denenmedi:** gerçek telefonda; parmakla oynanması. **Kemal'den:** lambanın krokide lacivert bir daire olduğu; oyunda modelin sarımsı
lambası kaldı (renk değişmedi). Krokideki gibi koyu olsun istenirse ayrı iş.

## Fener 15: cam köşesinde titreme bitti (11 Aralık 2026; öneri, `ajans/fener15-donen-kol`)

Mühendislik taramasının son titreme işi; taramada "dönen kol" diye geçiyordu. **Neden titriyordu:** ölçümde titreyen 10 atışın 9'unda kol hiç
yoktu (kol o sırada yayın öbür ucundaydı); 10.'sunda kol bir kez değiyor, titreme yine cam köşesinde. Asıl sebep fener odasının camı: fizikte 16 düz
cam, her köşede 22,5° dönüyor. Kayma kuralı (9 Aralık) top ancak ≈ 14°'den sığ değince sekmeyi kesiyor; cam boyunca hızlı giden top her köşede
yeniden sekiyordu, en çok kısa yolu kapatan kiremit kenarın camla birleştiği köşede (köşeye çarpma + cam köşesi art arda). **Oyunda:** fizikte
camın her köşesine kısa bir pah kondu (köşeden iki yana 6 cm; köşe en çok ≈ 1 cm içeri alınır, `DELIK_15.camPah`, DENEME): köşe iki 11,25°'lik
dönüşe bölünür, top cam boyunca kayıp geçer. Cam fizikte görünmez; modeldeki cam, kol (yeri, boyu, yayı, hızı), kenar, pist ve delik aynı.
Bölüm görüntüsü yeniden alındı, eskisiyle piksel piksel aynı çıktı (`docs/bolumler/fener-15.jpg` değişmedi). Kroki değişmedi.
- **Ölçüm** (oyunun fizik koduyla, ekransız; `scripts/titreme-olcumu.mjs`, 1584 atış; titreme = 0,25 sn içinde 4+ sekme): Fener 15: 10 → 2
  (kalan ikisi aynı noktadan tam ve orta güçle köşeye doğru vuruş: top camdan, camdan, kenardan, camdan dört ayrı sekme yapıyor; gerçek
  çarpmalar, titreme değil). 36 delikte toplam 25 → 17; öbür 35 delikte sayılar aynı.
- **Par:** başlangıçtan 23 040 ilk vuruşta (kolun 4 ayrı anında, 1° aralık, 16 hız) deliğe giren 1 → 2; deliğe en yakın 20 duruşun 20'sinden
  de ikinci vuruşla delik bulunuyor (önce de 20 / 20; giren atış 2668 → 2267 / 57 600, duruşlar aynı yerler değil). Par 3 değişmedi.

Görüntüler `docs/ekranlar/fener15-cam-kosesi/` (galeride: topun izi önce / sonra; kroki ve oyun yan yana). **Denendi:** `npm run build` temiz;
36 delikte titreme ölçümü önce ve sonra; Fener 15'in açılış görüntüsü tarayıcıda telefon boyunda (390 × 844). **Denenmedi:** gerçek telefonda;
Fener 15'in parmakla oynanması; kare hızı (cam 16 kutu daha, görünmez). **Kemal'den:** yok.

## Fener 9: set duvarında titreme bitti (11 Aralık 2026; öneri, `ajans/fener9-set-duvari`)

Kemal'in 9 Aralık öncelik sırasındaki mühendislik taramasının kalanı (duvarda titreme). **Neden titriyordu:** Fener 9'un arkasındaki yay
biçimli kuru taş duvar fizikte 12 düz parçadan kurulu; her ekte duvar 15° dönüyor. 9 Aralık'taki kayma kuralı top ancak ≈ 14°'den sığ
değince sekmeyi kesiyor; 15° bunun hemen üstünde kaldığı için duvar boyunca giden top her ekte yeniden sekiyordu (köşede değil, yay boyunca
her 15–37 cm'de bir). **Oyunda:** yay duvar 24 parça (her ekte 7,5°): hızlı top artık duvar boyunca kayıp dönüyor. Duvarın yeri, yarıçapı,
iç yüzü, yüksekliği, sekmesi, pist ve delik aynı; görünüşte yay krokideki yarım daireye biraz daha yakın. Kroki değişmedi. Bölüm görüntüsü
yenilendi (`docs/bolumler/fener-09.jpg`).
- **Ölçüm** (oyunun fizik koduyla, ekransız; `scripts/titreme-olcumu.mjs`, 1584 atış; titreme = 0,25 sn içinde 4+ sekme): Fener 9: 43 → 1
  (kalan: tam güçle yayın tepesine dik vuran top). 36 delikte toplam 67 → 25; öbür 35 delikte sayı aynı.
- **Par:** başlangıçtan 5760 atışta (1° aralıkla, 16 hız) deliğe giren 91 → 113; deliğe düz ilk vuruşun 30 hızının hepsinde iki vuruşta
  bitiyor (önce de 30 / 30). Par 2 değişmedi.

Görüntüler `docs/ekranlar/fener9-set-duvari/` (galeride: topun izi önce / sonra; kroki ve oyun yan yana). **Denendi:** `npm run build` temiz;
36 delikte titreme ölçümü önce ve sonra; Fener 9'un açılış görüntüsü tarayıcıda telefon boyunda (390 × 844). **Denenmedi:** gerçek telefonda;
Fener 9'un parmakla oynanması; kare hızı (duvar 12 kutu daha). **Kalan:** Fener 15'in dönen kolu (10 atış; ayrı iş; 11 Aralık'ta geldi, yukarıda: sebep camın köşeleriydi). **Kemal'den:** yok.

## Dar aralıkta titreme bitti: Fener 6, 13 ve Stadyum 13, 16 (10 Aralık 2026; öneri, `ajans/dar-aralik-titreme`)

Kemal'in 10 Aralık kararı ("böyle kalsın, ayrı işte bakılsın") üzerine ayrı iş. **Neden titriyordu:** fizik her değmeyi ayrı bir sekme olarak
çözüyor; top birbirine bakan iki yüzün arasında (maki ya da çalı ile kenar, bankın ucu ile duvar, kapalı tribünün bloğu ile duvar) sekince
birkaç santim ötedeki karşı yüze hemen çarpıp yine sekiyordu: çeyrek saniyede 4–6 kez gidip gelme. **Oyunda:** top karşı yüzden az önce ve
az ötede (20 cm) sekmişse ikinci gidip gelmede artık sekmez, yüze dayanır; aralık topun ancak sığdığı kadar darsa (10 cm) ilkinde dayanır.
Bir engelden sekip öbürüne bir kez çarparak geçen top ve geniş aralık eskisi gibi. Değerler DENEME (`ayarlar.ts` → `darKarsi`, `darAralik`,
`darSiki`). Hız, sürtünme, sekme katsayıları ve delikler değişmedi (bölüm görüntüleri yenilenmedi).
- **Ölçüm** (oyunun fizik koduyla, ekransız; `scripts/titreme-olcumu.mjs`; her delikte 1584 atış; titreme = 0,25 sn içinde 4+ sekme):
  Stadyum 13: 4 → 0 · Stadyum 16: 14 → 0 · Fener 6: 19 → 0 · Fener 13: 88 → 0. 36 delikte toplam 248 → 67; hiçbir delikte artmadı.
- **Oyunun kendisinde** (tarayıcıda, 390 × 844, aynı vuruş, topun yeri 4 ms'de bir): Fener 6'da top yana 4 kez yön değiştiriyordu (0,04 sn
  içinde), artık 1; Fener 13'te 3 → 2, top 0,35 sn erken duruyor. Grafik `docs/ekranlar/dar-aralik-titreme/titreme-grafik-390x844.jpg`.
- **Öbür delikler:** başlangıçtan 1080'er atışta deliğe giren sayısı 35 delikte aynı, Stadyum 16'da 9 → 8; dışarı çıkan Fener 13'te 803 → 804,
  öbürlerinde aynı. Atışların %0,4'ünde top 5 cm'den uzak bir yerde duruyor (çoğu Fener 4 ve Stadyum 5: kenarla engel arasındaki sekmeler).

**Denendi:** `npm run build` temiz; 36 delikte fizik taraması önce ve sonra; Fener 6 ve 13'te oyunun kendisinde (tarayıcı, telefon boyu).
**Denenmedi:** gerçek telefonda; Stadyum 13 ve 16 tarayıcıda (yalnız fizik taramasıyla); par denetimi ve dokunmatik botlar. **Kalan:** Fener 9'un
set duvarı köşesi (43 atış, değişmedi; dar köşe değil, ayrı iş; 11 Aralık'ta geldi, yukarıda) ve Fener 15'in dönen kolu (12 → 10). **Kemal'den:** yok.

## Fener'in 30 yıldız kilidi, taslak; ayar kapalı (10 Aralık 2026; öneri, `ajans/fener-yildiz-kilidi`)

Kemal'in kararı (10 Aralık): "Şimdilik kilitsiz, kilit çıkıştan önce gelsin." Kilit hazırlandı ama **kapalı**: oyunda bugün hiçbir şey
değişmez, Fener kartı yine her zaman oynanır. **Kilit tek satırla açılır:** `src/oyun/turlar.ts` → `KILIT.fenerKilidi` (`false` → `true`).
Kural 3.1'deki: Stadyum Turu bitmiş ve en iyi turu en az **30 yıldız** (`KILIT.yildiz`, Kemal 1 Aralık; DENEME değil). **Ayar açıkken:**
Turlar → Fener kartında Başla yerine kesik çizgili kilit satırı (öbür kilitli turlarla aynı dil): kilit simgesi, "Önceki tur bitince ve 30
yıldızla açılır", yeşil ilerleme çubuğu ve "12 / 30 yıldız" (Stadyum'un en iyi turu; bitmemişse 0). Deliklerin kutuları soluklaşır; Pullar'da
Fener serisi kilitli görünür. Gizli deneme modunda kilit açık sayılır (Stadyum'daki gibi). Yeni yazı: `menu.kilitYildiz` (tr, en).
Görüntüler `docs/ekranlar/fener-yildiz-kilidi/` (galeride). **Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844):
ayar kapalı (boş kayıt), ayar açık (boş kayıt: 0 / 30; Stadyum 12 yıldızla bitmiş: 12 / 30; 36 yıldızla bitmiş: kart açık, Başla).
**Denenmedi:** gerçek telefon; İngilizce ekran; Pullar'da kilitli Fener serisinin görüntüsü; yarım Fener turu varken kilidin açılması.
**Kemal'den:** yayından önce `KILIT.fenerKilidi`'yi açma kararı (Sona kalanlar).

## Tek tip yazım "Düzada" ve imza satırı (10 Aralık 2026; öneri, `ajans/duzada-yazim`)

Kemal'in kararı (tescil yerine önceki kullanım kanıtı): her yerde aynı yazım **Düzada**; imza satırı yalnız Düzada adının geçtiği
marka, yasal ve mağaza metinlerinde. **Ekranda:** Ayarlar → Hakkında'da logonun altında küçük satır "Düzada, bir Kems Company
markasıdır." (İngilizcede "Düzada is a Kems Company brand."). Herkese açık gizlilik, koşullar ve KVKK sayfalarında her dilin sonunda
aynı satır. Mağaza açıklaması henüz yok (yazılınca sonuna eklenir). Taramada kapsam içinde yanlış yazım çıkmadı; dosya adlarındaki
küçük harf `duzada-…` değişmedi. Görüntü `docs/ekranlar/duzada-imza-hakkinda-390x844.png`. **Denendi:** `npm run build` temiz; tarayıcıda
390 × 844. **Denenmedi:** gerçek telefon. **Kemal'den:** yok.

## Fener'in 3. pulu ve büyük pulu, Fener 6 ve 7 krokisinde kaya rengi, üç karar (10 Aralık 2026; öneri, `ajans/fener-pullar-kroki`)

Kemal'in 10 Aralık cevapları.
- **Fener pulları tamam:** 3. pul ve büyük pul Kemal'in onayladığı yapay zekâ taslakları (Antigravity); 1. ve 2. pul gibi girdi (`public/pullar/`,
  zemini saydam webp, 250 × 300, büyük pul 264 × 320; `docs/lisanslar.md`). Pullar'da ve tur sonunda artık boş çerçeve yok.
- **Fener 6 ve 7 krokisi:** pist yeşil değil, krokinin kaya rengiyle çizildi (Kemal: "Kaya kalsın, kroki rengi düzeltilsin"). Oyun değişmedi.
  Eski krokiler `docs/galeri/eski/fener-6-7-yesil-pist/`.
- **Kararlar belgeye işlendi (7. bölüm):** Fener 6'nın yarı 4 m kalır (DENEME); Fener'in 30 yıldız kilidi şimdilik yok, çıkıştan önce gelir;
  dar aralıklardaki titreme ayrı işte (Sona kalanlar; 10 Aralık'ta geldi, yukarıda).

Görüntüler `docs/ekranlar/fener-pullar-kroki/` (galeride). **Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844): Fener tur
sonu (17 delik kayıttan, kayıtta 1. ve 2. pul; 18. delik oyunun deneme kancasıyla tek vuruşta; 3. pul ve büyük pul geldi), Pullar (Fener serisi
dördü de görselli); iki krokinin önce / sonrası. **Denenmedi:** gerçek telefonda; pulun açılış hareketi gözle izlenmedi; İngilizce ekran.
**Kemal'den:** yok.

## Sert zeminler eskisi gibi hızlı (10 Aralık 2026; öneri, `ajans/sert-zemin-eski`)

Kemal'in kararı (Onay bekleyenler, #65'in soruları): sert zeminler **"eskisi gibi kalsın"**; Fener'in toprak yokuşları (3, 8, 17) **böyle
kalsın**; iki toprak **ayrı kalsın**. **Oyunda:** beton, karo, taş, kaya yine 0,4 m/s² (#65 öncesi; DENEME): top bu zeminlerde aynı vuruşla
çimin ≈ 1,6 katı gider. Değişen delikler: **Stadyum 6 (basamak), 7, 8, 12, 13, 14, 15, 16; Fener 6, 7, 14, 15, 16, 18**. Çim, iki toprak,
kum, kuru ot, tahta (Fener 7'nin köprüsü) ve duvar boyunca kayma kuralı aynı; deliklerin biçimi ve görüntüsü değişmedi (bölüm görüntüleri
yenilenmedi). **Denendi:** `npm run build` temiz; par denetimi oyunun fizik koduyla bilgisayarda, 14 sert zeminli delikte (hepsi par içinde; Fener 16 tam par, 2 vuruş).
**Denenmedi:** gerçek telefonda; parmağın kusuruyla ortalama vuruş; dokunmatik botlar. **Kemal'den:** yok.

## Mühendislik taraması: Fener 7 ve 6 gerçek kıyıda, 7'nin kısa yolu tahta köprü, duvarda titreme ve havadaki nesneler (9 Aralık 2026; öneri, `ajans/muhendislik-taramasi`)

Kemal oynadı: nesneler havada, duvarlar titriyor, "su kenarı" deliklerinde su yok. 36 delik tarandı (tablo: `plan/muhendislik-taramasi-09-12.md`).
- **Fener 7 (kıyı kayalığı):** delik iç taraftaki bir düzlükteydi, "su" ince mor bir levhaydı. Artık gerçek kıyıda: pistin solu ve girinti sahnenin
  denizi, kara yanında kaya ve yar, kayanın suya değdiği yerde köpük. **Kısa yol tahta köprü** (Kemal): yer, açı, en aynı; yanları açık (düşen top
  suya, +1); zemini `tahta` (çim kadar yavaşlatır, tahta sesi). Kroki güncellendi, eskisi `galeri/eski/fener-7-kaya-dili/`.
- **Fener 6 (yarın kenarı):** kıyıdan ≈ 14 m içerideydi; artık pistin deniz yanında yar ve deniz (kroki gibi).
- **Duvarda titreme:** kavisli duvar boyunca kayan top her duvar parçasında yeniden sekiyordu (en çok Fener 16'nın merdiveni). Artık kayar;
  ölçülen titreme 506 → 138 atış (kalanlar dar aralıklar: geometri). Değerler DENEME (`ayarlar.ts` → `kayma…`).
- **Havadaki nesneler:** Fener'in yamaçtaki zeytin, maki ve kayaları eğimde yokuş aşağı yanından havadaydı (6 cm – 1 m); artık zemine oturur.
  Stadyum'da pistin yanındaki eşyanın hiçbiri havada değil; havada çıkanlar arka planda (KKM haritasından üretiliyor; düzeltilmedi).

Geçişli arazinin ızgarası kıyı sekilerinde 0,75 m (kıyı çizgisi pistin altına kaymasın; `zeminGecisi.ts` → `kiyiAralik`, DENEME). Bütün Fener
bölüm görüntüleri yeni zeminle yenilendi (`docs/bolumler/fener-*.jpg`). Delik ölçüsü, par, zemin değerleri, palet aynı. Görüntüler `docs/ekranlar/muhendislik-taramasi/` (pano: `karsilastirma-panosu.jpg`).
**Denendi:** `npm run build` temiz; 36 delikte fizik taraması önce ve sonra (ekransız); Fener'de havada nesne ölçümü önce ve sonra (tarayıcıda,
390 × 844); Fener 6 ve 7 görüntüleri. **Denenmedi:** gerçek telefon; kayma kuralından sonra par denetimi; Fener 6 ve 7'nin parmakla oynanması.
**Kemal'den:** PR'daki üç soru.
## Fener tam tur: yıldız ve pul kaydı; yeni zemin her açılışta (9 Aralık 2026; öneri, `ajans/fener-tam-tur`)

Kemal'in Onay bekleyenler cevapları (9 Aralık). Belge 3.4 "Fener tam tur".
- **Turlar → Fener kartı:** "Taslak tur · par DENEME" ve "18 deliğin hepsi taslak" kalktı. Yer adının altında turun pul sayısı ("0 / 3 pul"),
  sağ altta Stadyum'daki gibi "En iyi tur: 42 / 54 yıldız" (bitmemişse "En iyi tur: –", yarım tur varsa "Kaldığın yer: delik N").
- **Tur sonu:** "Taslak tur: pul ve yıldız kaydı yok" kalktı; yerine "Bu turda 18 / 18 delik oynandı." ve Stadyum'daki pul satırı ("Turun pulu ·
  Deniz Feneri ve Fener Burnu: 1. pul koleksiyona girdi."). Kart artık telefon ekranına sığıyor (tablo Stadyum'daki gibi sık, kurdeledeki uzun
  yer adı kesilmiyor). Turun bitişi, en iyi yıldızı ve pulu Stadyum'unkiyle aynı yerde saklanır; eski kayıtlar bozulmaz (kaldığı yerin kaydı aynı
  adla okunur).
- **Fener pulları:** 1. ve 2. pulun görseli Kemal'in 8 Aralık'ta onayladığı taslaklar; 3. pul ve büyük pul görselsiz, kazanılınca boş çerçeve
  (10 Aralık'tan beri görselli; yukarıda).
  Pullar'da Fener serisi artık açık (kart her zaman oynanabildiği için).
- **Yeni zemin normal oyunda:** geçişli zemin ve yumuşak rakım (kıyıdaki kum şeridi dahil) Fener'de her açılışta; `?zemin=gecis` adresi ve eski
  köşeli arazinin kodu silindi. Değerler DENEME.

Görüntüler `docs/ekranlar/fener-tam-tur/` (galeride). **Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844): Turlar (boş
kayıt ve tur bittikten sonra), Fener tur sonu (17 delik kayıttan, 18. delik oyunun deneme kancasıyla tek vuruşta; kayıtta `fener` bitti, 42 yıldız,
`fener-1`), 3. bitiş (3. pul ve büyük pul boş çerçeveyle), Pullar, Fener 6'nın açılışı; kare hızı Fener 1, 7, 16'da önce / sonra (aşağıda).
**Denenmedi:** gerçek telefonda (akıcılık dahil); seri tamamken bitiş ("Bu turun serisi tamam."; Stadyum'unkiyle aynı kod); İngilizce ekran;
botla 18 deliği baştan sona oynama. **Sona kalan:** KKM → Bölümler'deki Fener görüntüleri (`docs/bolumler/fener-*.jpg`) eski zeminle; yenilenmedi
(mühendislik işiyle çakışmasın diye; `npm run bolum-goruntuleri -- fener:1 …` ile yenilenir). `arazi.ts`'teki `yuzey` artık kullanılmıyor (dosyaya
bu işte dokunulmadı).
**Kare hızı** (bilgisayarda, ekran kartı yok, yazılımla çizim; telefon boyu, deliğin açılış kamerası, 8 sn, üç ölçümün ortası; sayılar telefonu
göstermez, yalnız farkı):

| Delik | Önce (kare / sn) | Sonra (kare / sn) |
|---|---|---|
| Fener 1 | 1,5 (1,5 · 1,4 · 1,5) | 1,3 (1,2 · 1,3 · 1,3) |
| Fener 7 | 3,6 (4,2 · 3,4 · 3,6) | 3,4 (3,4 · 3,5 · 3,4) |
| Fener 16 | 0,8 (0,9 · 0,8 · 0,8) | 0,7 (0,8 · 0,7 · 0,7) |

Sonra yaklaşık %5–15 yavaş. Arazinin üçgeni ≈ 2 kat (#67'de ölçüldü: genel görünüş ≈ 131 bin → ≈ 246 bin, 7. delik ≈ 98 bin → ≈ 212 bin).
Telefonda yavaşlarsa ilk ayar ızgara aralığı (1,5 m → 2 m, `zeminGecisi.ts` → `aralik`, DENEME).
**Kemal'den:** Fener'in 30 yıldız kilidi şimdi mi gelsin (belge 7. bölüm).

## Vuruş göstergesi kalıcı, alt menü flamaları, Fener'de "TASLAK TUR" kalktı (9 Aralık 2026; öneri, `ajans/flama-ve-gosterge`)

- **Vuruş göstergesi** (Kemal: "seçenek 1 kalıcı olsun"): kalın, güçle dolan ok (yeşil → sarı → kiremit, arkada en çok güçteki boy soluk) ve topun
  yanında "yaklaşık X m" artık adres eki olmadan her delikte. Seçenek 2, 3 ve eski ince ok koddan silindi; `?gosterge=` eki yok. **Fener turunda da
  aynı gösterge** (eski ince ok kalktı). Renk körlüğü modunda okun renkleri o modun paletinden: açık mavi → sarı → turuncu. "yaklaşık X m" yazısı
  topun okun tersi tarafında durur (ok aşağı bakınca üstüne binmesin). Renkler ve ölçüler DENEME (`src/oyun/VurusGostergesi.tsx`).
- **Ana ekran alt menü flamaları:** yazı flamanın geniş gövdesinin (sivri uç hariç) yatay ve dikey ortasında; uzun yazı (ör. İngilizce "Settings")
  sığmazsa dört flamanın yazısı birlikte küçülür. Çerçevenin içteki krem ve yeşil çizgisi flamaların üstünden geçer; çizgi dokunmayı engellemez.
- **Fener turu:** üstteki "TASLAK TUR · ölçü, par, zorluk DENEME" yazısı kalktı (yazı ve metni silindi).

Görüntüler `docs/ekranlar/flama-ve-gosterge/` (karşılaştırmalar: `gosterge-karsilastirma.jpg`, `alt-menu-karsilastirma.jpg`, `cizgi-once.jpg` /
`cizgi-sonra.jpg`). **Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844, 360 × 640) ana ekran TR ve EN; Stadyum 1 ve Fener 1'de
aynı nişanla gösterge, renk körlüğü modu açık ve kapalı. **Denenmedi:** gerçek telefonda; Kemal'in telefonundaki çizgi-flama çakışması bu boylarda
çıkmadı (flamalar çizgiye değmiyor), sıra yalnız alt menüyü elle aşağı itip denendi; Fener'in öbür deliklerinde (11, 15, 16 kule kamerası) gösterge.
**Kemal'e not:** Turlar'daki Fener kartında "Taslak tur · par DENEME", "18 deliğin hepsi taslak" ve tur sonundaki "Taslak tur: pul ve yıldız kaydı yok"
yazıları duruyor (bu işin kapsamında değildi); kalksın mı?

## Tek zemin tablosu: buz gibi kayan yerler düzeldi (9 Aralık 2026; öneri, `ajans/surtunme-tablosu`)

Kemal (oynadıktan sonra): "bazı delikler sanki buz üstünde". Her delikte her zeminin yavaşlaması fizikle ölçüldü; kaygan olanlar sert
zeminlerdi (beton, karo, kaya, taş 0,4 m/s²; çim 0,65): top aynı vuruşla çimin 1,6 katı gidiyordu. Kaygan bulunanlar: **Stadyum 6
(basamak), 7, 8, 12, 13, 14, 15, 16; Fener 6, 7, 14, 15, 16, 18**. **Oyunda:** bütün zeminler tek tabloda (`src/oyun/zeminler.ts`), iki
turun delikleri yalnız oradan okur; sert zeminler çim kadar (0,65; DENEME). Çim, toprak, kum, kuru ot aynı; delikler değişmedi.
Tablo, önce / sonra, topun izi: `plan/surtunme-olcumu-09-12.md`; görüntüler `docs/galeri/surtunme/`. **Denendi:** `npm run build`
temiz; ölçüm ve par denetimi oyunun fizik koduyla bilgisayarda (36 deliğin hepsi önce ve sonra par içinde). **Denenmedi:** gerçek
telefonda; parmağın kusuruyla ortalama vuruş; dokunmatik botlar. **Kemal'den:** sert zeminin hızı; karo (9 Aralık'ta "böyle kalsın"
denmişti); Fener'in %10'luk toprak yokuşlarında top dengede (3, 8, 17); iki toprak mı tek toprak mı (belge 7. bölüm).
**Sona kalan:** Fener 16'da merdivenden iniş biraz uzadı (ortanca 8,9 → 10,3 sn); 8 ve 17'de gücü yetmeyen top yokuşta kalıyor (soru).

## Kamera ve görüş: topa dönüş, "Topa dön", engelin arkasındaki top (9 Aralık 2026; öneri, `ajans/kamera-ve-gorus`)

Kemal telefonda oynadı (9 Aralık): "top tepelerin ve binaların arkasında kalınca görünmüyor", "kamera topu ortalamıyor". Belge 2. bölüm sonu.
- **Top durunca kamera kendiliğinden topa döner** (yumuşak). Stadyum: kamera topu zaten izliyordu; oyuncu çok uzaklaştırdıysa ya da yere
  yatırdıysa yakınlık ve eğim geri gelir. Fener: kamera topa gelir, uzaklığı ve yerden açısı sınıra getirilir; top bir tepenin ya da
  binanın arkasındaysa kamera biraz yükselir. Oyuncu kamerayı eliyle oynatınca dönüş bırakılır.
- **"Topa dön" düğmesi** her an: Stadyum'da "Deliğe bak"ın solunda, Fener'de alt şeritte (vizör simgeli yuvarlak düğme; yazısı ekran okuyucu için).
- **Engelin arkasındaki top:** Fener'de de arazi, duvarlar, fener, kaya ve bitkiler topun çevresinde şeffaflaşır (Stadyum'daki gibi); iki turda
  da topun silüeti (beyaz daire, lacivert dış hat) engelin önünde çizilir.
Değerler DENEME (`ayarlar.ts` → `GORUS`). Delik, fizik, renk paleti değişmedi. Görüntüler `docs/ekranlar/kamera-gorus/` (galeride).
**Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844): Stadyum 1 ve Fener 1 başta, ortada, deliğe yakın; Fener 2'de
duvarın arkası (önce / sonra); Stadyum 7'de tribünün arkası; Fener'in 18 deliğinde birer iki vuruşla hızlı tarama; "Topa dön" Fener turunda.
**Denenmedi:** gerçek telefonda (akıcılık, parmakla); Stadyum'un 18 deliği tek tek taranmadı (1 ve 7'ye bakıldı); oyun botları baştan sona koşmadı.
**Kemal'den:** dönüşün hızı ve kameranın topa uzaklığı uygun mu (DENEME).

## Vuruş göstergesi: üç seçenek (9 Aralık 2026; deneme, `ajans/vurus-gostergesi`; Kemal seçenek 1'i seçti, yukarıda)

Kemal (9 Aralık): ince kırmızı çizgi beğenilmedi, topun ne kadar gideceği anlaşılmıyor. **Yalnız adresle**, oyun adres eki olmadan eskisi gibi:
`?gosterge=1` kalın ok, güç arttıkça dolup yeşil → sarı → kiremit; `?gosterge=2` zeminde topun duracağı yer (halka) ve kısa kesik yön izi;
`?gosterge=3` topun yanında dikey güç çubuğu ve kalın kısa yön oku. Üçünde de topun altında "yaklaşık 2,7 m" (topun duracağı yere uzaklık;
oyunun fiziğiyle, kolay moddaki gibi hesaplanır). Değerler ve yeşil, sarı tonları DENEME (`src/oyun/VurusGostergesi.tsx`). Belge 2. bölüm sonu.
Görüntüler `docs/ekranlar/vurus-gostergesi/` (karşılaştırma: `karsilastirma.jpg`). **Denendi:** `npm run build` temiz; bilgisayarda telefon
boyunda Stadyum 1'de aynı nişanla dört görüntü. **Denenmedi:** gerçek telefonda; Fener turunda (orada gösterge yok, ince ok kalıyor); renk körlüğü
modunda (göstergenin renkleri o modda değişmiyor). **Kemal'den:** hangi seçenek (ya da karışımı) varsayılan olsun.

## Oyun sesleri: efektler ve yuvarlanma (9 Aralık 2026; öneri, `ajans/oyun-sesleri`)

Kemal'in 9 Aralık kararları (aday listesinden sonra). Belge 5.1.2.
- **Delikte müzik yok;** ortam sesi ve efektler.
- **Yuvarlanma sesi:** top yuvarlanırken zemine göre ses (taş sert ve parlak, çim boğuk ve kısık, kum hışırtılı; tahta hâli hazır, oyunda
  tahta zemin yok). Hızlı top daha yüksek ve tiz, yavaşlayınca söner. Kemal'in seçtiği Freesound kaydı indirilemedi (giriş istiyor);
  yerine OpenGameArt'tan CC0 bir yuvarlanma kaydı (qubodup) kullanıldı.
- **Efektler:** vuruş, deliğe düşme, kenara çarpma (hıza göre), suya düşme (14'teki birikinti, Fener'de deniz), par altı başarı ezgisi, tur sonu ezgisi.
  OpenGameArt ve Freesound (önizleme kaydı), hepsi CC0 (`docs/lisanslar.md`; Hakkında → Lisanslar ve emeği geçenler).
- **Vuruş ve deliğe düşme** (Kemal'in PR'a cevabı): Freesound'un herkese açık önizleme kayıtlarından (CC0; lmbubec, Scottrex05).
- **Menü tık:** kodla üretilen yumuşak "tahta blok" tıkı (dosya yok; DENEME), menü düğmelerinde; efekt ayarına uyar.
- Ayarlar'daki Müzik anahtarı ve Fener taslak turundaki sesler kalır (Kemal).
- **Vuruş sınırı 10** Kemal onayladı (DENEME işareti kalktı).
**Denendi:** `npm run build` temiz; ses dosyalarının süre ve seviyesi ölçüldü. **Denenmedi:** hiçbir ses kulakla dinlenmedi; telefonda
denenmedi; yuvarlanma sesinin hıza ve zemine göre değişimi ve kodla üretilen menü tıkı yalnız kodda. **Kemal'den:** telefonda dinleyip beğenmediğini söylemek.

## Zemin geçiş denemesi Fener'e taşındı (9 Aralık 2026; öneri, `ajans/zemin-fener`; 16 Aralık görünüm kararı için)

Kemal: "Stadyum zeminleri zaten OKEYDİ, onlara dokunma. Yenilenmesi gereken DOĞA zeminleri: Fener tarafı." Önceki denemenin (#63) Stadyum'daki
etkisi kaldırıldı: Stadyum adresli de adressiz de bugünkü gibi. **Yalnız adresle, doğrudan bir Fener deliği:**
`https://hkemal94.github.io/minigolf/?fenerOnizleme=1&oyna=7&zemin=gecis` (oyna 1–18; alttaki düğmelerle öbür deliklere geçilir, deneme sürer).
Kuru ot, toprak, maki, kaya, kıyı şeridi ve su kenarı keskin üçgenlerle değil, titrek yumuşak geçişle ayrılır; çok saydam lekeler, ince doku;
yar ve sırtlar köşesiz (yumuşak rakım). Renkler aynı. Belge 3.4 sonu; görüntüler `docs/galeri/fener-zemin-gecis/`. **Yalnız görüntü:** pist ve fizik
aynı (Fener'de arazi fiziğe girmez). **Denendi:** `npm run build` temiz; telefon boyunda (390 × 844) bilgisayarda görüntüler; Stadyum 6 adresli ve
adressiz görüntü birebir aynı. **Denenmedi:** gerçek telefonda akıcılık (arazinin üçgeni yaklaşık iki katı); oyun botları koşturulmadı.
**Kemal'den (16 Aralık):** Fener'in doğa zemini böyle mi olsun; kıyıdaki dar çakıl-kum şeridi kalsın mı. **Sona kalan:** Fener turu ana ekrandan
açılınca deneme görünmez (yalnız adres); beğenilirse kalıcı yapılır.

## Ayarlar ve erişilebilirlik: duraklat, renk körlüğü, vuruş sınırı (9 Aralık 2026; öneri, `ajans/ayarlar-ve-erisilebilirlik`)

Kemal'in 9 Aralık kararları (Onay bekleyenler, 29 soru; "hepsi şimdi"). Belge 5.8, 2. bölüm, 7. bölüm.
- **Duraklat ekranı:** deliğin sol üstündeki düğme duraklatı açar (Devam, Deliği baştan, Ayarlar, Turdan çık; çıkış sorar). Telefonun
  geri tuşu delikte duraklatı açar; duraklatta geri önce alt sayfayı, sonra duraklatı kapatır.
- **Renk körlüğü modu:** Ayarlar → Görünüm; açıkken kiremit yerine turuncu (bordür, bayrak, nişan oku, küçük plan, menüler), "dışarı"
  işareti mavi ve çarpı, uyarı kutusu mavi.
- **Vuruş sınırı:** 10 (Kemal onayladı, 9 Aralık); sınıra gelince delik cezasız biter (skor = sınır), skor kartında "SINIR" işareti.
- **Küçük ayarlar:** ses ilk açılışta orta (50), ortam %20 (DENEME); kolay modda nişan oku sekmeyi noktalarla gösterir; tribünde tam güçte top
  koltukların üstünden aşar (eşik DENEME).
- **Yalnız belgede:** delik ağzındaki sekme düzeltmesi yalnız yeni turlarda (Stadyum ve Fener'e dokunulmadı); toprak hızı, testere zorluk,
  İngilizce adlar, hukukçu, veri sorumlusu (DK Lite'ınkiyle aynı) ve Fener / Stadyum'un açık soruları kapandı.
Görüntüler `docs/ekranlar/ayar-*.png` (galeride "Oynanabilir prototip"). **Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda
(390 × 844) duraklat, ayarlar, çıkış sorusu, geri tuşu sırası, renk körlüğü açık ve kapalı, kolay moddaki sekme noktaları, vuruş sınırı anı
ve skor kartı açılıp bakıldı; koltuk aşma fizikle ölçüldü (tam güçte her yöne 180 vuruştan 7'de 77'si, 8'de 79'u aşıyor; %90 güçte hiçbiri).
**Denenmedi:** gerçek telefonda; renk körlüğü modunun renk körü bir oyuncuyla denenmesi; oyun botları (`scripts/oyna-bot.mjs`,
`delik-bot.mjs`) baştan sona koşturulmadı. **Kemal'den:** ~~vuruş sınırının değeri~~ (10, onaylandı); renk körlüğü paletinin uygunluğu.
**Sona kalan:** Fener taslak turunda duraklat yok (ayrı küçük iş; ~~vuruş sınırı~~ geldi, 25 Aralık); ~~seslerin CC0 aday listesi (ajans)~~ (geldi, yukarıda); veri sorumlusu ve emeği
geçenler DK Lite'ın cevabını bekliyor; KKM'deki oyun bağlantısının düzeltilmesi (KKM işi); yeni turlarda delik ağzı sekmesi.


- 9 Aralık: renk paleti kararı (Kemal): **palet 1, sıcak Ege** kalıcı (`ajans/palet-sicak-ege`). Eski renkler `?palet=0`.
## Görünüm denemesi (9 Aralık 2026; öneri, `ajans/gorunum-denemesi`; karar Kemal'in)

Kemal'in endişeleri: köşeli ve pikselli görünüş, Fener'de yerin altı, kaygan toprak, renkler. **Yalnız adresle:** `?gorunum=yeni` (pürüzsüz
arazi, kaya, maki; Fener'de pistlerin çevresinde ince arazi; yumuşak gölge; net doku) ve `?palet=1|2|3` (sahnenin üç renk seçeneği). Adres
yoksa oyun aynı. **Normal oyunda da:** Fener'de kamera yerin altına inmez; Fener'in toprağı daha az kaygan (DENEME). Belge 3.4 sonu
"Görünüm denemesi"; görüntüler `docs/galeri/gorunum-denemesi/`. **Denendi:** `npm run build` temiz; telefon boyunda (390 × 844) görüntüler,
üçgen ve çizim sayısı ölçüldü (Fener'de ≈ %50–65 fazla üçgen). **Denenmedi:** gerçek telefonda akıcılık; toprağın yeni hızıyla Fener delikleri
oynanmadı. **Kemal'den:** yeni görünüm olsun mu; hangi palet.
## Merkez turu · çınar meydanın ortasında (9 Aralık 2026; öneri, `ajans/merkez-cinar`)

Kemal (9 Aralık): "meydanın ortasına çınar, KKM haritasındaki gibi". Önizlemede (`?merkezOnizleme=1`) çınar KKM'deki yerinde, meydanın ortasında
(etiketi "çınar"); çeşme meydanın içinde, çınarın ≈ 13 m güneybatısında (etiketi "çeşme · öneri"). Plan ve krokiler buna göre: 1 çeşmenin önünden
başlar, 2 çeşmenin çevresinde, 3 ve final 18 çınarın dibinde. Belge 3.5; 7. bölümdeki çınar sorusu kapandı. Eski görüntüler ve krokiler
`docs/galeri/eski/merkez-cinar-oncesi/`. **Denendi:** `npm run build` temiz; dört görünüş telefon boyunda (390 × 844) yeniden çekildi.
**Denenmedi:** gerçek telefonda. **Kemal'den:** çeşmenin yeri (öneri).

## Merkez turu · Adım 0: meydanın 3B önizlemesi (9 Aralık 2026; öneri, `ajans/merkez-onizleme`)

Gizli sayfa `?merkezOnizleme=1`: KKM tek haritasından meydan, yollar, 250 yapı (KKM'nin modelleriyle) ve ağaçlar; çeşme ve çınar (yerleri öneri,
etiketli); ilkbahar sabahı ışığı, uzakta hafif pus; pazarsız gün. Uzak manzara planın önerisi gibi (karakol ve cami görünür; kodda tek yerde,
DENEME). **Delik yok, top yok, ana ekranda tur kartı yok.** Belge 3.5 "Adım 0"; görüntüler `docs/galeri/merkez-onizleme/`.
**Denendi:** `npm run build` temiz; bilgisayarda telefon boyunda (390 × 844) dört görünüş açılıp bakıldı. **Denenmedi:** gerçek telefonda akıcılık
(sahnede ≈ 0,9 milyon üçgen ve ≈ 450 çizim, gölge geçişi hariç; bilgisayarda ölçüldü), parmakla döndürme. **Kemal'den:** uzak manzara sorusu (belge 7). Çeşme ve çınarın yeri
sorusu 9 Aralık'ta kapandı (yukarıda).
**Sıradaki:** nefes delikleri 5, 9, 13, 16 (Adım 1).

## Merkez turu · plan ve kroki (9 Aralık 2026; öneri, `ajans/merkez-plani`)

Kemal (8 Aralık soru turu): tur sırası **Merkez → Çiftlik → Liman**; **Merkez ilkbahar sabahı**, **pazarsız gün** (pazar tezgâhı yok); uzakta
karakol, Dondurmacı Kızlar, cami, Çiftlik'in hayvanları görünebilir (künyeye göre görünenler). **Oyunda değişen yok**, yalnız plan ve kroki:
`docs/plan/merkez-turu-plani.md` (18 deliğin yeri, zemini, engeli, zorluk dalgası, hareketli sırası 14 → 17 → 18; KKM modelleriyle eşleşme, modeli
olmayanlar "model yok"), krokiler `docs/galeri/merkez-plan/` (genel harita ve 18 delik, Fener krokilerinin dilinde; galeride "Merkez turu"), belge
3.5. Ölçü, zorluk, par DENEME (toplam 54); ad yok. Meydan, yollar ve yapıların yeri KKM tek haritasından; çeşmenin ve çınarın yeri öneri.
**Denendi:** `npm run build` temiz; krokiler tarayıcıda resme çevrilip bakıldı. **Denenmedi:** oyunda hiçbir şey (delik yok); uzak yapıların
Merkez'den görünüp görünmediği (arazi okunmadı). **Kemal'den:** üç soru (belge 7, "Merkez turu planından"): uzak manzara, finalin hareketlisi,
8. delikte pazar binasının yanı.
**Sıradaki:** Merkez delikleri, önce **Adım 0: meydanın 3B önizlemesi** (gizli sayfa, KKM haritasından meydan, yollar, yakın yapılar ve 18 deliğin
yerleşimi; Fener Adım 0'ın eşi), sonra nefes delikleri 5, 9, 13, 16.
## Ödüllü reklamın karşılığı: "Hepsi" (9 Aralık 2026, ikinci; öneri, `ajans/kemal-9-aralik-kararlar`)

Kemal (Onay bekleyenler'den): ödüllü reklam minigolfte üç şey verir: delikte ikinci şans, cezasız geri al, pul ilerlemesini ikiye
katlama. Hangisinin nerede çıkacağı ve sayılar DENEME / [Kemal] (belge 6.3). 7. bölümdeki soru kapandı. **Ekranda değişen yok**, yalnız
belge; telefon uygulaması adımında (aşağıda "Sonra") koda girer.

## Para modeli kararı belgede (9 Aralık 2026; öneri, `ajans/reklam-karari`)

Kemal (8 Aralık soru turu; 9 Aralık'ta ödüllü reklam araştırmasını onayladı): üç oyunda da **ücretsiz + yalnız isteğe bağlı ödüllü
reklam**; "birkaç delikte bir seyrek reklam" ve reklamsız paket kalktı (belge 6.3, eski karar üstü çizili); reklam ağı AdMob; hedef
yaş 13 ve üstü; web'de ödül reklamsız. **Ekranda değişen yok**, yalnız belge. Açık soru: ödüllü reklamın minigolfteki karşılığı (7).

## Bölümler: KKM için delik listesi ve görüntüler (9 Aralık 2026; öneri, `ajans/bolumler`)

Kemal (9 Aralık): KKM'deki Minigolf sayfasında kalıcı "Bölümler" kısmı; her delik bir kart (kroki, oyundan görüntü, yer adı, par, zorluk).
KKM tarafı ayrı PR; bu depoda yalnız veri. **Oyunda değişen yok.** Yeni: `docs/bolumler.json` (iki tur, 36 delik; biçim KKM'yle sabit), her deliğin
oyundan başlangıç görüntüsü `docs/bolumler/stadyum-NN.jpg` ve `fener-NN.jpg` (telefon boyu 390 × 844), görüntüleri ve listeyi tek komutla yenileyen
`npm run bolum-goruntuleri` (`araclar/bolum-goruntuleri.mjs`; oyunun deneme sunucusunu kendisi açar, par ve zorluğu oyunun kodundan okur). Fener'in
krokisi olmayan altı deliğine (1, 6, 8, 14, 16, 18) oyundaki taslağın ölçülerinden kuşbakışı kroki (`docs/galeri/fener-plan/`, galeride). Kural
(CLAUDE.md): delik eklenince ya da değişince aynı PR'da liste ve görüntüler yenilenir. Fener'in par ve zorluğu DENEME (`deneme: true`); 18'in
"en zor"u listede "zor" yazar (biçimde üç değer var). **Denendi:** betik 36 görüntünün hepsini aldı; `npm run build` temiz. **Denenmedi:** KKM'deki
kart (KKM PR'ı ayrı); gerçek telefon.

## Destek e-postası kurumsal adrese geçti (10 Aralık 2026; öneri, `ajans/destek-eposta-kurumsal`)

Kemal'in kararı: Kems Company'nin kurumsal postası açıldı. **Ekranda:** Ayarlar → Hakkında → Destek e-postası satırında artık
**contact@kems.company** (dokununca telefonun e-posta uygulaması açılır). Gizlilik, kullanım koşulları ve KVKK metinlerinde (oyunda ve herkese
açık sayfalarda, Türkçe ve İngilizce) aynı adres; Kemal'in kişisel adresi oyunda ve belgelerde kalmadı. Veri sorumlusu yine `[Kemal: …]`.
Görüntü `docs/ekranlar/destek-eposta-kurumsal-hakkinda-390x844.png`. **Denendi:** `npm run build` temiz; tarayıcıda 390 × 844. **Denenmedi:**
gerçek telefon; adrese gerçekten posta gönderme. **Kemal'den:** yok.

## Destek e-postası (8 Aralık 2026; öneri, `ajans/destek-eposta`)

Kemal (8 Aralık soru turu): "Şimdilik benim şahsi mailimi kullan". **Ekranda:** Ayarlar → Hakkında → Destek e-postası satırında Kemal'in
kişisel adresi; dokununca telefonun e-posta uygulaması açılır. Gizlilik, kullanım koşulları ve KVKK metinlerinde (oyunda ve herkese açık
sayfalarda, Türkçe ve İngilizce) aynı adres. Veri sorumlusu yine `[Kemal: …]`; derleme denetimi destek adresinden başka e-postaya izin vermez.
10 Aralık'ta kurumsal adrese geçti (bir üstteki bölüm); eski görüntü kişisel adresi gösterdiği için silindi.

## Fener turu · adım 9: 17 oynanabilir taslak; 18 deliğin hepsi (9 Aralık 2026; öneri, `ajans/fener-17`)

Kems'in işi: Fener'in son kalan deliği (17). **Ekranda:** `?fenerOnizleme=1` altında yeni düğme "Oyna: 17"; Turlar → Fener taslak turu artık
18 deliğin hepsi (18 kutu dolu, "Yakında" yerine "18 deliğin hepsi taslak"); tur sonundaki not da "Bu turun 18 deliğinin hepsi taslak" der (iki yazı
yeni, İngilizcesi de). 17: Sahil Yolu'nun doğusunda patikanın üstünde dar toprak sırt, tepeye doğru yokuş yukarı (%10); iki yanı kenarsız (düşen top
dışarı), ortası en dar; yokuşun solunda kısa kuru ot şeridi; güç yetmezse top geri yuvarlanır; delik üstteki düzlükte. Tek bayrak, deliğin içinde.
Ölçü, eğim, par DENEME; ad yok (belge 3.4 "Adım 9"). Arazide sırt biçimi olmadığı için sırt, düzlenmiş arazinin 0,45 m üstünde toprak bir yatak.
Taslak turun par toplamı 56 (DENEME). **Denendi:** `npm run build` temiz; oyunun fiziğiyle 9000 ilk vuruş (10'u girer, 5919'u dışarı; düz vuruşta
güç %70–80 sırtın üstüne çıkar); üst düzlükte duran toplardan seçilen 21 yerin hepsinden ikinci vuruşta giren yol var; tarayıcıda 390 × 844 bot fareyle
iki vuruşta bitirdi; Turlar'daki kart 18 dolu kutu ve "18 deliğin hepsi taslak" gösterdi. Görüntüler `docs/galeri/fener-oyna/` 41–43. **Denenmedi:**
gerçek telefon; tur sonundaki yeni yazı; 18 deliği tek turda baştan sona oynamak. **Kemal'den:** 17'de sırtın eni (7. bölüm); par'ı.
**Sıradaki:** Fener'in taslak delikleri tamam; turun asıl açılışı (adım 5: `TURLAR`'da açılış, 30 yıldız kilidi) ve 7. bölümdeki Fener soruları Kemal'in.

## Fener turu · adım 8: 15 oynanabilir taslak (9 Aralık 2026; öneri, `ajans/fener-15`)

Kems'in işi: Fener'in kalan deliklerinden sıradaki (15). **Ekranda:** `?fenerOnizleme=1` altında yeni düğme "Oyna: 15"; Turlar → Fener taslak
turu artık 17 delik (1–16, 18), "Yakında: 17". 15: fenerin tepesindeki camlı odada halka taş pist, lambanın altındaki göbeğin çevresinde; dış kenarı
camlı duvar; kısa yolu kiremit kenar kapatır, top halkayı uzun yoldan dolanır; göbekten çıkan kol halkanın üst yarısını süpürür, fenerin ışığıyla
birlikte ileri gider, sonra geri döner (8 sn'de bir; turun ilk hareketlisi). Oynarken odanın kameraya bakan yarısı kesitle açılır, kamera topla
lambanın çevresinde döner. Yeni ipucu yazısı: "Kol geçince vur; topa dokun, geri çek, bırak" (İngilizcesi de). Tek bayrak, deliğin içinde. Ölçü,
par, kolun dönüşü DENEME; ad yok (belge 3.4 "Adım 8"). Modelde lambanın kaidesi olmadığı için kaide çizilmedi; lambanın altında kolun alçak göbeği
var. **Denendi:** `npm run build` temiz; oyunun fiziğiyle 144 000 ilk vuruş (16 an; 8'i girer, dışarı yok; kol geçişleri vuruş anına göre %11–39'a
iner; sıkışma yok); duran toplardan seçilen 40 yerin 21'inden ikinci vuruşta giren yol var (kolu geçmiş her yerden); tarayıcıda 390 × 844 bot fareyle
iki vuruşta bitirdi; Turlar'daki kart 17 dolu kutu gösterdi; 16'nın kesiti değişmedi. Görüntüler `docs/galeri/fener-oyna/` 38–40. **Denenmedi:**
gerçek telefon; kolu elle zamanlamak. **Kemal'den:** 15'te kolun hızı (7. bölüm, planın sorusu 1; taslak önerilen (a) ile); par'ı.
**Sıradaki:** 17. ~~17~~ 9 Aralık'ta yapıldı (yukarıda).

## Fener turu · adım 7: 11 oynanabilir taslak (9 Aralık 2026; öneri, `ajans/fener-11`)

Kems'in işi: Fener'in kalan deliklerinden sıradaki (11). **Ekranda:** `?fenerOnizleme=1` altında yeni düğme "Oyna: 11"; Turlar → Fener taslak
turu artık 16 delik (1–14, 16, 18), "Yakında: 15 · 17". 11: toprak pist kulenin dibini kuzeydoğu yanda dolanır (kapının önünden bekçi evinin
duvarına kadar); iç kenarı kulenin sekizgen taş kaidesi (top yüzlerinden seker), dış kenarı kiremit kenar; pist dışa doğru hafif eğik (%4), top
kuleden uzaklaşmak ister; delik kulenin ardında, kaideye yakın, başlangıçtan görünmez. Kamera top kuleyi dolanırken onunla döner. Tek bayrak,
deliğin içinde. Ölçü, eğim, par DENEME; ad yok (belge 3.4 "Adım 7"). Krokideki kavisli duvar modelde sekizgen kaide olduğu için kaidenin kendisi
kullanıldı. **Denendi:** `npm run build` temiz; oyunun fiziğiyle 9000 ilk vuruş (28'i girer, 8'i dışarı; duran toplardan seçilen 61 yerin hepsinden
ikinci vuruşta giren yol var); tarayıcıda 390 × 844 bot fareyle iki vuruşta bitirdi; Turlar'daki kart 16 dolu kutu gösterdi. Görüntüler
`docs/galeri/fener-oyna/` 35–37. **Denenmedi:** gerçek telefon; eğimin elde hissi. **Kemal'den:** 11'in yan eğimi (7. bölüm); par'ı.
**Sıradaki:** 15, 17. ~~15~~ 9 Aralık'ta yapıldı (yukarıda).

## Fener turu · adım 6: 13 oynanabilir taslak (8 Aralık 2026 gece; öneri, `ajans/fener-13`)

Kems'in işi: Fener'in kalan deliklerinden sıradaki (13). **Ekranda:** `?fenerOnizleme=1` altında yeni düğme "Oyna: 13"; Turlar → Fener taslak
turu artık 15 delik (1–10, 12–14, 16, 18), "Yakında: 11 · 15 · 17". 13: avlunun doğusunda, yola bakan açık düzlükte toprak pist; kuzeye uzanır,
üstte hafif sola kıvrılır; yola bakan yanı kenarsız (çıkan top dışarı), sol yanında kiremit kenar; pistin içinde iki çalı topu açık yana sıkıştırır;
delik açık kenara yakın. Tek bayrak, deliğin içinde. Ölçü, par DENEME; ad yok (belge 3.4 "Adım 6"). Krokideki "duvarın ucu" modelde pistin yanına
düşmediği için eklenmedi. **Denendi:** `npm run build` temiz; oyunun fiziğiyle 9000 ilk vuruş (tek vuruşta giren yok; kıvrıma bırakılan her
yerden ikinci vuruşta giren yol var); tarayıcıda 390 × 844 bot fareyle iki vuruşta bitirdi; Turlar'daki kart 15 dolu kutu gösterdi. Görüntüler
`docs/galeri/fener-oyna/` 32–34. **Denenmedi:** gerçek telefon. **Kemal'den:** 13'te kıvrımın dış yanı açık mı kalsın (7. bölüm); par'ı.
**Sıradaki:** 11, 15, 17. ~~11~~ 9 Aralık'ta yapıldı (yukarıda).

## Fener turu · adım 5: 7 ve 10 oynanabilir taslak (8 Aralık 2026 gece; öneri, `ajans/fener-7-10`)

Kems'in işi: Fener'in kalan deliklerinden sıradaki ikisi. **Ekranda:** `?fenerOnizleme=1` altında yeni düğmeler "Oyna: 7", "Oyna: 10";
Turlar → Fener taslak turu artık 14 delik (1–10, 12, 14, 16, 18), "Yakında: 11 · 13 · 15 · 17". 7: kıyı kayalığının sekisinde kaya pist;
kıyı boyunca kol, kolun ucunda sekiye dönen bant (uzun yol) ya da girintinin ağzındaki dar kaya dili (kısa yol); su yanları kenarsız, düşen top
dışarı. 10: avlunun batı duvarının dışında geniş toprak pist; iki kaya arasında dar kapı, yanda kuru ota çıkan yan geçit, üstte sağa kıvrım.
Her yeşilde tek bayrak, deliğin içinde. Ölçü, par DENEME; ad yok (belge 3.4 "Adım 5"). 7'nin biçimi açık soru; taslak planın önerdiği (a).
**Denendi:** `npm run build` temiz; oyunun fiziğiyle 9000'er ilk vuruş (7'de tek vuruşta giren yok, 10'da 26); tarayıcıda 390 × 844 bot
ikisini fareyle baştan sona oynadı (7 iki vuruş, 10 bir vuruş); Turlar'daki kart 14 dolu kutu gösterdi. Görüntüler `docs/galeri/fener-oyna/` 28–31.
**Denenmedi:** gerçek telefon; 7'nin kısa yolu tarayıcıda (yalnız hesapla). **Kemal'den:** 7'nin biçimi (7. bölümdeki soru); iki deliğin par'ı.
**Sıradaki:** 13, sonra 11, 15, 17. ~~13~~ 8 Aralık gecesi yapıldı (yukarıda).

## Fener turu · adım 4: 2, 3, 4 oynanabilir taslak (8 Aralık 2026 gece; öneri, `ajans/fener-2-3-4`)

Kemal (8 Aralık soru turu): "Minigolf: 3. tur planıyla paralel"; Fener'in kalan delikleri ilerler (3. turun yeri ayrı iş, Kemal Onay
bekleyenler'de seçecek). **Ekranda:** `?fenerOnizleme=1` altında yeni düğmeler "Oyna: 2", "Oyna: 3", "Oyna: 4"; Turlar → Fener taslak turu
artık 12 delik (1–6, 8, 9, 12, 14, 16, 18). 2: avlunun duvarının ucundan dolanan L pist (duvarın ucu köşede pistin içine taşar). 3: avludan
yamaca iniş, kıvrımda maki. 4: yamaçta iki iniş, iki zeytin gövdesi, kuru ot şeridi. Her yeşilde tek bayrak, deliğin içinde. Ölçü, eğim, par
DENEME; ad yok. 2'nin ikinci kolu modeldeki kayalar yüzünden krokideki 6 m yerine 3,5 m (belge 3.4 "Adım 4").
**Denendi:** `npm run build` temiz; oyunun fiziğiyle 9000'er ilk vuruş (2'de tek vuruşta giren yok, 3'te 34, 4'te 29); tarayıcıda 390 × 844 bot
üçünü fareyle baştan sona oynadı (2 iki vuruş, 3 ve 4 bir vuruş); ana ekrandan Fener turu 1'den sonra 2'yi açtı. Görüntüler `docs/galeri/fener-oyna/`
22–27. **Denenmedi:** gerçek telefon. **Kemal'den:** üç deliğin biçimi ve par'ı; 2'nin kısalan ikinci kolu.
**Sıradaki:** planın sırasıyla 10 ve 13, sonra 7, 11, 15, 17. ~~7 ve 10~~ 8 Aralık gecesi yapıldı (yukarıda).
## Modeller küçüldü, görünüş aynı (8 Aralık 2026; öneri, `ajans/model-kucultme`)

Kemal (8 Aralık; onayladı): 3B modeller meshoptimizer ile küçülsün, açılış hızlansın, telefonun yükü azalsın; görünüş değişmesin.
**Ekranda:** değişen bir şey yok; ana ekranın stat vitrini, Turlar kartı, Stadyum delikleri ve Fener delikleri biraz daha çabuk
gelir. Stat modeli 563 KB → 126 KB, fener modeli 1545 KB → 430 KB (arka plan zaten sıkıştırılmıştı). Fenerin kulesinin
parçaları hiç yuvarlanmadı, yalnız sıkıştırıldı: 16'daki kesitte iç yüzler üst üste biniyor, en küçük yuvarlama şeritlerin
yerini değiştiriyordu. Betik `scripts/modelleri-kucult.mjs` (asıl modelden yeniden üretilir), lisanslar `docs/lisanslar.md`.

| Dosya | Önce (dosya / indirilen) | Sonra (dosya / indirilen) |
|---|---|---|
| `dirlik-stadi.glb` | 563 KB / 93 KB | 126 KB / 28 KB |
| `deniz-feneri.glb` | 1545 KB / 407 KB | 430 KB / 240 KB |
| `arka-plan.glb` (değişmedi) | 181 KB / 115 KB | 181 KB / 115 KB |
| **Toplam** | **2289 KB / 615 KB** | **736 KB / 383 KB** |

"İndirilen": yayındaki sitenin sıkıştırarak gönderdiği boyut (GitHub Pages modeli zaten gzip'le gönderiyor). Açılışta inen model:
ana ekran 93 → 28 KB, Stadyum deliği 208 → 143 KB, Fener deliği 407 → 240 KB. Modelin bitme anı (Fast 4G, önbelleksiz, 3 deneme
ortalaması): ana ekran 1,44 → 1,37 sn, Stadyum 12 4,07 → 4,03 sn (sonda inen arka plan değişmediği için aynı sayılır), Fener 1
3,08 → 2,86 sn, Fener 16 3,03 → 2,84 sn. Modelleri açan çözücü (7 KB) artık ana ekranda da iner; Stadyum deliği onu zaten indiriyordu.
**Denendi:** `npm run build` temiz; tarayıcı botu (390 × 844, saat dondurulmuş) önce ve sonra aynı açıdan 8 görüntü aldı (ana ekran,
Turlar, Stadyum 7, 12, 16, Fener önizleme, Fener 1, 16), piksel farkı ölçüldü: Fener 16 birebir aynı; öbürlerinde %0,005–1,1
pikselde küçük ton farkı (doku milimetre kayıyor), gözle görünmüyor; konsolda hata yok. Görüntüler `docs/ekranlar/model-kucultme-*.png`.
**Denenmedi:** gerçek telefon; delik botuyla bütün turu baştan sona oynatma (fizik modele bağlı değil). **Kemal'den:** telefonda bir
bakış, elle yapılacak bir şey yok.

## Ortam sesi (8 Aralık 2026; öneri, `ajans/ortam-sesi`)

Kemal (8 Aralık; Ajan Kolu iletti): ortam sesi oyuna girer; Stadyum'da döngü kısa, kuşlar hep aynı çalıyordu. **Ekranda (kulakta):**
delik yüklenince turun ortamı yumuşakça girer. Stadyum: hafif rüzgâr, çok kısık uzak kalabalık; arada kuş, yaprak, çocuk, köpek,
kedi. Fener (bütün hazır delikler, 5, 9, 12 dahil): kıyı dalgası, açık alanda rüzgâr, cırcır; arada martı, kedi, köpek. Kuşlar artık
sabit döngüde değil: 6 ayrı kesit, rastgele aralıkla, art arda aynısı gelmez. Ana ekran ve menüler sessiz. Ayarlar → Ses'e
"Ortam sesi" anahtarı ve "Ortam seviyesi" geldi (varsayılan açık, %35); "Sesler yakında" notu "Efekt sesleri ve müzik yakında;
şimdilik yalnız ortam sesi var" oldu. Hakkında → Lisanslar'a ortam sesleri satırı. Ayrıntı belge 5.1.1.
**Denendi:** `npm run build` temiz; tarayıcı botu (390 × 844) ana ekran → Turlar → Stadyum ve Fener'de 3'er dakikalık dinlemeyi
hızlandırarak çalıştırdı: aralıklar, art arda aynı kesit olmaması, aynı anda en çok 2 seyrek ses, ±3 dB / ±0,6 / ±%4 günlükten
doğrulandı; geri tuşu ortamı susturdu; Ayarlar'da kapat-aç ve kapalıyken turda ses başlamaması; sekme arka plana gidince durması.
**Denenmedi:** kulakla dinleme (bot ses duyamaz), gerçek telefon (iPhone ilk dokunuş, sessiz anahtar). **Kemal'den:** telefonda
dinleyip seviye ve aralıklar; müzik kararı ayrı.

## Fener turu · plan ve adım 3: 5, 9, 12 oynanabilir taslak (8 Aralık 2026; öneri, `ajans/fener-plan-5-9-12`)

Kemal (8 Aralık): Fener Turu planı ve ilk taslak delikler. **Plan:** kalan 12 deliğin kuşbakışı krokileri ve genel harita
(`docs/galeri/fener-plan/`, galeride "Fener turu planı"), yazısı `docs/plan/fener-turu-plani.md` (Oyun Tasarımcısı taslağı; Kemal onayında).
**Ekranda:** `?fenerOnizleme=1` altında yeni düğmeler "Oyna: 5", "Oyna: 9", "Oyna: 12": iki taş set (5 düz, kuru taş duvarlı; 9 ucu yarım daire,
kavisli duvarlı) ve bekçi evinin önü (12). Her yeşilde tek bayrak, deliğin içinde. Ölçü ve par DENEME. Fener'in hazır delikleri: 1, 5, 6, 8, 9, 12, 14, 16, 18; Turlar'daki taslak Fener kartı da bunları gösterir ("Yakında: 2–4 · 7 · 10–11 · 13 · 15 · 17"), "Başla" 5, 9 ve 12'yi de sırasıyla oynatır.
**Denendi:** `npm run build` temiz; tarayıcıda 390 × 844 bot üçünü fareyle baştan sona oynadı (5 ve 9 bir, 12 iki vuruş); görüntüler
`docs/galeri/fener-oyna/` 16–21. Ana ekran → Turlar → Fener → Başla: 1 delikte, "Sonraki delik" 5'i açtı (`docs/ekranlar/ana-ekran-fener-*`). **Denenmedi:** gerçek telefon. **Kemal'den:** planın üç sorusu (belge 7. bölüm: 15'in kolu, 7'nin biçimi, sıradaki delikler).
**Sıradaki:** planın sırasıyla 2 ve 3, sonra 10 ve 13. ~~2, 3 (ve 4)~~ 8 Aralık gecesi yapıldı (yukarıda).

## Ana ekranla açılış, Stadyum ve Fener aynı ekrandan, geri tuşu (8 Aralık 2026; öneri, `ajans/ana-ekran-turlar`)

Kemal (8 Aralık): "oyun doğrudan bir delikten başlıyor"; Stadyum ve Fener aynı ekrandan seçilsin; geri tuşu oyunu kapatmasın.
**Neden delikten başlıyordu:** KKM'deki oyun bağlantısı `…/minigolf/?oyna=1`; bu adres ana ekranı atlayıp turu açıyordu. **Ekranda:**
- Her açılış (o bağlantı dahil) **ana ekranla** başlar. Ana ekrandaki tur kartında "Tur seç": dokununca Turlar.
- **Turlar:** Stadyum Turu (eskisi gibi) ve altında **Deniz Feneri ve Fener Burnu · taslak tur**: 18 kutu, hazır olanlar (1, 6, 8, 14,
  16, 18) dolu, öbürleri "Yakında: 2–5 · 7 · 9–13 · 15 · 17". "Başla" hazır delikleri sırayla oynatır; delik sonunda "Sonraki delik",
  sonda skor listesi. Par DENEME (taslak deliklerinki). Pul, tur kaydı, kilit ilerlemesi yok; kaldığı delik hatırlanır ("Devam et").
- **Geri tuşu:** açık pencere ya da metin kapanır; delikten ana ekrana (ilerleme korunur, ceza yok); Ayarlar, Turlar, Pullar, Delik seç
  → ana ekran; Hakkında → Ayarlar; ana ekranda "Çıkmak istiyor musun?" (Evet tarayıcıya bırakır). Art arda hızlı geri de oyunda kalır.
- `?fenerOnizleme=1` sayfası değişmedi. Oynanış ve fizik değişmedi.
Belge 3.4 "Taslak tur", 5.7, 7. bölüm. Tablo (`docs/cikis-hazirlik.json`): yeni madde "Geri tuşu" (var); önce 16 var / 11 yarım / 4 yok,
sonra 17 / 11 / 4. Görüntüler `docs/ekranlar/ana-ekran-*.png` (galeri: "Ana ekran ve turlar (8 Aralık)").
**Denendi:** `npm run build` temiz; tarayıcıda 390 × 844 (derlenmiş oyun): `?oyna=1` ana ekranı açıyor; Fener turu → 1. delik → bot
vuruşuyla delikte → "Sonraki delik: 6"; ana ekrana dönüp "Devam et" 6'dan açıyor; geri akışları (pencere, Hakkında'daki metin, Ayarlar,
delik, ana ekranın sorusu, Evet) ve 40 ms arayla art arda geri; Stadyum Turu açılıyor ve geriyle ana ekrana dönüyor; önizleme sayfası
açılıyor. **Denenmedi:** gerçek telefon (Android'in geri tuşu, iPhone'da geri kaydırma); Fener deliklerini parmakla baştan sona oynamak;
oyunda hiç dokunmadan ilk geri (Chrome dokunuşsuz konan geçmiş kaydını atlayabilir).
**Kemal'den:** taslak Fener kartı kilidin dışında mı kalsın; KKM'deki bağlantı `?oyna=1`'den çıkarılsın mı (belge 7. bölüm).

## Çıkışa hazırlık: gruplu Ayarlar, Hakkında, hukuki taslaklar, ses altyapısı (8 Aralık 2026; öneri, `ajans/cikis-hazirligi`)

Kemal (8 Aralık): çıkışa hazırlık; menüler ferah ve kompakt, en fazla bir alt seviye. **Ekranda:** Ayarlar gruplu oldu (Oynanış ·
Ses · Titreşim · Görünüm · Dil · Yardım · Hakkında); Ses'te Müzik, Efektler, Ses seviyesi (dosya yok, "Sesler yakında"); Titreşim
aç-kapa; Görünüm'de Yazı boyu (Normal / Büyük) ve Animasyonları azalt (Sistem / Açık / Kapalı); Nasıl oynanır ile Yıldız ve rozet
açılır kapanır. Yeni **Hakkında** sayfası: logo, Kems Company, sürüm (gizli deneme anahtarı buraya taşındı), destek, Gizlilik /
Kullanım koşulları / KVKK (TASLAK · hukuki kontrol bekliyor) ve Lisanslar ve emeği geçenler, aynı sayfada açılır kapanır. Herkese
açık `gizlilik.html`, `kosullar.html`, `kvkk.html` (TR + EN; oyundaki yazıyla tek kaynak, derleme denetler). Ses ve titreşim tek
modülde (`src/ses/ses.ts`). Belge 5.1, 5.4–5.6, 7. bölüm. Tablo (`docs/cikis-hazirlik.json`): önce 7 var / 5 yarım / 19 yok, sonra 16 var / 11 yarım / 4 yok.
**Titreşim (Kemal, 8 Aralık; onaylı):** top duvara, engele, kenara çarpınca kısa titreşim (hafif 8 ms, orta 18 ms; art arda
çarpmada 90 ms bekleme); deliğe girişte 25 ms + 50 ms ara + 45 ms; vuruşta yok. Ayarlar → Titreşim'e bağlı; Android'de çalışır, web'de
iPhone desteklemez. Belge 5.1.
Görüntüler `docs/ekranlar/cikis-*.png` (galeri: "Çıkışa hazırlık (8 Aralık)").
**Denendi:** `npm run build` temiz; tarayıcıda 390 × 844 ve 360 × 640: ayarlar telefonda hatırlanıyor, Büyük yazı, Hakkında, gizli
anahtarın kod penceresi açılıyor. **Denenmedi:** gerçek telefon; ses (dosya yok).
**Kemal'den:** veri sorumlusu, destek e-postası, emeği geçenler, hukuki kontrol, ses kaynağı (belge 7. bölüm).

## Çıkışa hazırlık denetimi (8 Aralık 2026; öneri, `ajans/cikis-tablosu`)

Çıkışa hazırlık denetimi: `docs/cikis-hazirlik.json` (7 var / 5 yarım / 19 yok); KKM'de Çıkışa hazırlık sekmesinde görünür. Oyun kodu değişmedi.

## Fener turu · 16 kısaldı: top merdivenden ≈ 8 sn'de iner (7 Aralık 2026; öneri, `ajans/fener-16-sekiz-sn`)

Kemal (7 Aralık), Adım 2'nin üç sorusuna: **16'da iniş ≈ 8 sn olsun** (önce ≈ 10 sn); **18'de ışığın hızı ve geçidin süresi böyle kalsın**;
**1'in kamerası böyle kalsın**. **Ekranda:** `?fenerOnizleme=1` → "Oyna: 16": dönen merdiven 2 tur yerine **bir buçuk tur** (45 basamak,
basamaklar biraz daha yüksek; DENEME). Top basamak basamak dönerek daha çabuk iner; delik yine kapının önünde, alt sahanlıkta. 1 ve 18 değişmedi.
**Denendi:** `npm run build` temiz; oyunun fiziğiyle hesap (432 ilk vuruş): alt sahanlığa inen top sayısı aynı (210), ortanca iniş **8,3 sn**
(önce 10,5); tek vuruşta giren yok, alt sahanlıktan ikinci vuruşla giren yol var (beş yerin beşinde). Tarayıcıda 390 × 844: üst sahanlık, iniş,
alt sahanlık görüntüleri `docs/galeri/fener-oyna/` 7–9 (eskileri "Eski sürümler"de). **Denenmedi:** gerçek telefon; parmakla baştan sona oynamak.
Belge 3.4 "Adım 2" ve 7. bölüm (üç soru kapandı).
**Sıradaki:** kalan Fener delikleri (2–5, 7, 9–13, 15, 17). ~~5, 9, 12~~ 8 Aralık'ta yapıldı (yukarıda).

## Fener turu · adım 2: 1, 16 ve 18 oynanabilir taslak; tur akşam (6 Aralık 2026; öneri, `ajans/fener-delikler-2`)

Kemal (6 Aralık): "Fener turu: sonraki delikler"; final (18) **fenerin ışığına bağlı geçit**, tur **akşam**; 16 **dönen merdiven** (önceki
karar). **Ekranda:** `?fenerOnizleme=1` sayfası akşam oldu (gök, batıda alçak güneş, fenerin lambası yanar, ışığı döner). Altta "Oyna: 1",
"Oyna: 6", "Oyna: 8", "Oyna: 14", "Oyna: 16", "Oyna: 18".
- **1 · kulenin kapısı (par 2, kolay):** kapının basamağının dibinden avlunun açık yanına kısa, düz toprak pist; kamera deliğin ötesinden kapıya bakar.
- **16 · dönen merdiven (par 2, kolay, nefes):** top üst sahanlıktan basamaklara itilir, basamak basamak dönerek ≈ 10 sn'de kapının hizasına
  iner; delik kapının önünde. Oynarken kulenin kameraya bakan yarısı kesilir, kamera kulenin dışında topla döner.
- **18 · final (par 4):** iki kayanın arasında dar geçit, önünde ahşap kanat. Fenerin ışığı tepeye gelirken kanat açılır, ışık geçince kapanır
  (ışığın bir turu 8 sn); ışık tepeyi süpürürken pist aydınlanır. Üstte "Işık tepeye gelince geçit açılır" yazar. Delik tam tepede.
Tur, kayıt, pul yok; oyunun tur listesine bağlı değil. Ölçü, süre, par, zorluk DENEME; ad yok. Ayrıntı: belge 3.4 "Adım 2" (kararlar 7 ve 8).
Görüntüler `docs/galeri/fener-oyna/` (9 yeni resim).
**Denendi:** `npm run build` temiz; oyunun fiziğiyle hesap: 1'de tek vuruşta giren yol var; 16'da ilk vuruş merdivenden iner, alt sahanlıktan
ikinci vuruşla girer; 18'de geçit zamanlama ister, tek vuruşta da (12 atış) iki vuruşta da girer; geçitte duran top kanatla sıkışmıyor.
Tarayıcıda 390 × 844: üç delik açılıyor, bot vuruşuyla 1'de delikte ekranı, 16'da iniş, 18'de geçit kapalı ve açık.
**Denenmedi:** gerçek telefon (akıcılık bilinmiyor); 16 ve 18'i parmakla baştan sona oynamak (bilgisayardaki tarayıcı çok yavaş çizdiği için
görüntüler zamanı ileri saran deneme kancasıyla alındı). Adım 0 ve 1'in galerideki görüntüleri gündüz kaldı.
**Sıradaki:** ~~Kemal önizlemede 1, 16, 18'i ve akşamı görür; sorular belgenin 7. bölümünde (16'nın iniş süresi, ışığın hızı, 1'in kamerası).~~
Cevaplandı (Kemal, 7 Aralık; yukarıda). Sonra kalan delikler (2–5, 7, 9–13, 15, 17).

## Telefon haftası: çim biraz yavaş, Fener kararları (6 Aralık 2026; öneri, `ajans/cim-fener-kararlar`)

Kemal telefonda denedi (6 Aralık): **güç, çekme ve sekme tamam**; "çimde top çok gidiyor", biraz yavaşlasın; toprak da çimle aynı (0,65). Fener finali: fenerin ışığına bağlı geçit, tur akşam. Mini kale (2. delik) henüz
denenmedi. Ayrıntı ve ölçüm: tasarım belgesi 6.4 "Çim yavaşladı"; Fener kararları 3.4 (5 ve 6).
**Ekranda:**
- **Çimde top daha erken durur:** aynı vuruşla ≈ %15 daha kısa yuvarlanır (çimde yavaşlama 0,55 → 0,65; DENEME,
  `src/oyun/ayarlar.ts` → `FIZIK.cimYavaslama`). Toprak, beton, karo, kum aynı. Güç sınırı, çekme boyu, sekme değişmedi.
- **Fener turu (belgede; koda bir şey eklenmedi):** final (18, burnun tepesi) hareketli engelli olur, biçimi sonra (adaylar: fenerin
  ışığına bağlı açılıp kapanan geçit, kubbenin çevresinde dönen kol, kayalıklarda kayan taş blok; 7. bölüm). Fenerin içindeki merdiven
  deliği (16) dönen (helezon) merdiven.
**Denendi:** `npm run build` temiz; bot ölçümü (fizik hesabında, 18 delik, eski ve yeni değer, delik başına 128 deneme): par'ı bozulan
delik yok; 4 biraz zorlaştı (ortalama 2,45 → 2,75), 10 biraz kolaylaştı (2,82 → 2,53), öbürleri birkaç onda bir içinde.
**Denenmedi:** gerçek telefon; tarayıcıda baştan sona bot turu.
**Sıradaki:** Kemal telefonda yeni çimi ve mini kaleyi dener; Fener finalinin engel biçimi Kemal'in seçimi.

## Gece ayarları (5 Aralık 2026 gece; öneri, `ajans/minigolf-ayar-05-12`)

Kemal'in gece cevapları (5 Aralık, ~01:50) ve 2. delik isteği ("sulamalar çok fevri … başka bir şey düşün"; seçimi mini kale ve top
filesi). Ayrıntı ve ölçüm: tasarım belgesi 6.4 "Gece ayarları"; sorular 7. bölümde kapandı.
**Ekranda:**
- **Geri al +1 ceza:** "Geri al" düğmesinin yanında küçük kiremit **+1**. Geri alınca vuruş sayılı kalır, üstüne +1 (iki vuruşa mal olur);
  bildirim "… vuruş sayıldı, üstüne +1 ceza." Ayarlar → Nasıl oynanır satırı da öyle. Geri alınan delikte Tertemiz gelmez (karar).
- **2. delik:** üç sulama başlığı kalktı. Pistin ucunda bir **antrenman mini kalesi** (delik kalenin içinde; top iki direğin arasından
  girer, arka file tutar), önünde pistin ortasında **içi top dolu bir file**. Ölçüler DENEME. Zorluk eskisiyle aynı düzeyde (par 3).
- **9. delik kolaylaştı:** delik cepte biraz ileride ve kenara yakın; seken top kenara dayanıp deliğin yanında durur.
  `src/oyun/ayarlar.ts` → `ZORLUK.delik9Delik` (eski hâli `[1.4, 0.8]`).
- Seri tamamken turu bitirmek yalnız skor verir; Fener turunun İngilizcesi "Lighthouse and Fener Point" (ikisi de oyunda zaten böyleydi;
  belgeye karar olarak girdi).
**Denendi:** `npm run build` temiz; bot ölçümü (6.4): 9'da par'ı tutturma %56 → %66 (kaba sapma), 2 eskisiyle aynı düzey (2,84 → 2,78
vuruş); tarayıcıda 390 × 844 dokunmatik: geri al düğmesinde "+1", geri alınca sayaç 1 → 2 ve bildirim, Nasıl oynanır satırı; 2 ve 9 oyunda
açıldı; maket ve şema 2 ve 9. Bot (`scripts/delik-bot.mjs`) 18 deliği tarayıcıda baştan sona oynadı, hepsi deliğe girdi (2 ve 9
tek vuruşta; toplam 23). Hareketli deliklerde (15, 16, 18) botun kendi hesabı yine oyunu tutmadı (hareket botun hesabında yok; önceki
PR'daki gibi), top yine deliğe girdi.
**Denenmedi:** gerçek telefon.
Görüntüler: `docs/ekranlar/ayar-*.png`, `ornek-delik-2-*.png`, `ornek-delik-9-*.png`; eski hâller `docs/galeri/eski/minigolf-ayar-05-12-oncesi/`.

## Pul: her tur kendi serisi (5 Aralık 2026 akşam; öneri, `ajans/pul-tur-serisi`)

Kemal (5 Aralık akşam): "Bu tur işinin takvimle olması canımı sıktı, başka bir yol bulabiliriz" → **"Her tur kendi pullarını versin."**
Her turun serisi 3 pul + büyük 4. pul; turu baştan sona her bitirişte o turun sıradaki pulu gelir, 3. pulla büyük pul. Hangi ayda oynandığı
fark etmez. "Ayın turu", ay–tur eşlemesi ve "Ocak 2027'de başlıyor" kalktı (belge 8. bölüm).
**Ekranda:**
- **Pullar:** tur tur iki lacivert kutu. **Stadyum Turu**: "1 / 3 pul", üç pul ("1. pul", "2. pul", "3. pul") ve büyük pul; pul görselleri
  bugünkü taslaklar (eski Ocak, Şubat, Mart 2027 ve 1. çeyrek büyük pulu, aynı sırayla). **Deniz Feneri ve Fener Burnu**: soluk kutu,
  dört pul kilitli boş çerçeve, "Tur açılınca". Üstte "1 pul · 0 büyük pul", altta "Nasıl kazanılır".
- **Ana ekran:** "Ayın turu · Ocak 2027" kutusu yerine **Sıradaki pul · Stadyum Turu** (Stadyum serisi bitince "Deniz Feneri ve Fener
  Burnu"); Pullar kutusu o turun sayısı ("1 / 3"). İki kutu da Pullar'ı açar.
- **Turlar:** büyük kartın köşesinde "Ayın turu: Ocak 2027" yerine "1 / 3 pul"; ikinci kilitli kartta "Sonraki tur" yerine **Deniz Feneri
  ve Fener Burnu**.
- **Tur sonu:** "Turun pulu · Stadyum Turu: 2. pul koleksiyona girdi." (3. pulda "Serinin büyük pulu da geldi."); seri tamamsa "Bu turun
  serisi tamam."
- **Eski ilerleme korunur:** telefonda takvimli düzenden kazanılmış pul varsa (yalnız deneme tarihiyle olabilirdi) her ay pulu bir Stadyum
  pulu sayılır, açılışı yeniden oynamaz.
- Deneme tarihi (`?pulDeneme`) kalktı.
**Kayıt yapısı değişti:** pul anahtarları `stadyum-1` … `stadyum-buyuk` (ay değil). Kems Ajans `kkm/pullar.json` → `minigolf` hâlâ ay
anahtarlı; eşlemesi belge 8. bölümde. KKM'ye bu işte dokunulmadı.
**Denendi:** `npm run build` temiz; kazanma kuralı ayrı denemeyle (16 durum: sıradaki pul, 3. pulda büyük pul, seri tamamken pul yok,
eski kayıttan 2 ve 3 ayın taşınması, bozuk eski kayıt; hepsi tamam); tarayıcıda 390 × 844 dokunmatik: Pullar (yeni oyuncu, 1 pul, seri tam,
eski kayıt taşındı, İngilizce), ana ekran, Turlar; 360 × 640 Pullar.
Bot (`scripts/delik-bot.mjs`) 18 deliği tarayıcıda baştan sona oynadı; tur sonunda "Turun pulu · Stadyum Turu: 1. pul koleksiyona girdi."
çıktı. Botun hareketli deliklerde (15, 16, 18) kendi hesabı oyunun sonucunu tutmadı (hareket botun hesabında yok), top yine deliğe girdi.
**Denenmedi:** gerçek telefon; tur sonunda 3. pulla büyük pulun ve seri tamamken "Bu turun serisi tamam." satırının ekranda
görünüşü (yalnız hesapta denendi).
Görüntüler: `docs/ekranlar/pul-tur-1-yeni-oyuncu.png` … `pul-tur-9-kucuk-telefon.png`, `pul-tur-10-tur-sonu.png`. Takvimli düzenin görüntüleri
`docs/galeri/eski/pul-takvimli/`.

## Stadyum Turu cilası (5 Aralık 2026; öneri, `ajans/stadyum-cila`)

Kemal (5 Aralık): cila listesinde "Hepsi; son hâlinde bazı çıkaracağım şeyler olacak". Üç kalem, üç ayrı commit; her yeni davranış
`src/oyun/ayarlar.ts`'ten tek satırla kapatılır (`CILA`, `ZORLUK`). Ayrıntı ve ölçümler: tasarım belgesi 6.4 "Stadyum cilası".
**Ekranda:**
- **Kaldığı yerden devam:** yarım kalan tur telefonda saklanır. Ana ekranda büyük düğme **Devam et** ("Kaldığın yerden · delik 7 ·
  17 vuruş"), altında **Baştan başla** ve **Delik seç**; tur kartında "Kaldığın yer: delik 7". Turlar'da da **Devam et**. Açınca aynı
  delik, aynı vuruşlar, top durduğu yerde.
- **Geri al:** oyunda "Deliğe bak"ın yanında; vuruştan sonra top durunca açılır. Top son vuruşun yerine döner, geri alınan vuruş sayılı
  kalır (Kemal, 19 Kasım: +1). O delikte Tertemiz rozeti gelmez (DENEME).
- **Hareketli engeller:** 15'te kapı açılıp kapanır; 16'da blok pistin enine gidip gelir; 17'de kol çeyrek tur dönüp bekler; 18'de iki
  kanatlı kol yavaş döner, deliğin önündeki blok sağa sola gider. Süreler DENEME (`HAREKETLI`). Engel duran topu iterse vuruş sayılmaz.
- **Zorluk ince ayarı:** 8'de sahanlığın arka kenarı kalktı (hızlı top duvarın arkasına düşer, +1); 1'de huni kapısı 0,30'dan 0,40 m'ye
  genişledi. Bot ölçümüne göre (belge 6.4); 2, 4, 6, 9 değişmedi.
**Denendi:** `npm run build` temiz; bot tarayıcıda 390 × 844 dokunmatik: geri al, sayfa yenilendikten sonra devam, Turlar'da devam, bitmiş
kayıtla tur sonu, baştan başla; 15–18'in hareketi ekran görüntüleriyle. **Gerçek telefonda denenmedi**; hareketli deliklerde tarayıcıda
baştan sona oynanmadı (yalnız fizik hesabında). Yeni sorular belgenin 7. bölümünde (geri alın sayılışı, Tertemiz, süreler, 9. delik).

## Fener turu · adım 1: üç oynanabilir taslak delik (5 Aralık 2026 akşam; öneri, `ajans/fener-arazi-onizleme`, PR #34)

Kems'in işi: planın ilk üç örnek deliği (yokuş ve kuru ot, deniz, galeri) oynanabilir taslak. Turun yeni sırasında **8, 6, 14** (iş "4, 10, 14"
diye geldi: planın eski numaraları). **Ekranda:** `?fenerOnizleme=1` sayfasının altında "Oyna: 6", "Oyna: 8", "Oyna: 14". Basınca kamera
deliğin başına iner; topa dokun, geri çek, bırak (Stadyum'daki gibi, güç çubuğu üstte). Üstte "Delik 6 · Burnun ucu: yarın kenarı", "Vuruş 1 ·
par 3 · orta"; dışarı gidince "+1 ceza vuruşu", delikte "Delikte: 1 vuruş · 3 / 3 yıldız". "Yeniden", öbür deliğe geç, "Önizlemeye dön".
Pistler önizlemede arazinin üstünde de görünür (kaba çizgileri kalktı, numaraları duruyor). Tur, kayıt, pul yok; oyunun tur listesine bağlı değil.
Ayrıntı ve ölçüler (DENEME): belge 3.4 "Adım 1". Görüntüler `docs/galeri/fener-oyna/` (4 resim).
**Denendi:** `npm run build` temiz; oyunun fiziğiyle hesap: 6'da tek vuruşta giren yol var, 8 ve 14 iki vuruşta girer. Tarayıcıda 390 × 844
dokunmatik: üç delikte parmakla vuruş (topa dokun, çek, bırak: vuruş sayıldı, top gitti), 6'da denize düşen top +1 ile geri döndü, 6'da
deliğe giriş ekranı (bot vuruşuyla). **Denenmedi:** gerçek telefon (bilgisayardaki tarayıcı yazılımla çizdiği için saniyede ≈ 4 kare; telefonda
akıcılığı bilinmiyor); 8 ve 14'ü parmakla baştan sona oynamak; galerideki dikmelerin modeldekilerle eşleşmesi.

## Fener turu · adım 0: burun arazisi önizlemesi (5 Aralık 2026 akşam; öneri, `ajans/fener-arazi-onizleme`)

**Kemal'in cevapları (5 Aralık akşam, önizlemeyi gördükten sonra):** delik sırası kesin, kıyı delikleri denize iner; burnun biçimi KKM
haritasındaki gibi; görünüş **Stadyum'daki gibi dokulu**. **Ekranda (ikinci commit):** arazi, yol, patika, taş setler ve kayalar dokulu
(toprak, kuru ot, kaya; yol betonun dokusuyla, taş set taşın); fenerin taş, badana ve ahşabı Stadyum'daki gibi dokulu. Biçim ve delik
yerleri aynı. Yeni görünüş düğmesi **Yamaç** (4. delik yakından, dokular seçilir). Uzaktan bakınca doku seçilmez, yakında görünür.
Yeni dosyalar: kuru ot ve kaya dokuları (4 dosya, 0,26 MB; Stadyum yüklemez). Görüntüler yenilendi (7 resim); düz renkliler
`docs/galeri/eski/fener-arazi-duz-renk/`. **Denendi:** `npm run build` temiz; tarayıcıda 390 × 844 ve 900 × 620. Gerçek telefonda denenmedi.

Kemal (5 Aralık akşam): "mevcut fener modeli + yeni burun arazisi modeli, önce önizleme bana"; "fenerin kapısında başlar, burnun tepesinde
biter"; 14–16 fenerin içinde. **Ekranda:** oyunun içinde gizli sayfa `?fenerOnizleme=1` (oyunun kendi ekranları değişmedi). Ajansın fener
modeli, çevresinde kodla çizilmiş low-poly burun: batıda deniz ve kayalık yar, kıyı kayalığının alçak sekisi, yamaçta kuru ot, maki, zeytin
ve iki taş set, fenerin doğusundan geçen Sahil Yolu, yoldan tepeye patika, tepede kayalık (118 m). 18 deliğin yeri kiremit çizgi (topun yolu),
başlangıç krem nokta, delik lacivert nokta, numara lacivert yuvarlak; fenerin içindeki 14–16 kesik çizgi. Uzaktan bakınca fenerdeki
delikler tek etikette ("1–2 · 10–16"). Altta görünüş düğmeleri (Genel, Üstten, Avlu, Kule, Kıyı, Tepe; sonra Yamaç) ve Liste. Oynanabilir delik yok.
Yeni sıra, ölçüler (DENEME) ve sorular: belge 3.4 "Adım 0" ve 7. bölüm. Görüntüler `docs/galeri/fener-arazi/` (6 resim).
**Denendi:** `npm run build` temiz; tarayıcıda 390 × 844 dokunmatik ve 900 × 620, altı görünüş. **Gerçek telefonda denenmedi**; telefonda
akıcılığı bilinmiyor (arazi ≈ 19 bin üçgen, fener modeli 1,6 MB).

## 2. tur: Deniz Feneri ve Fener Burnu (5 Aralık 2026; karar: Kemal)

Kemal (5 Aralık): **2. tur Deniz Feneri ve Fener Burnu**. ~~Nisan, Mayıs, Haziran 2027'nin ayın turu yalnız Fener turu~~ (aynı akşam
kalktı: takvim yok, her tur kendi pul serisini verir; yukarıda). Turun adı [Kemal].
**Planın cevapları (Kemal, 5 Aralık akşam; belge 3.4):** fenerin içi **merdiven + fener odası + korkuluklu galeri**, 14–16. delikler içeride;
tur **fenerin kapısında başlar, burnun tepesinde biter**; 3B temel **mevcut fener modeli + yeni burun arazisi modeli** (önce önizleme
Kemal'e). Plan: Kems Ajans `minigolf-fener-turu-plani-05-12.md` (taslak).
**Oyunda bugün:** kilitli kartta yer adı ve Pullar'da kilitli Fener serisi (`ajans/pul-tur-serisi`). Delik yok. Adım 0'ın önizlemesi
`?fenerOnizleme=1` (`ajans/fener-arazi-onizleme`, yukarıda).
**Sıradaki adımlar (öneri, her biri tek PR):** (0) burun arazisi modelinin önizlemesi ve 18 deliğin yeni yerleşimi (kapıda başlar, tepede
biter); (1) üç örnek delik; (2–4) kalan delikler; (5) final ve turun açılması. Fener serisinin pul görselleri ayrı iş (İllüstratör).

## Gizli deneme anahtarı (5 Aralık 2026; öneri, `ajans/deneme-anahtari`)

Kemal (5 Aralık, telefon haftası): "deneme sürecinde bana tüm bölümler açık olsun, ben olduğumu anla"; seçimi gizli deneme anahtarı,
dört oyunda aynı (belge, Kararların geçmişi). **Ekranda:** Ayarlar'daki "Sürüm · Deneme sürümü" satırına 7 kez art arda dokununca küçük
"Deneme kodu" penceresi açılır (Vazgeç · Aç; yanlışta "Kod yanlış."). Doğru kodla o telefon deneme olur ve hatırlanır; Ayarlar'da
"Deneme modu açık · Kapat" satırı görünür. Deneme modunda turların 30 yıldız kilidi açık sayılır; bugün yalnız Stadyum Turu'nun
delikleri olduğu için öbür üç tur yine oynanmaz, kartlarında "Deneme modu: delikleri henüz yok" yazar. 18 delik zaten açıktı. Yıldız,
tur sonucu, pul normal işler. Kod tek yerde (`src/oyun/ayarlar.ts` → `DENEME_KODU`, DENEME). **Denendi:** `npm run build` temiz; bot
tarayıcıda 390 × 844'te 7 dokunuş, yanlış kod, doğru kod, yenilemeden sonra hatırlanma ve Turlar ekranı. Gerçek telefonda denenmedi.
## Dil seçimi (5 Aralık 2026; öneri, `ajans/dil-secimi`)

Kemal (5 Aralık): "Minigolf'e dil seçimi ekle." İngilizce yazılar vardı ama oyuncu seçemiyordu.
**Ekranda:** Ayarlar → kolay mod ve halka renginin altında yeni satır **Dil**: iki hap, **Türkçe** ve **English** (seçili olan dolu
lacivert). English'e basınca Ayarlar ekranı anında İngilizce olur; ana ekran, Turlar, Pullar, delik listesi ve oyunun içi de o dilde açılır
(ay adları da). Seçim telefonda hatırlanır; ilk açılış Türkçe (kart oyunundaki gibi). Yeni yazılar: "Dil / Language", "Bütün ekranlar bu
dilde / Every screen in this language", "Türkçe", "English". Oynanış değişmedi.
**Denendi:** `npm run build` temiz; tarayıcıda 390 × 844: ilk açılış Türkçe, English'e basınca Ayarlar İngilizce, seçim kaydedildi,
yeniden açılınca ana ekran, Turlar, Pullar ve 1. delik İngilizce.
**Denenmedi:** gerçek telefon; skor kartı ve tur sonu İngilizce (tam tur oynanmadı; yazıları aynı dosyadan geliyor). Oyunun içindeki
küçük ayar menüsünde dil seçimi yok (yalnız ana ekrandaki Ayarlar'da).
Görüntüler: `docs/ekranlar/mg-dil-1-ayarlar-turkce.png`, `mg-dil-2-ayarlar-english.png`, `mg-dil-3-ana-menu-english.png`,
`mg-dil-4-pullar-english.png`, `mg-dil-5-turlar-english.png`, `mg-dil-6-oyun-english.png`.

## Pul koleksiyonu (5 Aralık 2026; öneri, `ajans/pul-koleksiyonu`)

Kemal'in kararları (5 Aralık): pul, **ayın turu baştan sona bitince o ayın pulu** olarak gelir; geçen ayın turu sonradan da bitirilip
pulu alınabilir. Şimdilik tek tur Stadyum Turu: **Ocak, Şubat, Mart 2027**'nin üçünde de ayın turu o; çeyreğin büyük pulu üç ay
tamamlanınca. Ocak 2027'den önce pul ekranı "Ocak 2027'de başlıyor" der, pullar soluk durur.
**Ekranda:** alt menü → **Pullar** yer tutucu değil, pul koleksiyonu (kart oyunundaki düzen: 2027 yılı, her çeyrek bir satırda üç aylık
pul ve büyük pul, altında ayların adı; kazanılmamış pul soluk, gelecek aylar kilitli). Üstte "N aylık pul · N büyük pul"; altta ayın turu
(Stadyum Turu · Ocak, Şubat, Mart 2027) ve kural. Ana ekrandaki Pullar kutusu "– / 3" yerine başlamadan "Ocak 2027", sonra bu çeyreğin
sayısı ("1 / 3"). Tur sonunda pul kazanılınca skor kartında küçük pul ve "Ocak 2027 pulu koleksiyona girdi." satırı (çeyrek tamamsa büyük
pul da); pulun açılışı (soluktan renkliye, hafif büyüme) Pullar'da bir kez oynar. Kod: `src/pul/` (kart oyunundan kopya; `BENIOKU.md`).
**Pul görselleri TASLAK:** Ocak, Şubat, Mart 2027 ve 1. çeyreğin büyük pulu Kems Ajans İllüstratör'ünün yapay zekâ taslağı (Cloudflare;
**Kemal onaylamadı**; `docs/lisanslar.md`). Beğenilmeyen pul `src/pul/pullar.ts`'ten tek satır silinince yer tutucuya döner. Öbür
ayların görseli yok (o ayların turu da yok).
**DENEME:** `?pulDeneme=1` (sahte tarih 15 Ocak 2027) ya da `?pulDeneme=2027-02` yalnız o açılışta tarihi değiştirir; ekranın altında
kiremit renkli "Deneme tarihi" yazar. Bir bitişin hangi ayın pulunu verdiği ajansın yorumu (önce bu ay, sonra en yakın geçmiş ay);
Kemal'e soru (belge 7. bölüm). Oynanış değişmedi.
**Denendi:** `npm run build` temiz; kazanma kuralı ayrı denemeyle (8 durum, hepsi tamam); bot tarayıcıda Pullar ekranını 390 × 844 ve
360 × 640'ta açtı (başlamadı, Ocak kazanılmış, çeyrek tam), ana ekranın kutusu "1 / 3".
Bot (`scripts/delik-bot.mjs`'in açılış adresine `&pulDeneme=1` eklenmiş geçici kopyası, depoya girmedi; 18 deliğin hepsi deliğe girdi, vuruşlar öncekiyle aynı, toplam 21) tur sonunda skor kartında
"Ocak 2027 pulu koleksiyona girdi." satırını gördü.
**Denenmedi:** gerçek telefon; gerçek takvimle Ocak 2027'de pul kazanma (yalnız sahte tarihle). Küçük telefonda (360 × 640) yıl kutusu
sığmaz, kendi içinde kayar.
Görüntüler: `docs/ekranlar/pul-1-baslamadi.png`, `pul-2-ocak-kazanildi.png`, `pul-3-ceyrek-tam.png`, `pul-3b-kucuk-telefon.png`,
`pul-5-ana-ekran.png`, `pul-4-tur-sonu.png`; `menu-4-pullar.png` yeni hâliyle. Önceki hâller `docs/galeri/eski/pul-oncesi/`.

## Kilit için 30 yıldız (1 Aralık 2026; öneri, `ajans/kilit-30-yildiz`)

Kemal (1 Aralık): kilitli turu açmak için önceki turda gereken yıldız **30** (öneri 36'ydı; artık DENEME değil). Kodda tek sayı
değişti (`src/oyun/turlar.ts`, `KILIT.yildiz`); kilitli kartlarda "Önceki tur bitince ve 30 yıldızla açılır" yazar (İngilizcesi
"...with 30 stars"). Oynanış değişmedi. **Gerçek telefonda denenmedi.**

## Tur ve rozet adları, kilit kuralı (1 Aralık 2026; öneri, `ajans/tur-ve-rozet-adlari`)

Kemal'in kararları (1 Aralık, KKM). **Tur adı: Stadyum Turu** ("Tur 1" yerine; ana ekran, Turlar, maket). **Rozet adları: Tek Vuruş,
Par Altı, Tertemiz** (cezasız rozeti); tur sonu listesinin altındaki açıklamada, Ayarlar'da (yeni küçük liste: simge, ad, ne olduğu) ve
makette. **Kilitli turların açılma kuralı:** önceki tur bitince ve önceki turda belli bir yıldız sayısıyla, ikisi birlikte. Kural kodda
kuruldu (`src/oyun/turlar.ts`): bütün delikleri oynanan tur "bitti" sayılır, bitmiş turun en iyi yıldızı telefonda saklanır (Turlar
ekranında "En iyi tur: N / 54 yıldız"). **Yıldız sayısı 36, DENEME** (Kemal onaylamadı; gerekçe tasarım belgesi 3.1). Kilitli kartta
"Önceki tur bitince ve 36 yıldızla açılır"; yeri kararlaşmış tur yok, kartlarda "Sonraki tur" kalır (yer adı yalnız yeri kararlaşmış turda
yazar). İngilizceler öneri: Stadium Course; Hole in One, Under Par, Clean Round. Oynanış değişmedi. Bot denemesi: Turlar ekranında
36 yıldızla 1. kilitli kartın koşulu tamam, 35'le değil. **Gerçek telefonda denenmedi; tam tur oynanıp kaydın yazıldığı denenmedi.**
Görüntüler: `docs/ekranlar/ad-1-ana-ekran.png`, `ad-2-turlar.png`, `ad-2b-turlar-kayitli.png`, `ad-3-ayarlar-rozetler.png`.

## Ekranda yer tutucu kalmadı (1 Aralık 2026; öneri, `ajans/yer-tutucular`)

Kemal (1 Aralık): ekrana "[YER TUTUCU: …]" ve "[Kemal]" yazıları çıkıyordu. **Düz metin yazıldı** (Türkçe ve İngilizce): makette
"Bu adla maket yok"; Turlar'da kilitli kartlar "Sonraki tur", altında "Kilitli · yakında"; Pullar'da boş pul kutularında "Yakında",
büyük kutuda "Büyük pul · yakında", altta "Pul koleksiyonu yakında açılır."; Ayarlar'daki rozet notunun sonundaki "Adları [Kemal]."
kalktı. **Ad yazılmadı:** tur adı yerine nötr "Tur 1". Tur adı, kilitli turların açılma kuralı, kilitli turların yeri ve üç rozetin
adı Kemal'e soru (adaylarıyla; 7. bölüm). **Yer tutucu denetimi:** `npm run build` önce `scripts/yer-tutucu-denetimi.mjs`'i çalıştırır;
yazı dosyalarında "[YER TUTUCU", "[PLACEHOLDER" ya da "[Kemal]" kalırsa açık uyarı yazar, derlemeyi durdurmaz. Oynanış değişmedi.
**Gerçek telefonda denenmedi.** Görüntüler: `docs/ekranlar/yer-tutucu-ana.png`, `-turlar.png`, `-pullar.png`, `-ayarlar.png`.

## 10 ve 11 Kemal'in cevaplarıyla (30 Kasım 2026; öneri, `ajans/delik-10-11-kararlar`)

Kemal PR #17'deki adım 3'ün üç sorusunu cevapladı (29 Kasım); **üçü de oyundaki hâliyle kalır**, oynanış değişmedi:
11'de kum kalır (ölçüsü ve yavaşlatması DENEME kalır); 10'da sundurmanın ve binanın çatısı hep yarı saydam (şimdiki gibi);
sundurmanın direkleri modeldeki gibi 2,5 m (19 Kasım'daki "2 m" yerine). Tasarım belgesinde kararlar işlendi (geçmiş, 4.2, 4.8,
4.9, 6.4, 7. bölüm). Ekranda değişen tek şey 11'in şemasındaki yazı: kumun yanındaki "(DENEME)" yerine "(karar: Kemal; ölçüsü
DENEME)" (`docs/plan/ornek-delik-11.png`; önceki hâli `docs/galeri/eski/delik-10-11-kararlar-oncesi/`). Bot (`scripts/delik-bot.mjs`):
ana ekran, delik listesi, tek delik (5) ve 18 deliğin hepsi deliğe girdi; hepsi tamam, vuruşlar öncekiyle aynı (10 → 1, 11 → 1; tur
toplamı 21). Gerçek telefonda denenmedi.

## 13 ve 15 Kemal'in cevaplarıyla, PR #19'un soruları (1 Aralık 2026; öneri, aynı PR, `ajans/marka-arayuz`)

Kemal PR #19'daki 11 soruyu cevapladı. **Değişen:** 13'te bankların altı açık (top oturağın altından geçer, yalnız uçlardaki ayaklar
engel; 9'daki gibi), 15'te kapı yarı açık (45°; hareketli kapı gelene kadar). Bot 13'ü 1 vuruşta (önce 2), 15'i 2 vuruşta (önce 1) soktu.
**Onaylanan** (şimdiki hâl kalır): 12'de tünel tribünün ortasında, üstü açık; 16'da direkler böyle, engel kayan blok; 17 duvarın içinde,
direğin önünde; 18'de delik orta noktanın kendisi; kapalı tribünün tamamında tek tek koltuk; hareketli engeller Kemal denedikten sonra
tek tek (15, 16, 17, 18); par kuralı kalır (kolay 2, orta 3, zor 4). Tasarım belgesinde eski 4.5 kalktı, geçerli tarif 4.8. Şemalar ve
maketler yenilendi (`docs/plan/ornek-delik-13.png`, `-15.png`, `docs/ekranlar/ornek-delik-13-*`, `-15-*`, `oyna-delik-13-*`, `-15-*`);
önceki hâlleri `docs/galeri/eski/delik-13-15-oncesi/`. Yerleşim şeması (`docs/plan/stadyum-delik-plani.svg`) yenilenmedi.

## Uygulama ikonu (30 Kasım 2026, Kemal onayladı; aynı PR)

Onaylı ikon (lacivert zemin, golf topu üstünde DMC v3) değiştirilmeden boyutlandırıldı: `public/ikon/` (1024, 512, 192,
apple-touch-icon 180, favicon 32, 16 ve ico) ve `public/manifest.webmanifest` (ad Düzada Minigolf Club, kısa ad "minigolf" (depo adı),
tema #0E1C4F, arka plan #F3EFE8). Tarayıcı sekmesinde ve telefonda "ana ekrana ekle" ile görünür. Gerçek telefonda denenmedi.

## Marka kiti arayüzde (1 Aralık 2026; öneri, `ajans/marka-arayuz`)

Kemal (30 Kasım / 1 Aralık): "Bunu oyuna uygulat bakalım"; sonra "Yazı tiplerini değiştirme, UI ve logo işine özen göster, Poppins
ile devam edebiliriz." **Yalnız görünüm:** oynanış, fizik, turlar, delikler, sıralama değişmedi. **Yazı tipi: Poppins (Kemal, 1 Aralık).**
Renkler tek yerde (`src/marka/tema.ts`: lacivert, krem, golf yeşili, kiremit az; logo rengi); logo ailesi bileşen (`src/marka/Logo.tsx`;
yazı logosu, DMC v3, flama, mühür; şekiller SVG'lerden aynen, renk dışarıdan), 12 ikon kodla (`src/marka/Simge.tsx`), arayüz parçaları
(`src/marka/Parcalar.tsx`: flama sekme, hap düğme, çift çizgili çerçeve, yıldız rozet, kurdele). **Ana ekran** kitin telefon sayfasına
yakın (krem zemin, çift çerçeve, yazı logosu, hap düğmeler, alt menüde dört flama sekme); **alt ekranlar** kurdele başlıklı; **oyun
içi** göstergeler aynı dille; **delik sonu** çift çerçeveli kart, kurdele, yıldız rozetleri; **tur sonu** skor kartı (flama, yazı logosu,
mühür; DELİK, PAR, VURUŞ, YILDIZ tablosu). Parçaların tek sayfası: `?marka=1`. Duraklat ikonu oyunda kullanılmadı (oyunda duraklatma yok).
Üç soru tasarım belgesinin 7. bölümünde (ana ekrandaki resim, alt menüde sekme sayısı, skor kartının biçimi); oyunda şimdilik (a).
Bot (`scripts/delik-bot.mjs`, aşağıdaki iki değişiklikle birlikte): ana ekran, alt menü, delik listesi, tek delik (5) ve 18 deliğin hepsi
deliğe girdi; hepsi tamam (vuruşlar 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2; görünüm değişikliğinden önce de aynıydı, yalnız 13
2 → 1, 15 1 → 2). Eski bot (`scripts/oyna-bot.mjs`, `?tur=3,1,7`) hepsi tamam (3 → 1, 1 → 1, 7 → 4).
**Gerçek telefonda denenmedi.** Görüntüler: `docs/ekranlar/once-*` ve `sonra-*` (ana ekran, delik listesi, oyun içi, tur sonu, delik
sonu, ayarlar), `sonra-7-marka-parcalari.png`; `menu-1` … `menu-5` ve `oyna-tur-sonu.png` yeni hâliyle; önceki hâlleri
`docs/galeri/eski/marka-arayuz-oncesi/`.

## Adım 4 ve 5 · son altı delik, 18 deliğin hepsi oynanır (29 Kasım 2026; öneri, PR #19, `ajans/delikler-adim-4-5`)

Kemal (29 Kasım): "Tüm deliklerle ilgili belki yorumlarım olacak ama önce oyunun büyük oranda bitmesini istiyorum." Kalan altı delik
yeni dille çizildi ve aynı PR'da oynanır listesine girdi: tur, delik listesi ve ana ekran kendiliğinden **18 / 18**.
**12 (oyuncu tüneli, nefes):** tünel kapalı tribünün ortasında, orta çizginin hizasında, iki yedek kulübesinin (model) arasından
sahaya açılır; sahadan hafif bir kıvrımla girilir. Tünel modelde yok, kodla çizildi (geçtiği yerde tribün kesilir, üstü açık).
**13 (soyunma odası):** iki yanda dolaplar, altı kapalı banklar ve dar geçit. **15 (soyunma odasının kapısı):** kapıdan geçip
kanadın arkasındaki deliğe; kanat bugün sabit (tam açık). **16 (kapalı tribün):** üst sıra, iki çatı direğinin arası; ortada kayan
blok bugün sabit. **17 (bayrak direği, nefes):** duvarın dibinde L; bayrak direkleri modelde duvarın dışında olduğu için pist içeride,
direğin önünde; dönüşteki kol bugün sabit. **18 (final):** orta yuvarlağın çizgisinden orta noktaya; ortada kol, önde blok, ikisi de
bugün sabit. **Hareketli engeller sonra** (kapı, blok, kollar). 12 ve 16'da kapalı tribünün tahtaları yerine tek tek koltuk, çatısı
yarı saydam. Par DENEME, aynı kural (12 → 2, 13 → 4, 15 → 3, 16 → 4, 17 → 3, 18 → 4). Kaynaksız ölçüler DENEME; stat modelinin dosyası
değişmedi; yeni model ya da doku yok. On soru tasarım belgesinin 7. bölümünde. **Oyunun adı** (Kemal, 29 Kasım): Düzada Minigolf
Club; ana ekranda ve sayfa başlığında yer tutucunun yerine. Logo yok.
Bot (`scripts/delik-bot.mjs`): ana ekran, delik listesi, tek delik (5) ve 18 deliğin hepsi deliğe girdi; hepsi tamam (vuruşlar 1, 1, 1, 1,
1, 1, 2, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 2; bot kusursuz oynar, zorluğu göstermez). Eski bot (`?tur=3,1,7`) önceki gibi (3 → 1, 1 → 1, 7 → 4).
**Gerçek telefonda denenmedi.** Görüntüler: `docs/ekranlar/oyna-delik-12-baslangic.jpg` … `oyna-delik-18-genel.jpg`,
`ornek-delik-12-delik.png` … `ornek-delik-18-atis.png`, `docs/plan/ornek-delik-12.png` … `ornek-delik-18.png`, `menu-1-ana-ekran.png`,
`oyna-tur-sonu.png`; önceki hâller `docs/galeri/eski/adim-4-5-oncesi/`.

## 10 ve 11 oynanır (29 Kasım 2026; öneri, PR #17, `ajans/delikler-adim-3`)

Ana dal (PR #18) bu dala alındı; adım 3'te çizilen 10 ve 11 oynanır listesine girdi. Tur ve delik listesi kendiliğinden on iki
deliğe çıktı: "Oyna" 1–11 ve 14'ü sırayla oynatır (üstte "1 / 12"), ana ekranda "Oynanabilir: 12 / 18 delik", "Delikler 1–11 · 14".
**10 (kulüp binası):** zemin çim, binanın dibinde toprak; binanın duvarı kenar gibi seker (kapı duvardan 3 cm taşar), öbür üç yan
kiremit kenar; sundurmanın direkleri çarpışan engel (Kemal, 22 Kasım; sekme 0,6, DENEME). Sundurmanın ve binanın çatısı oyunda
da makettekiyle aynı yarı saydam (7. bölümdeki soru açık; seçenek (a) görüntüsü galeride). **11 (ışık direği):** zemin toprak;
direğin gövdesi (modelde 0,6 × 0,6 m) engel; dibindeki kum topu yavaşlatır (2,5 m/s², DENEME; fizik çözücüsü değişmedi, kum
toprağın üstünde aynı düzeyde ayrı bir zemin parçası). Par ikisinde de 3 (orta → 3; DENEME, aynı kural).
Bot (`scripts/delik-bot.mjs`): ana ekran, delik listesi, tek delik (5) ve on iki deliğin hepsi deliğe girdi; hepsi tamam (vuruşlar
1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1; bot kusursuz oynar, zorluğu göstermez). Eski bot (`?tur=3,1,7`) önceki gibi (3 → 1, 1 → 1, 7 → 4).
**Gerçek telefonda denenmedi.** Görüntüler: `docs/ekranlar/oyna-delik-10-baslangic.jpg`, `oyna-delik-10-genel.jpg`,
`oyna-delik-11-baslangic.jpg`, `oyna-delik-11-genel.jpg`, `oyna-delik-10-cati-secenek-a.jpg`.

## Ana ekran ve on delik (29 Kasım 2026; öneri, PR #18, `ajans/menu-ve-delikler`)

Kemal'in isteği: "Ben sadece 3 delikte oynayabiliyorum ve bir menü yapısı yok" (seçtiği: ikisi birlikte; iki giriş de olsun).
**Ana ekran:** adres artık doğrudan ana ekranı açar (maketteki ana ekran gerçek ekran oldu): oyunun adı yer tutucu, 3B stat
vitrini, tur kartı (Dirlik Stadı, 18 parçalı çubukta oynanabilir delikler dolu, "Oynanabilir: 10 / 18 delik"), "Oyna" ve
"Delik seç" düğmeleri, ayın turu ve pullar kutuları, alt menü (Oyna, Turlar, Pullar, Ayarlar). Turlar ve Pullar maketteki
hâliyle yer tutucu; Ayarlar'da kolay mod ve halka rengi (oyundaki küçük menüyle aynı ayar, telefonda hatırlanır), kısa
"nasıl oynanır" ve yıldız kuralı. Oyunun içinde sol üstte ana ekrana dönüş düğmesi. **İki giriş:** "Oyna" turu baştan, delik
sırasıyla oynatır (1–9 ve 14; çizilmemiş 10–13, 15–18 atlanır, üstte "1 / 10" yazar, tur sonunda "10 / 18 delik oynandı");
"Delik seç" 18 deliğin listesini açar, oynanabilir olana dokununca yalnız o delik oynanır, sonunda listeye dönülür.
**Oynanabilir delikler:** 3, 1, 7'nin yanına 2, 4, 5, 6, 8, 9 ve 14 geldi (yerleri ve ölçüleri maketin verisinden; köprü
için fiziğe hafif eğimli yüzey, sulama başlığı ve manken tabanı için yuvarlak engel eklendi). Yeni deliklerin par'ı
**DENEME** (aynı kural: kolay 2, orta 3, zor 4; Kemal'e soru), ekranda "deneme" diye işaretli. 14. delikte zeminin süzgece
eğimi yok (değeri yok); birikintiye giren top dışarı sayılır (DENEME). Toprak çimle, karo betonla aynı hızda (DENEME).
Bot (`scripts/delik-bot.mjs`): ana ekran, alt menü, delik listesi, tek delik (5) ve on deliğin hepsi deliğe girdi; hepsi tamam (vuruşlar 1, 1, 1, 1, 1, 1, 2, 1, 1, 1; bot kusursuz oynar, zorluğu göstermez). Eski bot (`?tur=3,1,7`) önceki gibi. **Gerçek telefonda denenmedi.**
Görüntüler: `docs/ekranlar/menu-1-ana-ekran.png` … `menu-5-ayarlar.png`, `oyna-on-delik-kolaj.jpg`, `oyna-tur-sonu.png`.

## Oynanabilir prototip (19 Kasım 2026; birleşti, PR #7)

Kemal'in telefonda deneyeceği ilk oynanış: https://hkemal94.github.io/minigolf/?oyna=1.
Üç delik, bu sırayla: 3 (kale), 1 (orta yuvarlak), 7 (tribün sıraları). Topa dokun, geri çek, bırak; çekerken
nişan oku ve güç çubuğu. Top gerçek ölçüde (42,67 mm), delik 108 mm; top yuvarlanır, yavaşlar, kenardan ve
eşyadan seker, deliğe düşer. Kamera topu izler; iki parmakla yakınlaşır ve döner, tek parmak boş yerde çevirir.
Ekranda delik numarası, vuruş sayacı, deliğe uzaklık, deliği gösteren ok, köşede küçük plan. Top dışarı çıkarsa
önceki yerine döner, vuruş sayılır. Delik bitince "sonraki delik"; üçü bitince delik delik vuruş kartı. Ses yok.
Fizik hazır kütüphane değil, tek top için yazılmış küçük bir çözücü (neden: tasarım belgesi 6.4). Bütün
değerler DENEME (`src/oyun/ayarlar.ts`). Bilgisayarda telefon boyutunda (390 × 844), dokunmatik olarak denendi:
bot üç deliği de deliğe soktu (`scripts/oyna-bot.mjs`). **Gerçek telefonda denenmedi.** Maketler (`?maket=…`)
olduğu gibi duruyor. Geri al, kaldığı yerden devam, ses, vuruş sınırı bu prototipte yok.

## Oynanabilir prototip · kontroller (19 Kasım 2026; öneri, PR #9, `ajans/oyna-kamera-guc`)

Kemal prototipi telefonda denedi; üç PR'lık düzeltmenin ilki (kontroller). Kamera topun çevresinde tam tur döner
(tek parmak boşta sağa sola), yukarı aşağı eğilir (20°–80°); vuruştan sonra top durana kadar topu izler; "Deliğe bak"
düğmesi kamerayı tek dokunuşla topun arkasına çevirir. İki parmakla yakınlaştırma kaldı. Güç sınırı 5'ten 8,5 m/s'ye
çıktı: en uzun delik (3) artık gücün yaklaşık %61–69'uyla oynanır (önce %90). Güç çubuğunda %25, %50, %75 çentikleri.
Küçük ayar menüsünde **kolay mod**: çekerken topun duracağı yer, aynı fizikle (sekmeler dahil) halkayla görünür; başta
açık (DENEME, Kemal'in kararı). Kale filesi artık titremiyor, cam gibi değil: ince çizgilerden ağ (gerçeğe yakın file
sonraki PR'da). **Karar (Kemal, 19 Kasım):** dışarı çıkan top son vuruşun yerine döner, +1 ceza vuruşu (sayaç 2 artar).
Bilgisayarda telefon boyutunda bot denedi (`scripts/oyna-bot.mjs`); **gerçek telefonda denenmedi.**

## Oynanabilir prototip · dokulu gerçekçi görünüş (19 Kasım 2026; öneri, PR #11, `ajans/oyna-doku`)

Üç PR'lık düzeltmenin ikincisi (görünüş; Kemal: "dokulu gerçekçi"). Sahanın çimi (biçme şeritleriyle), toprak zemin, beton
basamaklar, taş duvar ve ahşap gerçek dokuyla çiziliyor; bordür kiremit renginde, boyalı beton gibi. Top gamzeli beyaz golf
topu ve yuvarlanırken dönüyor; kale filesi ip dokulu gerçek ağ; delik bayrağı hafif rüzgârda dalgalanıyor (büyük kutlama
dalgası sonraki PR'da). Işık sakin gün ışığı: tek güneş, yumuşak gölge (önceki sürümde gölgeler çoğu delikte görünmüyordu).
Dokular yalnız Poly Haven ve ambientCG'den (CC0; `docs/lisanslar.md`): 10 dosya, toplam 0,77 MB. Stat modelinin dosyasına
dokunulmadı. Oyun kare hızını ölçer; düşükse gölgeleri kapatır (eşik DENEME). **Fizik değişmedi:** bot üç deliği de aynı
vuruşlarla deliğe soktu (1, 1, 4; sapma 0). Bütün görünüş değerleri DENEME (`src/oyun/ayarlar.ts` → `GORUNUS`; tasarım
belgesi 6.4 "Görünüş", çizim yükü tablosuyla). Öncesi ve sonrası: `docs/ekranlar/oyna-doku-7-oncesi-sonrasi.jpg`.
Bilgisayarda telefon boyutunda denendi; **gerçek telefonda denenmedi, telefondaki kare hızı ölçülmedi.**

## Oynanabilir prototip · par, yıldız, kutlama, ortam, rozetler (19 Kasım 2026; birleşti, PR #12, `ajans/oyna-par-ortam`)

Üç PR'lık düzeltmenin üçüncüsü. **Par ve yıldız:** her deliğin hedef vuruş sayısı (par) üstteki bilgide, delik sonunda ve
tur sonundaki listede yazıyor; vuruşa göre en çok üç yıldız veriliyor. **Kutlama:** top deliğe düşünce bayrak delikten
kalkıp dalgalanıyor, deliğin çevresinde iki ince halka açılıp kayboluyor; kart ondan sonra açılıyor (ses, titreşim, konfeti
yok). **Maçsız gün:** hafif rüzgâr (delik bayrağı esintiyle büyüyüp küçülüyor, duvarın dışındaki ağaçların yaprakları
salınıyor, çimin üstünden esinti bantları geçiyor), deliğin üstünde dönen beş kuş, uzakta beş kişi (dördü duruyor, biri
yürüyor; ad, yüz, hikâye yok). Hepsi kodla çizildi; yeni dış model yok. **Rozetler:** tur sonundaki delik listesinde küçük
simgeler (tek vuruş, par altı, cezasız); ad konmadı, pulun yerine geçmez. Oyun yavaşlayıp gölgeleri kapatırsa ortam da
azalır (2 kuş, 3 kişi; ağaç ve çim durur). **Fizik değişmedi:** bot üç deliği de aynı vuruşlarla deliğe soktu (1, 1, 4).
Bütün değerler DENEME (`src/oyun/ayarlar.ts` → `PUAN`, `KUTLAMA`, `ORTAM`; tasarım belgesi 6.4). Çizim yükü tablosu
belgede. Görüntüler: `docs/ekranlar/oyna-par-2-kutlama.jpg` … `oyna-par-5-kolaj.jpg` (ortam görüntüsü insanlar kapanınca `docs/galeri/eski/insan-oncesi/` altına taşındı); delik sonu ve tur sonu kartlarının
önceki hâlleri `docs/galeri/eski/par-oncesi/` altında. Bilgisayarda telefon boyutunda denendi; **gerçek telefonda
denenmedi, telefondaki kare hızı ölçülmedi.**

## Oynanabilir prototip · engel şeffaflığı ve kamera (19 Kasım 2026; birleşti, PR #13, `ajans/oyna-seffaf-kamera`)

Kemal'in iki isteği. **Engelin arkasındaki top:** top tribünün duvarı, basamak, koltuk, kulüp binası, sundurma, kale direği,
bordür ya da huni arkasında kalınca o engel topun çevresinde yuvarlak bir pencerede yumuşakça şeffaflaşır (opaklık 0,25,
0,3 sn); topun çevresine ince krem halka çıkar. Zemin şeffaflaşmaz. Stat modeli malzemeye göre birleşik olduğu için bütün
engel değil topun önündeki kısmı şeffaflaşır. Saniyede 10 kez bakılır, yerinde dururken hiç. **Kamera:** iki parmakla daha
çok uzaklaşır (en uzak 55'ten 25'e; telefonun eninde 7,1 m yerine 15,6 m); uzaklaşıp yere yaklaşınca ekranın altı artık
kesilmiyor. Başlangıç yakınlığı aynı. Saha dışındaki boşluk görünebilir; gökyüzü ve ada sonraki PR. Bütün değerler DENEME
(`SEFFAFLIK`, `KAMERA`; tasarım belgesi 6.4). Fizik değişmedi; bot üç deliği aynı vuruşlarla (1, 1, 4) bitirdi, hepsi tamam.
Çizim çağrısı aynı (engel varken +1). Öncesi ve sonrası: `docs/ekranlar/oyna-seffaf-4-oncesi-sonrasi.jpg`.
Bilgisayarda telefon boyutunda denendi; **gerçek telefonda denenmedi, telefondaki kare hızı ölçülmedi.**

## Oynanabilir prototip · Kemal'in kararları, iptal, normal mod, deliğin penceresi (19 Kasım 2026; öneri, PR #14, `ajans/oyna-par-karar-insansiz`)

Kemal'in #12 ve #13 cevapları. **Kararlar:** par ve yıldız şimdiki gibi (par delik 1 → 2, 3 → 3, 7 → 4; par ya da altı
3 yıldız, par + 1 iki, fazlası bir); üç rozet kalır, adları [Kemal]; engel şeffaflığının opaklığı 0,25 ve kameranın
başlangıç yakınlığı 200 kalır. Bunlar artık DENEME değil. **Uzaktaki insanlar kaldırıldı** ("bir müddet gerek yok"):
tek ayarla kapalı, kod duruyor; kuşlar ve esinti aynen. Çizim çağrısı 4 azaldı. **Ayar menüsü:** engelin arkasındaki
top ve deliğin halkasının rengi seçilir (krem, lacivert, kiremit; başta krem; hatırlanır). **Normal mod:** oyun kolay mod
kapalı başlar; menüden açılır, hatırlanır. **Cezasız iptal:** nişan alırken parmak topa geri getirilip bırakılırsa atış
olmaz, vuruş ve ceza sayılmaz; çekerken güç çubuğunun altında kısa ipucu. **Deliğin penceresi:** delik ve bayrağı bir
engelin arkasında kalınca deliğin çevresinde de aynı pencere açılır; top da gizliyse ikisi birden. Fizik değişmedi; bot
üç deliği aynı vuruşlarla (1, 1, 4) bitirdi, hepsi tamam. Görüntüler: `docs/ekranlar/oyna-karar-1-ortam-insansiz.jpg` …
`oyna-karar-5-kolaj.jpg`; insanlı ortam görüntüsü `docs/galeri/eski/insan-oncesi/`. Bilgisayarda telefon boyutunda
denendi; **gerçek telefonda denenmedi, telefondaki kare hızı ölçülmedi.**

## Oynanabilir prototip · arka plan (19 Kasım 2026; öneri, PR #15, `ajans/oyna-arka-plan`)

Kemal'in isteği: uzaklaşıp eğince sahanın dışında boşluk görünmesin. Artık gökyüzü, duvarın ötesinde mahalle, evler,
ağaçlar, uzakta adanın arazisi ve deniz görünüyor. Çevre KKM haritasının 3B parçalarından, gerçek yerinde; stat oyunun
kendi modeli. Engel sayılmaz, gölgeye ve fiziğe girmez; oyun yavaşlarsa evler ve ağaçlar gizlenir. Değerler DENEME
(`ARKA_PLAN`). Bot üç deliği aynı vuruşlarla (1, 1, 4) bitirdi. Üçgen sayısı yaklaşık 2,5 katına çıktı (çizim çağrısı +4);
**gerçek telefonda denenmedi, telefondaki kare hızı ölçülmedi.** Görüntüler: `docs/ekranlar/oyna-arka-plan-kolaj.jpg`.

## Maketlerde kadraj (19 Kasım 2026; öneri, PR #11, aynı dal, ayrı commit)

Karar (Kemal, 19 Kasım): köşeye taşınan kulüp binası tam görünsün. Ana ekran, tur seçimi ve tur sonu maketleri aynı stat
görüntüsünü kullanıyor; üçünde de bakış binaya doğru kaydırıldı ve biraz uzaklaştırıldı (kayma ve uzaklık DENEME). Üç
görüntü yeniden alındı; önceki hâlleri `docs/galeri/eski/kadraj-oncesi/` altında. Oynanış yok; gerçek telefonda denenmedi.

## Dirlik Stadı · kulüp binasının içi (22 Kasım 2026; öneri, `ajans/dirlik-kulup-binasi`)

Kemal'in 19 Kasım cevaplarının dördüncüsü (odalar çizimdeki gibi). İlk üçü (bina açık tribün köşesinde, saha yüzünde
2 m direkli sundurma, taş duvarda sokak kapısı) modelde zaten var (PR #10); stat modelinin dosyası bu dalda **değişmedi**.
İç bölmeler (lokal ≈ 25 m² ve çay ocağı, yönetim odası, malzeme odası, iki WC, holde kupa vitrini) yalnız kesit
önizlemesi olarak çizildi. **Karar (Kemal, 22 Kasım):** odalar oyunun 3B modeline girmez, yalnız kesit resmi kalır. Galeride üç yeni resim:
iç kesit, sundurma yakın, sokak kapısı. Oyun ekranında değişen bir şey yok. Oda ölçüleri, duvar kalınlıkları ve eşya DENEME.
**Karar (Kemal, 22 Kasım):** 10. delikte sundurmanın direkleri engel: top direğe çarpıp seker (belge 10. delik).
Delik adım 3'te kurulurken direkler çarpışan engel olarak eklenir (sekme oranı şimdilik direkle aynı, 0,6; DENEME).

## Adım 3 · delik 10 ve 11 yeni dille (29 Kasım 2026; öneri, PR #17, `ajans/delikler-adim-3`)

B ucundaki iki delik yeni dille çizildi. **10 (kulüp binası):** pist sundurmanın altında, direklerin hattında; bir yanı binanın
duvarı. Sundurmanın direkleri engel (Kemal, 22 Kasım; oyuna girince sekme 0,6, DENEME). Delik başlangıçtan sayınca üçüncü
direğin arkasında; binanın duvarından bir kez sekip dönülür. Makette sundurmanın ve binanın çatısı yarı saydam (model dosyası
değişmedi). **11 (ışık direği):** dar pist (0,90 m) direğin çevresinde 2,5 m'ye genişler; dibinde kum (DENEME, eski planda
vardı); yan kenardan bir kez sekip dar çıkışa. Maketler `?maket=delik|atis|sema&no=10|11`; yerleşim şeması (`no=0`) ve delik
planı on iki deliği gösterir, kalan 6 "yeniden çizilecek". Pistin eni, başlangıç ve deliğin yeri, kumun ölçüsü DENEME; bina,
sundurma, direkler ve ışık direği modelden ölçüldü. Üç soru tasarım belgesinin 7. bölümünde (kum, çatının altındaki top,
direklerin boyu). Önceki yerleşim ve plan `docs/galeri/eski/adim-3-oncesi/` altında. Oynanış aynı PR'da geldi (yukarıda "10 ve 11
oynanır"); gerçek telefonda denenmedi.

## Neredeyiz

- **Durum (9 Aralık):** Stadyum Turu'nun 18 deliğinin hepsi oynanır (PR #19) ve cilası tamam (kaldığı yerden devam, geri al, hareketli
  engeller; PR #32). Fener Turu'nda 12 oynanabilir taslak delik birleşti: 1–6, 8, 9, 12, 14, 16, 18 (PR #34, #37, #38, #42, #45); 7 ve 10
  (PR #47), 13 (PR #48), 11 (PR #49), 15 (PR #50) ve 17 (`ajans/fener-17`) öneride; bunlarla 18 deliğin hepsi oynanabilir taslak. Pullar her
  turun kendi serisi (PR #33). 3. tur Merkez (Kemal, 8 Aralık): plan ve kroki öneride (`ajans/merkez-plani`), delik yok.

- **Par "deneme" işareti kalktı (1 Aralık, Kemal):** par kuralı onaylı (kolay 2, orta 3, zor 4; 1, 3, 7 Kemal'in sayıları). Par sayılarının yanındaki "deneme" yazısı delik listesinden, oyun içi göstergeden ve skor kartından kalktı; delik listesindeki "DENEME yazan par henüz onaylanmadı" notu da kalktı. Ana ekranda 3B stat, alt menüde dört flama sekme, skor kartında tek tablo kaldı (Kemal'in cevapları).

- 16 Kasım 2026 (PR #1, birleşti): iskelet. Dikey tek ekran: üstte ince şerit (oyunun adı
  yer tutucu, "Deneme sürümü"), ortada eğik yukarıdan bakan kamerayla boş, düz bir saha ve yer
  tutucu bir top. Fizik ve vuruş yok. Türkçe ve İngilizce yazı dosyaları, deneme bağlantısı için
  yayın iş akışı. Bilgisayarda telefon boyutunda denendi; gerçek telefonda denenmedi.
- 16 Kasım 2026 (öneri; `ajans/stadyum-plani`): kapsamlı tasarım belgesi, Stadyum turunun 18 delikli
  planı ve şeması (`docs/plan/`), altı ekran maketi (`?maket=…`; ana ekran, tur seçimi, delik, atış,
  skor kartı, tur sonu; görüntüleri `docs/ekranlar/`). Maketler öneri, oynanış değil. Gerçek telefonda
  denenmedi.
- 16 Kasım 2026 (aynı dal): Kemal'in 8 cevabı işlendi. Tünel ve soyunma odası kapalı tribünün altında;
  köşedeki yapı kulüp binası (10. delik onun önünde); 3B Dirlik Stadı modeli oyunda kullanılır; tribün
  sıraları, köprü, duşlar engel; tur orta yuvarlakta başlar ve biter; geri al DENEME; oyuncu görünmez;
  Stadyum turu Ocak 2027'nin ayın turu (ileride Mart'a kayabilir).
- 18 Kasım 2026 (öneri; `ajans/ornek-delikler`): Kemal maketlere bakıp üç karar verdi: pistler gerçek
  boyutlarda, her delik yere özgü ve daha zorlu, zemin mekânın kendi zemini (ayrı halı yok, ince bordür).
  Üç örnek delik bu dille çizildi: 3 (kale, çim), 7 (açık tribün sıraları, beton basamak), 14 (duşlar,
  karo). Delik ve atış maketleri bu üç delikle yeniden yapıldı (`?maket=delik&no=3|7|14`,
  `?maket=atis&no=…`), üstten ölçülü şemalar eklendi (`?maket=sema&no=…`; `docs/plan/ornek-delik-*.png`).
  Ölçüler kaynağıyla (IFAB, WMF norm pistleri, 3B model); kaynağı olmayan DENEME. Öbür 15 delik eski
  dilde, yeniden çizilecek. Gerçek telefonda denenmedi.
- 18 Kasım 2026 (aynı dal, Kemal'in cevapları): dil 18'e henüz yayılmıyor, yalnız üç örnek düzeltildi.
  Top (4,27 cm) ve delik gerçek ölçüde, büyütme kalktı; kamera topu yakından izler, deliğin yeri kenardaki
  okla ve küçük planla gösterilir; pist kenarı kiremit; tribünde tahta yerine tek tek koltuk ve 7. deliğin
  bulmacası koltuklarla yeniden kuruldu. Gerçek telefonda denenmedi.
- 18 Kasım 2026 (aynı dal, Kemal'in ikinci cevapları): deliğin yeri ok, uzaklık ve küçük planla; kamera
  maketteki uzaklıkta ve iki parmakla yakınlaştırılıp çevrilebilir; delik çapı 10,8 cm; **bu dil 18 deliğe
  yayılır**, kalan 15 delik adım adım ayrı PR'larda (aşağıda).
- 18 Kasım 2026 (öneri; `ajans/delikler-adim-1`): adım 1. Sahadaki dört delik yeni dille çizildi: 1 (orta
  yuvarlağın çizgisinde kavisli pist, çizgide üç antrenman hunisi), 2 (taç çizgisine inen, ucu açık pist, ortada
  iki sulama başlığı), 4 (köşe bayrağının çevresinden dönen L), 5 (penaltı noktası; baraj mankenleri ve oval
  kenar, nefes). Zemin sahanın çimi, kenar kiremit, top ve delik gerçek ölçüde. Maketler
  `?maket=delik&no=1|2|4|5`, `?maket=atis&no=…`, şemalar `?maket=sema&no=…` (`docs/plan/ornek-delik-*.png`);
  yerleşim şeması ve delik planı yedi deliği gösterir, kalan 11 "yeniden çizilecek". Köşe yayı, köşe bayrağı ve
  penaltı noktası modelde yok, kodla çizildi. Huniler, sulama başlıkları ve baraj mankenleri künyede ve modelde
  yok: DENEME, Kemal onaylamadı (Kems'in ön elemesinden sonra eklendi). Oynanış yok; gerçek telefonda denenmedi.

- 19 Kasım 2026 (öneri; `ajans/galeri-listesi`): çizimlerin listesi `docs/galeri.json` (Kemal: "Bu minigolf
  planlarını sakla, bayıldım; KKM'nin içinde oyun galerisine koy"). KKM → Oyunlar → Düzada Minigolf Club →
  "Planlar ve çizimler" bu listeyi okur: stadyum delik planı (3), ekran maketleri (4), delikler (7 delik × delik
  ekranı, atış ekranı, ölçülü şema = 21) ve eski sürümler (26; git geçmişinden `docs/galeri/eski/` altına
  kopyalandı: ilk maketler, örnek deliklerin ve adım 1'in ilk hâli). Hepsi taslak (Kemal açıkça onaylamadı),
  birleşmiş PR'lardan. Kural: her yeni çizim aynı PR'la bu listeye girer. Oyunda değişiklik yok.
- 19 Kasım 2026 (birleşti, PR #6; `ajans/delikler-adim-2`): adım 2. Açık tribünün çevresindeki üç delik yeni dille çizildi:
  6 (tribünün önü: çimden toprağa, korkuluğun altından, direklerin arasından merdivenin ayağına), 8 (üst sıranın
  oluğundan köşeyle köprüye; kenarsız, hafif inen köprüden taş duvarın üstüne), 9 (nefes; koridorda duvar
  dibindeki taş sırasının boşluğundan taş duvara, köprü ayağının yanından tribünün köşesinin arkasına; taş sırası DENEME; aynı gün bankla değişti). Maketler `?maket=delik|atis|sema&no=6|8|9`;
  yerleşim şeması ve delik planı on deliği gösterir, kalan 8 "yeniden çizilecek". Numara şeridi on deliğe göre
  düzenlendi. Köprünün yeri karar (Kemal); biçimi, ölçüsü ve ayağı DENEME. Oynanış yok; gerçek telefonda denenmedi.
- 19 Kasım 2026 (aynı dal; Kemal): **stat modeli düzeltildi** (çim tek düzeyde, orta yuvarlak sürekli, yaylar,
  noktalar ve köşe bayrakları modelde); maket yeni modele uyarlandı, kodla çizilen işaretler kaldırıldı, 1–5, 7 ve
  14'ün ekranları yeniden alındı. Huni, sulama başlığı ve baraj mankeni **kalıyor, gerçeğe yakın çizildi**
  (boyları kaynakla). 2. delikteki taç sorusu için üç seçenekli çizim: `docs/plan/delik-2-tac-secenekleri.png`.
  Galeri listesine (`docs/galeri.json`) 6, 8, 9'un çizimleri ve taç sayfası eklendi; değişen çizimlerin önceki
  hâlleri `docs/galeri/eski/adim-2-oncesi/` altında.
- 19 Kasım 2026 (aynı dal; Kemal'in PR #6 cevapları): **2. delikte taç** kararı: uç duvarsız, sınır taç çizgisi (taç
  sayfası karar hâliyle yenilendi). **8. delikte köprü** kararı: kenarsız düz beton, en 0,6 m (artık DENEME değil).
  **2. delikte sulama başlığı** büyük saha tipi (Rain Bird 11000 serisi rotor, gerçek ölçüsünde, kaynak belgede) ve üç
  tane. **Zorluk:** 1'e huni kapısı; 2 tek yola indi (orta); 4'te pist 0,90 m (zor); 6'da kol korkuluğun direğinin
  üstüne iner, dar yanda uzun yol; 8'de oluktaki yol 4,5 m. Nefes delikleri 5 ve 9 görece kolay kaldı (5 değişmedi).
  **9. delikte** taş sırası yerine saha kenarı bankları (köprünün iki ayağı kaldı). Yeni değerler DENEME. 1, 2, 4, 6, 8, 9'un
  ekranları, şemaları ve yerleşim yeniden alındı; önceki hâlleri `docs/galeri/eski/adim-2-zorluk-oncesi/` altında,
  galeri listesinde. Oynanış yok; gerçek telefonda denenmedi.
- 19 Kasım 2026 (öneri; `ajans/belge-rapor-kararlari`): dışarıdan gelen minigolf raporu belgeyle karşılaştırıldı, Kemal'in
  kararları tasarım belgesine işlendi: geri al ve dışarı çıkan top +1 vuruş; tur yapısı aynı; nişan yardımı (yön, güç
  çentikleri, kolay modda duracağı yer); par ve yıldız (DENEME); kutlama, maçsız gün ortamı, dokulu gerçekçi görsel dil;
  sonraki turlar için yüzey tablosu; falso (sade, tek elle), dokunmatik titreşim (seslerle, sonra), delik listesinde
  küçük rozetler. Açık soru: vuruştan önce cezasız iptal. Raporun öbür fikirleri öneri havuzunda (6.5).
  Yalnız belge; oyunda değişiklik yok.
- 19 Kasım 2026 (öneri; `ajans/stat-modeli-kulup-binasi`): **stat modelinin yeni hâli** (Kems-Ajans #182; Kemal):
  kulüp binası açık tribün tarafındaki köşeye taşındı (B ucu), saha yüzünde 2 m direkli sundurma, taş duvarda sokak
  kapısı; ortadaki pencere kalktı; doğu ve batı duvarları artık siyah görünmüyor. Yeni model maket ve oyuna kondu.
  Yerleşim şemasında kulüp binası yeni yerinde. Ana ekran, tur seçimi ve tur sonu maketlerinin stat görüntüsü yeniden
  alındı (bina kadrajın sağ ucunda); önceki hâlleri `docs/galeri/eski/kulup-binasi-oncesi/` altında. Delik ve atış
  ekranlarında ve oynanabilir prototipte (3, 1, 7) görüntü değişmedi; bot üç deliği de yine deliğe soktu. 10. delik
  kararı belgede: **kulüp binasının sundurmasının altında**. Gerçek telefonda denenmedi.

## Sıradaki

- **Marka kiti güncellemesi (1 Aralık):** logo ailesi tek renk ve bayraksız (yazı logosu, DMC v3, flama, mühür; SVG ve PNG) `docs/marka/logo/` altında; sayfalar ve parçalar yeni aileyle güncellendi. Logo tek renk kalır (Kemal, 1 Aralık: "tek renk yeterli").
- **Marka kiti arayüze uygulandı (1 Aralık; öneri, `ajans/marka-arayuz`):** yukarıda. birleşti (PR #22); renkler tek yerde, `src/marka/tema.ts`.
- **Marka kiti (30 Kasım, taslak):** Düzada Minigolf Club logo ailesi, renkler, yazı tipleri ve ikonlar `docs/marka/` altında (Nano Banana'nın 10 sayfası ve kesilen parçalar). Düzeltme turu bitti (1 Aralık); arayüze uygulanması yukarıda.

1. **Kalan 6 delik yeni dille** (karar: Kemal, 18 Kasım; sıra öneri, tasarım belgesi 4.9). Her adım tek
   PR (şema, delik ve atış maketi, tarif); bir sonraki adım Kemal bir öncekini gördükten sonra:
   - Adım 1: **1, 2, 4, 5** (saha, çim). Bitti (PR #4 birleşti).
   - Adım 2: **6, 8, 9** (açık tribünün önü, koridor köprüsü, duvar içi koridor). Bitti (PR #6 birleşti).
   - Adım 3: **10, 11** (kulüp binası, ışık direği). Çizildi ve oynanır (29 Kasım; öneri, PR #17). Üç soru cevaplandı
     (Kemal, 29 Kasım): kum kalır, çatı yarı saydam kalır, sundurmanın direkleri 2,5 m.
   - Adım 4: **12, 13, 15** (tünel, soyunma odası, kapı). Çizildi ve oynanır (29 Kasım; öneri, PR #19); yerler kodla çizildi.
   - Adım 5: **16, 17, 18** (kapalı tribün, bayrak direği, final). Çizildi ve oynanır (aynı PR); hareketli engeller bugün sabit.
2. **Kemal'in bakması bekleniyor:** zorluk düzeltmesindeki yeni yerleşimler ve saha kenarı bankları (DENEME; tasarım
   belgesi 7. bölüm). Köprü (karar: kenarsız düz beton, 0,6 m) ve arka duvardaki geçit modele eklenir (3B iş; makette
   kodla çizili).
3. **Tünel ve soyunma odası** (duşlarıyla) modele eklenir: kapalı tribünün altı, tünel oradan sahaya
   (yeri karar, Kemal 16 Kasım; 3B iş). Makette o zamana kadar kodla çizilir.
4. **İlk delik denemesi:** yapıldı (PR #7 birleşti; yukarıda "Oynanabilir prototip"): 3, 1 ve 7. delik oynanıyor.
   29 Kasım: yeni dille çizilen on delik oynanıyor, ana ekran ve delik listesiyle (yukarıda "Ana ekran ve on delik").
   10 ve 11 de oynanır (öneri, PR #17): on iki delik.
   Kemal telefonda dener; DENEME değerleri (güç sınırı, çimin hızı, sekme, kamera, dışarı çıkma kuralı) onun
   denemesinden sonra ayarlanır. ~~Eksik kalan: geri al, kaldığı yerden devam.~~ İkisi de geldi (5 Aralık; öneri, `ajans/stadyum-cila`).
   Par, yıldız eşikleri ve rozetler karara bağlandı (Kemal, 19 Kasım; PR #14); rozetlerin adları [Kemal]. Kutlama ve
   kuşların sayıları DENEME. Uzaktaki insanlar bir müddet kapalı; ileride dönülür.
5. ~~Sonraki delikler oynanışa~~ 18 deliğin hepsi oynanır (PR #19). ~~Sırada **hareketli engeller**: 15 kapı, 16 kayan blok,
   17 ve 18 dönen kol (bugün sabit hâlleri duruyor; 15 yarı açık).~~ Hareketli engeller geldi (5 Aralık; öneri, `ajans/stadyum-cila`;
   Kemal "hepsi" dedi, tek tek değil hepsi birden; her biri ayrı kapatılır). Ardından bir kez baştan sona oynama (4.6).
6. **Kemal'in telefon denemesi** (Stadyum cilasından sonra): tam tur, kaldığı yerden devam, geri al, hareketli engellerin süreleri;
   çıkarılacaklar `src/oyun/ayarlar.ts`'ten kapatılır (`CILA`, `ZORLUK`).
7. **2. tur (Fener):** delik planı (Oyun Tasarımcısı), sonra oynanır delikler; Nisan 2027'nin ayın turu.
8. **3. tur (Merkez; Kemal 8 Aralık, sonra 4. Çiftlik, 5. Liman):** plan ve kroki geldi (9 Aralık; öneri, `ajans/merkez-plani`). Sıradaki:
   Merkez delikleri, önce meydanın 3B önizlemesi (Adım 0), sonra nefes delikleri 5, 9, 13, 16; hareketliler (14, 17, 18) en sonda.

## Sona kalanlar

- ~~Dar aralıklarda titreme (Kemal, 10 Aralık: "ayrı işte bakılsın"): topun sığmadığı aralıklarda top kenarla engel arasında titriyor
  (Fener 6 maki ile kenar 3,5 cm, top 4,3 cm; Fener 13 çalı ile kenar; Stadyum 13 ve 16 dar koridor; `plan/muhendislik-taramasi-09-12.md`).~~
  Geldi (10 Aralık; öneri, `ajans/dar-aralik-titreme`; yukarıda).
- ~~Fener 9'un yay duvarında titreme (43 atış)~~ Geldi (11 Aralık; öneri, `ajans/fener9-set-duvari`; yukarıda).
- ~~Fener 15'in dönen kolunda titreme (10 atış)~~ Geldi (11 Aralık; öneri, `ajans/fener15-donen-kol`; yukarıda): sebep kol değil, camın köşeleriydi.
- ~~Kalan titremeler (17 atış)~~ Stadyum 5 ve 7 geldi (11 Aralık; öneri, `ajans/titreme-kalan`; yukarıda): 17 → 13. Kalanlar gerçek sekme (Stadyum 4'te
  köşe bayrağı ile 45° kenar arası, 18'de kayan blok, Fener 16'da dik köşe); yalnız engelin yeri değişirse biter (Kemal'in kararı).
- Fener'in 30 yıldız kilidi (Kemal, 10 Aralık): şimdilik kilitsiz; mağaza çıkışından önce gelir. Kod hazır, kapalı (10 Aralık,
  `ajans/fener-yildiz-kilidi`): çıkıştan önce `src/oyun/turlar.ts` → `KILIT.fenerKilidi` `true` yapılır.
- Dokuların sıkıştırılmış biçimi (KTX2): telefonda doku belleğini azaltır; bu adımda araç yoktu, WebP kullanıldı.
- ~~Hareketli engeller (engeller içinde en son).~~ Geldi (5 Aralık; öneri, `ajans/stadyum-cila`).
- ~~Görsel dil: İllüstratör 2–3 deneme.~~ Karar (Kemal, 19 Kasım): dokulu gerçekçi; prototipte uygulandı (yukarıda).
- Ayın turu ve pul (takvim ayı; geçen ayın turu sonradan bitirilebilir). Stadyum turu Ocak 2027'nin
  ayın turu; ileride Ocak'a başka bir şey alınırsa Mart'a kayabilir.
- Imperial uzun turu.
- Telefon uygulaması; ~~reklam ve reklamsız paket yalnız orada~~ (geçersiz, 9 Aralık). Ödüllü reklam (AdMob) yalnız orada; DK Lite ve
  Cards Club'dan sonra, aynı parçalarla: tek reklam kapısı (`src/reklam/`; web'de ödülü reklamsız verir), AdMob eklentisi (önce yalnız
  Google'ın deneme reklamları), Avrupa izin penceresi ve Ayarlar'da "Gizlilik seçenekleri", ödül düğmesinin yazısı ve "Hayır,
  teşekkürler", günlük sınır DENEME. Hesapları Kemal açar (belge 6.3).
- **Mağaza sürümünde reklamlı hâli yazılacak (veri sorumlusu 14 Aralık'ta geldi: H. Kemal Gündoğdu, Kems Company):** ~~gizlilik, KVKK~~
  (14 Aralık, `ajans/reklam-hukuki`: taslak, hukuki kontrol bekliyor), koşullar; Play'in veri güvenliği, "Reklam içerir" ve hedef kitle formları.
- Yayından önce: mağaza paketi `npm run build:magaza` ile derlenir; gizli deneme girişi (Hakkında → Sürüm → "Deneme kodu", `DENEME_KODU`)
  o pakete girmez (14 Aralık 2026, `docs/deneme-girisi.md`).

## Bitenler

- 2. turun yeri ve Nisan–Haziran 2027'nin ayın turu kararı (Kemal, 5 Aralık): Deniz Feneri ve Fener Burnu.

- Engel şeffaflığı ve uzak kamera (19 Kasım, PR #13 birleşti).
- Par, yıldız, kutlama, ortam, rozetler (19 Kasım, PR #12 birleşti).
- Oynanabilir prototip: delik 3, 1, 7 (19 Kasım, PR #7 birleşti).
- Adım 2: delik 6, 8, 9 (19 Kasım, PR #6 birleşti).
- Adım 1: delik 1, 2, 4, 5 (18 Kasım, PR #4 birleşti).
- 2. delikte taç (uç duvarsız) ve 8. delikte köprü (kenarsız düz beton, 0,6 m) kararları (Kemal, 19 Kasım).
- Stat modeli düzeltildi (19 Kasım; Kemal): çim düzeyi, orta yuvarlak, yaylar, noktalar, köşe bayrakları.
- Huni, sulama başlığı, baraj mankeni kararı (Kemal, 19 Kasım): kalsın, gerçeğe yakın.
- İskelet (16 Kasım, PR #1 birleşti).
- Stadyum turu soruları: Kemal'in 8 cevabı (16 Kasım; tasarım belgesi, kararların geçmişi).
- Ölçek, zemin ve özgün delik kararı (Kemal, 18 Kasım; tasarım belgesi, kararların geçmişi ve 4.8).
- Gerçek ölçüde top ve delik, topu izleyen kamera, kiremit kenar, tribün koltukları kararı (Kemal, 18 Kasım).
- Üç örnek delik (3, 7, 14) ve dilin 18 deliğe yayılma kararı (Kemal, 18 Kasım).
