import { useEffect, useRef, useState } from 'react';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { m, type MetinAnahtari } from '../metinler';
import { KURAL, PUAN } from '../oyun/ayarlar';
import { Simge } from '../marka/Simge';
import { Kurdele, YildizRozet } from '../marka/Parcalar';
import { useGeriTusu } from '../menu/geriTusu';
import { useOrtamSesi } from '../ses/ortam';
import { FenerSahnesi, ZORLUK } from './FenerOnizleme';
import { TASLAK_DELIKLER, taslakDelik } from './deliklerTaslak';
import { FENER_DELIK_SAYISI, FENER_HAZIR, fenerKaydiSil, fenerKaydiYaz, type FenerKaydi } from './turKaydi';
import type { OyunBilgisi } from './Oyna';
import { efekt } from '../ses/ses';
import { TURLAR, turAdi, turBittiYaz } from '../oyun/turlar';
import { turBittiPul, type TurPulu } from '../pul/kazanma';
import { Pul } from '../pul/Pul';
import '../oyun/oyun.css';
import './fener.css';

// FENER TURU (Kemal, 8 Aralık 2026: "Stadyum Turu ve Fener Turu aynı ekrandan seçilsin"). Ana ekran → Turlar → Deniz Feneri ve
// Fener Burnu → Başla. 18 delik sırayla oynanır; sahne ve oynanış ?fenerOnizleme=1'inki (Oyna.tsx), fizik ve vuruş Stadyum'unki.
// Par, ölçü, zorluk DENEME (src/fener/deliklerTaslak.ts). Kaldığı delik, o deliğin vuruşu ve topun yeri telefonda hatırlanır (turKaydi.ts).
// 9 Aralık 2026 (Kemal): Fener de tam tur. Tur bitince Stadyum'daki gibi turun bitişi ve en iyi yıldızı (src/oyun/turlar.ts) ve
// turun sıradaki pulu (src/pul/kazanma.ts; seri "fener") kaydedilir. Geri tuşu ve ana ekran düğmesi ana ekrana döner; ceza yok.

const KIMLIK = 'fener';
const FENER_TURU = TURLAR.find((t) => t.kimlik === KIMLIK)!;

// Hazır delik listesi (turKaydi.ts) taslaklarla aynı mı: geliştirmede uyarır.
if (import.meta.env.DEV && TASLAK_DELIKLER.map((d) => d.no).join(',') !== FENER_HAZIR.join(',')) {
  console.error('FENER_HAZIR (src/fener/turKaydi.ts) TASLAK_DELIKLER ile aynı değil');
}

const yildizlar = (adet: number, boy: number) =>
  Array.from({ length: PUAN.yildizSayisi }, (_, i) => <YildizRozet key={i} renk={i < adet ? 'yesil' : 'bos'} boy={boy} />);

export default function FenerTuru({ anaEkran, devam }: { anaEkran: () => void; devam: FenerKaydi | null }) {
  const [sira, setSira] = useState(() => (devam ? Math.min(devam.sira, FENER_HAZIR.length) : 0));
  const [vuruslar, setVuruslar] = useState<number[]>(() => (devam ? [...devam.vuruslar] : FENER_HAZIR.map(() => 0)));
  const [yildiz, setYildiz] = useState<number[]>(() => (devam ? [...devam.yildizlar] : FENER_HAZIR.map(() => 0)));
  // Vuruş sınırına gelip biten delikler (Kemal, 9 Aralık 2026; KURAL.vurusSiniri): Stadyum'daki gibi kartta not, tur sonunda işaret.
  const [sinirda, setSinirda] = useState<boolean[]>(() => (devam?.sinirda ? [...devam.sinirda] : FENER_HAZIR.map(() => false)));
  const [yeniden, setYeniden] = useState(0);
  // "Topa dön" düğmesi (Kemal, 9 Aralık 2026): her basışta artar, sahne kamerayı topa döndürür.
  const [topaDon, setTopaDon] = useState(0);
  const [bilgi, setBilgi] = useState<OyunBilgisi | null>(null);
  const [delikSonu, setDelikSonu] = useState(false);
  // Burnun sahnesi (dokular, fener modeli) gelene kadar "yükleniyor" yazar (24 Aralık 2026; eskiden boş gök ve deniz görünüyordu).
  const [yuklendi, setYuklendi] = useState(false);
  const kontrolRef = useRef<OrbitControls | null>(null);
  const turSonu = sira >= FENER_HAZIR.length;
  const no = turSonu ? null : FENER_HAZIR[sira];
  const d = no === null ? null : taslakDelik(no)!;
  // Yarıda kalan delik yalnız turun açılışında kaldığı yerden sürer.
  const acilis = devam?.yarim && sira === devam.sira && yeniden === 0 ? devam.yarim : null;

  // Geri tuşu: delik ya da tur sonu → ana ekran (kaldığı delik kayıtlı).
  useGeriTusu(anaEkran);
  // Ortam sesi (8 Aralık 2026; src/ses/ortam.ts): Fener karışımı bütün tur boyunca (her delikte) çalar, ana ekranda susar.
  useOrtamSesi('fener');

  // Sahneden gelen haber. Vuruş, ceza ya da topun yeri değişince o anda telefona yazılır (sayfa hemen yenilense de kaybolmasın);
  // top deliğe girdiyse kayıt sıradaki delikten sürer. Nişan alırken yazılmaz.
  const sonYazilan = useRef('');
  const sahneBildir = (b: OyunBilgisi) => {
    setBilgi(b);
    if (b.no !== no) return;
    const yeni = JSON.stringify([b.no, b.durum === 'delikte', b.kayit]);
    if (yeni === sonYazilan.current) return;
    sonYazilan.current = yeni;
    if (b.durum === 'delikte') fenerKaydiYaz({ sira: sira + 1, vuruslar: vuruslar.map((x, i) => (i === sira ? b.vurus : x)), yildizlar: yildiz.map((x, i) => (i === sira ? b.yildiz : x)), sinirda: sinirda.map((x, i) => (i === sira ? b.sinirda : x)) });
    else fenerKaydiYaz({ sira, vuruslar, yildizlar: yildiz, sinirda, yarim: b.kayit });
  };

  // Top deliğe girince kısa bir an sonra delik sonu kartı (top delikte görünsün).
  useEffect(() => {
    if (bilgi?.durum !== 'delikte' || delikSonu || turSonu || bilgi.no !== no) return;
    const z = window.setTimeout(() => {
      setVuruslar(vuruslar.map((x, i) => (i === sira ? bilgi.vurus : x)));
      setYildiz(yildiz.map((x, i) => (i === sira ? bilgi.yildiz : x)));
      setSinirda(sinirda.map((x, i) => (i === sira ? bilgi.sinirda : x)));
      setDelikSonu(true);
    }, 900);
    return () => window.clearTimeout(z);
  }, [bilgi, delikSonu, turSonu, no, sira, vuruslar, yildiz, sinirda]);

  const sonraki = () => {
    setDelikSonu(false);
    setBilgi(null);
    setSira((s) => s + 1);
  };
  const delikYeniden = () => {
    setDelikSonu(false);
    setBilgi(null);
    setYeniden((n) => n + 1);
  };
  const bastan = () => {
    fenerKaydiSil();
    pulIslendi.current = false;
    setTurPulu(null);
    setVuruslar(FENER_HAZIR.map(() => 0));
    setYildiz(FENER_HAZIR.map(() => 0));
    setSinirda(FENER_HAZIR.map(() => false));
    setDelikSonu(false);
    setBilgi(null);
    setSira(0);
    setYeniden((n) => n + 1);
  };
  const toplam = vuruslar.reduce((a, b) => a + b, 0);
  const toplamPar = FENER_HAZIR.reduce((a, n) => a + taslakDelik(n)!.par, 0);
  const toplamYildiz = yildiz.reduce((a, b) => a + b, 0);

  // Tur bitti: kaldığı yer silinir (bir sonraki "Başla" baştan açar). Bütün delikler oynandıysa (Stadyum'daki gibi) tur "bitti" sayılır,
  // en iyi yıldızı saklanır ve turun sıradaki pulu gelir; seri tamamsa "tamam". Aynı tur sonu iki kez işlenmesin diye işaret.
  const [turPulu, setTurPulu] = useState<TurPulu | 'tamam' | null>(null);
  const pulIslendi = useRef(false);
  useEffect(() => {
    if (!turSonu) return;
    fenerKaydiSil();
    if (pulIslendi.current || FENER_HAZIR.length < FENER_DELIK_SAYISI) return;
    pulIslendi.current = true;
    turBittiYaz(KIMLIK, toplamYildiz);
    setTurPulu(turBittiPul(KIMLIK) ?? 'tamam');
    efekt('turSonu'); // bütün turlarda tek tur sonu sesi (Kemal, 22 Aralık 2026)
  }, [turSonu, toplamYildiz]);

  return (
    <div className="fo-sayfa" data-deneme="fener-turu">
      <FenerSahnesi gorunus="fener" sayac={0} oyna={no} yeniden={yeniden} bildir={sahneBildir} kontrolRef={kontrolRef} topaDon={topaDon} acilis={acilis} sinir={KURAL.vurusSiniri} yuklendi={() => setYuklendi(true)} />
      {!yuklendi && (
        <div className="oy-yukleniyor fo-yukleniyor" data-deneme="fener-yukleniyor">
          {m('fener.tur.yukleniyor')}
        </div>
      )}
      {d && no !== null && (
        <div className="fo-ust-kutu">
          <header className="fo-ust">
            <strong data-deneme="fener-delik" data-no={no}>
              {m('oyna.delik', no)} · {m(`fener.yer.${no}` as MetinAnahtari)}
            </strong>
            <small>
              {m('fener.tur.sira', sira + 1, FENER_HAZIR.length)} · {m('fener.oyna.durum', bilgi?.no === no ? bilgi.vurus : 0, d.par, m(ZORLUK[d.zorluk]))}
            </small>
            {bilgi?.no === no && bilgi.guc != null ? (
              <div className="fo-guc">
                <i style={{ width: `${Math.round(bilgi.guc * 100)}%` }} />
                <span>{bilgi.guc > 0 ? m('oyna.guc', Math.round(bilgi.guc * 100)) : m('oyna.iptal')}</span>
              </div>
            ) : bilgi?.no === no && bilgi.durum === 'disari' ? (
              <em>{m('oyna.disari', 1)}</em>
            ) : (
              <em>{m(no === 18 ? 'fener.oyna.isikIpucu' : no === 15 ? 'fener.oyna.kolIpucu' : 'oyna.ipucu')}</em>
            )}
          </header>
        </div>
      )}
      {!delikSonu && !turSonu && (
        <nav className="fo-alt">
          <button onClick={anaEkran} data-deneme="ana-ekran">
            {m('oyna.anaEkran')}
          </button>
          <button onClick={delikYeniden} data-deneme="yeniden">
            {m('oyna.yeniden')}
          </button>
          <button className="fo-topa-don" onClick={() => setTopaDon((n) => n + 1)} aria-label={m('oyna.topaDon')} title={m('oyna.topaDon')} data-deneme="topa-don">
            <Simge ad="topaDon" boy={20} kalinlik={1.8} />
          </button>
        </nav>
      )}

      {delikSonu && no !== null && d && (
        <div className="oy-perde">
          <div className="oy-kart cift-cerceve" data-deneme="delik-sonu">
            <Kurdele className={`oy-kurdele${sinirda[sira] ? ' oy-kurdele-genis' : ''}`}>{sinirda[sira] ? m('oyna.sinirBaslik', no) : m('oyna.delikBitti', no)}</Kurdele>
            <div className="oy-kart-sayi">{vuruslar[sira]}</div>
            <div className="oy-kart-alt">
              {m('oyna.vurus', vuruslar[sira])} · {m('oyna.par', d.par)}
            </div>
            {sinirda[sira] && (
              <div className="oy-sinir-not" data-deneme="vurus-siniri">
                {m('oyna.sinirNot', KURAL.vurusSiniri)}
              </div>
            )}
            <div className="oy-yildizlar" data-deneme="yildiz" data-adet={yildiz[sira]}>
              {yildizlar(yildiz[sira], 34)}
            </div>
            <button type="button" className="hap" onClick={sonraki} data-deneme="sonraki">
              {sira + 1 < FENER_HAZIR.length ? m('oyna.sonrakiNo', FENER_HAZIR[sira + 1]) : m('oyna.sonuclar')}
            </button>
            <div className="oy-kart-satir">
              <button type="button" className="hap hap-cizgili hap-kucuk" onClick={delikYeniden}>
                {m('oyna.yeniden')}
              </button>
              <button type="button" className="hap hap-cizgili hap-kucuk" onClick={anaEkran}>
                <Simge ad="anaSayfa" boy={14} kalinlik={1.8} />
                {m('oyna.anaEkran')}
              </button>
            </div>
          </div>
        </div>
      )}

      {turSonu && (
        <div className="oy-perde">
          <div className="oy-kart oy-skor cift-cerceve" data-deneme="tur-sonu">
            <Kurdele className="oy-kurdele">{m('tur.fener.yer')}</Kurdele>
            <div className="oy-kart-alt" data-deneme="tur-notu">
              {m('oyna.turNotuTam', FENER_HAZIR.length, FENER_DELIK_SAYISI)}
            </div>
            {/* 18 satır: Stadyum'daki gibi çok sık tablo (pul satırıyla kart telefon ekranına sığsın) */}
            <table className="oy-tablo oy-tablo-sik oy-tablo-cok-sik">
              <thead>
                <tr>
                  <th>{m('oyna.liste.delik')}</th>
                  <th className="oy-tablo-orta">{m('oyna.liste.par')}</th>
                  <th className="oy-tablo-orta">{m('oyna.vurus')}</th>
                  <th className="oy-tablo-sag">{m('oyna.liste.yildiz')}</th>
                </tr>
              </thead>
              <tbody>
                {FENER_HAZIR.map((n, i) => (
                  <tr key={n} data-deneme="liste-satir">
                    <td>
                      <div className="oy-tablo-delik">
                        <b>{m('oyna.delik', n)}</b>
                      </div>
                      <div className="oy-tablo-yer">{m(`fener.yer.${n}` as MetinAnahtari)}</div>
                    </td>
                    <td className="oy-tablo-orta">{taslakDelik(n)!.par}</td>
                    <td className="oy-tablo-orta oy-tablo-sayi">
                      {vuruslar[i]}
                      {sinirda[i] && (
                        <span className="oy-sinir-isaret" title={m('oyna.sinirAciklama', KURAL.vurusSiniri)} data-deneme="sinir-isaret">
                          {m('oyna.sinirIsaret')}
                        </span>
                      )}
                    </td>
                    <td className="oy-tablo-sag">
                      <div className="oy-yildizlar oy-yildizlar-kucuk">{yildizlar(yildiz[i], 12)}</div>
                    </td>
                  </tr>
                ))}
                <tr className="oy-tablo-toplam">
                  <td>{m('oyna.toplam')}</td>
                  <td className="oy-tablo-orta">{toplamPar}</td>
                  <td className="oy-tablo-orta oy-tablo-sayi" data-deneme="toplam">
                    {toplam}
                  </td>
                  <td className="oy-tablo-sag">
                    <YildizRozet renk="yesil" boy={13} className="oy-yildiz-toplam" />
                    {m('oyna.yildizToplam', toplamYildiz, FENER_HAZIR.length * PUAN.yildizSayisi)}
                  </td>
                </tr>
              </tbody>
            </table>
            {sinirda.some(Boolean) && (
              <div className="oy-sinir-aciklama" data-deneme="sinir-aciklama">
                <span className="oy-sinir-isaret">{m('oyna.sinirIsaret')}</span> {m('oyna.sinirAciklama', KURAL.vurusSiniri)}
              </div>
            )}
            {turPulu === 'tamam' ? (
              // Serinin üç pulu ve büyük pulu zaten alınmış: bu bitiş pul vermez
              <div className="oy-pul-kazanildi" data-deneme="tur-sonu-pul" data-pul="tamam">
                <div>
                  <b>{m('pul.turSonuBaslik')}</b>
                  <span>{m('pul.seriBitti')}</span>
                </div>
              </div>
            ) : (
              turPulu && (
                // Kazanılan pul (Stadyum'daki gibi). Fener'in dört pulunun da görseli var (10 Aralık 2026).
                <div className="oy-pul-kazanildi" data-deneme="tur-sonu-pul" data-pul={turPulu.anahtar}>
                  <Pul anahtar={turPulu.anahtar} durum="kazanildi" etiket={m('pul.turSonu', turAdi(FENER_TURU), turPulu.sira)} />
                  {turPulu.buyuk && <Pul anahtar={turPulu.buyuk} durum="kazanildi" buyuk etiket={m('pul.turSonuBuyuk')} />}
                  <div>
                    <b>{m('pul.turSonuBaslik')}</b>
                    <span>{m('pul.turSonu', turAdi(FENER_TURU), turPulu.sira)}</span>
                    {turPulu.buyuk && <span>{m('pul.turSonuBuyuk')}</span>}
                  </div>
                </div>
              )
            )}
            <div className="oy-skor-dugmeler">
              <button type="button" className="hap" onClick={bastan}>
                <Simge ad="oyna" boy={15} kalinlik={1.9} />
                {m('oyna.bastan')}
              </button>
              <button type="button" className="hap hap-cizgili" onClick={anaEkran} data-deneme="tur-sonu-ana">
                <Simge ad="anaSayfa" boy={15} kalinlik={1.8} />
                {m('oyna.anaEkran')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
