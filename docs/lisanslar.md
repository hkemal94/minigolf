# Lisanslar ve kaynaklar

Oyunda kullanılan hazır model, ses, simge, yazı tipi ve görseller. Her yeni kaynak eklenince
buraya yazılır; kaynağı Kemal'e sorulmadan eklenmez. Modeller yalnız ücretsiz ve ticari
kullanıma açık paketlerden.

| Ne | Nerede | Kaynak | Lisans |
|---|---|---|---|
| Poppins yazı tipi (400 ve 600) | bütün ekranlar | `@fontsource/poppins` paketi (https://fontsource.org/fonts/poppins) | SIL Open Font License 1.1 |
| "Düzada Games" yatay logosu (`src/marka/duzada-games-yatay.svg`; 22 Aralık 2026) | ana ekranın altı | Kems Ajans marka kiti (`marka-kiti/duzada-games/logo/duzada-games_logo-yatay.svg`; Kemal 10 Aralık 2026'da onayladı); dosya değiştirilmedi | Kems Company'nin kendi markası; harfler Poppins'ten yola çevrili (SIL OFL 1.1) |
| Logo ailesi: yazı logosu, DMC monogramı (v3), flama, mühür (`docs/marka/logo/*.svg`; oyunda `src/marka/logoYollari.ts`) | ana ekran, alt ekranların başı, tur sonu skor kartı, `?marka=1` | Kems Ajans hazırladı (Nano Banana tek renk aileden vektöre çevrildi); DMC monogramı v3 Kemal'in dosyası; kaynak `docs/marka/README.md` | Kems Company / Kemal'in; Kemal onayladı (1 Aralık 2026) |
| Uygulama ikonu (`public/ikon/`: 1024, 512, 192, apple-touch-icon 180, favicon 32, 16 ve ico; `public/manifest.webmanifest`) | tarayıcı sekmesi, telefonda ana ekrana ekleme | Kems Ajans hazırladı (lacivert zemin, golf topu üstünde DMC v3); Kemal onayladı (30 Kasım 2026). Görsel değiştirilmedi, yalnız boyutlandırıldı | Kems Company / Kemal'in |
| 12 ikon ve arayüz parçaları (flama sekme, hap düğme, çift çizgili çerçeve, yıldız rozet, kurdele) | bütün ekranlar | kodla çizildi (`src/marka/Simge.tsx`, `src/marka/Parcalar.tsx`); kitin sayfa 5 ve 6'sındaki görsel örnek alındı, görsel gömülmedi. 5 Aralık 2026: yardımcı "geri al" oku aynı çizgiyle eklendi (kodla; dış kaynak yok) | Kems Company / Kemal'in |
| 3B Dirlik Stadı modeli (`public/modeller/dirlik-stadi.glb`) | ekran maketleri ve oyunun kendisi (Stadyum turunun temeli) | Kems Ajans yaptı (Blender), Kemal 16 Kasım'da kullanımını onayladı; kaynak Kems-Ajans `assetler/3b/binalar/dirlik-stadi.glb` (19 Kasım güncellemeleri: saha işaretleri ve çim düzeyi modelde düzeltildi; kulüp binası açık tribün köşesine taşındı, sundurma ve taş duvarda sokak kapısı eklendi, Kems-Ajans PR #182, kaynak commit c95cf4f) | Kemal'in onayı (16 Kasım) |
| 3B Deniz Feneri modeli (`public/modeller/deniz-feneri.glb`: kule, korkuluklu galeri, fener odası, bekçi evi, avlu) | yalnız `?fenerOnizleme=1` (Fener turu arazi önizlemesi, 5 Aralık 2026; öneri) | Kems Ajans yaptı; kaynak Kems-Ajans `assetler/3b/deniz/deniz-feneri.glb`, değiştirilmeden kopyalandı. Kemal 5 Aralık'ta "mevcut fener modeli kalır" dedi (tasarım belgesi 3.4); oyunda kullanımı Fener turu delikleriyle birlikte onaylanır | Kems Company / Kemal'in |
| KKM'nin 3B modelleri, Merkez için (`public/modeller/merkez/`: `binalar/` altında belediye, jandarma karakolu, kahvehane, pazar binası, okul, postane, cami, eczanenin dükkânlı evi ve 13 ev ya da dükkânlı ev modeli; `sokak/cesme.glb`; `bitkiler/` altında yaşlı çınar, zeytin, incir, limon; 26 dosya) | yalnız `?merkezOnizleme=1` (Merkez turu Adım 0, 9 Aralık 2026; öneri) | Kems Ajans yaptı (Blender); KKM deposu `public/modeller/` (KKM'nin ortak bina kütüphanesi, `src/lib/binaKutuphanesi.ts`: "oyunlar uygun olanları kullanır", Kemal 2 Kasım), meshopt ile sıkıştırılmış hâlleri değiştirilmeden kopyalandı. Dış kaynak yok. Oyunda kullanımı Merkez delikleriyle birlikte onaylanır | Kems Company / Kemal'in |
| Merkez önizlemesinin zemini, meydan döşemesi, bordür, yollar, eğimdeki taş kaideler, uzaktaki evlerin basit gövde ve çatısı | yalnız `?merkezOnizleme=1` | kodla çizildi (`src/merkez/MerkezOnizleme.tsx`); yer, rakım, yol ve yapı verisi KKM tek haritasından (`scripts/merkez-veri.py`; Kemal'in kendi haritası). Dokular aşağıdaki tablodan (çim, toprak, beton, taş, ahşap); yeni doku yok | Kems Company / Kemal'in |
| Fener Burnu arazisi, taş set duvarları, maki, zeytin ve kayalar | yalnız `?fenerOnizleme=1` | biçimleri kodla çizildi (`src/fener/arazi.ts`, `src/fener/FenerOnizleme.tsx`); dış model yok. 5 Aralık akşamdan beri dokulu (Kemal: "Stadyum'daki gibi"): dokular aşağıdaki tablodan (toprak, beton, taş, ahşap ve Fener için kuru ot, kaya); maki ve zeytinin yaprakları düz renk. Yön ve uzaklıklar KKM tek haritasından (çıkarım) | Kems Company / Kemal'in |
| Zeytinyağı fabrikası deneme deliği: pist, kenar, avlu döşemesi, sıvalı duvarlar, fabrika binası ve kiremit çatı, kapı ve pencereler, kemerli ara duvar, değirmen taşları ve ezme düzeni, toprak küpler, kesme taş, yalak, sandık, zeytin kasaları, yağ tenekeleri, zeytin ağaçları ve zeytinlik (14 Aralık cilası) | yalnız `?tur=zeytinyagi` (TASLAK tur, tek deneme deliği; 14 Aralık 2026, öneri) | biçimleri kodla çizildi (`src/zeytinyagi/plan.ts`, `src/zeytinyagi/ZeytinyagiTuru.tsx`); dış model yok. Dokular aşağıdaki tablodan (çim, taş, ahşap, toprak; cilada sıva için beton); yeni doku, yeni model, yeni ses yok. Görünüş için örnek: Antigravity'nin 11 Aralık "his" görselleri (Kems-Ajans `gece-turu-gorseller` dalı `gorseller/2026-12-11/antigravity-is2-fabrika-1.jpg`, `-2.jpg`; yapay zekâ taslağı, oyuna konmadı, yalnız yön) | Kems Company / Kemal'in |
| Zeytinyağı fabrikası 3, 6 ve 10: pistler, yol kenarına yatan zeytinler, hasat örtüsü, zeytin kasaları, fabrikanın yola bakan yüzü, yükleme yeri, yağ depoları, kamyonet | yalnız `?tur=zeytinyagi&delik=3`, `6`, `10` (TASLAK tur; 22 Aralık 2026, öneri) | biçimleri kodla çizildi (`src/zeytinyagi/planYeni.ts`, `src/zeytinyagi/YeniDelikler.tsx`); dış model yok. Yükleme yeri, depo ve kamyonetin biçimi ajansın kendi 3B fabrika modelinden örnek alındı (model oyuna konmadı). Yeni doku, model, ses yok | Kems Company / Kemal'in |
| Pul görselleri, **taslak** (`public/pullar/stadyum-1.webp`, `stadyum-2.webp`, `stadyum-3.webp`, `stadyum-buyuk.webp`; 5 Aralık akşama kadar adları `2027-01`, `2027-02`, `2027-03`, `2027-Q1`) | Pullar ekranı ve tur sonu, Stadyum Turu'nun pul serisi (yalnız kazanılan pul renkli görünür) | Kems Ajans İllüstratör'ünün yapay zekâ taslağı, Cloudflare Workers AI ile üretildi (gece turu 5 Aralık 2026; Kems-Ajans `kkm/pullar.json` → minigolf, `gece-turu-gorseller` dalı `gorseller/2026-12-05/pul-mg-2027-*.jpg`). Oyuna konurken zemin saydam yapıldı, 250 × 300 (büyük pul 264 × 320) webp'ye küçültüldü; resmin kendisi değiştirilmedi | Kems Company / Kemal'in; **Kemal henüz onaylamadı** (yapay zekâ taslağı) |
| Fener pul görselleri (`public/pullar/fener-1.webp`, `fener-2.webp`) | Pullar ekranı ve tur sonu, Deniz Feneri ve Fener Burnu serisinin 1. ve 2. pulu (9 Aralık 2026'dan beri; yalnız kazanılan pul renkli) | Kems Ajans İllüstratör'ünün yapay zekâ taslağı, Cloudflare Workers AI ile üretildi (gece turu 5 Aralık 2026; Kems-Ajans `gece-turu-gorseller` dalı `gorseller/2026-12-05/pul-mg-2027-11-yagmurlu-aksam.jpg` → `fener-1`, `pul-mg-2027-04-bahar-yol.jpg` → `fener-2`). Oyuna konurken Stadyum pulları gibi dış zemin saydam yapıldı, oranı korunarak 250 × 300 webp'ye küçültüldü; resmin kendisi değiştirilmedi. 3. pul ve büyük pul aşağıdaki satırda | Kems Company / Kemal'in; **Kemal 8 Aralık 2026'da Fener Turu'na bağlayıp onayladı** (Kems Ajans `kkm/pullar.json` → minigolf, `durum: onayli`) |
| Fener pul görselleri, 3. pul ve büyük pul (`public/pullar/fener-3.webp`, `fener-buyuk.webp`) | Pullar ekranı ve tur sonu, Deniz Feneri ve Fener Burnu serisinin 3. pulu ve büyük pulu (10 Aralık 2026'dan beri; yalnız kazanılan pul renkli) | Yapay zekâ taslağı: Kems Ajans'ın Antigravity kutusunda üretildi (Google Antigravity; Kems-Ajans `gece-turu-gorseller` dalı `gorseller/2026-12-10/antigravity-pul-mg-fener-3-fener-yamaci.jpg` → `fener-3`, `antigravity-pul-mg-fener-buyuk-fener-burnu.jpg` → `fener-buyuk`). Oyuna konurken 1. ve 2. pul gibi dış zemin saydam yapıldı, oranı korunarak 250 × 300 (büyük pul 264 × 320) webp'ye küçültüldü; resmin kendisi değiştirilmedi | Kems Company / Kemal'in; **Kemal 10 Aralık 2026'da onayladı** |

## Dokular (oynanabilir prototip, `public/dokular/`)

Karar (Kemal, 19 Kasım 2026): doku kaynağı yalnız **Poly Haven** (polyhaven.com) ve **ambientCG** (ambientcg.com); ikisi de
CC0 (kamu malı; ticari kullanım serbest, ad yazma zorunluluğu yok). Hepsi 19 Kasım 2026'da 1K JPG olarak indirildi;
oyuna WebP olarak küçültülüp kondu (`scripts/dokulari-hazirla.py`). Her dokudan iki dosya var: renk ve kabartı (normal).

| Doku (dosya) | Nerede | Kaynak | Site | Lisans | İndirme tarihi | Oyundaki hâli |
|---|---|---|---|---|---|---|
| Grass 001 (`cim-renk.webp`, `cim-normal.webp`) | sahanın çimi | https://ambientcg.com/a/Grass001 | ambientCG | CC0 1.0 | 19 Kasım 2026 | renk 1024, kabartı 512 piksel; rengin kontrastı azaltıldı |
| Dirt Floor (`toprak-…`) | toprak zemin (saha çevresi, toprak yol) | https://polyhaven.com/a/dirt_floor | Poly Haven | CC0 1.0 | 19 Kasım 2026 | renk 1024, kabartı 512 |
| Concrete Floor 02 (`beton-…`) | beton (tribün basamakları, badana); bordürde yalnız kabartısı | https://polyhaven.com/a/concrete_floor_02 | Poly Haven | CC0 1.0 | 19 Kasım 2026 | renk 1024, kabartı 512; rengin kontrastı azaltıldı |
| Yellow Stone Wall (`tas-…`) | taş duvar | https://polyhaven.com/a/yellow_stone_wall | Poly Haven | CC0 1.0 | 19 Kasım 2026 | renk 512, kabartı 512 |
| Wood Planks (`ahsap-…`) | ahşap (modelde ahşap olan yerler) | https://polyhaven.com/a/wood_planks | Poly Haven | CC0 1.0 | 19 Kasım 2026 | renk 512, kabartı 512 |
| Withered Grass (`kuruot-…`) | Fener turu önizlemesi: burnun kuru otu ve makinin zemini (yeşil tonla) | https://polyhaven.com/a/withered_grass | Poly Haven | CC0 1.0 | 5 Aralık 2026 | renk 512, kabartı 512; rengin kontrastı azaltıldı (0,8) |
| Rock Surface (`kaya-…`) | Fener turu önizlemesi: yar, kıyı kayalığı, tepedeki kayalık, dağınık kayalar | https://polyhaven.com/a/rock_surface | Poly Haven | CC0 1.0 | 5 Aralık 2026 | renk 512, kabartı 512 |

Stadyum'un on dosyası toplam 0,77 MB; Fener için eklenen dört dosya (kuru ot, kaya) 0,26 MB ve yalnız `?fenerOnizleme=1` yükler (Stadyum yüklemez). Fener önizlemesi Stadyum'un toprak, beton, taş, ahşap dokularını da kullanır, çimi yüklemez. Dokunun rengi modelin kendi rengine göre ayarlanır (çim şeritleri ve taş tonları modeldeki
gibi kalır). Golf topunun gamzeleri, kale filesinin ağı ve toptaki gök yansıması indirilmiş dosya değil; kodla
hesaplanır (`src/oyun/dokular.ts`).

Ortam (maçsız gün; PR #12, 19 Kasım 2026): kuşlar ve uzaktaki insanlar hazır model değil, kodla çizilen düşük çokgenli
biçimler (`src/oyun/Ortam.tsx`); insanların yüzü, üstlerinde yazı ya da logo yok. Rüzgâr (ağaç, çim, bayrak) modelin kendi
malzemesinde hesaplanır. Yıldız ve rozet simgeleri kodla çizilen basit çizgiler (`src/oyun/Oyun.tsx`; 1 Aralık'tan beri yıldızlar `src/marka/Parcalar.tsx`). Bu adımda yeni dış
model, doku, simge, ses ya da yazı tipi eklenmedi.

Saha, bordür, top, tribün koltukları, duş odası (karosu dahil), köprü, antrenman hunisi, 2. delikteki mini kale ve içi top
dolu file (5 Aralık 2026 gece; sulama başlığının yerine, file dokusu da kodla), baraj mankeni, 11. delikteki kum, 10. delikte makette yarı saydam çizilen sundurma ve bina çatısı ve maketlerdeki simgeler kodla çiziliyor (eşyaların üstünde yazı, logo yok; ölçü kaynakları tasarım belgesi 4.8'de);
yeni dış model eklenmedi. Ses yok; hazır görsel yalnız yukarıdaki dokular. 3B stat modeli
oyunda kullanılabilir (Kemal, 16 Kasım); tünel ve soyunma odası modelde yok, eklenecek.

Arka plan (`public/modeller/arka-plan.glb`, 19 Kasım): Kemal'in kendi KKM haritasından (`hkemal94/duzada-harita`)
üretildi; dış kaynak yok.

Telefon uygulaması (25 Aralık 2026): Capacitor (çekirdek, Android, App eklentisi; çekirdeğin küçük bir parçası web'de de) MIT; AndroidX, Gradle
ve Android Gradle eklentisi Apache 2.0.

Yazılım kütüphaneleri (React, Three.js, React Three Fiber, Vite, TypeScript) MIT ve Apache 2.0
lisanslıdır. 8 Aralık 2026'dan beri oyunun içinde de görünürler: Ayarlar → Hakkında → Lisanslar ve emeği geçenler (bu dosyadan
kısa liste; yazılar `src/metinler/tr.json` ve `en.json` → `lisans.<n>`). Bu dosyaya yeni kaynak girince oradaki listeye de satır eklenir.

Ses (8 Aralık 2026): ses ve titreşim altyapısı geldi (`src/ses/ses.ts`). 9 Aralık 2026'dan beri efektler ve yuvarlanma sesi var
(aşağıda "Efektler ve yuvarlanma"); **müzik yok** (Kemal, 9 Aralık: delikte müzik yok). Ses eklenince kaynağı Kemal'e sorulur ve buraya yazılır. Ortam sesi aşağıda. Hukuki sayfalar (`public/gizlilik.html`, `kosullar.html`, `kvkk.html`) dış kaynak kullanmaz.

## Ortam sesleri (`public/sesler/ortam/`; 8 Aralık 2026, öneri `ajans/ortam-sesi`)

Kemal 8 Aralık'ta adayları dinledi ve onayladı ("çok beğendi"; Ajan Kolu iletti). Hepsi **OpenGameArt**'tan, **CC0 1.0** (kamu malı;
ticari kullanım serbest, ad yazma zorunluluğu yok; yazarlar yine de Hakkında → Lisanslar ve emeği geçenler'de). Lisans sayfaları
8 Aralık 2026'da okundu. Oyundaki hâli: kısaltıldı, tek kanala indirildi (32 kHz), seviyesi ayarlandı; "uzak" seslere tiz kısma;
zemin dosyalarının uçları çapraz geçişle bağlandı. Her ses iki biçimde: `.ogg` (Vorbis) ve `.mp3`; tarayıcı birini indirir.
İşleme betiği Kems-Ajans geçici klasöründe (`ortam_isle.py`); indirilen asıl dosyalar depoya girmedi.

| Dosya (oyunda, `.ogg` / `.mp3`) | Ne | Kaynak | Yazar | Lisans |
|---|---|---|---|---|
| `ruzgar-hafif-a`, `ruzgar-hafif-b` | hafif rüzgâr (Stadyum zemini) | [Mild Wind Background Noise](https://opengameart.org/content/mild-wind-background-noise) | Bashar3A | CC0 1.0 |
| `kalabalik-uzak-a`, `kalabalik-uzak-b` | uzaktan boğuk kalabalık (Stadyum, çok kısık) | [Crowd Shouting/Speaking Ambience](https://opengameart.org/content/crowd-shoutingspeaking-ambience) | StarNinjas | CC0 1.0 |
| `dalga-kiyi-a`, `dalga-kiyi-b` | kıyıya vuran küçük dalgalar (Fener zemini) | [Sea and river wave sounds](https://opengameart.org/content/sea-and-river-wave-sounds) | RandomMind | CC0 1.0 |
| `ruzgar-acik-alan-a`, `ruzgar-acik-alan-b` | açık alanda rüzgâr (Fener zemini) | [Park ambiences](https://opengameart.org/content/park-ambiences) | Thimras | CC0 1.0 |
| `circir-aksam-a`, `circir-aksam-b` | akşam cırcır böcekleri (Fener zemini) | [Crickets Ambient Noise](https://opengameart.org/content/crickets-ambient-noise-loopable) | Wolfgang_ | CC0 1.0 |
| `kus-1` … `kus-6` | kısa kuş cıvıltıları (Stadyum, seyrek) | [Ambient Bird Sounds](https://opengameart.org/content/ambient-bird-sounds) | isaiah658 | CC0 1.0 |
| `yaprak-1` … `yaprak-3` | yaprak hışırtısı (Stadyum, seyrek) | [20 Rustles of dry leaves](https://opengameart.org/content/20-rustles-dry-leaves) | qubodup | CC0 1.0 |
| `cocuk-1` … `cocuk-3` | uzaktan çocuk sesleri (Stadyum, seyrek) | [Children voices](https://opengameart.org/content/children-voices) | Yaroslav_Novikov | CC0 1.0 |
| `kopek-1`, `kopek-2` | uzaktan köpek havlaması (iki tur, seyrek) | [Dog barking mono](https://opengameart.org/content/dog-barking-mono) | HaelDB | CC0 1.0 (sayfada OGA-BY 3.0 ile çift lisans; CC0 seçildi) |
| `kedi-1`, `kedi-3` | kedi miyavlaması (iki tur, seyrek) | [Cat Purr & Meow](https://opengameart.org/content/cat-purr-meow) | Kerzoven | CC0 1.0 |
| `kedi-2` | kısa miyav (iki tur, seyrek) | [Meow](https://opengameart.org/content/meow) | IgnasD | CC0 1.0 |
| `marti-1` … `marti-4` | martı çığlıkları (Fener, seyrek) | [Solo Seagull Sound Effects](https://opengameart.org/content/solo-seagull-sound-effects) | Rango Mango | CC0 1.0 |

31 ses × 2 biçim = 62 dosya, toplam 1,73 MB (OGG 0,84 MB, MP3 0,89 MB); en büyüğü 99 KB. Traktör sesi (Wikimedia Commons, CC BY 4.0,
atıf ister) inmedi; gelirse buraya atıfla yazılır.

## Efektler ve yuvarlanma (`public/sesler/efekt/`; 9 Aralık 2026, öneri `ajans/oyun-sesleri`)

Kemal 9 Aralık'ta aday listesinden sonra karar verdi: önerilen adaylar, yuvarlanma tek kayıttan zemine göre, müzik yok. Vuruş ve
deliğe düşme **Freesound**'un herkese açık **önizleme kayıtlarından** (Kemal, 9 Aralık, PR #62'den sonra; asıl dosyanın indirilmesi
giriş istiyor, önizleme istemiyor; `cdn.freesound.org`, 128 kbps mp3). Öbürleri **OpenGameArt**'tan. Hepsi **CC0** (kamu malı; ticari kullanım serbest, ad yazma zorunluluğu yok; yazarlar yine de Hakkında → Lisanslar ve
emeği geçenler'de). Lisans sayfaları 9 Aralık 2026'da okundu ("License(s): CC0"). Oyundaki hâli: kısaltıldı, baştaki ve sondaki
sessizlik kesildi, sonuna kısa sönme, tek kanal (32 kHz), seviyesi ayarlandı. Her ses iki biçimde: `.ogg` (Vorbis) ve `.mp3`. İşleme
betiği Kems Ajans geçici klasöründe (`isle.py`); indirilen asıl dosyalar depoya girmedi.

| Dosya (oyunda, `.ogg` / `.mp3`) | Ne | Kaynak | Yazar | Lisans |
|---|---|---|---|---|
| `yuvarlanma-tahta`, `yuvarlanma-tas`, `yuvarlanma-cim`, `yuvarlanma-kum` | topun yuvarlanma sesi, dört zemin (döngü) | [Bowling Ball Rolling](https://opengameart.org/content/bowling-ball-rolling) (sayfadaki önizleme dosyası `qbr-prev.wav_.mp3`; asıl `.7z` açılamadı) | qubodup | CC0 |
| `carpma-1` … `carpma-3` | kenara, engele çarpma (`wood_hit_01`, `04`, `06`) | [100 CC0 metal and wood SFX](https://opengameart.org/content/100-cc0-metal-and-wood-sfx) | rubberduck | CC0 |
| `su-1`, `su-2` | suya düşme (`splash_10`, `splash_14`) | [40 CC0 water / splash / slime SFX](https://opengameart.org/content/40-cc0-water-splash-slime-sfx) | rubberduck | CC0 |
| `basari` | par altı başarı ezgisi (`WinNylon`, naylon telli gitar) | [Win Jingle](https://opengameart.org/content/win-jingle) | Fupi | CC0 |
| `vurus` | sopa topa vuruyor | [Golf Ball Putt.wav](https://freesound.org/people/lmbubec/sounds/119451/) (Freesound önizleme kaydı) | lmbubec | Creative Commons 0 |
| `delik-1`, `delik-2` | top deliğe düşüyor (kayıttaki iki ayrı düşüş) | [Golf ball in hole.wav](https://freesound.org/people/Scottrex05/sounds/593482/) (Freesound önizleme kaydı) | Scottrex05 | Creative Commons 0 |
| `tur-sonu` | tur sonu ezgisi (`Cozy Puzzle Clear (Jingle)`) | [Cozy Puzzle Jingle & Result](https://opengameart.org/content/cozy-puzzle-jingle-result) | MintoDog | CC0 |

Yuvarlanma: kaydın düzgün kısmı (2,5–8 sn) alındı, golf topu boyuna 1,5 kat tizleştirildi, seviyesi düzlendi, uçları çapraz geçişle döngü
yapıldı (3,15 sn). Tahta: bu hâli. Taş: pes kısıldı, tiz açıldı (daha sert ve parlak). Çim: alçak geçiren süzgeç, daha kısık. Kum: tizi
kısılmış kayıt + üstüne kodla üretilen tiz gürültü (hışırtı). Kemal'in seçtiği kayıt (Freesound 707545, LiezelDippenaar, CC0) indirilemedi:
Freesound indirmesi giriş istiyor.

**Menü tık** dosya değil: **kodla üretildi** (`src/ses/ses.ts` → `menuTiki`; kısa ton + çok kısa gürültü, "tahta blok"; Kemal, 9 Aralık).
Dış kaynak yok, lisans gerekmez. (Adaylar indirilemedi: Kenney sitesi bu ortamdan erişime kapalı, 403.)

### Turlara göre sesler (22 Aralık 2026, öneri `ajans/sesler-tura-gore`)

Kemal ses adaylarını dinledi: hepsi farklı yerlere uyabilir, tura göre kullanılsın; tur sonu tek ses. Hangi turda hangisinin çaldığı tek dosyada:
`src/ses/turSesleri.ts`. Hepsi Freesound'un herkese açık önizleme kayıtları, **CC0 1.0** (lisans her kaydın kendi sayfasından 22 Aralık 2026'da
okundu). Oyundaki hâli: kısaltıldı, tek kanal (32 kHz), seviyesi bugünkü seslerle eşitlendi (telefon hoparlörünün duyurduğu 300 Hz üstünde).
`carpma-masa`nın kaydı çok pesti (telefonda neredeyse duyulmuyordu): pesi kısıldı, üst sesleri açıldı. Tur sonu adayları oyuna girmedi.

| Dosya (oyunda, `.ogg` / `.mp3`) | Ne | Kaynak | Yazar | Lisans | Nerede |
|---|---|---|---|---|---|
| `vurus-minigolf`, `delik-minigolf` | minigolf topuna vuruş; aynı kayıttan top deliğe giriyor | Minigolf putt, right into the hole, [freesound.org/s/512505](https://freesound.org/s/512505/) (önizleme kaydı) | pfranzen | CC0 1.0 | Zeytinyağı (vuruş ve delik), Imperial (taş ve çimde vuruş) |
| `vurus-putt`, `delik-putt` | golf topuna vuruş; aynı kayıttan top deliğe giriyor | golf_putting, [freesound.org/s/21878](https://freesound.org/s/21878/) (önizleme kaydı) | inbeeld | CC0 1.0 | Fener |
| `vurus-tahta` | yumuşak tahta blok | Woodblock-soft, [freesound.org/s/692828](https://freesound.org/s/692828/) (önizleme kaydı) | hollandm | CC0 1.0 | Imperial; bütün taslak turlarda tahta zeminde vuruş |
| `carpma-tahta-blok` | tahta bloğa vuruş | wood block, [freesound.org/s/218461](https://freesound.org/s/218461/) (önizleme kaydı) | thomasjaunism | CC0 1.0 | Zeytinyağı |
| `carpma-balsa` | balsa tahtaya vuruş | Balsa hit 5, [freesound.org/s/186405](https://freesound.org/s/186405/) (önizleme kaydı) | LloydEvans09 | CC0 1.0 | Fener |
| `carpma-masa` | ahşap masaya vuruş | Wooden Desk Hit, [freesound.org/s/485238](https://freesound.org/s/485238/) (önizleme kaydı) | Joao_Janz | CC0 1.0 | Imperial |
| `delik-misket` | misket plastik kaba düşüyor | Marble in plastic cup, [freesound.org/s/759548](https://freesound.org/s/759548/) (önizleme kaydı) | Valerie-Viveg | CC0 1.0 | Imperial |
| `su-damla` | su damlası | water drop, [freesound.org/s/683102](https://freesound.org/s/683102/) (önizleme kaydı) | florianreichelt | CC0 1.0 | Zeytinyağı (sulu delik gelince çalar) |
| `su-cesme` | tek damla sıçraması | Slow Single Water Drop Splash, [freesound.org/s/792932](https://freesound.org/s/792932/) (önizleme kaydı) | qubodup | CC0 1.0 | Imperial (sulu delik gelince çalar) |
| `su-sicrama` | su sıçraması | Water drop (splash), [freesound.org/s/451126](https://freesound.org/s/451126/) (önizleme kaydı) | bolkmar | CC0 1.0 | Fener |

Stadyum'un sesleri ve bütün turlarda ortak olanlar (tur sonu, başarı, menü, yuvarlanma) yukarıdaki tabloda.

52 dosya, toplam 0,61 MB; en büyüğü 46 KB.

## Model sıkıştırma (8 Aralık 2026, Kemal onayladı)

Stat ve fener modelleri (`public/modeller/dirlik-stadi.glb`, `deniz-feneri.glb`) meshoptimizer ile küçültüldü
(`scripts/modelleri-kucult.mjs`); arka plan (`arka-plan.glb`) zaten öyleydi. Görünüş aynı; yeni model, doku ya da görsel eklenmedi.
Asıl (sıkıştırılmamış) modeller Kems-Ajans'ta ve bu deponun git geçmişinde durur.

| Ne | Nerede | Kaynak | Lisans |
|---|---|---|---|
| meshoptimizer çözücüsü (`meshopt_decoder.module.js`) | oyunun içinde: sıkıştırılmış modelleri açar (`src/sahne/meshopt.ts`) | Three.js paketinin içinde geliyor (`three/examples/jsm/libs/`; meshoptimizer 1.1, Arseny Kapoulkine); ek bağımlılık yok | MIT (dosyanın başında yazıyor) |
| meshoptimizer 1.3 (npm `meshoptimizer`) | yalnız modelleri hazırlarken; oyuna girmez, depoya bağımlılık olarak eklenmedi | https://github.com/zeux/meshoptimizer | MIT (paketin LICENSE.md'si, © 2016-2026 Arseny Kapoulkine) |
| glTF Transform 4.5 (npm `@gltf-transform/core`, `extensions`, `functions`) | yalnız modelleri hazırlarken; oyuna girmez, depoya bağımlılık olarak eklenmedi | https://github.com/donmccurdy/glTF-Transform | MIT (paketin LICENSE'ı, © Don McCurdy) |

gltfpack 1.3 (meshoptimizer'ın aracı, MIT) da denendi; fenerin kulesini yuvarlamadan bırakamadığı için kullanılmadı.
