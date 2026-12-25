# Düzada Minigolf Club · Android paketi (Google Play)

**TASLAK · Kemal onaylayacak.** Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 25 Aralık 2026 (`ajans/android-iskelet`).
Yöntem Cards Club ve DK Lite'taki gibi (Capacitor: oyun paketin içinde durur, internetsiz açılır). Play'e hiçbir şey yüklenmedi.

## Paketin özellikleri

| Alan | Değer | Nerede |
|---|---|---|
| Uygulama kimliği | `company.kems.minigolfclub` **(geçici). Play'e ilk yüklemeden önce Kemal onaylar; yüklendikten sonra değişmez** | `capacitor.config.json`, `android/app/build.gradle`, `araclar/android/deneme-ayari.mjs` |
| Sürüm | 1.0.0 (versionCode 1). Oyunda (Hakkında → Sürüm) "1.0" yazar, buradan okunur | `android/app/build.gradle` |
| Telefondaki ad | **Minigolf Club** (geçici; Cards Club'daki gibi kısa ad. "Düzada Minigolf Club" simgenin altına sığmaz) `[Kemal]` | `android/app/src/main/res/values/strings.xml` |
| Ekran | Dikey, tam ekran; çubuklar kenardan kaydırınca görünür | `AndroidManifest.xml`, `MainActivity.java` |
| Simge | Onaylı uygulama ikonu (`public/ikon/`; Kemal, 30 Kasım) olduğu gibi, köşeleri lacivert. Tek renk katman yok | `res/mipmap-*` |
| Açılış | Lacivert zemin, ortada aynı ikon | `res/values/styles.xml` |
| En düşük / hedef Android | 8.0 (API 26) / API 37 | `android/variables.gradle` |
| İzin | İnternet (Android'in içindeki tarayıcı için; oyun istek göndermez) ve titreşim. İkisi de sorulmadan verilir | `AndroidManifest.xml` |
| Yedekleme | Açık: telefonda Google yedeklemesi açıksa kayıt oyuncunun kendi yedeğine girebilir | `AndroidManifest.xml` |
| Reklam, satın alma | **Yok.** Pakette kodu ya da izni çıkarsa denetim kırmızı olur | `araclar/android/deneme-ayari.mjs` |

**Simge yuvarlak kesilir:** çoğu telefon simgeyi daire yapar; ikonun yeşil çerçevesinin köşeleri kesilir, top ve DMC tam kalır. Çerçevesiz bir ön
katman istenirse ikonun katmanlı hâli hazırlanmalı.

## Paketi üretmek

1. GitHub → **Actions** → **"Android paketi"** → **Run workflow** → `main`. Bugüne kadar çalıştırılmadı.
2. Önce **açılış denemesi** çalışır; hepsi yeşilse aynı paket imzalanır. **Artifacts → minigolf-club-play**: zip'in içinde `app-release.aab`.

**Açılış denemesinden geçmeyen paket imzalanmaz** (Kemal, 24 Aralık 2026). Paket bir kez üretilir (`npm run build:magaza`), içi denetlenir ve
Android 13, 14, 15, 16 simülatöründe denenir:

- ilk açılış, ikinci açılış, uçak modunda açılış; sayfada yakalanmamış hata olmayacak;
- Stadyum'un ve Fener'in ilk deliği: 3B sahne gelir, topa parmakla vurulur, top yuvarlanıp durur;
- geri tuşu Stadyum'da duraklatı, Fener'de ana ekranı açar;
- uygulama kapatılıp uçak modunda açılır, "Devam et" aynı vuruşla aynı yerden sürer, bir vuruş daha yapılır;
- geri tuşu → "Çıkmak istiyor musun?" → "Evet" uygulamayı kapatır;
- ana ekran dört sürümde aynı görünür.

Biri kırmızıysa imza işi hiç çalışmaz; bunu atlatan ayar yoktur. Sonraki her sürümde `versionCode` bir artar.

## Yükleme anahtarı (bir kez; Kemal yapar)

Henüz yok. Anahtar ve parola depoya, belgeye, sohbete yazılmaz; ajansa ve Kol'a verilmez. Yol Cards Club'daki gibi: KKM → Oyunlar → Yayın →
**Anahtarı oluştur**, sonra bu deponun Settings → Secrets and variables → Actions sayfasına dört sır: `UPLOAD_KEYSTORE_BASE64`,
`UPLOAD_KEYSTORE_PASSWORD`, `UPLOAD_KEY_ALIAS`, `UPLOAD_KEY_PASSWORD`.

## Ne denendi (25 Aralık 2026)

| Bakılan | Sonuç |
|---|---|
| Derleme (GitHub) | Hatasız |
| Paketin içi | Adıyla kurulan sınıflar yerinde; reklam kodu, reklam kimliği izni, satın alma yok |
| Android 13, 14, 15, 16 simülatörü | Yukarıdaki adımların hepsi geçti; aynı vuruşta top dört sürümde de aynı yere gitti (`docs/ekranlar/android-iskelet/android-16.jpg`) |

**Denemenin bulduğu iki oyun kusuru (düzeldi, web'de de):**

- **Hızlı vuruş kayboluyordu.** Telefon yavaşken parmağın son hareketi oyuna ayrı haber verilmeyebiliyor; güç eski yerden hesaplanıyor, vuruş kısa
  kalıyor ya da hiç olmuyordu. Artık güç ve yön parmağın kalktığı yerden hesaplanır (Stadyum ve Fener).
- **Tur kartının çubuğu yoktu.** Android'in içindeki eski tarayıcıda (Chrome 124) ana ekrandaki kart sola toplanıyordu.

**Android 14'teki "yanıt vermiyor" (25 Aralık 2026, düzeldi):** üç denemede kırmızı oldu, ikisi aynı nedenden: sahnenin ilk karesi 5 saniye sürdü. Oyun bütün
renk programlarını, dokuları ve gölgeyi o karede birden hazırlatıyordu; ekran kartının işi 4 saniyeyi geçince Android 14 "Buffer processing hung up due to
stuck fence" diye uygulamayı durduruyor (öbür üç sürümde bu uyarı görülmedi).
Oyunda düzeltildi: hazırlık kareler arasına yayıldı (`src/sahne/Isinma.tsx`), topun gök yansıması küçük hazırlanıyor (`src/oyun/dokular.ts`). Yavaş
telefonda çizim kuyruğu da birikmiyor (`src/sahne/KuyrukSiniri.tsx`). Android 14'te en uzun kare 5 saniyeden 2 saniyenin altına indi (son iki
denemede oyun içinde en çok 1,9 ve 1,3 sn); günlükte her adımda "en uzun kare" yazar.
Üçüncüsünde "Devam et" dokunuşu sayfaya ulaşmamıştı; ana ekranın boşuna çizdiği stat görüntüsü sayfayı meşgul ediyordu, o da kalktı.

**Simülatörün sınırı:** ekran kartı yok, 3B'yi işlemci çizer; oyunun gerçek hızı buradan anlaşılmaz. İki turda ekran aynı düzenle (411 × 914), daha az noktayla çizilir;
adımlar ve denetimler aynı. Kemal'in telefonunda önce **Fener'in akıcılığına** bakılsın.

**Denenmedi:** gerçek telefon (hız, titreşim, kamera deliği, simge), imza işi.

**Eski tarayıcı (25 Aralık 2026, gerçek eski Chromium'larla bilgisayarda):** Android'in içindeki tarayıcı Chrome 88'den eskiyse oyun yerine
"Tarayıcını güncelle" sayfası çıkar (`public/tarayici-guncelle.html`, Cards Club'ın metni). 86 ve 87'de sayfa geldi; 88'de ana ekran, Hakkında ve 1. deliğin
3B sahnesi açıldı (`docs/ekranlar/paket-oncesi-eksikler/`).
