import { useState } from 'react';
import { m, type MetinAnahtari } from '../metinler';
import { DENEME_GIRISI, denemeAcikMi, denemeAyarla, denemeKoduDogruMu } from '../oyun/deneme';
import { DENEME_KODU } from '../oyun/ayarlar';
import { HUKUKI_SAYFALAR, LISANSLAR, bolumler, sayfaBasligi, webAdresi, type HukukiSayfa } from '../hukuk/metinler';
import { Logo } from '../marka/Logo';
import { Simge } from '../marka/Simge';
import { SURUM } from '../oyun/surum';
import { useGeriTusu } from './geriTusu';

// HAKKINDA (çıkışa hazırlık, 8 Aralık 2026; Kemal: menüler ferah ve kompakt, en fazla bir alt seviye). Ayarlar'dan açılan
// tek alt sayfa: oyunun adı, Kems Company, sürüm, destek e-postası; gizlilik politikası, kullanım koşulları, KVKK
// aydınlatma metni, lisanslar ve emeği geçenler. Metinler aynı sayfanın içinde açılır kapanır (yeni sayfa açılmaz).
// Hukuki metinler taslak (src/hukuk/metinler.ts). Gizli deneme girişi iki aşamalı (Kemal, 13 Aralık 2026; src/oyun/deneme.ts):
// Sürüm satırı aynı sayfada açılır, içinde "Deneme kodu" düğmesi; ona basınca kod alanı ve "Aç" gelir. 5 Aralık'taki
// 7 dokunuş kalktı. Mağaza derlemesinde (VITE_DENEME_GIRISI=kapali) giriş yok, satırda sürüm numarası yazar.

type Acik = HukukiSayfa | 'lisanslar' | null;

export function HakkindaIcerik() {
  const [acik, setAcik] = useState<Acik>(null);
  const [deneme, setDeneme] = useState(denemeAcikMi);
  // Sürüm satırı açık mı (içinde "Deneme kodu" düğmesi), kod alanı açık mı.
  const [surumAcik, setSurumAcik] = useState(false);
  const [kodAcik, setKodAcik] = useState(false);
  const ac = (a: Exclude<Acik, null>) => setAcik((o) => (o === a ? null : a));
  // Geri tuşu: açık metin önce kapanır (Kemal, 8 Aralık 2026); sonra kod alanı, sonra açık Sürüm satırı.
  useGeriTusu(() => setAcik(null), acik !== null);
  useGeriTusu(() => setSurumAcik(false), DENEME_GIRISI && surumAcik && !kodAcik);
  useGeriTusu(() => setKodAcik(false), DENEME_GIRISI && kodAcik);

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
        {/* Sürüm satırı. Web deneme sürümünde açılır: içinde "Deneme kodu" düğmesi (iki aşamalı giriş, 13 Aralık 2026).
            Deneme modu açıkken düz yazı. Mağaza derlemesinde yalnız sürüm numarası (25 Aralık 2026). */}
        {DENEME_GIRISI && !deneme ? (
          <div className="mn-ac-oge" data-deneme="surum-kutu">
            <button
              type="button"
              className="mn-ac-satir mn-surum-satir"
              aria-expanded={surumAcik}
              onClick={() => {
                setSurumAcik((o) => !o);
                setKodAcik(false);
              }}
              data-deneme="surum-satiri"
            >
              <span>{m('menu.surum')}</span>
              <span className="mn-surum-sag">
                <b>{m('ust.surum')}</b>
                <Simge ad="ileri" boy={15} kalinlik={1.9} className={`mn-ac-ok${surumAcik ? ' acik' : ''}`} />
              </span>
            </button>
            {surumAcik && (
              <div className="mn-ac-ic">
                {kodAcik ? (
                  <DenemeKodu
                    kapat={() => setKodAcik(false)}
                    acildi={() => {
                      setKodAcik(false);
                      setSurumAcik(false);
                      setDeneme(true);
                    }}
                  />
                ) : (
                  <button type="button" className="hap hap-kucuk hap-cizgili mn-deneme-dugme" onClick={() => setKodAcik(true)} data-deneme="deneme-kodu-dugme">
                    {m('deneme.kodBaslik')}
                  </button>
                )}
              </div>
            )}
          </div>
        ) : DENEME_GIRISI ? (
          <div className="mn-bilgi-satir" data-deneme="surum-satiri">
            <span>{m('menu.surum')}</span>
            <b data-deneme="web-deneme-yazisi">{m('ust.surum')}</b>
          </div>
        ) : (
          // Mağaza paketi: sürüm numarası, düz yazı (android/app/build.gradle'dan; src/oyun/surum.ts)
          <div className="mn-bilgi-satir" data-deneme="surum-numarasi">
            <span>{m('menu.surum')}</span>
            <b>{SURUM}</b>
          </div>
        )}
        {DENEME_GIRISI && deneme && (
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
                {/* Reklamlı sürümle birlikte kalkar (Cards Club'daki cümle; Kemal, 24 Aralık 2026) */}
                <p>
                  <b>{m('hukuk.kapaliTest')}</b>
                </p>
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

    </div>
  );
}

// Kod alanı (Sürüm satırının içinde): kod ve "Aç". Doğruysa bu telefon deneme olur; yanlışsa alan sessizce kapanır,
// "Deneme kodu" düğmesi geri gelir (Kemal, 13 Aralık 2026; hata yazısı yok). Büyük-küçük harf önemsiz.
function DenemeKodu({ kapat, acildi }: { kapat: () => void; acildi: () => void }) {
  const [kod, setKod] = useState('');
  const dene = () => {
    if (denemeKoduDogruMu(kod, DENEME_KODU)) {
      denemeAyarla(true);
      acildi();
    } else kapat();
  };
  return (
    <div className="mn-deneme-alan" data-deneme="deneme-kodu">
      <div className="mn-bilgi-not">{m('deneme.kodNot')}</div>
      <div className="mn-deneme-sira">
        <input
          className="mn-deneme-giris"
          type="password"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          autoFocus
          aria-label={m('deneme.kodBaslik')}
          value={kod}
          onChange={(e) => setKod(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') dene();
          }}
          data-deneme="deneme-kodu-giris"
        />
        <button type="button" className="hap hap-kucuk" onClick={dene} data-deneme="deneme-kodu-ac">
          {m('deneme.ac')}
        </button>
      </div>
    </div>
  );
}
