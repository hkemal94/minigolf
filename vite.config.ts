import { rmSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Mağaza derlemesinde yalnız taslak önizlemelerin kullandığı modeller de paketten çıkar (kodları src/main.tsx'te çıkar).
const TASLAK_DOSYALARI = ['modeller/merkez'];
const taslakDosyalariniCikar = (): Plugin => ({
  name: 'taslak-dosyalarini-cikar',
  apply: 'build',
  closeBundle: () => TASLAK_DOSYALARI.forEach((y) => rmSync(new URL(`dist/${y}`, import.meta.url), { recursive: true, force: true })),
});

// Yollar göreli: aynı derleme alt klasörde de (https://hkemal94.github.io/minigolf/) kök adreste de açılır.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), mode === 'magaza' && taslakDosyalariniCikar()],
  // 3B kütüphanesi (Three.js) tek başına büyük; uyarı eşiği ona göre.
  build: { chunkSizeWarningLimit: 1500 },
}));
