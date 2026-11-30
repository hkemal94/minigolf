import { m, type MetinAnahtari } from '../metinler';
import { Logo } from './Logo';
import { KIT_SIMGELERI, Simge } from './Simge';
import { FlamaSekme, Kurdele, YildizRozet } from './Parcalar';
import { PALET } from './tema';
import './marka.css';

// ?marka=1 · oyundaki marka parçalarının tek sayfası (Kemal'in bakması için; oyunun bir ekranı değil).
// Logolar, renkler, 12 ikon ve arayüz parçaları oyundaki bileşenlerin kendisiyle çizilir.
export default function MarkaSayfasi() {
  const hic = () => {};
  return (
    <div className="mk-marka">
      <Kurdele>{m('marka.baslik')}</Kurdele>
      <section>
        <h2>{m('marka.logolar')}</h2>
        <div className="mk-marka-logolar">
          <Logo ad="yazi" boy={52} />
          <Logo ad="dmc" boy={46} />
          <Logo ad="flama" boy={34} />
          <Logo ad="muhur" boy={52} />
        </div>
        <div className="mk-marka-logolar koyu">
          <Logo ad="yazi" boy={52} koyu />
          <Logo ad="dmc" boy={46} koyu />
          <Logo ad="flama" boy={34} koyu />
          <Logo ad="muhur" boy={52} koyu />
        </div>
      </section>
      <section>
        <h2>{m('marka.renkler')}</h2>
        <div className="mk-marka-renkler">
          {Object.entries(PALET).map(([ad, deger]) => (
            <div key={ad}>
              <i style={{ background: deger }} />
              <span>{m(`marka.renk.${ad}` as MetinAnahtari)}</span>
              <small>{deger}</small>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>{m('marka.ikonlar')}</h2>
        <div className="mk-marka-ikonlar">
          {KIT_SIMGELERI.map((s) => (
            <div key={s}>
              <Simge ad={s} boy={30} kalinlik={1.4} />
              <span>{m(`marka.ikon.${s}` as MetinAnahtari)}</span>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>{m('marka.parcalar')}</h2>
        <div className="mk-marka-sekmeler">
          <FlamaSekme secili onClick={hic}>
            {m('maket.menu.oyna')}
          </FlamaSekme>
          <FlamaSekme secili={false} onClick={hic}>
            {m('maket.menu.turlar')}
          </FlamaSekme>
          <FlamaSekme secili={false} onClick={hic}>
            {m('maket.menu.ayarlar')}
          </FlamaSekme>
        </div>
        <div className="mk-marka-iki">
          <div className="mk-marka-haplar">
            <button type="button" className="hap">{m('maket.menu.oyna')}</button>
            <button type="button" className="hap hap-cizgili">{m('maket.menu.oyna')}</button>
            <button type="button" className="hap">{m('maket.menu.turlar')}</button>
            <button type="button" className="hap hap-cizgili">{m('maket.menu.turlar')}</button>
          </div>
          <div className="mk-marka-kart cift-cerceve">
            <button type="button" className="hap hap-kucuk">{m('maket.menu.oyna')}</button>
          </div>
        </div>
        <div className="mk-marka-rozetler">
          <YildizRozet renk="yesil" boy={44} />
          <YildizRozet renk="lacivert" boy={44} />
          <YildizRozet renk="kiremit" boy={44} />
          <YildizRozet renk="bos" boy={44} />
        </div>
      </section>
    </div>
  );
}
