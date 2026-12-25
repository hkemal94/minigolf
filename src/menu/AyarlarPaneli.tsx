import { WEB_DENEMESI } from '../oyun/deneme';
import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { DILLER, dilSec, m, seciliDil, type Dil, type MetinAnahtari } from '../metinler';
import { CILA, KURAL, PUAN } from '../oyun/ayarlar';
import { RozetSimgesi } from '../oyun/RozetSimgesi';
import { AyarSecenekleri } from '../oyun/AyarSecenekleri';
import { halkaOku, halkaYaz, kolayOku, kolayYaz } from '../oyun/oyuncuAyarlari';
import { sesAyarla, sesAyari, sesDosyasiVar, type SesAyari } from '../ses/ses';
import { ANIMASYONLAR, YAZI_BOYLARI, animasyonOku, animasyonYaz, renkKorluguOku, renkKorluguYaz, yaziBoyuOku, yaziBoyuYaz, type Animasyon, type YaziBoyu } from '../oyun/gorunum';
import { Simge } from '../marka/Simge';
import { useGeriTusu } from './geriTusu';
import { YildizRozet } from '../marka/Parcalar';
import './menu.css';

// AYARLAR PANELİ (çıkışa hazırlık, 8 Aralık 2026): kendi başına duran parça. Ana menünün Ayarlar ekranı başlık ve alt menüyle
// sarar (src/menu/AnaMenu.tsx); başka bir ekran da aynı paneli açabilir. Yalnız "Hakkında" satırına basınca ne olacağını
// açan ekran verir (hakkindaAc). Panel kendi alanında kayar (.mn-ayar-alan).

// Küçük yıldız dizisi (oyundaki gibi; en çok 3): kazanılan yeşil rozet, öbürü soluk.
function Yildizlar({ adet }: { adet: number }) {
  return (
    <span className="mn-yildizlar" role="img" aria-label={m('oyna.yildiz', adet, 3)}>
      {[0, 1, 2].map((i) => (
        <YildizRozet key={i} renk={i < adet ? 'yesil' : 'bos'} boy={16} />
      ))}
    </span>
  );
}

// e) Ayarlar (çıkışa hazırlık, 8 Aralık 2026; Kemal: ferah ve kompakt, gruplu başlıklar, en fazla bir alt seviye):
// Oynanış (kolay mod, halka rengi), Ses (müzik, efektler, ses seviyesi, ortam sesi ve seviyesi; 8 Aralık), Titreşim, Görünüm (yazı boyu, animasyonları
// azalt), Dil, Yardım (nasıl oynanır, yıldız ve rozet: aynı sayfada açılır kapanır) ve Hakkında (tek alt sayfa).
// Sürüm satırı ve gizli deneme anahtarı Hakkında'ya taşındı. Hepsi telefonda hatırlanır.
function Grup({ baslik, children }: { baslik: MetinAnahtari; children: ReactNode }) {
  return (
    <section className="mn-grup" data-deneme={`grup-${baslik}`}>
      <h2 className="mn-grup-baslik">{m(baslik)}</h2>
      <div className="mn-kart mn-grup-kart">{children}</div>
    </section>
  );
}

// Küçük hap seçenekler (dil, yazı boyu, animasyon): seçili olan dolu lacivert.
function Secenekler<T extends string>({ ad, secenekler, secili, sec, yazi, deneme }: { ad: string; secenekler: readonly T[]; secili: T; sec: (v: T) => void; yazi: (v: T) => string; deneme: string }) {
  return (
    <span className="mn-dil" role="radiogroup" aria-label={ad} data-deneme={deneme}>
      {secenekler.map((v) => (
        <button key={v} type="button" role="radio" aria-checked={secili === v} className={`mn-dil-dugme${secili === v ? ' secili' : ''}`} onClick={() => sec(v)} data-secenek={v}>
          {yazi(v)}
        </button>
      ))}
    </span>
  );
}

function Anahtar({ baslik, not, acik, degis, deneme }: { baslik: MetinAnahtari; not?: string; acik: boolean; degis: (v: boolean) => void; deneme: string }) {
  return (
    <label className="oy-ayar-satir">
      <span>
        <b>{m(baslik)}</b>
        {not && <small>{not}</small>}
      </span>
      <input type="checkbox" checked={acik} onChange={(e) => degis(e.target.checked)} data-deneme={deneme} />
      <i className="oy-anahtar" aria-hidden="true" />
    </label>
  );
}

// hakkindaAc verilmezse Hakkında satırı görünmez (oyundaki duraklat ekranı; src/oyun/Duraklat.tsx, 9 Aralık 2026).
// dilDegisti: paneli açan ekran kendi yazılarını (başlık, alt menü) yeni dilde çizsin diye çağrılır.
export function AyarlarPaneli({ hakkindaAc, dilDegisti }: { hakkindaAc?: () => void; dilDegisti?: () => void }) {
  const [kolay, setKolay] = useState(kolayOku);
  const [halkaRengi, setHalkaRengi] = useState(halkaOku);
  useEffect(() => kolayYaz(kolay), [kolay]);
  useEffect(() => halkaYaz(halkaRengi), [halkaRengi]);
  const [ses, setSes] = useState<SesAyari>(sesAyari);
  const sesDegis = (d: Partial<SesAyari>) => {
    const yeni = { ...ses, ...d };
    sesAyarla(yeni);
    setSes(yeni);
  };
  const [yazi, setYazi] = useState<YaziBoyu>(yaziBoyuOku);
  const [animasyon, setAnimasyon] = useState<Animasyon>(animasyonOku);
  const [renkKorlugu, setRenkKorlugu] = useState(renkKorluguOku);
  const [yardim, setYardim] = useState<'tarif' | 'puan' | null>(null);
  // Geri tuşu: açık yardım metni önce kapanır (Kemal, 8 Aralık 2026).
  useGeriTusu(() => setYardim(null), yardim !== null);
  // Dil değişince bu ekran yeniden çizilir; öbür ekranlar açılırken zaten seçili dili okur.
  const [dil, setDil] = useState<Dil>(seciliDil);
  const dilDegistir = (d: Dil) => {
    dilSec(d);
    setDil(d);
    dilDegisti?.();
  };
  const tarif: MetinAnahtari[] = ['oyna.ipucu', 'oyna.ipucuKamera', 'menu.tarifIkiParmak', 'oyna.iptalIpucu', 'menu.tarifDisari'];
  if (CILA.geriAl) tarif.push(KURAL.geriAlEk > 0 ? 'menu.tarifGeriAlEk' : 'menu.tarifGeriAl');
  if (CILA.kaldigiYerdenDevam) tarif.push('menu.tarifDevam');
  // Tertemiz: geri al da cezalı sayılıyorsa tanımda yazar (ayarlar.ts → KURAL.geriAlTertemiziBozar).
  const rozetTanimi = (r: string) => (r === 'cezasiz' && CILA.geriAl && KURAL.geriAlTertemiziBozar ? m('menu.rozetTanim.cezasizGeriAl') : m(`menu.rozetTanim.${r}` as MetinAnahtari));
  const acKapa = (a: 'tarif' | 'puan', baslik: MetinAnahtari) => (
    <button type="button" className="mn-ac-satir" aria-expanded={yardim === a} onClick={() => setYardim((o) => (o === a ? null : a))} data-deneme={`yardim-${a}`}>
      <span>{m(baslik)}</span>
      <Simge ad="ileri" boy={15} kalinlik={1.9} className={`mn-ac-ok${yardim === a ? ' acik' : ''}`} />
    </button>
  );
  return (
    <div className="mn-ayar-alan">
      <Grup baslik="ayar.grup.oynanis">
        <AyarSecenekleri kolay={kolay} setKolay={setKolay} halkaRengi={halkaRengi} setHalkaRengi={setHalkaRengi} />
      </Grup>
      <Grup baslik="ayar.grup.ses">
        <Anahtar baslik="ayar.muzik" acik={ses.muzik} degis={(v) => sesDegis({ muzik: v })} deneme="muzik" />
        <Anahtar baslik="ayar.efektler" acik={ses.efekt} degis={(v) => sesDegis({ efekt: v })} deneme="efektler" />
        <label className="oy-ayar-satir mn-seviye">
          <span>
            <b>{m('ayar.sesSeviyesi')}</b>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={ses.seviye}
            disabled={!ses.muzik && !ses.efekt && !ses.ortam}
            onChange={(e) => sesDegis({ seviye: Number(e.target.value) })}
            aria-label={m('ayar.sesSeviyesi')}
            data-deneme="ses-seviyesi"
          />
        </label>
        <Anahtar baslik="ayar.ortam" not={m('ayar.ortamNot')} acik={ses.ortam} degis={(v) => sesDegis({ ortam: v })} deneme="ortam" />
        {ses.ortam && (
          <label className="oy-ayar-satir mn-seviye">
            <span>
              <b>{m('ayar.ortamSeviyesi')}</b>
            </span>
            <input
              type="range"
              min={5}
              max={100}
              step={5}
              value={ses.ortamSeviye}
              onChange={(e) => sesDegis({ ortamSeviye: Number(e.target.value) })}
              aria-label={m('ayar.ortamSeviyesi')}
              data-deneme="ortam-seviyesi"
            />
          </label>
        )}
        {!sesDosyasiVar() && <small className="mn-kucuk-not">{m('ayar.sesYakinda')}</small>}
      </Grup>
      <Grup baslik="ayar.grup.titresim">
        {/* Not web sürümünü anlatır; telefon uygulamasında yok (Cards Club'daki gibi; 25 Aralık 2026) */}
        <Anahtar baslik="ayar.titresim" not={WEB_DENEMESI ? m('ayar.titresimNot') : undefined} acik={ses.titresim} degis={(v) => sesDegis({ titresim: v })} deneme="titresim" />
      </Grup>
      <Grup baslik="ayar.grup.gorunum">
        <div className="oy-ayar-satir">
          <span>
            <b>{m('ayar.yaziBoyu')}</b>
            <small>{m('ayar.yaziBoyuAciklama')}</small>
          </span>
          <Secenekler
            ad={m('ayar.yaziBoyu')}
            secenekler={YAZI_BOYLARI}
            secili={yazi}
            sec={(v) => {
              yaziBoyuYaz(v);
              setYazi(v);
            }}
            yazi={(v) => m(`ayar.yaziBoyu.${v}` as MetinAnahtari)}
            deneme="yazi-boyu"
          />
        </div>
        <div className="oy-ayar-satir mn-satir-alt">
          <span>
            <b>{m('ayar.animasyon')}</b>
            <small>{m('ayar.animasyonAciklama')}</small>
          </span>
          <Secenekler
            ad={m('ayar.animasyon')}
            secenekler={ANIMASYONLAR}
            secili={animasyon}
            sec={(v) => {
              animasyonYaz(v);
              setAnimasyon(v);
            }}
            yazi={(v) => m(`ayar.animasyon.${v}` as MetinAnahtari)}
            deneme="animasyon"
          />
        </div>
        {/* Renk körlüğü modu (Kemal, 9 Aralık 2026): kapalı başlar; açıkken kiremit yerine turuncu, "dışarı" mavi ve çarpı. */}
        <Anahtar
          baslik="ayar.renkKorlugu"
          not={m('ayar.renkKorluguNot')}
          acik={renkKorlugu}
          degis={(v) => {
            renkKorluguYaz(v);
            setRenkKorlugu(v);
          }}
          deneme="renk-korlugu"
        />
      </Grup>
      <Grup baslik="ayar.grup.dil">
        <div className="oy-ayar-satir" data-deneme="dil-secimi">
          <span>
            <b>{m('menu.dil')}</b>
            <small>{m('menu.dilAciklama')}</small>
          </span>
          <span className="mn-dil" role="radiogroup" aria-label={m('menu.dil')}>
            {DILLER.map((d) => (
              <button
                key={d}
                type="button"
                role="radio"
                aria-checked={dil === d}
                lang={d}
                className={`mn-dil-dugme${dil === d ? ' secili' : ''}`}
                onClick={() => dilDegistir(d)}
                data-dil={d}
              >
                {m(`menu.dil.${d}` as MetinAnahtari)}
              </button>
            ))}
          </span>
        </div>
      </Grup>
      <Grup baslik="ayar.grup.yardim">
        <div className="mn-ac-oge">
          {acKapa('tarif', 'menu.nasilOynanir')}
          {yardim === 'tarif' && (
            <ul className="mn-tarif">
              {tarif.map((a) => (
                <li key={a}>{m(a, KURAL.geriAlEk)}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="mn-ac-oge">
          {acKapa('puan', 'menu.puanBaslik')}
          {yardim === 'puan' && (
            <div className="mn-ac-ic">
              <div className="mn-puan">
                <Yildizlar adet={3} />
                <span>{m('menu.yildiz3')}</span>
                <Yildizlar adet={2} />
                <span>{m('menu.yildiz2')}</span>
                <Yildizlar adet={1} />
                <span>{m('menu.yildiz1')}</span>
              </div>
              <div className="mn-bilgi-not">{m('menu.rozetNotu')}</div>
              <div className="mn-puan mn-rozetler" data-deneme="rozet-listesi">
                {PUAN.rozetler.map((r) => (
                  <Fragment key={r}>
                    <RozetSimgesi tur={r} boy={16} />
                    <span>
                      <b>{m(`oyna.rozet.${r}` as MetinAnahtari)}</b> · {rozetTanimi(r)}
                    </span>
                  </Fragment>
                ))}
              </div>
            </div>
          )}
        </div>
      </Grup>
      {hakkindaAc && (
      <button type="button" className="mn-kart mn-hakkinda-satir" onClick={hakkindaAc} data-deneme="hakkinda-ac">
        <span>
          <b>{m('ayar.hakkinda')}</b>
          <small>{m('ayar.hakkindaAlt')}</small>
        </span>
        <Simge ad="ileri" boy={16} kalinlik={1.9} />
      </button>
      )}
    </div>
  );
}
