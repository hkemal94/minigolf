import { StatSahnesi, ORTA_YUVARLAK } from '../maket/StatSahnesi';
import { renk } from '../sahne/renkler';

// Ana ekranın ve tur kartının 3B stat vitrini: Dirlik Stadı'nın kuşbakışı küçük görüntüsü (maketteki gibi).
// Kadraj (Kemal, 19 Kasım 2026): kulüp binası tam görünsün diye bakış binaya doğru kaydırıldı (kayma DENEME;
// maketteki değerle aynı, src/maket/Maket.tsx → KADRAJ_KAYMA).
const KADRAJ_KAYMA: [number, number] = [7.1, -5.5];

export default function Vitrin({ zoom = 3.05, arkaPlan = renk.krem }: { zoom?: number; arkaPlan?: string }) {
  const [x0, , z0] = ORTA_YUVARLAK;
  const x = x0 + KADRAJ_KAYMA[0];
  const z = z0 + KADRAJ_KAYMA[1];
  return <StatSahnesi konum={[x + 70, 75, z + 90]} hedef={[x, 0, z - 4]} zoom={zoom} golgeYaricap={80} arkaPlan={arkaPlan} durgun />;
}
