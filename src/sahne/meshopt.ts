import type { Loader } from 'three';
import type { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

// Model dosyaları meshopt ile sıkıştırılmış (8 Aralık 2026; scripts/modelleri-kucult.mjs). Her GLTFLoader açılışı
// çözücüyü buradan bağlar: useLoader(GLTFLoader, yol, meshoptBagla). Çözücü three.js paketinin içinde (ek bağımlılık yok).
export function meshoptBagla(yukleyici: Loader) {
  (yukleyici as GLTFLoader).setMeshoptDecoder(MeshoptDecoder);
}
