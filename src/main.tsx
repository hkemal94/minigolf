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
// Mağaza derlemesinde (.env.magaza) taslak turlar, önizlemeler ve maketler pakete hiç girmez (25 Aralık 2026): koşul derlemede sabitlenir,
// araclar/deneme-denetimi.mjs kalmadığını denetler. Web'de deneme adresleri çalışır.
const TASLAKLAR = import.meta.env.VITE_DENEME_GIRISI !== 'kapali';
const YOK = () => null;
const adres = new URLSearchParams(window.location.search);
const maket = TASLAKLAR && adres.get('maket');
const Maket = TASLAKLAR ? lazy(() => import('./maket/Maket')) : YOK;
// ?marka=1 marka parçalarının tek sayfasını açar (bakmak için; oyunun bir ekranı değil).
const marka = TASLAKLAR && adres.has('marka');
const MarkaSayfasi = TASLAKLAR ? lazy(() => import('./marka/MarkaSayfasi')) : YOK;
// ?fenerOnizleme=1 Fener turu için burun arazisinin önizlemesini açar (öneri, 5 Aralık 2026; oynanış değil, ayrı yüklenir).
const fenerOnizleme = TASLAKLAR && adres.has('fenerOnizleme');
const FenerOnizleme = TASLAKLAR ? lazy(() => import('./fener/FenerOnizleme')) : YOK;
// ?merkezOnizleme=1 Merkez turu Adım 0: meydanın 3B önizlemesi (öneri, 9 Aralık 2026; delik yok, ana ekranda tur kartı yok, ayrı yüklenir).
const merkezOnizleme = TASLAKLAR && adres.has('merkezOnizleme');
const MerkezOnizleme = TASLAKLAR ? lazy(() => import('./merkez/MerkezOnizleme')) : YOK;
// ?tur=zeytinyagi Zeytinyağı fabrikası TASLAK turu: deneme delikleri 1, 3, 6, 10; &delik=N (Kemal, 13 Aralık 2026 soru turu; ana ekranda kartı yok, ayrı yüklenir).
const zeytinyagi = TASLAKLAR && adres.get('tur') === 'zeytinyagi';
const ZeytinyagiTuru = TASLAKLAR ? lazy(() => import('./zeytinyagi/ZeytinyagiTuru')) : YOK;
// ?imperialOnizleme=1 The Imperial Kemsköy TASLAK turu: tek deneme deliği, 17 (Kemal, 22 Aralık 2026; ana ekranda kartı yok, ayrı yüklenir).
const imperialOnizleme = TASLAKLAR && adres.has('imperialOnizleme');
const ImperialTuru = TASLAKLAR ? lazy(() => import('./imperial/ImperialTuru')) : YOK;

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
