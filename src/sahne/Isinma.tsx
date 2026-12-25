import { useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Object3D } from 'three';

// SAHNE ISINMASI (25 Aralık 2026). Bir nesne ilk çizildiğinde ekran kartı onun programını derler, dokusunu ve köşelerini yükler. Eskiden
// bütün sahne ilk karede birden geliyordu: o tek kare olağan karenin 11 katı sürüyor, ekran donuyordu (ekran kartı olmayan Android 14
// simülatöründe 5 saniye; Android 4 saniyeden sonra "yanıt vermiyor" der). Şimdi nesneler parça parça, tuvalin küçük bir köşesine çizilir;
// hepsi hazır olunca sahne olağan çizimine geçer. Hızlı telefonda birkaç karede biter.
//   Açılışta: "yükleniyor" yazısı ekrandayken; tuvalde görünen bir şey yoktur.
//   gecis verilirse (yavaş telefonda gölgelerin kapanması): oyun eskisi gibi çizilmeye devam eder, yeni hâl arkada ısınır.
const KARE_PAYI = 12; // bir karede ısınmaya ayrılan süre (ms); yavaş telefonda her karede bir nesne

export type Gecis = { yeni: () => void; eski: () => void }; // sahneyi yeni hâline getirir, eski hâline döndürür (yalnız ışık gibi ucuz ayarlar)

const cizilir = (o: Object3D) => 'material' in o && 'geometry' in o;
const gorunur = (o: Object3D | null): boolean => !o || (o.visible && gorunur(o.parent));

export function Isinma({ bitti, gecis }: { bitti: () => void; gecis?: Gecis }) {
  const [surer, setSurer] = useState(true);
  if (!surer) return null;
  return (
    <Isit
      gecis={gecis}
      bitti={() => {
        setSurer(false);
        bitti();
      }}
    />
  );
}

function Isit({ bitti, gecis }: { bitti: () => void; gecis?: Gecis }) {
  const hal = useMemo(() => ({ kalan: null as Object3D[] | null, bitti: false, piksel: new Uint8Array(4) }), []);
  // Öncelik 1: bu bileşen durdukça kareyi R3F değil burası çizer; sahnenin öbür kare işleri (öncelik 0) önce çalışır.
  useFrame(({ gl, scene, camera, size }) => {
    if (!hal.bitti) {
      const hepsi: Object3D[] = [];
      scene.traverse((o) => cizilir(o) && hepsi.push(o));
      hal.kalan ??= hepsi.filter(gorunur);
      const katman = hepsi.map((o) => o.layers.mask);
      for (const o of hepsi) o.layers.mask = 0;
      gecis?.yeni();
      gl.setViewport(0, 0, 32, 32);
      const ctx = gl.getContext();
      const bas = performance.now();
      do {
        const o = hal.kalan.shift();
        const i = o ? hepsi.indexOf(o) : -1;
        if (!o || i < 0) continue; // bu arada sahneden çıkmış
        const kirp = o.frustumCulled;
        o.layers.mask = katman[i];
        o.frustumCulled = false;
        gl.render(scene, camera);
        // Bir piksel okumak ekran kartının bu nesneyi gerçekten bitirmesini bekler; süre böyle doğru ölçülür.
        ctx.readPixels(0, 0, 1, 1, ctx.RGBA, ctx.UNSIGNED_BYTE, hal.piksel);
        o.frustumCulled = kirp;
        o.layers.mask = 0;
      } while (hal.kalan.length && performance.now() - bas < KARE_PAYI);
      hepsi.forEach((o, i) => (o.layers.mask = katman[i]));
      gl.setViewport(0, 0, size.width, size.height);
      gl.setRenderTarget(null); // tuvalin boyu kesirliyse Three.js iki yolda ayrı yuvarlar; görüntü eskisiyle birebir kalsın
      gecis?.eski();
      if (!hal.kalan.length) {
        hal.bitti = true;
        bitti();
      }
    }
    if (gecis) gl.render(scene, camera);
  }, 1);
  return null;
}
