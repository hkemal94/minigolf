# Gizli deneme girişi: iki aşama, mağaza derlemesinde yok

Kemal, 13 Aralık 2026: "Oyunlardaki deneme kodları için 7 kere falan basmak istemiyorum. Bulması 2 aşamalı
olsun: ayarlardan bir yere girelim, onun içinde bir butona basınca şifre alanı gelsin, orada da basit bir
şifre olsun." Yöntem DK Lite'takiyle aynı (DK Lite `docs/deneme-girisi.md`, #108). Tasarım belgesi: Kararların
geçmişi, 13 Aralık; 5.5 Hakkında.

## Oyunda nasıl açılır (web deneme sürümü)

1. Ayarlar → **Hakkında** → **Sürüm · Deneme sürümü** satırı (yanında küçük ok). Satır aynı sayfada açılır
   (Hakkında'nın öbür satırları gibi; ikinci alt seviye yok).
2. İçinde **Deneme kodu** düğmesi.
3. Düğmeye basınca kod alanı ve **Aç** düğmesi gelir. Kod: `komuta` (büyük-küçük harf önemsiz).
4. Doğru kodda alan kapanır, "Deneme modu açık · Kapat" satırı görünür; turların yıldız kilidi açık sayılır
   (delikleri henüz olmayan tur yine oynanmaz). Bu telefonda hatırlanır.
5. Yanlış kodda alan sessizce kapanır, düğme geri gelir (hata yazısı yok).

Deneme modu açıkken Sürüm satırı düz yazıdır; "Kapat"a basınca yine açılır hâle gelir.

**Gerçek bir kilit değil.** Kod oyunun kaynağında (`src/oyun/ayarlar.ts` → `DENEME_KODU`) düz yazıyla durur ve web
sürümünün dosyalarında da okunabilir. Amacı yalnız sıradan oyuncunun yanlışlıkla açmaması.

**Kod:** DK Lite'ta Kemal'in 13 Aralık'ta seçtiği `komuta` (anahtar dört oyunda aynı; 5 Aralık kararı). Kemal
Minigolf için başka bir kod seçerse yalnız `DENEME_KODU` satırı değişir.

## Hangi derlemede var

| Derleme | Komut | Giriş |
|---|---|---|
| Web deneme sürümü (GitHub Pages, `.github/workflows/yayinla.yml`) | `npm run build` | **Var** |
| Mağaza paketi (ileride; Play, App Store) | `npm run build:magaza` | **Yok** |

Ayar tek bir derleme değişkeni: `VITE_DENEME_GIRISI` (`src/oyun/deneme.ts` → `DENEME_GIRISI`). Değeri `kapali` ise
giriş yok; başka her değerde ya da hiç yazılmamışsa var. `npm run build:magaza` değişkeni depodaki `.env.magaza`
dosyasından okur (`vite build --mode magaza`).

Mağaza derlemesinde:

- Hakkında'da Sürüm satırı düz yazı: sürüm numarası (25 Aralık 2026; `android/app/build.gradle` → `versionName`, `src/oyun/surum.ts`). Açılmaz, deneme girişi yok.
- Taslak turlar, önizlemeler ve maketler (`?maket=…`, `?marka=1`, `?fenerOnizleme=1`, `?merkezOnizleme=1`, `?tur=zeytinyagi`, `?imperialOnizleme=1`)
  ve yalnız onların modelleri yok (25 Aralık 2026; `src/main.tsx`, `vite.config.ts`). `araclar/deneme-denetimi.mjs` ikisini de denetler.
- "Deneme sürümü" yazısı (ana ekran, oyun) yok; tur sonunda "Tur bitti" ve "Rozetler" yazar (`src/oyun/deneme.ts` → `WEB_DENEMESI`).
- Telefonda eskiden kalmış "deneme modu açık" kaydı olsa bile deneme modu açılmaz.
- Kod ve girişin parçaları pakete hiç girmez.
- Derlemenin sonunda `araclar/deneme-denetimi.mjs` paketi tarar: kod ya da girişin parçaları kalmışsa derleme
  hata verir.
