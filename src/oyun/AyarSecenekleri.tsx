import { m, type MetinAnahtari } from '../metinler';
import { renk } from '../sahne/renkler';
import { HALKA_RENKLERI, type HalkaRengi } from './ayarlar';
import './oyun.css';

// Oyuncunun iki ayarı (Kemal, 19 Kasım 2026): kolay mod ve engelin arkasındaki top ile deliğin halkasının rengi.
// Oyunun içindeki küçük menü ve ana ekrandaki Ayarlar aynı satırları gösterir. Seçim telefonda hatırlanır
// (oyuncuAyarlari.ts).
export function AyarSecenekleri({ kolay, setKolay, halkaRengi, setHalkaRengi }: { kolay: boolean; setKolay: (v: boolean) => void; halkaRengi: HalkaRengi; setHalkaRengi: (r: HalkaRengi) => void }) {
  return (
    <>
      <label className="oy-ayar-satir">
        <span>
          <b>{m('oyna.kolayMod')}</b>
          <small>{m('oyna.kolayModAciklama')}</small>
        </span>
        <input type="checkbox" checked={kolay} onChange={(e) => setKolay(e.target.checked)} data-deneme="kolay-mod" />
        <i className="oy-anahtar" aria-hidden="true" />
      </label>
      <div className="oy-ayar-satir" data-deneme="halka-rengi">
        <span>
          <b>{m('oyna.halkaRengi')}</b>
          <small>{m('oyna.halkaRengiAciklama')}</small>
        </span>
        <span className="oy-renkler" role="radiogroup" aria-label={m('oyna.halkaRengi')}>
          {HALKA_RENKLERI.map((r) => (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={halkaRengi === r}
              aria-label={m(`oyna.renk.${r}` as MetinAnahtari)}
              title={m(`oyna.renk.${r}` as MetinAnahtari)}
              className={`oy-renk${halkaRengi === r ? ' secili' : ''}`}
              style={{ background: renk[r] }}
              onClick={() => setHalkaRengi(r)}
              data-renk={r}
            />
          ))}
        </span>
      </div>
    </>
  );
}
