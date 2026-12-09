import type { ReactNode } from 'react';

// İKONLAR (marka kiti sayfa 5, docs/marka/sayfalar/05-ikonlar.png): ince çizgi, yuvarlak uç, tek renk.
// Kodla çizildi (24 × 24 ızgara); kitteki görsel gömülmedi. Renk dışarıdan (currentColor).
// 12 kit ikonu + yardımcı üç ok (geri, ileri, geri al; aynı çizgi) ve "topa dön" (vizör içinde top; 9 Aralık 2026).

export type SimgeAdi =
  | 'anaSayfa'
  | 'ayarlar'
  | 'oyna'
  | 'turlar'
  | 'pullar'
  | 'bayrak'
  | 'top'
  | 'yildiz'
  | 'kupa'
  | 'kilit'
  | 'duraklat'
  | 'harita'
  | 'geri'
  | 'ileri'
  | 'geriAl'
  | 'topaDon';

export const KIT_SIMGELERI: SimgeAdi[] = ['anaSayfa', 'ayarlar', 'oyna', 'turlar', 'pullar', 'bayrak', 'top', 'yildiz', 'kupa', 'kilit', 'duraklat', 'harita'];

// Dişli: 8 diş, dışı 9,3, dibi 7,4 birim.
function disliYolu(): string {
  const n = 8;
  const dis = 9.3;
  const dip = 7.3;
  const p: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const ad = (Math.PI * 2) / n;
    const nokta = (r: number, aa: number) => `${(12 + r * Math.cos(aa)).toFixed(2)} ${(12 + r * Math.sin(aa)).toFixed(2)}`;
    p.push(`${i === 0 ? 'M' : 'L'}${nokta(dip, a - ad * 0.3)}`, `L${nokta(dis, a - ad * 0.17)}`, `L${nokta(dis, a + ad * 0.17)}`, `L${nokta(dip, a + ad * 0.3)}`);
  }
  return p.join(' ') + 'Z';
}
const DISLI = disliYolu();

// Beş köşeli yıldız (dış 9,2, iç 3,8).
export function yildizYolu(cx = 12, cy = 12.4, dis = 9.2, ic = 3.8): string {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? ic : dis;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    p.push(`${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return p.join(' ') + 'Z';
}
const YILDIZ = yildizYolu();

const nokta = (x: number, y: number, r = 0.55) => <circle cx={x} cy={y} r={r} fill="currentColor" stroke="none" />;

const PULLAR_NOKTALARI = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2;
  return [12 + 6.25 * Math.cos(a), 12 + 6.25 * Math.sin(a)];
});
const TOP_NOKTALARI: [number, number][] = [
  [15.6, 10.2], [13.8, 12.2], [16.9, 12.3], [12.2, 14.4], [15.2, 14.3], [17.6, 14.6], [10.9, 16.6], [13.7, 16.5], [16.2, 16.6], [12.4, 18.5], [14.9, 18.4],
];

const ICI: Record<SimgeAdi, ReactNode> = {
  anaSayfa: (
    <>
      <path d="M3 11.6L12 3.8l9 7.8" />
      <path d="M15.6 6.6V4.2h2.2v4.3" />
      <path d="M5.4 9.8v10.4h13.2V9.8" />
      <path d="M10.2 20.2v-5.4h3.6v5.4" />
      {nokta(13, 17.6, 0.5)}
    </>
  ),
  ayarlar: (
    <>
      <path d={DISLI} />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  oyna: <path d="M7.4 4.4v15.2L19.6 12z" />,
  turlar: (
    <>
      <circle cx="12" cy="3.4" r="1.3" />
      <circle cx="12" cy="13.4" r="8.6" />
      <circle cx="12" cy="13.4" r="7" />
      <path d="M12 7.2v1M12 18.6v1M5.8 13.4h1M17.2 13.4h1" />
      <path d="M15.2 10.2l-1.6 4.8-4.8 1.6 1.6-4.8z" />
    </>
  ),
  pullar: (
    <>
      <circle cx="12" cy="12" r="9.4" />
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4.6" />
      {PULLAR_NOKTALARI.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="0.5" fill="currentColor" stroke="none" />
      ))}
    </>
  ),
  bayrak: (
    <>
      <path d="M9 19V3.6" />
      <path d="M9 3.8l9.4 3.6L9 11" />
      <ellipse cx="9.6" cy="19.4" rx="5" ry="1.7" />
    </>
  ),
  top: (
    <>
      <circle cx="12" cy="12" r="9" />
      {TOP_NOKTALARI.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="0.55" fill="currentColor" stroke="none" />
      ))}
    </>
  ),
  yildiz: <path d={YILDIZ} />,
  kupa: (
    <>
      <path d="M7.6 3.6h8.8v4.8a4.4 4.4 0 0 1-8.8 0z" />
      <path d="M7.6 5.2H4.4c0 3.2 1.4 5.2 4 5.6M16.4 5.2h3.2c0 3.2-1.4 5.2-4 5.6" />
      <path d="M12 12.8v3.4" />
      <path d="M9.6 16.2h4.8v2.2H9.6zM7.6 18.4h8.8v2H7.6z" />
    </>
  ),
  kilit: (
    <>
      <path d="M8 10.6V7.6a4 4 0 0 1 8 0v3" />
      <rect x="5.2" y="10.6" width="13.6" height="10" rx="1.4" />
      <circle cx="12" cy="14.6" r="1.3" />
      <path d="M12 15.9v2.3" />
    </>
  ),
  duraklat: (
    <>
      <rect x="6.6" y="4.6" width="3.6" height="14.8" rx="1.1" />
      <rect x="13.8" y="4.6" width="3.6" height="14.8" rx="1.1" />
    </>
  ),
  harita: (
    <>
      <path d="M3.4 6.2l5.6-2 6 2 5.6-2v13.6l-5.6 2-6-2-5.6 2z" />
      <path d="M9 4.2v13.6M15 6.2v13.6" />
      <path d="M6.6 15.4l1.6-3.4M10.4 11.6l2.4 3.4M14.2 13.2l1.6-3.4" strokeDasharray="1.4 1.6" />
      <circle cx="6.2" cy="16.4" r="0.9" />
      <circle cx="17.6" cy="8.4" r="0.9" />
    </>
  ),
  geri: <path d="M15 5l-7 7 7 7" />,
  ileri: <path d="M9 5l7 7-7 7" />,
  // Geri al (5 Aralık 2026): sola dönen kavisli ok.
  geriAl: (
    <>
      <path d="M9.4 5.2L5 9.6l4.4 4.4" />
      <path d="M5.4 9.6h8.4a5.2 5.2 0 0 1 0 10.4H9" />
    </>
  ),
  // Topa dön (9 Aralık 2026): vizörün dört köşesi, ortada top.
  topaDon: (
    <>
      <path d="M4 8.6V4h4.6M15.4 4H20v4.6M20 15.4V20h-4.6M8.6 20H4v-4.6" />
      <circle cx="12" cy="12" r="3.6" />
    </>
  ),
};

export function Simge({ ad, boy = 20, kalinlik = 1.6, className }: { ad: SimgeAdi; boy?: number; kalinlik?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={boy}
      height={boy}
      fill="none"
      stroke="currentColor"
      strokeWidth={kalinlik}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      data-simge={ad}
    >
      {ICI[ad]}
    </svg>
  );
}
