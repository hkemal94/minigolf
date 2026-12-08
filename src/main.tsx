import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/600.css';
import './stil.css';
import { AnaMenu } from './menu/AnaMenu';
import { temayiUygula } from './marka/tema';
import { gorunumuBaslat } from './oyun/gorunum';

// Renk jetonları tek yerden (src/marka/tema.ts): CSS değişkenleri ilk çizimden önce yazılır.
temayiUygula();
// Yazı boyu ve animasyonları azalt (Ayarlar → Görünüm; 8 Aralık 2026): sayfanın köküne işaret olarak yazılır.
gorunumuBaslat();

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

// Her açılış ana ekran (29 Kasım 2026; 8 Aralık: ?oyna=1 de, yalnız deneme botu ?oyna=1&bot=1 turu doğrudan açar).
createRoot(document.getElementById('kok')!).render(
  <StrictMode>
    {fenerOnizleme ? (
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
