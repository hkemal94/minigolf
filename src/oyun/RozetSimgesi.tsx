import { m, type MetinAnahtari } from '../metinler';
import type { RozetTuru } from './puan';

// Rozet simgeleri (simgeler DENEME): Tek Vuruş, Par Altı, Tertemiz (adlar: Kemal, 1 Aralık 2026).
// Tur sonu listesi ve ana ekrandaki Ayarlar aynı simgeyi kullanır. Renkleri oyun.css ve menu.css'te (.oy-rozet-simge).
export function RozetSimgesi({ tur, boy = 15 }: { tur: RozetTuru; boy?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={boy} height={boy} className={`oy-rozet-simge oy-rozet-${tur}`} role="img" aria-label={m(`oyna.rozet.${tur}` as MetinAnahtari)} data-rozet={tur}>
      <circle cx="12" cy="12" r="10" />
      {tur === 'tekVurus' && <path d="M9.6 9.4l3-2v9.4" />}
      {tur === 'parAlti' && <path d="M7 7.6h10M12 10.6v6.6M8.8 14.2l3.2 3.2 3.2-3.2" />}
      {tur === 'cezasiz' && <path d="M7.4 12.4l3.2 3.2 6-6.6" />}
    </svg>
  );
}
