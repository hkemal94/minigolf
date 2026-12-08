import { Fragment, Suspense, lazy, useEffect, useState } from 'react';
import { DILLER, dilSec, m, seciliDil, type Dil, type MetinAnahtari } from '../metinler';
import { ORNEK_DELIKLER } from '../maket/ornekDelikler';
import { OYNANABILIR } from '../oyun/dunya';
import { parDegeri } from '../oyun/puan';
import { CILA, KURAL, PUAN } from '../oyun/ayarlar';
import { yarimTurOku, yarimTurSil, type YarimTur } from '../oyun/kayit';
import { RozetSimgesi } from '../oyun/RozetSimgesi';
import { KILIT, TURLAR, kosulTamam, turAcik, turAdi, turEnCokYildiz, turKaydiOku } from '../oyun/turlar';
import { AyarSecenekleri } from '../oyun/AyarSecenekleri';
import { denemeAcikMi } from '../oyun/deneme';
import { halkaOku, halkaYaz, kolayOku, kolayYaz } from '../oyun/oyuncuAyarlari';
import type { OyunModu } from '../oyun/Oyun';
import { Logo } from '../marka/Logo';
import { Simge } from '../marka/Simge';
import { FlamaSekme, Kurdele, YildizRozet } from '../marka/Parcalar';
import { KoleksiyonSayfasi, type PulYazilari, type SeriTuru } from '../pul/KoleksiyonSayfasi';
import { acilisKurulumu } from '../pul/acilis';
import { PUL_TURLARI } from '../pul/pullar';
import { kazanilanPullar } from '../pul/kazanma';
import { SERI_BOYU, kazanilanSayisi, type PulDurumu } from '../pul/seri';
import { sesAyarla, sesAyari, sesDosyasiVar, type SesAyari } from '../ses/ses';
import { ANIMASYONLAR, YAZI_BOYLARI, animasyonOku, animasyonYaz, yaziBoyuOku, yaziBoyuYaz, type Animasyon, type YaziBoyu } from '../oyun/gorunum';
import { HakkindaIcerik } from './Hakkinda';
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
type Oyunda = { mod: OyunModu; delikler: number[]; devam?: YarimTur | null };

function AltMenu({ secili, git }: { secili: Sekme; git: (s: Sekme) => void }) {
  const ogeler = ['oyna', 'turlar', 'pullar', 'ayarlar'] as const;
  const sekmesi = (o: (typeof ogeler)[number]): Sekme => (o === 'oyna' ? 'ana' : o);
  const etkin = secili === 'delikler' ? 'ana' : secili === 'hakkinda' ? 'ayarlar' : secili;
  return (
    <nav className="mn-altmenu" data-deneme="alt-menu">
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
  return (
    <div className="mn-ekran" data-deneme="ana">
      <div className="mn-cerceve cift-cerceve">
        <header className="mn-ust">
          <div className="mn-sirket">{m('oyun.sirket')}</div>
          <Logo ad="yazi" boy={78} className="mn-logo" />
        </header>
        <div className="mn-vitrin">
          <Suspense fallback={<div className="mn-yukleniyor">{m('maket.yukleniyor')}</div>}>
            <Vitrin zoom={3.05} />
          </Suspense>
        </div>
        <div className="mn-tur-kart">
          <div className="mn-tur-kart-ust">
            <Simge ad="turlar" boy={26} kalinlik={1.4} />
            <div className="mn-esnek">
              <div className="mn-tur-yer">{m('maket.tur.yer')}</div>
              <div className="mn-tur-ad">{m('maket.tur.ad')}</div>
            </div>
            <span className="mn-etiket">{m('maket.tur.delik')}</span>
          </div>
          <TurCubugu />
          <div className="mn-tur-satir">
            <span data-deneme="oynanabilir">{m('menu.oynanabilir', OYNANABILIR.length, TUR_DELIK)}</span>
            {/* Kaldığı yerden devam (maketteki "Kaldığın yer"); yarım tur yoksa deliklerin listesi */}
            <span data-deneme="kaldigin-yer">{devam ? kaldiginYer(devam) : m('menu.delikler', OYNANAN_YAZI)}</span>
          </div>
        </div>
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
        <div className="mn-surum">{m('ust.surum')}</div>
        <AltMenu secili="ana" git={git} />
      </div>
    </div>
  );
}

// b) Delik listesi: tek delik seçilip oynanır. Oynanamayan delikler soluk, dokunulmaz.
function DelikListesi({ sec, git }: { sec: (no: number) => void; git: (s: Sekme) => void }) {
  const zorluk = (no: number) => ORNEK_DELIKLER.find((d) => d.no === no)?.zorluk;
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
function Turlar({ oyna, devam, git }: { oyna: () => void; devam: YarimTur | null; git: (s: Sekme) => void }) {
  const stadyum = TURLAR[0];
  const kayit = turKaydiOku(stadyum.kimlik);
  return (
    <div className="mn-ekran" data-deneme="turlar">
      <div className="mn-cerceve cift-cerceve">
        <BaslikSerit baslik={m('maket.turlar.baslik')} alt={m('maket.turlar.alt')} geri={() => git('ana')} />
        <div className="mn-tur-buyuk">
          <div className="mn-tur-resim">
            <Suspense fallback={<div className="mn-yukleniyor koyu">{m('maket.yukleniyor')}</div>}>
              <Vitrin zoom={2.45} />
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
        <div className="mn-kilitliler">
          {TURLAR.map((t, i) =>
            i === 0 || turAcik(i) ? null : (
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
// Oynanış (kolay mod, halka rengi), Ses (müzik, efektler, ses seviyesi), Titreşim, Görünüm (yazı boyu, animasyonları
// azalt), Dil, Yardım (nasıl oynanır, yıldız ve rozet: aynı sayfada açılır kapanır) ve Hakkında (tek alt sayfa).
// Sürüm satırı ve gizli deneme anahtarı Hakkında'ya taşındı. Hepsi telefonda hatırlanır.
function Grup({ baslik, children }: { baslik: MetinAnahtari; children: React.ReactNode }) {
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

function Ayarlar({ git }: { git: (s: Sekme) => void }) {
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
  const [yardim, setYardim] = useState<'tarif' | 'puan' | null>(null);
  // Dil değişince bu ekran yeniden çizilir; öbür ekranlar açılırken zaten seçili dili okur.
  const [dil, setDil] = useState<Dil>(seciliDil);
  const dilDegistir = (d: Dil) => {
    dilSec(d);
    setDil(d);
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
    <div className="mn-ekran" data-deneme="ayarlar">
      <div className="mn-cerceve cift-cerceve">
        <BaslikSerit baslik={m('maket.menu.ayarlar')} alt={m('menu.ayarlarAlt')} geri={() => git('ana')} />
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
                disabled={!ses.muzik && !ses.efekt}
                onChange={(e) => sesDegis({ seviye: Number(e.target.value) })}
                aria-label={m('ayar.sesSeviyesi')}
                data-deneme="ses-seviyesi"
              />
            </label>
            {!sesDosyasiVar() && <small className="mn-kucuk-not">{m('ayar.sesYakinda')}</small>}
          </Grup>
          <Grup baslik="ayar.grup.titresim">
            <Anahtar baslik="ayar.titresim" not={m('ayar.titresimNot')} acik={ses.titresim} degis={(v) => sesDegis({ titresim: v })} deneme="titresim" />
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
          <button type="button" className="mn-kart mn-hakkinda-satir" onClick={() => git('hakkinda')} data-deneme="hakkinda-ac">
            <span>
              <b>{m('ayar.hakkinda')}</b>
              <small>{m('ayar.hakkindaAlt')}</small>
            </span>
            <Simge ad="ileri" boy={16} kalinlik={1.9} />
          </button>
        </div>
        <AltMenu secili="ayarlar" git={git} />
      </div>
    </div>
  );
}

// f) Hakkında: Ayarlar'ın tek alt sayfası (src/menu/Hakkinda.tsx). Geri, Ayarlar'a döner.
function Hakkinda({ git }: { git: (s: Sekme) => void }) {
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

// Adres: ?oyna=1 doğrudan turu açar (eski bağlantı); ?ekran=delikler|turlar|pullar|ayarlar|hakkinda o ekranı açar.
function ilkHal(): { sekme: Sekme; oyunda: Oyunda | null } {
  const adres = new URLSearchParams(window.location.search);
  if (adres.has('oyna')) return { sekme: 'ana', oyunda: { mod: 'tur', delikler: OYNANABILIR } };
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

  if (oyunda) {
    return (
      <Suspense fallback={<div className="mn-ekran mn-ortala">{m('oyna.yukleniyor')}</div>}>
        <Oyun
          key={oyunNo}
          delikler={oyunda.delikler}
          mod={oyunda.mod}
          turDelikSayisi={TUR_DELIK}
          turKimlik={TURLAR[0].kimlik}
          devam={oyunda.devam ?? null}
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
  if (sekme === 'turlar') return <Turlar oyna={turuOyna} devam={yarim} git={setSekme} />;
  if (sekme === 'pullar') return <Pullar git={setSekme} />;
  if (sekme === 'ayarlar') return <Ayarlar git={setSekme} />;
  if (sekme === 'hakkinda') return <Hakkinda git={setSekme} />;
  return <AnaEkran oyna={turuOyna} devam={yarim} bastan={bastanOyna} git={setSekme} />;
}
