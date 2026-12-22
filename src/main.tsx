import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/600.css';
import './stil.css';
import { AnaMenu } from './menu/AnaMenu';
import { temayiUygula } from './marka/tema';
import { gorunumuBaslat } from './oyun/gorunum';
import { menuTikiniBagla } from './ses/ses';

// Renk jetonları tek yerden (src/marka/tema.ts): CSS değişkenleri ilk çizimden önce yazılır.
temayiUygula();
// Yazı boyu ve animasyonları azalt (Ayarlar → Görünüm; 8 Aralık 2026): sayfanın köküne işaret olarak yazılır.
gorunumuBaslat();
// Menü düğmelerinde kodla üretilen yumuşak tık sesi (Kemal, 9 Aralık 2026; src/ses/ses.ts → menuTiki).
menuTikiniBagla();

// ?maket=<ekran> ile ekran maketleri açılır (öneri, oynanış değil). Maket kodu ayrı yüklenir,
// oyunun kendi ekranına karışmaz.
const adres = new URLSearchParams(window.location.search);
const maket = adres.get('maket');
const Maket = lazy(() => import('./maket/Maket'));
// ?marka=1 marka parçalarının tek sayfasını açar (bakmak için; oyunun bir ekranı değil).
const marka = adres.has('marka');
const MarkaSayfasi = lazy(() => import('./marka/MarkaSayfasi'));
// ?fenerOnizleme=1 Fener turu için burun arazisinin önizlemesini açar (öneri, 5 Aralık 2026; oynanış değil, ayrı yüklenir).
const fenerOnizleme = adres.has('fenerOnizleme');
const FenerOnizleme = lazy(() => import('./fener/FenerOnizleme'));
// ?merkezOnizleme=1 Merkez turu Adım 0: meydanın 3B önizlemesi (öneri, 9 Aralık 2026; delik yok, ana ekranda tur kartı yok, ayrı yüklenir).
const merkezOnizleme = adres.has('merkezOnizleme');
const MerkezOnizleme = lazy(() => import('./merkez/MerkezOnizleme'));
// ?tur=zeytinyagi Zeytinyağı fabrikası TASLAK turu: deneme delikleri 1, 3, 6, 10; &delik=N (Kemal, 13 Aralık 2026 soru turu; ana ekranda kartı yok, ayrı yüklenir).
const zeytinyagi = adres.get('tur') === 'zeytinyagi';
const ZeytinyagiTuru = lazy(() => import('./zeytinyagi/ZeytinyagiTuru'));
// ?imperialOnizleme=1 The Imperial Kemsköy TASLAK turu: tek deneme deliği, 17 (Kemal, 22 Aralık 2026; ana ekranda kartı yok, ayrı yüklenir).
const imperialOnizleme = adres.has('imperialOnizleme');
const ImperialTuru = lazy(() => import('./imperial/ImperialTuru'));

// Her açılış ana ekran (29 Kasım 2026; 8 Aralık: ?oyna=1 de, yalnız deneme botu ?oyna=1&bot=1 turu doğrudan açar).
createRoot(document.getElementById('kok')!).render(
  <StrictMode>
    {imperialOnizleme ? (
      <Suspense fallback={null}>
        <ImperialTuru />
      </Suspense>
    ) : zeytinyagi ? (
      <Suspense fallback={null}>
        <ZeytinyagiTuru />
      </Suspense>
    ) : merkezOnizleme ? (
      <Suspense fallback={null}>
        <MerkezOnizleme />
      </Suspense>
    ) : fenerOnizleme ? (
      <Suspense fallback={null}>
        <FenerOnizleme />
      </Suspense>
    ) : marka ? (
      <Suspense fallback={null}>
        <MarkaSayfasi />
      </Suspense>
    ) : maket ? (
      <Suspense fallback={null}>
        <Maket ekran={maket} />
      </Suspense>
    ) : (
      <AnaMenu />
    )}
  </StrictMode>,
);
