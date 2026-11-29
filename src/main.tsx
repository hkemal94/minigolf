import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/600.css';
import './stil.css';
import { AnaMenu } from './menu/AnaMenu';

// ?maket=<ekran> ile ekran maketleri açılır (öneri, oynanış değil). Maket kodu ayrı yüklenir,
// oyunun kendi ekranına karışmaz.
const adres = new URLSearchParams(window.location.search);
const maket = adres.get('maket');
const Maket = lazy(() => import('./maket/Maket'));

// Adressiz açılış: ana ekran (29 Kasım 2026). ?oyna=1 doğrudan turu açar; oyundan ana ekrana dönülür.
createRoot(document.getElementById('kok')!).render(
  <StrictMode>
    {maket ? (
      <Suspense fallback={null}>
        <Maket ekran={maket} />
      </Suspense>
    ) : (
      <AnaMenu />
    )}
  </StrictMode>,
);
