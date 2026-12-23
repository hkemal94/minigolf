import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Yollar göreli: aynı derleme alt klasörde de (https://hkemal94.github.io/minigolf/) kök adreste de açılır.
export default defineConfig({
  base: './',
  plugins: [react()],
  // 3B kütüphanesi (Three.js) tek başına büyük; uyarı eşiği ona göre.
  build: { chunkSizeWarningLimit: 1500 },
});
