/// <reference types="vite/client" />

// Derleme ayarları (docs/deneme-girisi.md).
// Paketin sürümü (vite.config.ts; src/oyun/surum.ts).
declare const __SURUM__: string;

interface ImportMetaEnv {
  // "kapali": mağaza derlemesi, gizli deneme girişi yok. Boş: web deneme sürümü, giriş açık.
  readonly VITE_DENEME_GIRISI?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
