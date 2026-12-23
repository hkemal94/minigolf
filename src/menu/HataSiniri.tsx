import { Component, type ReactNode } from 'react';
import { m } from '../metinler';

// YÜKLEME HATASI (23 Aralık 2026). Oyunun 3B parçası sonradan iner; internet o sırada yoksa ya da açık sekmenin aradığı dosya
// yeni sürümle değiştiyse bütün ekran bomboş kalıyordu. Şimdi hata burada durur: yedek ekran çizilir, ana ekran çalışır.
type Ozellik = { yedek: ReactNode; children: ReactNode };
export class HataSiniri extends Component<Ozellik, { hata: boolean }> {
  state = { hata: false };
  static getDerivedStateFromError() {
    return { hata: true };
  }
  render() {
    return this.state.hata ? this.props.yedek : this.props.children;
  }
}

// Yüklenemeyen parça ancak sayfa yenilenince yeniden istenir; internet yokken sayfa yenilenmez (tarayıcının hata sayfası gelmesin).
export function YuklenemediEkrani({ anaEkran }: { anaEkran: () => void }) {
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
