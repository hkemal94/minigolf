import { useLayoutEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { Vector3 } from 'three';
import { StatSahnesi, ORTA_YUVARLAK } from '../maket/StatSahnesi';
import { renk } from '../sahne/renkler';

// Ana ekranın ve tur kartının 3B stat vitrini: Dirlik Stadı'nın kuşbakışı küçük görüntüsü (maketteki gibi).
// Kadraj (Kemal, 19 Kasım 2026): kulüp binası tam görünsün diye bakış binaya doğru kaydırıldı (kayma DENEME;
// maketteki değerle aynı, src/maket/Maket.tsx → KADRAJ_KAYMA).
const KADRAJ_KAYMA: [number, number] = [7.1, -5.5];
// Görüntünün en üst ve en alt noktası: sol üst ışık direğinin tepesi (fenerleriyle) ve zeminin kameraya yakın köşesi.
const EN_UST = new Vector3(-7, 24, -66);
const EN_ALT = new Vector3(112, 0, 24);
const PAY = 4; // üstte ve altta boşluk (ekran noktası)

// Vitrin alçak kalınca (kısa telefon) direğin tepesi kesiliyordu (25 Aralık 2026). Boyu yetiyorsa görüntü yalnız direk sığacak kadar
// aşağı iner; yetmiyorsa stat sığacak kadar küçülür. Uzun telefonda görüntü aynı kalır.
function DikeySigdir({ konum, hedef, zoom }: { konum: [number, number, number]; hedef: [number, number, number]; zoom: number }) {
  const camera = useThree((s) => s.camera);
  const boy = useThree((s) => s.size.height);
  const ciz = useThree((s) => s.invalidate);
  const [kx, ky, kz] = konum;
  const [hx, hy, hz] = hedef;
  useLayoutEffect(() => {
    camera.position.set(kx, ky, kz);
    camera.lookAt(hx, hy, hz);
    const yukari = new Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
    const y = (n: Vector3) => n.clone().sub(camera.position).dot(yukari);
    const [ust, alt] = [y(EN_UST), y(EN_ALT)];
    camera.zoom = Math.min(zoom, Math.max(0.1, (boy - 2 * PAY) / (ust - alt)));
    const yari = (boy / 2 - PAY) / camera.zoom;
    camera.position.addScaledVector(yukari, Math.max(0, ust - yari));
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    ciz();
  }, [camera, boy, ciz, kx, ky, kz, hx, hy, hz, zoom]);
  return null;
}

export default function Vitrin({ zoom = 3.05, arkaPlan = renk.krem, sigdir = false }: { zoom?: number; arkaPlan?: string; sigdir?: boolean }) {
  const [x0, , z0] = ORTA_YUVARLAK;
  const x = x0 + KADRAJ_KAYMA[0];
  const z = z0 + KADRAJ_KAYMA[1];
  const konum: [number, number, number] = [x + 70, 75, z + 90];
  const hedef: [number, number, number] = [x, 0, z - 4];
  return (
    <StatSahnesi konum={konum} hedef={hedef} zoom={zoom} golgeYaricap={80} arkaPlan={arkaPlan} durgun>
      {sigdir && <DikeySigdir konum={konum} hedef={hedef} zoom={zoom} />}
    </StatSahnesi>
  );
}
