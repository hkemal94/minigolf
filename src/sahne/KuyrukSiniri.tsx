import { useEffect } from 'react';
import { addAfterEffect, useThree } from '@react-three/fiber';

// ÇİZİM KUYRUĞU (25 Aralık 2026). Yavaş telefonda ekran kartı yetişemeyince sayfa yeni kareleri arkasına dizer: ekran, parmağın iki üç kare
// gerisinde kalır ve telefonun kendi çizimi de o kuyruğu bekler (Android 14 simülatöründe bir bekleme 4 saniyeyi geçti; Android bunu donma
// sayar). Kare YAVAS_MS'den uzun sürüyorsa bir sonrakine geçmeden ekran kartının bitirmesi beklenir (bir piksel okunur); kuyruk oluşmaz.
// Hızlı telefonda hiçbir şey yapmaz; görüntü iki durumda da aynı.
const YAVAS_MS = 100;

export function KuyrukSiniri() {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const piksel = new Uint8Array(4);
    let once = performance.now();
    return addAfterEffect(() => {
      const simdi = performance.now();
      const yavas = simdi - once > YAVAS_MS;
      once = simdi;
      if (!yavas) return;
      const c = gl.getContext();
      if (!c.isContextLost()) c.readPixels(0, 0, 1, 1, c.RGBA, c.UNSIGNED_BYTE, piksel);
    });
  }, [gl]);
  return null;
}
