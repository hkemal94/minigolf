import { useState } from 'react';
import { m, type MetinAnahtari } from '../metinler';
import { denemeAcikMi, denemeAyarla, denemeKoduDene, surumDokunusu } from '../oyun/deneme';
import { HUKUKI_SAYFALAR, LISANSLAR, bolumler, sayfaBasligi, webAdresi, type HukukiSayfa } from '../hukuk/metinler';
import { Logo } from '../marka/Logo';
import { Simge } from '../marka/Simge';
import { useGeriTusu } from './geriTusu';

// HAKKINDA (çıkışa hazırlık, 8 Aralık 2026; Kemal: menüler ferah ve kompakt, en fazla bir alt seviye). Ayarlar'dan açılan
// tek alt sayfa: oyunun adı, Kems Company, sürüm, destek e-postası; gizlilik politikası, kullanım koşulları, KVKK
// aydınlatma metni, lisanslar ve emeği geçenler. Metinler aynı sayfanın içinde açılır kapanır (yeni sayfa açılmaz).
// Hukuki metinler taslak (src/hukuk/metinler.ts). Sürüm satırına 7 kez art arda dokununca gizli deneme kodu penceresi
// açılır (Kemal, 5 Aralık 2026; src/oyun/deneme.ts; 8 Aralık'a kadar Ayarlar'ın altındaydı).

type Acik = HukukiSayfa | 'lisanslar' | null;

export function HakkindaIcerik() {
  const [acik, setAcik] = useState<Acik>(null);
  const [deneme, setDeneme] = useState(denemeAcikMi);
  const [kodAcik, setKodAcik] = useState(false);
  const ac = (a: Exclude<Acik, null>) => setAcik((o) => (o === a ? null : a));
  // Geri tuşu: açık metin önce kapanır (Kemal, 8 Aralık 2026); kod penceresi kendi geri işini ekler.
  useGeriTusu(() => setAcik(null), acik !== null);

  const satir = (a: Exclude<Acik, null>, baslik: MetinAnahtari) => (
    <button type="button" className="mn-ac-satir" aria-expanded={acik === a} onClick={() => ac(a)} data-deneme={`hakkinda-${a}`}>
      <span>{m(baslik)}</span>
      <Simge ad="ileri" boy={15} kalinlik={1.9} className={`mn-ac-ok${acik === a ? ' acik' : ''}`} />
    </button>
  );

  return (
    <div className="mn-ayar-alan" data-deneme="hakkinda">
      <div className="mn-kart mn-kunye">
        <div className="mn-sirket">{m('oyun.sirket')}</div>
        <Logo ad="yazi" boy={58} className="mn-logo" />
        {/* İmza satırı (10 Aralık 2026, Kemal: her yerde tek tip yazım "Düzada"; metin Kemal'in) */}
        <div className="mn-imza">{m('marka.imza')}</div>
      </div>

      <div className="mn-kart mn-grup-kart">
        {/* Sürüm satırı: 7 kez art arda dokununca gizli deneme kodu penceresi */}
        <div
          className="mn-bilgi-satir"
          data-deneme="surum-satiri"
          onClick={() => {
            if (surumDokunusu() && !deneme) setKodAcik(true);
          }}
        >
          <span>{m('menu.surum')}</span>
          <b>{m('ust.surum')}</b>
        </div>
        {deneme && (
          <div className="mn-bilgi-satir mn-deneme-satir" data-deneme="deneme-acik">
            <span>{m('deneme.acik')}</span>
            <button
              type="button"
              className="hap hap-kucuk hap-cizgili"
              onClick={() => {
                denemeAyarla(false);
                setDeneme(false);
              }}
            >
              {m('deneme.kapat')}
            </button>
          </div>
        )}
        <div className="mn-bilgi-satir">
          <span>{m('hakkinda.destek')}</span>
          {/* Destek e-postası (10 Aralık 2026, Kemal: Kems Company'nin kurumsal adresi); dokununca e-posta açılır */}
          <a className="mn-destek-adres" href={`mailto:${m('hakkinda.destekAdres')}`}>
            {m('hakkinda.destekAdres')}
          </a>
        </div>
      </div>

      <div className="mn-kart mn-grup-kart">
        {HUKUKI_SAYFALAR.map((s) => (
          <div key={s} className="mn-ac-oge">
            {satir(s, sayfaBasligi(s))}
            {acik === s && (
              <div className="mn-hukuk" data-deneme={`hukuk-${s}`}>
                <p className="mn-taslak">{m('hukuk.taslak')}</p>
                {bolumler(s).map(({ b, m: y }) => (
                  <p key={b}>
                    <b>{m(b)}</b>
                    {m(y)}
                  </p>
                ))}
                <p className="mn-hukuk-alt">
                  {m('hukuk.sonGuncelleme')} ·{' '}
                  <a href={webAdresi(s)} target="_blank" rel="noopener">
                    {m('hakkinda.webdeAc')}
                  </a>
                </p>
              </div>
            )}
          </div>
        ))}
        <div className="mn-ac-oge">
          {satir('lisanslar', 'hukuk.lisanslar.baslik')}
          {acik === 'lisanslar' && (
            <dl className="mn-hukuk mn-lisanslar" data-deneme="lisanslar">
              {LISANSLAR.map(({ b, m: y }) => (
                <div key={b}>
                  <dt>{m(b)}</dt>
                  <dd>{m(y)}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {kodAcik && (
        <DenemeKodu
          kapat={() => setKodAcik(false)}
          acildi={() => {
            setKodAcik(false);
            setDeneme(true);
          }}
        />
      )}
    </div>
  );
}

// Gizli deneme anahtarının küçük kod penceresi: 4 haneli kod; doğruysa bu telefon deneme olur.
function DenemeKodu({ kapat, acildi }: { kapat: () => void; acildi: () => void }) {
  const [kod, setKod] = useState('');
  const [yanlis, setYanlis] = useState(false);
  useGeriTusu(kapat);
  const dene = () => {
    if (denemeKoduDene(kod)) acildi();
    else {
      setYanlis(true);
      setKod('');
    }
  };
  return (
    <div className="mn-deneme-ortu" onClick={kapat}>
      <div className="mn-kart mn-deneme-kutu" role="dialog" aria-label={m('deneme.kodBaslik')} onClick={(e) => e.stopPropagation()} data-deneme="deneme-kodu">
        <div className="mn-kutu-baslik">{m('deneme.kodBaslik')}</div>
        <div className="mn-bilgi-not">{m('deneme.kodNot')}</div>
        <input
          className="mn-deneme-giris"
          type="password"
          inputMode="numeric"
          maxLength={4}
          autoComplete="off"
          autoFocus
          aria-label={m('deneme.kodBaslik')}
          value={kod}
          onChange={(e) => setKod(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') dene();
          }}
        />
        <div className="mn-deneme-hata">{yanlis ? m('deneme.yanlis') : ''}</div>
        <div className="mn-deneme-dugmeler">
          <button type="button" className="hap hap-kucuk hap-cizgili" onClick={kapat}>
            {m('deneme.vazgec')}
          </button>
          <button type="button" className="hap hap-kucuk" onClick={dene}>
            {m('deneme.ac')}
          </button>
        </div>
      </div>
    </div>
  );
}
