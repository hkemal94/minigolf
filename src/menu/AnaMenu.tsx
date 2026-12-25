import { Suspense, lazy, useRef, useState } from 'react';
import { m, type MetinAnahtari } from '../metinler';
import { ORNEK_DELIKLER } from '../maket/ornekDelikler';
import { OYNANABILIR } from '../oyun/dunya';
import { parDegeri } from '../oyun/puan';
import { yarimTurOku, yarimTurSil, type YarimTur } from '../oyun/kayit';
import { KILIT, TURLAR, kilitIlerlemesi, kosulTamam, turAcik, turAdi, turEnCokYildiz, turKaydiOku } from '../oyun/turlar';
import { WEB_DENEMESI, denemeAcikMi } from '../oyun/deneme';
import type { OyunModu } from '../oyun/Oyun';
import { Logo } from '../marka/Logo';
import duzadaGames from '../marka/duzada-games-yatay.svg';
import { Simge } from '../marka/Simge';
import { FlamaSekme, Kurdele, useFlamaYazisiSigdir } from '../marka/Parcalar';
import { KoleksiyonSayfasi, type PulYazilari, type SeriTuru } from '../pul/KoleksiyonSayfasi';
import { acilisKurulumu } from '../pul/acilis';
import { PUL_TURLARI } from '../pul/pullar';
import { kazanilanPullar } from '../pul/kazanma';
import { SERI_BOYU, kazanilanSayisi, type PulDurumu } from '../pul/seri';
import { HakkindaIcerik } from './Hakkinda';
import { AyarlarPaneli } from './AyarlarPaneli';
import { HataSiniri, YuklenemediEkrani } from './HataSiniri';
import { tarayiciyaBirak, useGeriTusu } from './geriTusu';
import { FENER_DELIK_SAYISI, FENER_HAZIR, fenerKaydiOku, fenerKaydiSil, type FenerKaydi } from '../fener/turKaydi';
import './menu.css';

// ANA EKRAN VE MENÜ (Kemal, 29 Kasım 2026: "ben sadece 3 delikte oynayabiliyorum ve bir menü yapısı yok").
// Maketteki ana ekran (?maket=ana-ekran) gerçek ekran oldu: oyunun adı yer tutucu, 3B stat vitrini, tur kartı,
// "Oyna" (tur baştan, delik sırasıyla) ve "Delik seç" (tek delik), alt menü: Oyna, Turlar, Pullar, Ayarlar.
// Turlar maketteki hâliyle; Pullar pul koleksiyonu (5 Aralık 2026, src/pul/; akşam: her tur kendi pul serisi, takvim yok). 3B kodu (vitrin, oyun) ayrı yüklenir.
// MARKA KİTİ (1 Aralık 2026, Kemal: "Bunu oyuna uygulat bakalım"): yalnız görünüm. Ana ekran kitin telefon sayfasına
// (07) yakın: krem zemin, çift çizgili çerçeve, yazı logosu, hap düğmeler, alt menü flama sekmeler. Öbür ekranlarda
// başlık kurdele. İkonlar ve parçalar src/marka/; renkler tek yerde (src/marka/tema.ts). Yazı Poppins (Kemal, 1 Aralık).

const Oyun = lazy(() => import('../oyun/Oyun'));
const Vitrin = lazy(() => import('./Vitrin'));
// Fener turu (taslak; 8 Aralık 2026): burnun 3B sahnesi ayrı yüklenir.
const FenerTuru = lazy(() => import('../fener/FenerTuru'));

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

type Sekme = 'ana' | 'turlar' | 'pullar' | 'ayarlar' | 'delikler' | 'hakkinda';
type Oyunda = { mod: OyunModu; delikler: number[]; devam?: YarimTur | null } | { mod: 'fener'; fenerDevam: FenerKaydi | null };

function AltMenu({ secili, git }: { secili: Sekme; git: (s: Sekme) => void }) {
  const ogeler = ['oyna', 'turlar', 'pullar', 'ayarlar'] as const;
  const sekmesi = (o: (typeof ogeler)[number]): Sekme => (o === 'oyna' ? 'ana' : o);
  const etkin = secili === 'delikler' ? 'ana' : secili === 'hakkinda' ? 'ayarlar' : secili;
  const kap = useRef<HTMLElement>(null);
  useFlamaYazisiSigdir(kap);
  return (
    <nav className="mn-altmenu" data-deneme="alt-menu" ref={kap}>
      {ogeler.map((o) => (
        <FlamaSekme key={o} secili={sekmesi(o) === etkin} onClick={() => git(sekmesi(o))} data-sekme={o}>
          {m(`maket.menu.${o}` as MetinAnahtari)}
        </FlamaSekme>
      ))}
    </nav>
  );
}

// Alt ekranların başı: geri düğmesi, kurdele başlık, altında kısa açıklama.
function BaslikSerit({ baslik, alt, geri }: { baslik: string; alt: string; geri: () => void }) {
  return (
    <header className="mn-baslik-serit">
      <button type="button" className="mn-geri" onClick={geri} aria-label={m('maket.geri')} data-deneme="geri">
        <Simge ad="geri" boy={18} kalinlik={1.9} />
      </button>
      <Kurdele className="mn-kurdele">{baslik}</Kurdele>
      <Logo ad="dmc" boy={30} className="mn-baslik-dmc" />
      <div className="mn-alt-baslik">{alt}</div>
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

// a) Ana ekran (kit sayfa 7): yazı logosu, stat vitrini, tur kartı, hap düğmeler, iki küçük kutu, flama sekmeler.
// Yarım turun kısa yazısı: kaldığı delik (bütün delikler bittiyse tur sonu).
const kaldiginYer = (k: YarimTur) => (k.sira < k.delikler.length ? m('menu.kaldiginYer', k.delikler[k.sira]) : m('menu.kaldiginYerSonu'));

function AnaEkran({ oyna, devam, bastan, git }: { oyna: () => void; devam: YarimTur | null; bastan: () => void; git: (s: Sekme) => void }) {
  // Geri tuşu ana ekranda oyunu kapatmaz: önce "Çıkmak istiyor musun?" (Kemal, 8 Aralık 2026).
  const [cikis, setCikis] = useState(false);
  useGeriTusu(() => setCikis(true));
  return (
    <div className="mn-ekran" data-deneme="ana">
      <div className="mn-cerceve cift-cerceve">
        <header className="mn-ust">
          <div className="mn-sirket">{m('oyun.sirket')}</div>
          <Logo ad="yazi" boy={78} className="mn-logo" />
        </header>
        <div className="mn-vitrin">
          <Suspense fallback={<div className="mn-yukleniyor">{m('maket.yukleniyor')}</div>}>
            <HataSiniri yedek={null}>
              <Vitrin zoom={3.05} sigdir />
            </HataSiniri>
          </Suspense>
        </div>
        {/* Tur kartı: dokununca Turlar (tur seçimi: Stadyum Turu, Fener turu; 8 Aralık 2026) */}
        <button type="button" className="mn-tur-kart" onClick={() => git('turlar')} data-deneme="tur-sec">
          <div className="mn-tur-kart-ust">
            <Simge ad="turlar" boy={26} kalinlik={1.4} />
            <div className="mn-esnek">
              <div className="mn-tur-yer">{m('maket.tur.yer')}</div>
              <div className="mn-tur-ad">{m('maket.tur.ad')}</div>
            </div>
            <span className="mn-etiket mn-tur-sec">
              {m('menu.turSec')}
              <Simge ad="ileri" boy={11} kalinlik={2} />
            </span>
          </div>
          <TurCubugu />
          <div className="mn-tur-satir">
            <span data-deneme="oynanabilir">{m('menu.oynanabilir', OYNANABILIR.length, TUR_DELIK)}</span>
            {/* Kaldığı yerden devam (maketteki "Kaldığın yer"); yarım tur yoksa deliklerin listesi */}
            <span data-deneme="kaldigin-yer">{devam ? kaldiginYer(devam) : m('menu.delikler', OYNANAN_YAZI)}</span>
          </div>
        </button>
        <button type="button" className="hap mn-oyna" onClick={oyna} data-deneme="oyna">
          <Simge ad="oyna" boy={18} kalinlik={1.9} />
          {devam ? (
            <span>
              {m('menu.devam')}
              <small>{m('menu.devamAlt', devam.delikler[Math.min(devam.sira, devam.delikler.length - 1)], devam.vuruslar.reduce((a, b) => a + b, 0))}</small>
            </span>
          ) : (
            <span>
              {m('maket.ana.oyna')}
              <small>{m('menu.oynaAlt', OYNANABILIR.length)}</small>
            </span>
          )}
        </button>
        {devam ? (
          <div className="mn-iki-dugme">
            <button type="button" className="hap hap-cizgili" onClick={bastan} data-deneme="bastan-basla">
              <Simge ad="geriAl" boy={17} kalinlik={1.8} />
              {m('menu.bastan')}
            </button>
            <button type="button" className="hap hap-cizgili" onClick={() => git('delikler')} data-deneme="delik-sec">
              <Simge ad="harita" boy={17} kalinlik={1.7} />
              {m('menu.delikSec')}
            </button>
          </div>
        ) : (
          <button type="button" className="hap hap-cizgili" onClick={() => git('delikler')} data-deneme="delik-sec">
            <Simge ad="harita" boy={18} kalinlik={1.7} />
            {m('menu.delikSec')}
          </button>
        )}
        <div className="mn-iki-kutu">
          {/* Sıradaki pul (5 Aralık 2026 akşam; "Ayın turu" kutusunun yerine): serisi bitmemiş ilk tur */}
          <button type="button" className="mn-kutu" onClick={() => git('pullar')}>
            <Simge ad="bayrak" boy={22} kalinlik={1.5} />
            <div>
              <div className="mn-kutu-baslik">{m('pul.siradaki')}</div>
              <div className="mn-kutu-deger" data-deneme="siradaki-pul">{siradakiSeri()?.ad ?? m('pul.seriTamam')}</div>
            </div>
          </button>
          <button type="button" className="mn-kutu" onClick={() => git('pullar')}>
            <Simge ad="pullar" boy={22} kalinlik={1.5} />
            <div>
              <div className="mn-kutu-baslik">{m('maket.ana.pullar')}</div>
              <div className="mn-kutu-deger" data-deneme="pul-kutu">{pulKutuDegeri()}</div>
            </div>
          </button>
        </div>
        {/* "Düzada Games" imzası (Kemal, 22 Aralık 2026): solda; sağda sürüm yazısı. Satırın boyu eskisiyle aynı. */}
        <div className="mn-imza-satir">
          <div className="dg-imza">
            <img src={duzadaGames} alt={m('oyun.duzadaGames')} draggable={false} />
          </div>
          {WEB_DENEMESI && (
            <div className="mn-surum" data-deneme="web-deneme-yazisi">
              {m('ust.surum')}
            </div>
          )}
        </div>
        <AltMenu secili="ana" git={git} />
      </div>
      {cikis && <CikisSorusu hayir={() => setCikis(false)} />}
    </div>
  );
}

// Ana ekranda geri tuşu: küçük "Çıkmak istiyor musun?". Hayır (ya da yine geri) kapanır; Evet geri tuşunu tarayıcıya bırakır.
function CikisSorusu({ hayir }: { hayir: () => void }) {
  useGeriTusu(hayir);
  return (
    <div className="mn-deneme-ortu" onClick={hayir}>
      <div className="mn-kart mn-deneme-kutu" role="dialog" aria-label={m('menu.cikisSoru')} onClick={(e) => e.stopPropagation()} data-deneme="cikis-sorusu">
        <div className="mn-kutu-baslik">{m('menu.cikisSoru')}</div>
        <div className="mn-iki-dugme">
          <button type="button" className="hap hap-kucuk hap-cizgili" onClick={hayir} data-deneme="cikis-hayir">
            {m('menu.hayir')}
          </button>
          <button
            type="button"
            className="hap hap-kucuk"
            onClick={() => {
              hayir();
              tarayiciyaBirak();
            }}
            data-deneme="cikis-evet"
          >
            {m('menu.evet')}
          </button>
        </div>
      </div>
    </div>
  );
}

// b) Delik listesi: tek delik seçilip oynanır. Oynanamayan delikler soluk, dokunulmaz.
function DelikListesi({ sec, git }: { sec: (no: number) => void; git: (s: Sekme) => void }) {
  const zorluk = (no: number) => ORNEK_DELIKLER.find((d) => d.no === no)?.zorluk;
  useGeriTusu(() => git('ana'));
  return (
    <div className="mn-ekran" data-deneme="delikler">
      <div className="mn-cerceve cift-cerceve">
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
                </span>
                <span className="mn-liste-git">
                  <Simge ad="ileri" boy={15} kalinlik={1.9} />
                </span>
              </button>
            );
          })}
        </div>
        <div className="mn-not">{OYNANMAYAN_YAZI ? m('menu.listeNotu', OYNANMAYAN_YAZI) : m('menu.listeNotuTam')}</div>
        <AltMenu secili="delikler" git={git} />
      </div>
    </div>
  );
}

// c) Turlar: maketteki hâliyle. Stadyum Turu oynanır; sonraki turlar kilitli. Kilit kuralı (Kemal, 1 Aralık 2026):
// önceki tur bitince ve önceki turda KILIT.yildiz yıldızla açılır (turlar.ts; Kemal, 1 Aralık: 30). Kilitli kartta yer adı
// yalnız yeri kararlaşmış turda yazar; öbürlerinde "Sonraki tur".
function Turlar({ oyna, devam, fenerOyna, fenerBastan, git }: { oyna: () => void; devam: YarimTur | null; fenerOyna: () => void; fenerBastan: () => void; git: (s: Sekme) => void }) {
  const stadyum = TURLAR[0];
  const kayit = turKaydiOku(stadyum.kimlik);
  const fenerDevam = fenerKaydiOku();
  const fenerSira = TURLAR.findIndex((t) => t.kimlik === 'fener');
  const fener = TURLAR[fenerSira];
  const fenerKayit = turKaydiOku(fener.kimlik);
  // Fener'in kilidi (turlar.ts → KILIT.fenerKilidi; bugün kapalı, kart her zaman açık).
  const fenerAcik = turAcik(fenerSira);
  const fenerKilit = kilitIlerlemesi(fenerSira);
  useGeriTusu(() => git('ana'));
  return (
    <div className="mn-ekran" data-deneme="turlar">
      <div className="mn-cerceve cift-cerceve">
        <BaslikSerit baslik={m('maket.turlar.baslik')} alt={m('maket.turlar.alt')} geri={() => git('ana')} />
        <div className="mn-tur-alan">
        <div className="mn-tur-buyuk">
          <div className="mn-tur-resim">
            <Suspense fallback={<div className="mn-yukleniyor koyu">{m('maket.yukleniyor')}</div>}>
              <HataSiniri yedek={null}>
                <Vitrin zoom={2.45} />
              </HataSiniri>
            </Suspense>
            {/* Turun pul serisi (5 Aralık 2026 akşam; "Ayın turu: Ocak 2027" yerine) */}
            <span className="mn-etiket mn-etiket-ust" data-deneme="tur-pul">
              {m('pul.turDurumu', kazanilanSayisi(stadyum.kimlik, kazanilanPullar()), SERI_BOYU)}
            </span>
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
            <span data-deneme="en-iyi-yildiz">
              {devam ? kaldiginYer(devam) : kayit.bitti ? m('menu.enIyiTur', kayit.enIyiYildiz, turEnCokYildiz(stadyum)) : m('menu.enIyiTurYok')}
            </span>
          </div>
          <button type="button" className="hap" onClick={oyna} data-deneme="tur-basla">
            <Simge ad="oyna" boy={16} kalinlik={1.9} />
            {devam ? m('menu.devam') : m('maket.turlar.basla')}
          </button>
        </div>
        {/* Fener turu (Kemal, 8 Aralık 2026; 9 Aralık: tam tur, yıldız ve pul kaydı Stadyum'daki gibi). Kilidi ayarla açılır
            (10 Aralık: şimdilik kilitsiz); kilitliyken Başla yerine kilit satırı ve yıldız ilerlemesi. */}
        <div className={`mn-fener-kart${fenerAcik ? '' : ' kilitli'}`} data-deneme="fener-tur" data-acik={fenerAcik ? '1' : '0'}>
          <div className="mn-tur-bilgi">
            <div>
              <div className="mn-tur-yer koyu">{m('tur.fener.yer')}</div>
              <div className="mn-tur-ad koyu" data-deneme="fener-pul">
                {m('pul.turDurumu', kazanilanSayisi(fener.kimlik, kazanilanPullar()), SERI_BOYU)}
              </div>
            </div>
            <span className="mn-etiket koyu">{m('maket.tur.delik')}</span>
          </div>
          <div className="mn-fener-delikler" role="img" aria-label={m('menu.oynanabilir', FENER_HAZIR.length, FENER_DELIK_SAYISI)}>
            {Array.from({ length: FENER_DELIK_SAYISI }, (_, i) => i + 1).map((n) => (
              <span key={n} className={FENER_HAZIR.includes(n) ? 'hazir' : ''} data-deneme="fener-delik-kutu" data-hazir={FENER_HAZIR.includes(n) ? '1' : '0'}>
                {n}
              </span>
            ))}
          </div>
          <div className="mn-tur-satir koyu">
            <span>{m('menu.oynanabilir', FENER_HAZIR.length, FENER_DELIK_SAYISI)}</span>
            <span data-deneme="fener-en-iyi">
              {fenerDevam ? (fenerDevam.sira < FENER_HAZIR.length ? m('menu.kaldiginYer', FENER_HAZIR[fenerDevam.sira]) : m('menu.kaldiginYerSonu')) : fenerKayit.bitti ? m('menu.enIyiTur', fenerKayit.enIyiYildiz, turEnCokYildiz(fener)) : m('menu.enIyiTurYok')}
            </span>
          </div>
          {fenerAcik && fenerDevam ? (
            // Yarım tur varsa ana ekrandaki Stadyum turu gibi: baştan başla ya da devam et (25 Aralık 2026)
            <div className="mn-iki-dugme">
              <button type="button" className="hap hap-cizgili" onClick={fenerBastan} data-deneme="fener-bastan">
                <Simge ad="geriAl" boy={16} kalinlik={1.8} />
                {m('menu.bastan')}
              </button>
              <button type="button" className="hap hap-cizgili" onClick={fenerOyna} data-deneme="fener-basla">
                <Simge ad="oyna" boy={16} kalinlik={1.9} />
                {m('menu.devam')}
              </button>
            </div>
          ) : fenerAcik ? (
            <button type="button" className="hap hap-cizgili" onClick={fenerOyna} data-deneme="fener-basla">
              <Simge ad="oyna" boy={16} kalinlik={1.9} />
              {m('maket.turlar.basla')}
            </button>
          ) : (
            <div className="mn-kilitli mn-fener-kilit" data-deneme="fener-kilit">
              <span className="mn-kilit">
                <Simge ad="kilit" boy={18} />
              </span>
              <div>
                <div className="mn-kilitli-ad">{m('maket.turlar.kilitNot', KILIT.yildiz)}</div>
                <div className="mn-kilit-satir">
                  <div
                    className="mn-kilit-ilerleme"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={fenerKilit.gereken}
                    aria-valuenow={Math.min(fenerKilit.yildiz, fenerKilit.gereken)}
                  >
                    <span style={{ width: `${(Math.min(fenerKilit.yildiz, fenerKilit.gereken) / fenerKilit.gereken) * 100}%` }} />
                  </div>
                  <span className="mn-kilit-sayi" data-deneme="fener-kilit-yildiz">
                    {m('menu.kilitYildiz', Math.min(fenerKilit.yildiz, fenerKilit.gereken), fenerKilit.gereken)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="mn-kilitliler">
          {TURLAR.map((t, i) =>
            i === 0 || turAcik(i) || t.kimlik === 'fener' ? null : (
              <div key={t.kimlik} className="mn-kilitli" data-deneme="kilitli-tur" data-kosul={kosulTamam(i) ? '1' : '0'}>
                <span className="mn-kilit">
                  <Simge ad="kilit" boy={18} />
                </span>
                <div>
                  <div className="mn-kilitli-ad">{t.yer ? m(t.yer) : m('maket.turlar.kilitli')}</div>
                  <div className="mn-kilitli-not">
                    {kosulTamam(i) && denemeAcikMi() ? m('deneme.hazirDegil') : m('maket.turlar.kilitNot', KILIT.yildiz)}
                  </div>
                </div>
                <span className="mn-etiket koyu soluk">{m('maket.tur.delik')}</span>
              </div>
            ),
          )}
        </div>
        </div>
        <AltMenu secili="turlar" git={git} />
      </div>
    </div>
  );
}

// Pul yazıları (seçili dilde). Takvim yok: her tur kendi serisi (5 Aralık 2026 akşam).
const durumAdi = (d: PulDurumu) => m(`pul.durum.${d}` as MetinAnahtari);
const PUL_YAZILARI: PulYazilari = {
  pulEtiketi: (tur, sira, d) => m('pul.pulEtiketi', tur, sira, durumAdi(d)),
  buyukEtiketi: (tur, d) => m('pul.buyukEtiketi', tur, durumAdi(d)),
  sira: (sira) => m('pul.sira', sira),
  turDurumu: (n, toplam, acik) => (acik || n > 0 ? m('pul.turDurumu', n, toplam) : m('pul.turKilitli')),
  sayac: (kucuk, buyuk) => m('pul.sayac', kucuk, buyuk),
};

// Pul serisi olan turlar (src/pul/pullar.ts → PUL_TURLARI), ekrandaki adı ve açık olup olmadığıyla.
function seriTurlari(): SeriTuru[] {
  return PUL_TURLARI.flatMap((kimlik) => {
    const i = TURLAR.findIndex((t) => t.kimlik === kimlik);
    // Fener'in kilidi kapalıyken (turlar.ts → KILIT.fenerKilidi) turAcik onu açık sayar: serisi de açık görünür.
    return i < 0 ? [] : [{ kimlik, ad: turAdi(TURLAR[i]), acik: turAcik(i) }];
  });
}

// Serisi bitmemiş ilk tur (sıradaki pul ondan gelir); hepsi bittiyse null.
function siradakiSeri(): SeriTuru | null {
  const kazanilan = kazanilanPullar();
  return seriTurlari().find((t) => kazanilanSayisi(t.kimlik, kazanilan) < SERI_BOYU) ?? null;
}

// Ana ekrandaki Pullar kutusu: sıradaki pulun geldiği turda kaç pul toplandı ("1 / 3"); seriler bittiyse toplam.
function pulKutuDegeri(): string {
  const kazanilan = kazanilanPullar();
  const t = siradakiSeri();
  if (t) return m('pul.kutuDeger', kazanilanSayisi(t.kimlik, kazanilan), SERI_BOYU);
  const turlar = seriTurlari();
  const toplam = turlar.reduce((a, x) => a + kazanilanSayisi(x.kimlik, kazanilan), 0);
  return m('pul.kutuDeger', toplam, turlar.length * SERI_BOYU);
}

// d) Pullar: pul koleksiyonu (Kemal, 15 Kasım ve 5 Aralık 2026). Akşam kararı: takvim yok, her tur kendi serisi; turu her
// bitirişte o turun sıradaki pulu, üç pul toplanınca büyük 4. pul. Açılmamış turun serisi kilitli.
function Pullar({ git }: { git: (s: Sekme) => void }) {
  const kazanilan = kazanilanPullar();
  acilisKurulumu(kazanilan); // açılış yalnız bundan sonra kazanılan pulda (acilis.ts)
  useGeriTusu(() => git('ana'));
  return (
    <div className="mn-ekran" data-deneme="pullar">
      <div className="mn-cerceve cift-cerceve">
        <BaslikSerit baslik={m('maket.menu.pullar')} alt={m('menu.pullarAlt')} geri={() => git('ana')} />
        <div className="mn-pul-alan">
          <KoleksiyonSayfasi turlar={seriTurlari()} kazanilan={kazanilan} yazilar={PUL_YAZILARI} />
        </div>
        <div className="mn-bilgi-kutu">
          <div className="mn-kutu-baslik">{m('pul.kural')}</div>
          <div className="mn-bilgi-not">{m('menu.pulNotu')}</div>
          <div className="mn-bilgi-not">{m('pul.takvimsiz')}</div>
        </div>
        <AltMenu secili="pullar" git={git} />
      </div>
    </div>
  );
}

// e) Ayarlar ekranı: başlık, ayar paneli (src/menu/AyarlarPaneli.tsx; gruplu, 8 Aralık 2026), alt menü.
function Ayarlar({ git }: { git: (s: Sekme) => void }) {
  const [, yenile] = useState(0); // dil değişince başlık ve alt menü de yeni dilde çizilir
  useGeriTusu(() => git('ana'));
  return (
    <div className="mn-ekran" data-deneme="ayarlar">
      <div className="mn-cerceve cift-cerceve">
        <BaslikSerit baslik={m('maket.menu.ayarlar')} alt={m('menu.ayarlarAlt')} geri={() => git('ana')} />
        <AyarlarPaneli hakkindaAc={() => git('hakkinda')} dilDegisti={() => yenile((n) => n + 1)} />
        <AltMenu secili="ayarlar" git={git} />
      </div>
    </div>
  );
}

// f) Hakkında: Ayarlar'ın tek alt sayfası (src/menu/Hakkinda.tsx). Geri, Ayarlar'a döner.
function Hakkinda({ git }: { git: (s: Sekme) => void }) {
  useGeriTusu(() => git('ayarlar'));
  return (
    <div className="mn-ekran" data-deneme="hakkinda-ekrani">
      <div className="mn-cerceve cift-cerceve">
        <BaslikSerit baslik={m('ayar.hakkinda')} alt={m('hakkinda.alt')} geri={() => git('ayarlar')} />
        <HakkindaIcerik />
        <AltMenu secili="hakkinda" git={git} />
      </div>
    </div>
  );
}

// Adres: ?ekran=delikler|turlar|pullar|ayarlar|hakkinda o ekranı açar. Oyun her zaman ana ekranla açılır (Kemal, 8 Aralık
// 2026: "doğrudan bir delikten başlıyor"; KKM'deki bağlantı ?oyna=1 idi). ?oyna=1 artık yalnız deneme botunda (?bot=1) turu açar.
function ilkHal(): { sekme: Sekme; oyunda: Oyunda | null } {
  const adres = new URLSearchParams(window.location.search);
  if (adres.has('oyna') && adres.has('bot')) return { sekme: 'ana', oyunda: { mod: 'tur', delikler: OYNANABILIR } };
  const e = adres.get('ekran');
  const sekme: Sekme = e === 'delikler' || e === 'turlar' || e === 'pullar' || e === 'ayarlar' || e === 'hakkinda' ? e : 'ana';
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
  // Kaldığı yerden devam (src/oyun/kayit.ts): yarım tur varsa "Oyna" onu sürdürür; "Baştan başla" kaydı siler.
  const yarim = sekme === 'ana' || sekme === 'turlar' ? yarimTurOku(TURLAR[0].kimlik, OYNANABILIR) : null;
  const turuOyna = () => oyunAc({ mod: 'tur', delikler: OYNANABILIR, devam: yarimTurOku(TURLAR[0].kimlik, OYNANABILIR) });
  const bastanOyna = () => {
    yarimTurSil();
    oyunAc({ mod: 'tur', delikler: OYNANABILIR });
  };
  const tekDelik = (no: number) => oyunAc({ mod: 'tek', delikler: [no] });
  const fenerOyna = () => oyunAc({ mod: 'fener', fenerDevam: fenerKaydiOku() });
  const fenerBastan = () => {
    fenerKaydiSil();
    fenerOyna();
  };
  const anaya = () => {
    setOyunda(null);
    setSekme('ana');
  };

  if (oyunda?.mod === 'fener') {
    return (
      <HataSiniri key={oyunNo} yedek={(hata) => <YuklenemediEkrani hata={hata} anaEkran={anaya} />}>
        <Suspense fallback={<div className="mn-ekran mn-ortala">{m('fener.tur.yukleniyor')}</div>}>
          <FenerTuru key={oyunNo} anaEkran={anaya} devam={oyunda.fenerDevam} />
        </Suspense>
      </HataSiniri>
    );
  }
  if (oyunda) {
    return (
      <HataSiniri key={oyunNo} yedek={(hata) => <YuklenemediEkrani hata={hata} anaEkran={anaya} />}>
      <Suspense fallback={<div className="mn-ekran mn-ortala">{m('oyna.yukleniyor')}</div>}>
        <Oyun
          key={oyunNo}
          delikler={oyunda.delikler}
          mod={oyunda.mod}
          turDelikSayisi={TUR_DELIK}
          turKimlik={TURLAR[0].kimlik}
          devam={oyunda.devam ?? null}
          anaEkran={anaya}
          delikListesi={() => {
            setOyunda(null);
            setSekme('delikler');
          }}
        />
      </Suspense>
      </HataSiniri>
    );
  }
  if (sekme === 'delikler') return <DelikListesi sec={tekDelik} git={setSekme} />;
  if (sekme === 'turlar') return <Turlar oyna={turuOyna} devam={yarim} fenerOyna={fenerOyna} fenerBastan={fenerBastan} git={setSekme} />;
  if (sekme === 'pullar') return <Pullar git={setSekme} />;
  if (sekme === 'ayarlar') return <Ayarlar git={setSekme} />;
  if (sekme === 'hakkinda') return <Hakkinda git={setSekme} />;
  return <AnaEkran oyna={turuOyna} devam={yarim} bastan={bastanOyna} git={setSekme} />;
}
