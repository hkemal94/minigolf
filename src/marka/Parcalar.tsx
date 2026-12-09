import { useLayoutEffect, type ReactNode, type RefObject } from 'react';
import { yildizYolu } from './Simge';
import './marka.css';

// ARAYÜZ PARÇALARI (marka kiti sayfa 6, docs/marka/sayfalar/06-arayuz-parcalari.png): flama sekme, yıldız rozet,
// kurdele başlık. Hap düğmeler ve çift çizgili kart çerçevesi yalnız CSS (marka.css: .hap, .hap-cizgili, .cift-cerceve).
// Renkler jetonlardan (src/marka/tema.ts); burada renk değeri yazılmaz.

// Flama sekme: seçili olan dolu lacivert, direk tarafında kiremit şerit ve uca yakın kiremit nokta; öbürleri çizgili.
export function FlamaSekme({ secili, children, onClick, ...veri }: { secili: boolean; children: ReactNode; onClick: () => void; [k: `data-${string}`]: string }) {
  return (
    <button type="button" className={`flama-sekme${secili ? ' secili' : ''}`} onClick={onClick} aria-pressed={secili} {...veri}>
      <svg className="flama-sekme-zemin" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M1.5 1.5L98.5 20 1.5 38.5z" vectorEffect="non-scaling-stroke" />
        {secili && <rect className="flama-sekme-serit" x="0" y="0" width="3.6" height="40" />}
      </svg>
      {/* Yazı flamanın geniş gövdesinin ortasında (sivri uç hesaba katılmaz; Kemal, 9 Aralık 2026) */}
      <span className="flama-sekme-govde">
        <span className="flama-sekme-ic">{children}</span>
      </span>
      {secili && <i className="flama-sekme-nokta" aria-hidden="true" />}
    </button>
  );
}

// Flama yazılarını sığdırır: en uzun yazı gövdeye sığmıyorsa bütün flamaların yazısı birlikte küçülür (hepsi aynı boyda kalır).
// kap: flamaların kutusu. Dil ya da ekran eni değişince yeniden ölçülür.
const FLAMA_YAZI_BOYU = 11.5; // px; marka.css → .flama-sekme-ic ile aynı
const FLAMA_EN_KUCUK_YAZI = 8; // px; daha küçüğü okunmaz, yazı o zaman gövdeden biraz taşar
export function useFlamaYazisiSigdir(kap: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const k = kap.current;
    if (!k) return;
    const olc = () => {
      const yazilar = [...k.querySelectorAll<HTMLElement>('.flama-sekme-ic')];
      for (const y of yazilar) y.style.fontSize = '';
      let oran = 1;
      for (const y of yazilar) {
        const govde = y.parentElement!.clientWidth;
        if (y.scrollWidth > govde && govde > 0) oran = Math.min(oran, govde / y.scrollWidth);
      }
      const boy = Math.max(FLAMA_EN_KUCUK_YAZI, Math.floor(FLAMA_YAZI_BOYU * oran * 10) / 10);
      if (oran < 1) for (const y of yazilar) y.style.fontSize = `${boy}px`;
    };
    olc();
    const izle = new ResizeObserver(olc);
    izle.observe(k);
    return () => izle.disconnect();
  });
}

// Yıldız rozet: yeşil (dolu, krem yıldız), lacivert ve kiremit (krem zemin, çift halka); boş: soluk çizgi.
export type RozetRengi = 'yesil' | 'lacivert' | 'kiremit' | 'bos';
const ROZET_YILDIZ = yildizYolu(12, 12.5, 6, 2.5);
export function YildizRozet({ renk, boy = 22, className }: { renk: RozetRengi; boy?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={boy} height={boy} className={`yildiz-rozet yildiz-rozet-${renk}${className ? ` ${className}` : ''}`} aria-hidden="true">
      <circle className="yr-dis" cx="12" cy="12" r="11" />
      <circle className="yr-halka" cx="12" cy="12" r="8.9" />
      <path className="yr-yildiz" d={ROZET_YILDIZ} />
    </svg>
  );
}

// Kurdele başlık: yeşil kurdele, krem yazı ve iç çizgiler. Yazı Poppins (Kemal, 1 Aralık).
export function Kurdele({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`kurdele${className ? ` ${className}` : ''}`}>
      <svg className="kurdele-zemin" viewBox="0 0 260 56" preserveAspectRatio="none" aria-hidden="true">
        <path className="kurdele-kuyruk" d="M2 20H48V50H2L15 35z" />
        <path className="kurdele-kuyruk" d="M258 20H212V50H258L245 35z" />
        <path className="kurdele-kivrim" d="M30 42L48 50V42z" />
        <path className="kurdele-kivrim" d="M230 42L212 50V42z" />
        <path className="kurdele-govde" d="M30 12Q130 0 230 12V42Q130 30 30 42z" />
        <path className="kurdele-cizgi" d="M36 16.5Q130 5.5 224 16.5M36 37.5Q130 26.5 224 37.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="kurdele-yazi">{children}</span>
    </div>
  );
}
