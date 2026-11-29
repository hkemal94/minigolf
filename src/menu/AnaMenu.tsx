import { Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { m, type MetinAnahtari } from '../metinler';
import { ORNEK_DELIKLER } from '../maket/ornekDelikler';
import { OYNANABILIR } from '../oyun/dunya';
import { parDegeri, parKarar } from '../oyun/puan';
import { AyarSecenekleri } from '../oyun/AyarSecenekleri';
import { halkaOku, halkaYaz, kolayOku, kolayYaz } from '../oyun/oyuncuAyarlari';
import type { OyunModu } from '../oyun/Oyun';
import './menu.css';

// ANA EKRAN VE MENÜ (Kemal, 29 Kasım 2026: "ben sadece 3 delikte oynayabiliyorum ve bir menü yapısı yok").
// Maketteki ana ekran (?maket=ana-ekran) gerçek ekran oldu: oyunun adı yer tutucu, 3B stat vitrini, tur kartı,
// "Oyna" (tur baştan, delik sırasıyla) ve "Delik seç" (tek delik), alt menü: Oyna, Turlar, Pullar, Ayarlar.
// Turlar ve Pullar maketteki hâliyle yer tutucu. 3B kodu (vitrin, oyun) ayrı yüklenir.

const Oyun = lazy(() => import('../oyun/Oyun'));
const Vitrin = lazy(() => import('./Vitrin'));

// Stadyum turu: 18 delik (Kemal, 16 Kasım). Oynanamayan delikler turda atlanır, sayısı ekranda yazar.
const TUR_DELIK = 18;
const TUR = Array.from({ length: TUR_DELIK }, (_, i) => i + 1);
const oynanir = (no: number) => OYNANABILIR.includes(no);
const yer = (no: number) => m(`maket.yer.${no}` as MetinAnahtari);

// Oynanabilir deliklerin kısa yazısı: "1–18" (eksik varsa "1–9 · 14" gibi).
function araliklar(nolar: number[]): string {
  const parca: string[] = [];
  for (let i = 0; i < nolar.length; ) {
    let j = i;
    while (j + 1 < nolar.length && nolar[j + 1] === nolar[j] + 1) j++;
    parca.push(j > i ? `${nolar[i]}–${nolar[j]}` : `${nolar[i]}`);
    i = j + 1;
  }
  return parca.join(' · ');
}
const OYNANAN_YAZI = araliklar(OYNANABILIR);
const OYNANMAYAN_YAZI = araliklar(TUR.filter((n) => !oynanir(n)));

type Sekme = 'ana' | 'turlar' | 'pullar' | 'ayarlar' | 'delikler';
type Oyunda = { mod: OyunModu; delikler: number[] };

// Basit çizgi simgeler (hazır simge paketi yok; maketteki çizimler).
type SimgeAdi = 'oyna' | 'turlar' | 'pullar' | 'ayarlar' | 'geri' | 'kilit' | 'liste' | 'ileri';
function Simge({ ad, boy = 20 }: { ad: SimgeAdi; boy?: number }) {
  const o = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const ici: Record<SimgeAdi, ReactNode> = {
    oyna: <path d="M8 5l11 7-11 7z" {...o} />,
    turlar: (
      <>
        <path d="M4 20V5" {...o} />
        <path d="M4 5h11l-2 3.5 2 3.5H4" {...o} />
      </>
    ),
    pullar: (
      <>
        <rect x="5" y="4" width="14" height="16" rx="1" {...o} strokeDasharray="2 2" />
        <rect x="8" y="7" width="8" height="10" {...o} />
      </>
    ),
    ayarlar: (
      <>
        <circle cx="12" cy="12" r="3" {...o} />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" {...o} />
      </>
    ),
    geri: <path d="M15 5l-7 7 7 7" {...o} />,
    ileri: <path d="M9 5l7 7-7 7" {...o} />,
    kilit: (
      <>
        <rect x="5" y="11" width="14" height="9" rx="1.5" {...o} />
        <path d="M8 11V8a4 4 0 018 0v3" {...o} />
      </>
    ),
    liste: <path d="M9 7h11M9 12h11M9 17h11M4.5 7h.01M4.5 12h.01M4.5 17h.01" {...o} strokeWidth={2.2} />,
  };
  return (
    <svg viewBox="0 0 24 24" width={boy} height={boy} aria-hidden="true">
      {ici[ad]}
    </svg>
  );
}

function AltMenu({ secili, git }: { secili: Sekme; git: (s: Sekme) => void }) {
  const ogeler = ['oyna', 'turlar', 'pullar', 'ayarlar'] as const;
  const sekmesi = (o: (typeof ogeler)[number]): Sekme => (o === 'oyna' ? 'ana' : o);
  const etkin = secili === 'delikler' ? 'ana' : secili;
  return (
    <nav className="mn-altmenu" data-deneme="alt-menu">
      {ogeler.map((o) => (
        <button key={o} type="button" className={`mn-altmenu-oge${sekmesi(o) === etkin ? ' secili' : ''}`} onClick={() => git(sekmesi(o))} data-sekme={o}>
          <Simge ad={o} />
          <span>{m(`maket.menu.${o}` as MetinAnahtari)}</span>
        </button>
      ))}
    </nav>
  );
}

function BaslikSerit({ baslik, alt, geri }: { baslik: string; alt: string; geri: () => void }) {
  return (
    <header className="mn-baslik-serit">
      <button type="button" className="mn-geri" onClick={geri} aria-label={m('maket.geri')} data-deneme="geri">
        <Simge ad="geri" />
      </button>
      <div className="mn-esnek">
        <div className="mn-baslik">{baslik}</div>
        <div className="mn-alt-baslik">{alt}</div>
      </div>
    </header>
  );
}

// Turun 18 parçalı çubuğu: oynanabilir delikler dolu, öbürleri boş.
function TurCubugu({ acik = true }: { acik?: boolean }) {
  return (
    <div className={`mn-cubuk${acik ? '' : ' koyu'}`} role="img" aria-label={m('menu.oynanabilir', OYNANABILIR.length, TUR_DELIK)}>
      {TUR.map((n) => (
        <span key={n} className={oynanir(n) ? 'dolu' : ''} />
      ))}
    </div>
  );
}

// a) Ana ekran
function AnaEkran({ oyna, git }: { oyna: () => void; git: (s: Sekme) => void }) {
  return (
    <div className="mn-ekran mn-koyu" data-deneme="ana">
      <header className="mn-ust">
        <div className="mn-sirket">{m('oyun.sirket')}</div>
        <div className="mn-oyun-ad">{m('oyun.ad')}</div>
      </header>
      <div className="mn-vitrin">
        <Suspense fallback={<div className="mn-yukleniyor">{m('maket.yukleniyor')}</div>}>
          <Vitrin zoom={3.05} />
        </Suspense>
      </div>
      <div className="mn-tur-kart">
        <div className="mn-tur-kart-ust">
          <div>
            <div className="mn-tur-yer">{m('maket.tur.yer')}</div>
            <div className="mn-tur-ad">{m('maket.tur.ad')}</div>
          </div>
          <span className="mn-etiket">{m('maket.tur.delik')}</span>
        </div>
        <TurCubugu />
        <div className="mn-tur-satir">
          <span data-deneme="oynanabilir">{m('menu.oynanabilir', OYNANABILIR.length, TUR_DELIK)}</span>
          <span>{m('menu.delikler', OYNANAN_YAZI)}</span>
        </div>
      </div>
      <button type="button" className="mn-dugme-buyuk" onClick={oyna} data-deneme="oyna">
        <Simge ad="oyna" />
        <span>
          {m('maket.ana.oyna')}
          <small>{m('menu.oynaAlt', OYNANABILIR.length)}</small>
        </span>
      </button>
      <button type="button" className="mn-dugme-ikincil" onClick={() => git('delikler')} data-deneme="delik-sec">
        <Simge ad="liste" boy={18} />
        {m('menu.delikSec')}
      </button>
      <div className="mn-iki-kutu">
        <div className="mn-kutu">
          <div className="mn-kutu-baslik">{m('maket.ana.ayinTuru')}</div>
          <div className="mn-kutu-deger">{m('maket.ana.ayinTuruDeger')}</div>
        </div>
        <button type="button" className="mn-kutu" onClick={() => git('pullar')}>
          <div className="mn-kutu-baslik">{m('maket.ana.pullar')}</div>
          <div className="mn-kutu-deger">{m('maket.ana.pullarDeger')}</div>
        </button>
      </div>
      <div className="mn-surum">{m('ust.surum')}</div>
      <AltMenu secili="ana" git={git} />
    </div>
  );
}

// b) Delik listesi: tek delik seçilip oynanır. Oynanamayan delikler soluk, dokunulmaz.
function DelikListesi({ sec, git }: { sec: (no: number) => void; git: (s: Sekme) => void }) {
  const zorluk = (no: number) => ORNEK_DELIKLER.find((d) => d.no === no)?.zorluk;
  return (
    <div className="mn-ekran" data-deneme="delikler">
      <BaslikSerit baslik={m('menu.delikSec')} alt={`${m('maket.tur.yer')} · ${m('menu.oynanabilir', OYNANABILIR.length, TUR_DELIK)}`} geri={() => git('ana')} />
      <div className="mn-liste">
        <div className="mn-liste-satir mn-liste-bas">
          <span>{m('maket.skor.delik')}</span>
          <span>{m('menu.yer')}</span>
          <span>{m('menu.zorluk')}</span>
          <span>{m('oyna.liste.par')}</span>
          <span />
        </div>
        {TUR.map((no) => {
          const z = zorluk(no);
          if (!oynanir(no) || !z) {
            return (
              <div key={no} className="mn-liste-satir soluk" data-deneme="delik-satir" data-no={no} data-oynanir="0">
                <span className="mn-liste-no">{no}</span>
                <span className="mn-liste-yer">{yer(no)}</span>
                <span className="mn-liste-not">{m('menu.cizilmedi')}</span>
              </div>
            );
          }
          return (
            <button key={no} type="button" className="mn-liste-satir" onClick={() => sec(no)} data-deneme="delik-satir" data-no={no} data-oynanir="1">
              <span className="mn-liste-no">{no}</span>
              <span className="mn-liste-yer">{yer(no)}</span>
              <span className="mn-liste-zorluk">{m(z)}</span>
              <span className="mn-liste-par">
                {parDegeri(no)}
                {!parKarar(no) && <sup>{m('oyna.denemeKisa')}</sup>}
              </span>
              <span className="mn-liste-git">
                <Simge ad="ileri" boy={16} />
              </span>
            </button>
          );
        })}
      </div>
      <div className="mn-not">{OYNANMAYAN_YAZI ? m('menu.listeNotu', OYNANMAYAN_YAZI) : m('menu.listeNotuTam')}</div>
      <AltMenu secili="delikler" git={git} />
    </div>
  );
}

// c) Turlar: maketteki hâliyle. Stadyum turu oynanır; sonraki turlar kilitli yer tutucu (açılma kuralı [Kemal]).
function Turlar({ oyna, git }: { oyna: () => void; git: (s: Sekme) => void }) {
  return (
    <div className="mn-ekran" data-deneme="turlar">
      <BaslikSerit baslik={m('maket.turlar.baslik')} alt={m('maket.turlar.alt')} geri={() => git('ana')} />
      <div className="mn-tur-buyuk">
        <div className="mn-tur-resim">
          <Suspense fallback={<div className="mn-yukleniyor koyu">{m('maket.yukleniyor')}</div>}>
            <Vitrin zoom={2.45} />
          </Suspense>
          <span className="mn-etiket mn-etiket-ust">{m('maket.turlar.ayin')}</span>
        </div>
        <div className="mn-tur-bilgi">
          <div>
            <div className="mn-tur-yer koyu">{m('maket.tur.yer')}</div>
            <div className="mn-tur-ad koyu">{m('maket.tur.ad')}</div>
          </div>
          <span className="mn-etiket koyu">{m('maket.tur.delik')}</span>
        </div>
        <TurCubugu acik={false} />
        <div className="mn-tur-satir koyu">
          <span>{m('menu.oynanabilir', OYNANABILIR.length, TUR_DELIK)}</span>
          <span>{m('menu.delikler', OYNANAN_YAZI)}</span>
        </div>
        <button type="button" className="mn-dugme" onClick={oyna} data-deneme="tur-basla">
          {m('maket.turlar.basla')}
        </button>
      </div>
      <div className="mn-kilitliler">
        {[1, 2, 3].map((i) => (
          <div key={i} className="mn-kilitli">
            <span className="mn-kilit">
              <Simge ad="kilit" />
            </span>
            <div>
              <div className="mn-kilitli-ad">{m('maket.turlar.kilitli')}</div>
              <div className="mn-kilitli-not">{m('maket.turlar.kilitNot')}</div>
            </div>
            <span className="mn-etiket koyu soluk">{m('maket.tur.delik')}</span>
          </div>
        ))}
      </div>
      <AltMenu secili="turlar" git={git} />
    </div>
  );
}

// d) Pullar: yer tutucu. Ortak pul koleksiyonu kararı (Kemal, 15 Kasım): her ay bir pul, üçü toplanınca büyük 4. pul.
function Pullar({ git }: { git: (s: Sekme) => void }) {
  return (
    <div className="mn-ekran" data-deneme="pullar">
      <BaslikSerit baslik={m('maket.menu.pullar')} alt={m('menu.pullarAlt')} geri={() => git('ana')} />
      <div className="mn-pul-alan">
        <div className="mn-pul-izgara">
          {[0, 1, 2].map((i) => (
            <div key={i} className="mn-pul">
              <div className="mn-pul-ic">{m('maket.sonu.pulYer')}</div>
            </div>
          ))}
          <div className="mn-pul buyuk">
            <div className="mn-pul-ic">{m('menu.buyukPul')}</div>
          </div>
        </div>
        <div className="mn-pul-sayi">
          <span>{m('maket.sonu.pul')}</span>
          <b>{m('maket.ana.pullarDeger')}</b>
        </div>
      </div>
      <div className="mn-bilgi-kutu">
        <div className="mn-kutu-baslik">{m('maket.ana.ayinTuru')}</div>
        <div className="mn-bilgi-deger">{m('maket.ana.ayinTuruDeger')}</div>
        <div className="mn-bilgi-not">{m('menu.pulNotu')}</div>
      </div>
      <div className="mn-not">{m('menu.pulYerTutucu')}</div>
      <AltMenu secili="pullar" git={git} />
    </div>
  );
}

// Küçük yıldız dizisi (oyundaki gibi; en çok 3).
function Yildizlar({ adet }: { adet: number }) {
  return (
    <span className="mn-yildizlar" role="img" aria-label={m('oyna.yildiz', adet, 3)}>
      {[0, 1, 2].map((i) => (
        <svg key={i} viewBox="0 0 24 24" width="13" height="13" className={i < adet ? 'dolu' : ''} aria-hidden="true">
          <path d="M12 3.2l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6-4.4-4.2 6-.8z" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      ))}
    </span>
  );
}

// e) Ayarlar: oyundaki küçük menünün seçenekleri (kolay mod, halka rengi) ve oynanışın kısa tarifi.
function Ayarlar({ git }: { git: (s: Sekme) => void }) {
  const [kolay, setKolay] = useState(kolayOku);
  const [halkaRengi, setHalkaRengi] = useState(halkaOku);
  useEffect(() => kolayYaz(kolay), [kolay]);
  useEffect(() => halkaYaz(halkaRengi), [halkaRengi]);
  const tarif: MetinAnahtari[] = ['oyna.ipucu', 'oyna.ipucuKamera', 'menu.tarifIkiParmak', 'oyna.iptalIpucu', 'menu.tarifDisari'];
  return (
    <div className="mn-ekran" data-deneme="ayarlar">
      <BaslikSerit baslik={m('maket.menu.ayarlar')} alt={m('menu.ayarlarAlt')} geri={() => git('ana')} />
      <div className="mn-kart oy-ayar-govde">
        <AyarSecenekleri kolay={kolay} setKolay={setKolay} halkaRengi={halkaRengi} setHalkaRengi={setHalkaRengi} />
      </div>
      <div className="mn-kart">
        <div className="mn-kutu-baslik">{m('menu.nasilOynanir')}</div>
        <ul className="mn-tarif">
          {tarif.map((a) => (
            <li key={a}>{m(a)}</li>
          ))}
        </ul>
      </div>
      <div className="mn-kart">
        <div className="mn-kutu-baslik">{m('menu.puanBaslik')}</div>
        <div className="mn-puan">
          <Yildizlar adet={3} />
          <span>{m('menu.yildiz3')}</span>
          <Yildizlar adet={2} />
          <span>{m('menu.yildiz2')}</span>
          <Yildizlar adet={1} />
          <span>{m('menu.yildiz1')}</span>
        </div>
        <div className="mn-bilgi-not">{m('menu.rozetNotu')}</div>
      </div>
      <div className="mn-kart mn-surum-kart">
        <span>{m('menu.surum')}</span>
        <b>{m('ust.surum')}</b>
      </div>
      <div className="mn-vitrin acik">
        <Suspense fallback={<div className="mn-yukleniyor">{m('maket.yukleniyor')}</div>}>
          <Vitrin zoom={2.0} />
        </Suspense>
      </div>
      <AltMenu secili="ayarlar" git={git} />
    </div>
  );
}

// Adres: ?oyna=1 doğrudan turu açar (eski bağlantı); ?ekran=delikler|turlar|pullar|ayarlar o ekranı açar.
function ilkHal(): { sekme: Sekme; oyunda: Oyunda | null } {
  const adres = new URLSearchParams(window.location.search);
  if (adres.has('oyna')) return { sekme: 'ana', oyunda: { mod: 'tur', delikler: OYNANABILIR } };
  const e = adres.get('ekran');
  const sekme: Sekme = e === 'delikler' || e === 'turlar' || e === 'pullar' || e === 'ayarlar' ? e : 'ana';
  return { sekme, oyunda: null };
}

export function AnaMenu() {
  const [hal] = useState(ilkHal);
  const [sekme, setSekme] = useState<Sekme>(hal.sekme);
  const [oyunda, setOyunda] = useState<Oyunda | null>(hal.oyunda);
  const [oyunNo, setOyunNo] = useState(0); // her açılışta oyun baştan kurulur

  const oyunAc = (o: Oyunda) => {
    setOyunNo((n) => n + 1);
    setOyunda(o);
  };
  const turuOyna = () => oyunAc({ mod: 'tur', delikler: OYNANABILIR });
  const tekDelik = (no: number) => oyunAc({ mod: 'tek', delikler: [no] });

  if (oyunda) {
    return (
      <Suspense fallback={<div className="mn-ekran mn-koyu mn-ortala">{m('oyna.yukleniyor')}</div>}>
        <Oyun
          key={oyunNo}
          delikler={oyunda.delikler}
          mod={oyunda.mod}
          turDelikSayisi={TUR_DELIK}
          anaEkran={() => {
            setOyunda(null);
            setSekme('ana');
          }}
          delikListesi={() => {
            setOyunda(null);
            setSekme('delikler');
          }}
        />
      </Suspense>
    );
  }
  if (sekme === 'delikler') return <DelikListesi sec={tekDelik} git={setSekme} />;
  if (sekme === 'turlar') return <Turlar oyna={turuOyna} git={setSekme} />;
  if (sekme === 'pullar') return <Pullar git={setSekme} />;
  if (sekme === 'ayarlar') return <Ayarlar git={setSekme} />;
  return <AnaEkran oyna={turuOyna} git={setSekme} />;
}
