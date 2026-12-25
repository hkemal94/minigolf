import { Component, type ReactNode } from 'react';
import { m } from '../metinler';

// YÜKLEME HATASI (23 Aralık 2026). Oyunun 3B parçası sonradan iner; internet o sırada yoksa ya da açık sekmenin aradığı dosya
// yeni sürümle değiştiyse bütün ekran bomboş kalıyordu. Şimdi hata burada durur: yedek ekran çizilir, ana ekran çalışır.
type Ozellik = { yedek: ReactNode | ((hata: unknown) => ReactNode); children: ReactNode };
export class HataSiniri extends Component<Ozellik, { hata: unknown; oldu: boolean }> {
  state = { hata: null as unknown, oldu: false };
  static getDerivedStateFromError(hata: unknown) {
    return { hata, oldu: true };
  }
  render() {
    if (!this.state.oldu) return this.props.children;
    const { yedek } = this.props;
    return typeof yedek === 'function' ? yedek(this.state.hata) : yedek;
  }
}

// 3B çizim (WebGL) hiç açılamadı mı: Three.js bunu hatanın yazısında söyler (25 Aralık 2026). İnternetle ilgisi yok, yeniden denemek de
// işe yaramaz; o yüzden kendi yazısı var, "Yeniden dene" yok.
const cizimAcilamadi = (hata: unknown) => hata instanceof Error && /webgl/i.test(hata.message);

// Yüklenemeyen parça ancak sayfa yenilenince yeniden istenir; internet yokken sayfa yenilenmez (tarayıcının hata sayfası gelmesin).
export function YuklenemediEkrani({ hata, anaEkran }: { hata?: unknown; anaEkran: () => void }) {
  if (cizimAcilamadi(hata))
    return (
      <div className="mn-ekran mn-ortala" data-deneme="cizim-acilamadi">
        <div className="mn-kart mn-yuklenemedi" role="alert">
          <b>{m('menu.cizimAcilamadi')}</b>
          <span>{m('menu.cizimAcilamadiNot')}</span>
          <button type="button" className="hap hap-kucuk" onClick={anaEkran} data-deneme="cizim-ana">
            {m('oyna.anaEkran')}
          </button>
        </div>
      </div>
    );
  const dene = () => {
    if (navigator.onLine) window.location.reload();
  };
  return (
    <div className="mn-ekran mn-ortala" data-deneme="yuklenemedi">
      <div className="mn-kart mn-yuklenemedi" role="alert">
        <b>{m('menu.yuklenemedi')}</b>
        <span>{m('menu.yuklenemediNot')}</span>
        <div className="mn-iki-dugme">
          <button type="button" className="hap hap-kucuk hap-cizgili" onClick={anaEkran} data-deneme="yuklenemedi-ana">
            {m('oyna.anaEkran')}
          </button>
          <button type="button" className="hap hap-kucuk" onClick={dene} data-deneme="yeniden-yukle">
            {m('menu.yenidenDene')}
          </button>
        </div>
      </div>
    </div>
  );
}
