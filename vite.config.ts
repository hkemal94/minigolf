import { readFileSync, rmSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Mağaza derlemesinde yalnız taslak önizlemelerin kullandığı modeller de paketten çıkar (kodları src/main.tsx'te çıkar).
const TASLAK_DOSYALARI = ['modeller/merkez'];
const taslakDosyalariniCikar = (): Plugin => ({
  name: 'taslak-dosyalarini-cikar',
  apply: 'build',
  closeBundle: () => TASLAK_DOSYALARI.forEach((y) => rmSync(new URL(`dist/${y}`, import.meta.url), { recursive: true, force: true })),
});

// Oyunda yazan sürüm mağazadakiyle hep aynı olsun: tek yerden, Android paketinin ayarından okunur (src/oyun/surum.ts).
const surum = /versionName "([\d.]+)"/.exec(readFileSync(new URL('./android/app/build.gradle', import.meta.url), 'utf8'))?.[1]?.replace(/^(\d+\.\d+)\.0$/, '$1');
if (!surum) throw new Error('android/app/build.gradle içinde versionName bulunamadı');

// En eski tarayıcı: Chrome 88 (Android'in içindeki tarayıcı da odur). index.html'deki bakış bu sınırla aynı olmalı.
const TARAYICILAR = ['es2020', 'chrome88', 'edge88', 'firefox78', 'safari14'];

// Yollar göreli: aynı derleme alt klasörde de (https://hkemal94.github.io/minigolf/) kök adreste de açılır.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), mode === 'magaza' && taslakDosyalariniCikar()],
  // 3B kütüphanesi (Three.js) tek başına büyük; uyarı eşiği ona göre.
  build: { target: TARAYICILAR, chunkSizeWarningLimit: 1500 },
  define: { __SURUM__: JSON.stringify(surum) },
}));
