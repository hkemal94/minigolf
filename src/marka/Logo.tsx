import { m } from '../metinler';
import { LOGO_YOLLARI } from './logoYollari';

// LOGO AİLESİ (marka kiti, 1 Aralık 2026): yazı logosu, DMC monogramı (v3), flama, mühür. Bayrak yok.
// Tek renk: rengi dışarıdan gelir (currentColor). Açık zeminde lacivert, koyu zeminde krem (src/marka/tema.ts → LOGO_RENGI).
// Şekiller SVG dosyalarından aynen (src/marka/logoYollari.ts); burada yalnız boy ve renk verilir, oran korunur.

export type LogoAdi = 'yazi' | 'dmc' | 'flama' | 'muhur';
const YOL = { yazi: LOGO_YOLLARI.YAZI_LOGO, dmc: LOGO_YOLLARI.DMC_MONOGRAM, flama: LOGO_YOLLARI.FLAMA, muhur: LOGO_YOLLARI.MUHUR };

type Ozellik = {
  ad: LogoAdi;
  // Yükseklik (piksel); genişlik logonun kendi oranından gelir.
  boy: number;
  // Koyu zemin: krem logo. Açık zemin (varsayılan): lacivert.
  koyu?: boolean;
  className?: string;
};

export function Logo({ ad, boy, koyu = false, className }: Ozellik) {
  const y = YOL[ad];
  const [, , en, yukseklik] = y.viewBox.split(' ').map(Number);
  return (
    <svg
      viewBox={y.viewBox}
      height={boy}
      width={(boy * en) / yukseklik}
      className={`logo logo-${ad}${className ? ` ${className}` : ''}`}
      style={{ color: koyu ? 'var(--logo-koyu)' : 'var(--logo)' }}
      role="img"
      aria-label={m('oyun.ad')}
      data-logo={ad}
    >
      <path fill="currentColor" fillRule="evenodd" d={y.d} />
    </svg>
  );
}
