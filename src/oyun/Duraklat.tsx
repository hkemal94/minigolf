import { useState } from 'react';
import { m } from '../metinler';
import { Simge } from '../marka/Simge';
import { Logo } from '../marka/Logo';
import { Kurdele } from '../marka/Parcalar';
import { AyarlarPaneli } from '../menu/AyarlarPaneli';
import { useGeriTusu } from '../menu/geriTusu';
import '../menu/menu.css';
import './oyun.css';

// DURAKLAT EKRANI (Karar: Kemal, 9 Aralık 2026: "ayrı ekran olsun"). Oyunun üstünde tam ekran; açıkken top ve hareketli
// engeller durur (Sahne → durum.duraklat). Dört düğme: Devam, Deliği baştan, Ayarlar, Turdan çık (onaylı). Ayarlar ana
// menüdeki panelin aynısı (src/menu/AyarlarPaneli.tsx; Hakkında satırı burada yok). Telefonun geri tuşu: oyunda duraklatı
// açar; duraklatta Ayarlar ya da çıkış sorusu açıksa önce o kapanır, sonra duraklat kapanır (oyun sürer). Geri tuşu oyunu
// hiçbir zaman kapatmaz (src/menu/geriTusu.ts, 8 Aralık kuralı). Oyundaki küçük ayar menüsü (kolay mod, halka rengi) de durur.

export type DuraklatGorunumu = 'ana' | 'ayarlar' | 'cik';

type Ozellik = {
  gorunum: DuraklatGorunumu;
  git: (g: DuraklatGorunumu | null) => void; // null: duraklat kapanır, oyun sürer
  tur: boolean; // tur mu, tek delik mi (çıkış yazısı)
  bilgi: string; // "Delik 7 · 2 vuruş · par 3"
  delikBastan: () => void;
  cik: () => void; // ana ekrana (tur kaydı yazılı)
};

export function Duraklat({ gorunum, git, tur, bilgi, delikBastan, cik }: Ozellik) {
  const [, yenile] = useState(0); // dil değişince başlık da yeni dilde çizilir
  // Geri tuşu: alt görünümden duraklatın ana sayfasına, oradan oyuna.
  useGeriTusu(() => git(gorunum === 'ana' ? null : 'ana'));

  if (gorunum === 'ayarlar') {
    return (
      <div className="mn-ekran oy-duraklat" data-deneme="duraklat-ayarlar">
        <div className="mn-cerceve cift-cerceve">
          <header className="mn-baslik-serit">
            <button type="button" className="mn-geri" onClick={() => git('ana')} aria-label={m('maket.geri')} data-deneme="duraklat-geri">
              <Simge ad="geri" boy={18} kalinlik={1.9} />
            </button>
            <Kurdele className="mn-kurdele">{m('oyna.ayarlar')}</Kurdele>
            <Logo ad="dmc" boy={30} className="mn-baslik-dmc" />
            <div className="mn-alt-baslik">{m('duraklat.ayarlarAlt')}</div>
          </header>
          <AyarlarPaneli dilDegisti={() => yenile((n) => n + 1)} />
          <button type="button" className="hap" onClick={() => git(null)} data-deneme="duraklat-ayarlar-devam">
            <Simge ad="oyna" boy={15} kalinlik={1.9} />
            {m('duraklat.devam')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mn-ekran oy-duraklat oy-duraklat-perde" data-deneme="duraklat">
      <div className="mn-cerceve cift-cerceve oy-duraklat-cerceve">
        <div className="oy-duraklat-bas">
          <Logo ad="yazi" boy={64} />
        </div>
        <Kurdele className="mn-kurdele oy-duraklat-kurdele">{m('duraklat.baslik')}</Kurdele>
        <div className="oy-duraklat-bilgi" data-deneme="duraklat-bilgi">
          {bilgi}
        </div>
        {gorunum === 'cik' ? (
          <div className="mn-kart oy-duraklat-soru" role="dialog" aria-label={m(tur ? 'duraklat.cikSoruTur' : 'duraklat.cikSoruTek')} data-deneme="cik-sorusu">
            <b>{m(tur ? 'duraklat.cikSoruTur' : 'duraklat.cikSoruTek')}</b>
            <small>{m(tur ? 'duraklat.cikNotTur' : 'duraklat.cikNotTek')}</small>
            <div className="oy-duraklat-satir">
              <button type="button" className="hap hap-cizgili" onClick={() => git('ana')} data-deneme="cik-hayir">
                {m('menu.hayir')}
              </button>
              <button type="button" className="hap" onClick={cik} data-deneme="cik-evet">
                {m('menu.evet')}
              </button>
            </div>
          </div>
        ) : (
          <div className="oy-duraklat-dugmeler">
            <button type="button" className="hap oy-duraklat-devam" onClick={() => git(null)} data-deneme="duraklat-devam">
              <Simge ad="oyna" boy={17} kalinlik={1.9} />
              {m('duraklat.devam')}
            </button>
            <button
              type="button"
              className="hap hap-cizgili"
              onClick={() => {
                delikBastan();
                git(null);
              }}
              data-deneme="duraklat-bastan"
            >
              <Simge ad="geriAl" boy={16} kalinlik={1.8} />
              {m('oyna.delikYeniden')}
            </button>
            <button type="button" className="hap hap-cizgili" onClick={() => git('ayarlar')} data-deneme="duraklat-ayarlar-ac">
              <Simge ad="ayarlar" boy={16} kalinlik={1.6} />
              {m('oyna.ayarlar')}
            </button>
            <button type="button" className="hap hap-cizgili" onClick={() => git('cik')} data-deneme="duraklat-cik">
              <Simge ad="anaSayfa" boy={16} kalinlik={1.8} />
              {m(tur ? 'duraklat.cikTur' : 'duraklat.cikTek')}
            </button>
          </div>
        )}
        <small className="oy-duraklat-not">{m('duraklat.not')}</small>
      </div>
    </div>
  );
}
