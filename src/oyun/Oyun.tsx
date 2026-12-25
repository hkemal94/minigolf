import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Canvas } from '@react-three/fiber';
import { m, type MetinAnahtari } from '../metinler';
import { metre } from '../maket/metre';
import { ARKA_PLAN, CILA, GORUS, KAMERA, KURAL, KUTLAMA, PUAN, VURUS } from './ayarlar';
import { yarimTurSil, yarimTurYaz, type YarimTur } from './kayit';
import { oyunDeligi } from './dunya';
import { AyarSecenekleri } from './AyarSecenekleri';
import { halkaOku, halkaYaz, kolayOku, kolayYaz } from './oyuncuAyarlari';
import { renkKorluguOku } from './gorunum';
import { Duraklat, type DuraklatGorunumu } from './Duraklat';
import { alttakiZemin, vur, yeniTop } from './fizik';
import { deligeGirdi, efekt, suyaDustu } from '../ses/ses';
import { Isinma } from '../sahne/Isinma';
import { KuyrukSiniri } from '../sahne/KuyrukSiniri';
import { useOrtamSesi } from '../ses/ortam';
import { vurusHizi } from './tahmin';
import { KucukPlan, planNoktasi } from './KucukPlan';
import { gostergeYazisiYeri } from './VurusGostergesi';
import { OyunSahnesi, delikYonu, ekranNoktasi, yeniDurum, yerNoktasi, type Durum, type Olay } from './Sahne';
import { parDegeri, rozetler, yildizSayisi } from './puan';
import { RozetSimgesi } from './RozetSimgesi';
import { TURLAR, turAdi, turBittiYaz } from './turlar';
import { WEB_DENEMESI } from './deneme';
import { turBittiPul, type TurPulu } from '../pul/kazanma';
import { Pul } from '../pul/Pul';
import { useGeriTusu } from '../menu/geriTusu';

// Pulun geldiği turun ekrandaki adı ("Stadyum Turu")
const pulTurAdi = (kimlik: string) => {
  const t = TURLAR.find((x) => x.kimlik === kimlik);
  return t ? turAdi(t) : '';
};
import { Logo } from '../marka/Logo';
import { Simge } from '../marka/Simge';
import { Kurdele, YildizRozet } from '../marka/Parcalar';
import './oyun.css';

// OYNANABİLİR PROTOTİP (Kemal, 19 Kasım 2026: telefonda denenecek ilk oynanış). Ana ekrandan açılır
// (29 Kasım 2026: "Oyna" turu baştan, delik listesi tek delik); ?oyna=1&bot=1 (yalnız deneme botu) doğrudan turu açar.
// Delikler: yeni dille çizimi biten delikler (dunya.ts → OYNANABILIR). Değerler DENEME (ayarlar.ts).
// Ekrandaki her yazı src/metinler'den; ses: ortam sesi (src/ses/ortam.ts), efekt dosyası henüz yok.
// Marka kiti (1 Aralık 2026): göstergeler, delik sonu ve tur sonu (skor kartı) kitin diliyle; oynanış değişmedi.

type Asama = 'oyun' | 'kutlama' | 'delikSonu' | 'turSonu';
type Parmak = { x: number; y: number };
type Hareket =
  | { tur: 'yok' }
  | { tur: 'nisan'; kimlik: number; bas: Parmak }
  | { tur: 'cevir'; kimlik: number; son: Parmak }
  | { tur: 'iki'; aralik: number; yon: number; yakinlik: number; aci: number };

const yerAdi = (no: number) => m(`maket.yer.${no}` as MetinAnahtari);

const sinirla = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

// Yıldızlar: kazanılan yeşil yıldız rozeti, kazanılmayan soluk çizgi (sayı PUAN.yildizSayisi; DENEME).
function Yildizlar({ adet, kucuk = false }: { adet: number; kucuk?: boolean }) {
  return (
    <div className={kucuk ? 'oy-yildizlar oy-yildizlar-kucuk' : 'oy-yildizlar'} role="img" aria-label={m('oyna.yildiz', adet, PUAN.yildizSayisi)} data-deneme="yildiz" data-adet={adet}>
      {Array.from({ length: PUAN.yildizSayisi }, (_, i) => (
        <YildizRozet key={i} renk={i < adet ? 'yesil' : 'bos'} boy={kucuk ? 12 : 34} />
      ))}
    </div>
  );
}

// Top durunca kamera kendiliğinden topa döner (Kemal, 9 Aralık 2026; GORUS, DENEME): kamera topu zaten izler; oyuncu çok
// uzaklaştırdıysa ya da kamerayı yere yatırdıysa yakınlık ve eğim yumuşakça geri gelir. Yön değişmez.
function otoOrtala(d: Durum) {
  const yakinlik = Math.max(d.yakinlik, GORUS.enAzYakinlik);
  const egim = Math.min(KAMERA.enCokEgim, Math.max(d.egim, GORUS.enAzEgim));
  if (yakinlik !== d.yakinlik || egim !== d.egim) d.ortala = { yakinlik, egim, aci: null };
}

// tur: delikler sırayla, sonunda tur sonu listesi. tek: delik listesinden seçilen tek delik.
export type OyunModu = 'tur' | 'tek';
type Ozellik = {
  delikler: number[];
  mod: OyunModu;
  turDelikSayisi: number; // turun bütün delik sayısı (18); oynanamayanlar atlanır, sayısı görünür
  turKimlik: string; // turlar.ts → TURLAR (kilit kuralının kaydı için)
  anaEkran: () => void;
  delikListesi: () => void;
  // Kaldığı yerden devam (src/oyun/kayit.ts): verilirse tur bu kayıttan açılır.
  devam?: YarimTur | null;
};

export default function Oyun({ delikler, mod, turDelikSayisi, turKimlik, anaEkran, delikListesi, devam = null }: Ozellik) {
  // Deneme için (yalnız ?bot=1 ile): ?tur=3,1,7 turun deliklerini değiştirir, ?delik=N turu o delikten açar.
  const [OYUN_SIRASI] = useState(() => {
    const adres = new URLSearchParams(window.location.search);
    const tur = adres.has('bot') ? adres.get('tur') : null;
    return tur ? tur.split(',').map(Number) : delikler;
  });
  // Kaldığı yerden devam: kayıt yalnız aynı delik sırasındaki tura uyar.
  const [acilis] = useState(() => (devam && mod === 'tur' && devam.delikler.join(',') === OYUN_SIRASI.join(',') ? devam : null));
  const [sira, setSira] = useState(() => {
    if (acilis) return Math.min(acilis.sira, OYUN_SIRASI.length - 1);
    const adres = new URLSearchParams(window.location.search);
    const i = adres.has('bot') ? OYUN_SIRASI.indexOf(Number(adres.get('delik'))) : -1;
    return i < 0 ? 0 : i;
  });
  const [tekrar, setTekrar] = useState(0);
  const [vuruslar, setVuruslar] = useState<number[]>(() => (acilis ? [...acilis.vuruslar] : OYUN_SIRASI.map(() => 0)));
  // Her delikte alınan ceza vuruşu (rozet için: cezasız bitirme).
  const [cezalar, setCezalar] = useState<number[]>(() => (acilis ? [...acilis.cezalar] : OYUN_SIRASI.map(() => 0)));
  // Kayıttaki bütün delikler bitmişse tur sonu açılır.
  const [asama, setAsama] = useState<Asama>(() => (acilis && acilis.sira >= OYUN_SIRASI.length ? 'turSonu' : 'oyun'));
  const [disari, setDisari] = useState(false);
  // Geri al (Kemal, 19 Kasım 2026: +1 vuruş): son vuruştan sonra top durunca bir kez kullanılır.
  const [geriAlinabilir, setGeriAlinabilir] = useState(false);
  const [geriAlindi, setGeriAlindi] = useState(false);
  // Top her durduğunda artar: kaldığı yerden devam için topun yeri yeniden yazılır.
  const [durusSayaci, setDurusSayaci] = useState(0);
  const [yuklendi, setYuklendi] = useState(false);
  const [kolay, setKolay] = useState(kolayOku);
  const [halkaRengi, setHalkaRengi] = useState(halkaOku);
  const [ayarAcik, setAyarAcik] = useState(false);
  const [renkKorlugu, setRenkKorlugu] = useState(renkKorluguOku);
  // Vuruş sınırına gelip biten delikler (Kemal, 9 Aralık 2026; KURAL.vurusSiniri 10, Kemal onayladı): skor kartında işaret.
  const [sinirda, setSinirda] = useState<boolean[]>(() => (acilis?.sinirda ? [...acilis.sinirda] : OYUN_SIRASI.map(() => false)));
  // Duraklat ekranı (Kemal, 9 Aralık 2026: "ayrı ekran olsun"; src/oyun/Duraklat.tsx). null: kapalı.
  const [duraklat, setDuraklat] = useState<DuraklatGorunumu | null>(null);
  // Duraklattaki Ayarlar oyuncu ayarlarını telefona yazar; çıkınca oyun yeniden okur (kolay mod, halka rengi, renk körlüğü).
  const duraklatGit = (g: DuraklatGorunumu | null) => {
    if (duraklat === 'ayarlar' && g !== 'ayarlar') {
      setKolay(kolayOku());
      setHalkaRengi(halkaOku());
      setRenkKorlugu(renkKorluguOku());
    }
    setDuraklat(g);
  };
  // Telefonun geri tuşu (Kemal, 8 Aralık 2026; 9 Aralık 2026'dan beri): delikte duraklat ekranını açar (oyunu kapatmaz);
  // küçük ayar menüsü açıksa önce o kapanır. Duraklattaki geri tuşu Duraklat.tsx'te.
  // Tur sonunda (delik bitmiş, kayıt silinmiş) geri tuşu ana ekrana döner: duraklattaki "Deliği baştan" biten turu yeniden açıyordu.
  useGeriTusu(() => {
    if (asama === 'turSonu') return anaEkran();
    parmaklariBirak();
    setDuraklat('ana');
  }, duraklat === null);
  useGeriTusu(() => setAyarAcik(false), ayarAcik && duraklat === null);
  // Ortam sesi (8 Aralık 2026; src/ses/ortam.ts): delik yüklenince yumuşakça girer, tur boyunca sürer, ana ekrana dönünce susar.
  useOrtamSesi(yuklendi && turKimlik === 'stadyum' ? 'stadyum' : null);

  const no = OYUN_SIRASI[sira];
  // Her delik (ve her "yeniden") için yeni bir oyun hâli.
  // tekrar: "yeniden" denince aynı delik baştan kurulur.
  const durum = useMemo<Durum>(() => {
    const d = yeniDurum(oyunDeligi(no));
    // Kaldığı yerden devam: kayıttaki delikte top durduğu yerden başlar (deliği baştan alınca deliğin başından).
    const kayitliTop = acilis && sira === acilis.sira && tekrar === 0 ? acilis.top : null;
    // Kayıttaki yer bugünkü pistin dışındaysa (kayıttan sonra deliğin kenarı değiştiyse, kayıt bozulduysa) delik baştan açılır.
    if (kayitliTop && d.delik.dunya.pistte(...kayitliTop)) {
      const [x, y, z] = kayitliTop;
      d.top = yeniTop(x, y, z);
      d.onceki = [x, y, z];
      d.hedef.set(x, y, z);
    }
    return d;
  }, [no, tekrar]);
  durum.kolay = kolay;
  durum.halkaRengi = halkaRengi;
  durum.renkKorlugu = renkKorlugu;
  durum.duraklat = duraklat !== null;
  useEffect(() => kolayYaz(kolay), [kolay]);
  useEffect(() => halkaYaz(halkaRengi), [halkaRengi]);

  const alanRef = useRef<HTMLDivElement>(null);
  const uzaklikRef = useRef<HTMLSpanElement>(null);
  const okRef = useRef<HTMLDivElement>(null);
  const gostergeRef = useRef<HTMLDivElement>(null);
  const gostergeYazi = useRef('');
  const okYaziRef = useRef<HTMLSpanElement>(null);
  const okSimgeRef = useRef<SVGSVGElement>(null);
  const gucRef = useRef<HTMLDivElement>(null);
  const gucDoluRef = useRef<HTMLDivElement>(null);
  const gucYaziRef = useRef<HTMLSpanElement>(null);
  const planTopRef = useRef<SVGCircleElement>(null);
  const parmaklar = useRef(new Map<number, Parmak>());
  const hareket = useRef<Hareket>({ tur: 'yok' });
  const sonUzaklik = useRef('');
  const yuklendiRef = useRef(false);
  // "Yükleniyor" yazısı sahne ısınınca kalkar (src/sahne/Isinma.tsx).
  const isindiRef = useRef(false);
  const isindi = useCallback(() => {
    isindiRef.current = true;
  }, []);

  // Deneme için (yalnız ?bot=1 ile): oyunun hâlini okumaya yarar; oyunu değiştirmez.
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has('bot')) return;
    const w = window as unknown as Record<string, unknown>;
    w.__minigolf = {
      durum: () => ({
        no,
        sira,
        mod,
        liste: OYUN_SIRASI,
        asama,
        vuruslar,
        cezalar,
        geriAlinabilir,
        kutlama: durum.kutlama,
        bayrakKalkis: durum.bayrakKalkis,
        ortam: durum.ortam,
        top: { ...durum.top },
        onceki: durum.onceki,
        aci: durum.aci,
        egim: durum.egim,
        takip: durum.takip,
        hedefAci: durum.hedefAci,
        kolay: durum.kolay,
        halkaRengi: durum.halkaRengi,
        renkKorlugu: durum.renkKorlugu,
        duraklat,
        sinirda,
        sekmeYolu: durum.sekmeYolu,
        tahmin: durum.tahmin,
        tahminGorunur: durum.tahminGorunur,
        delikYonu: delikYonu(durum),
        yakinlik: durum.yakinlik,
        topEkran: durum.topEkran,
        nisan: { ...durum.nisan },
        hazir: durum.kamera !== null && yuklendi,
        cizim: durum.cizim,
        alan: alanRef.current?.getBoundingClientRect().toJSON(),
      }),
      ekran: (x: number, y: number, z: number) => ekranNoktasi(durum, x, y, z),
      // Görüntü almak için kamerayı yerleştirir (oyunda parmakla yapılanın aynısı; fiziğe dokunmaz).
      kamera: (k: { aci?: number; egim?: number; yakinlik?: number; bak?: [number, number, number] | null }) => {
        if (k.bak !== undefined) durum.bakisNoktasi = k.bak;
        if (k.aci !== undefined) durum.aci = k.aci;
        if (k.egim !== undefined) durum.egim = k.egim;
        if (k.yakinlik !== undefined) durum.yakinlik = k.yakinlik;
      },
      // Görüntü almak için kutlamayı verilen saniyede bekletir (kart açılmaz); oyunda kullanılmaz.
      kutlamaDur: (sn: number | null) => {
        durum.kutlamaDur = sn;
      },
    };
    return () => {
      delete w.__minigolf;
    };
  }, [durum, no, sira, asama, vuruslar, cezalar, yuklendi, mod, OYUN_SIRASI, geriAlinabilir, duraklat, sinirda]);

  // --- Sahnedeki olaylar
  const olay = useCallback(
    (o: Olay) => {
      if (o === 'delik') {
        // Kısa kutlama (bayrak kalkar, dalgalanır); delik sonu kartı ondan sonra açılır.
        durum.kilitli = true;
        durum.kutlama = 0;
        // Ses (dosya yoksa sessiz) ve deliğe giriş titreşimi (Kemal, 8 Aralık; src/ses/ses.ts); par altında bittiyse başarı
        // ezgisi de çalar (9 Aralık). Kutlamanın akışı aynı.
        deligeGirdi(vuruslar[sira] < parDegeri(no));
        setAsama('kutlama');
      } else if (o === 'disari') {
        // Top dışarı çıktı (Kemal, 19 Kasım): son vuruşun yerine döner; vuruş sayıldı, üstüne KURAL.disariCeza ceza vuruşu.
        // Duran topu hareketli bir engel dışarı attıysa (vuruş değil) ceza yok; top yine son vuruşun yerine döner (DENEME).
        const itildi = durum.top.itildi;
        if (durum.delik.dunya.suda?.(durum.top.x, durum.top.z)) suyaDustu(); // suya düşme sesi (14'teki birikinti)
        const [x, y, z] = durum.onceki;
        durum.top = yeniTop(x, y, z);
        durum.birikim = 0;
        if (!itildi) {
          if (KURAL.disariCeza > 0) setVuruslar((v) => v.map((n, i) => (i === sira ? n + KURAL.disariCeza : n)));
          setCezalar((v) => v.map((n, i) => (i === sira ? n + 1 : n)));
          setDisari(true);
        }
        setGeriAlinabilir(false); // top zaten son vuruşun yerine döndü
        otoOrtala(durum);
        setDurusSayaci((n) => n + 1);
      } else if (o === 'durdu') {
        // Top pistte durdu: son vuruş geri alınabilir (vuruş yapılmışsa), yeri saklanır.
        if (CILA.geriAl && durum.vurusYapildi) setGeriAlinabilir(true);
        otoOrtala(durum);
        setDurusSayaci((n) => n + 1);
      }
    },
    [durum, sira, no, vuruslar],
  );
  useEffect(() => {
    if (asama !== 'kutlama' || durum.kutlamaDur !== null) return;
    const z = window.setTimeout(() => setAsama('delikSonu'), KUTLAMA.sure * 1000);
    return () => window.clearTimeout(z);
  }, [asama, durum]);
  useEffect(() => {
    if (!disari) return;
    const z = window.setTimeout(() => setDisari(false), 3500);
    return () => window.clearTimeout(z);
  }, [disari]);
  useEffect(() => {
    if (!geriAlindi) return;
    const z = window.setTimeout(() => setGeriAlindi(false), 3000);
    return () => window.clearTimeout(z);
  }, [geriAlindi]);

  // --- Kaldığı yerden devam (src/oyun/kayit.ts): turda her değişiklikte telefona yazılır. Top durmuşsa yeri, yoldaysa
  // vuruştan önceki yeri (vuruş sayıldı); delik bitince sıradaki deliğin başı; tur sonunda kayıt silinir.
  const kayitAcik = CILA.kaldigiYerdenDevam && mod === 'tur';
  useEffect(() => {
    if (!kayitAcik) return;
    if (asama === 'turSonu') {
      yarimTurSil();
      return;
    }
    const bitti = asama === 'kutlama' || asama === 'delikSonu';
    const t = durum.top;
    const top: [number, number, number] | null = bitti ? null : t.duruyor && !t.disarida ? [t.x, t.y, t.z] : durum.onceki;
    yarimTurYaz({ surum: 1, turKimlik, delikler: OYUN_SIRASI, sira: bitti ? sira + 1 : sira, vuruslar, cezalar, top, sinirda });
  }, [kayitAcik, asama, sira, vuruslar, cezalar, durum, durusSayaci, turKimlik, OYUN_SIRASI, sinirda]);

  // --- Vuruş sınırı (Karar: Kemal, 9 Aralık 2026; değeri 10, Kemal onayladı: ayarlar.ts → KURAL.vurusSiniri). Sınıra gelince, son vuruştan
  // sonra top durduğunda (delikte değilse) delik cezasız biter: skor = sınır (ceza vuruşları sınırı aşsa da), sakin bir
  // "delik tamamlandı" kartı, oyun sürer. Skor kartında o delik işaretli.
  useEffect(() => {
    const sinir = KURAL.vurusSiniri;
    if (sinir <= 0 || asama !== 'oyun' || durum.kilitli) return;
    if (vuruslar[sira] < sinir || !durum.top.duruyor || durum.top.delikte) return;
    durum.kilitli = true;
    nisanBirak();
    setGeriAlinabilir(false);
    setDisari(false);
    setGeriAlindi(false);
    setVuruslar((v) => v.map((n, i) => (i === sira ? sinir : n)));
    setSinirda((v) => v.map((b, i) => (i === sira ? true : b)));
    setAsama('delikSonu');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asama, vuruslar, sira, durum, durusSayaci]);

  // --- Her karede: uzaklık yazısı, deliği gösteren ok, küçük plandaki top
  const kare = useCallback((d: Durum) => {
    const c = d.delik.dunya.delik;
    const t = d.top;
    const uzak = Math.hypot(c.x - t.x, c.z - t.z);
    const yazi = metre(Math.round(uzak * 10) / 10);
    if (yazi !== sonUzaklik.current) {
      sonUzaklik.current = yazi;
      if (uzaklikRef.current) uzaklikRef.current.textContent = m('oyna.uzaklik', yazi);
      if (okYaziRef.current) okYaziRef.current.textContent = yazi;
    }
    // Vuruş göstergesi: topun duracağı yere yaklaşık uzaklık, topun altında.
    const gy = gostergeRef.current;
    if (gy) {
      const var_ = d.gostergeMesafe >= 0;
      gy.style.display = var_ ? 'block' : 'none';
      if (var_) {
        const yazi = m('oyna.gosterge.mesafe', metre(Math.round(d.gostergeMesafe * 10) / 10));
        if (yazi !== gostergeYazi.current) {
          gostergeYazi.current = yazi;
          gy.textContent = yazi;
        }
        // Yazı topun okun tersi tarafında durur (ok hangi yöne bakarsa baksın üstüne binmesin).
        const [tx, tyy] = d.topEkran;
        const [ox, oy] = ekranNoktasi(d, d.top.x + d.nisan.yonX * 0.3, d.top.y + d.delik.kaldirma, d.top.z + d.nisan.yonZ * 0.3);
        const [gx, gyy] = gostergeYazisiYeri(tx, tyy, ox, oy);
        gy.style.left = `${gx}px`;
        gy.style.top = `${gyy}px`;
      }
    }
    // Delik ekranın dışındaysa kenarda ona bakan ok; ekrandaysa bayrağın kendisi görünür.
    const ok = okRef.current;
    if (ok) {
      const [dx, dy] = ekranNoktasi(d, c.x, c.y + 0.3, c.z);
      const ust = 118; // üstteki bilgi şeridinin ve planın altı
      const alt = d.boy - 92;
      const disarida = dx < 12 || dx > d.en - 12 || dy < ust - 40 || dy > alt + 20;
      ok.style.display = disarida && !d.kilitli ? 'flex' : 'none';
      if (disarida) {
        const [tx, tyy] = d.topEkran;
        const x = Math.min(d.en - 46, Math.max(46, dx));
        const y = Math.min(alt, Math.max(ust + 28, dy));
        ok.style.left = `${x}px`;
        ok.style.top = `${y}px`;
        if (okSimgeRef.current) okSimgeRef.current.style.transform = `rotate(${Math.atan2(dy - tyy, dx - tx)}rad)`;
      }
    }
    const nokta = planTopRef.current;
    if (nokta) {
      const [px, py] = planNoktasi(d.delik, t.x, t.z);
      nokta.setAttribute('cx', px.toFixed(1));
      nokta.setAttribute('cy', py.toFixed(1));
    }
    if (!yuklendiRef.current && d.kamera && isindiRef.current) {
      yuklendiRef.current = true;
      setYuklendi(true);
    }
  }, []);

  // --- Parmak hareketleri. Tek parmak topun üstünde: vuruş. Tek parmak boşta: kamerayı çevir.
  // İki parmak: araları açılıp kapanınca yakınlaştır, döndürülünce çevir.
  const yer = (e: ReactPointerEvent): Parmak => {
    const k = alanRef.current!.getBoundingClientRect();
    return { x: e.clientX - k.left, y: e.clientY - k.top };
  };
  const gucGoster = (guc: number | null) => {
    if (!gucRef.current) return;
    gucRef.current.style.visibility = guc === null ? 'hidden' : 'visible';
    if (guc !== null) {
      if (gucDoluRef.current) gucDoluRef.current.style.width = `${Math.round(guc * 100)}%`;
      if (gucYaziRef.current) gucYaziRef.current.textContent = guc > 0 ? m('oyna.guc', Math.round(guc * 100)) : m('oyna.iptal');
    }
  };
  const ikiParmak = () => {
    const [a, b] = [...parmaklar.current.values()];
    return { aralik: Math.hypot(b.x - a.x, b.y - a.y), yon: Math.atan2(b.y - a.y, b.x - a.x) };
  };
  // Oyuncu kamerayı eliyle oynatınca otomatik dönüşler o an bırakılır.
  const kameraElde = () => {
    durum.takip = false;
    durum.hedefAci = null;
    durum.ortala = null;
  };
  const nisanBirak = () => {
    durum.nisan.aktif = false;
    durum.nisan.guc = 0;
    gucGoster(null);
  };

  // Duraklat açılınca basılı parmak unutulur; yoksa duraklat ekranı açıkken kalkan parmak topa vuruyordu.
  const parmaklariBirak = () => {
    nisanBirak();
    parmaklar.current.clear();
    hareket.current = { tur: 'yok' };
  };

  const basildi = (e: ReactPointerEvent) => {
    if (asama !== 'oyun') return;
    const p = yer(e);
    parmaklar.current.set(e.pointerId, p);
    alanRef.current?.setPointerCapture(e.pointerId);
    if (parmaklar.current.size === 1) {
      const [tx, ty] = durum.topEkran;
      const yakin = Math.hypot(p.x - tx, p.y - ty) <= VURUS.dokunmaPayi;
      if (yakin && durum.top.duruyor && !durum.kilitli) {
        hareket.current = { tur: 'nisan', kimlik: e.pointerId, bas: p };
        durum.nisan.aktif = true;
        durum.nisan.guc = 0;
        gucGoster(0);
      } else {
        hareket.current = { tur: 'cevir', kimlik: e.pointerId, son: p };
      }
    } else if (parmaklar.current.size === 2) {
      nisanBirak(); // ikinci parmak gelince vuruş iptal
      kameraElde();
      hareket.current = { tur: 'iki', ...ikiParmak(), yakinlik: durum.yakinlik, aci: durum.aci };
    }
  };

  const oynadi = (e: ReactPointerEvent) => {
    if (!parmaklar.current.has(e.pointerId)) return;
    const p = yer(e);
    parmaklar.current.set(e.pointerId, p);
    const h = hareket.current;
    if (h.tur === 'nisan' && h.kimlik === e.pointerId) {
      const cekme = Math.hypot(p.x - h.bas.x, p.y - h.bas.y);
      const a = yerNoktasi(durum, h.bas.x, h.bas.y, durum.top.y);
      const b = yerNoktasi(durum, p.x, p.y, durum.top.y);
      if (!a || !b) return;
      const dx = a[0] - b[0];
      const dz = a[1] - b[1];
      const boy = Math.hypot(dx, dz);
      if (cekme < VURUS.enAzCekme || boy < 1e-6) {
        durum.nisan.guc = 0;
        gucGoster(0);
        return;
      }
      durum.nisan.yonX = dx / boy;
      durum.nisan.yonZ = dz / boy;
      durum.nisan.guc = Math.min(1, cekme / VURUS.enCokCekme);
      gucGoster(durum.nisan.guc);
    } else if (h.tur === 'cevir' && h.kimlik === e.pointerId) {
      // Tek parmak boşta: sağa sola sürüklemek kamerayı topun çevresinde çevirir (sınırsız, tam tur),
      // yukarı aşağı sürüklemek eğer (aşağı: daha tepeden, yukarı: daha yandan; sınırlı).
      const dx = p.x - h.son.x;
      const dy = p.y - h.son.y;
      if (dx !== 0 || dy !== 0) kameraElde();
      durum.aci -= dx * KAMERA.cevirHizi;
      durum.egim = sinirla(durum.egim + dy * KAMERA.egimHizi, KAMERA.enAzEgim, KAMERA.enCokEgim);
      h.son = p;
    } else if (h.tur === 'iki' && parmaklar.current.size === 2) {
      const simdi = ikiParmak();
      durum.yakinlik = Math.min(KAMERA.enYakin, Math.max(KAMERA.enUzak, h.yakinlik * (simdi.aralik / Math.max(1, h.aralik))));
      let fark = simdi.yon - h.yon;
      if (fark > Math.PI) fark -= 2 * Math.PI;
      if (fark < -Math.PI) fark += 2 * Math.PI;
      durum.aci = h.aci - fark; // yer parmaklarla birlikte döner
    }
  };

  const kalkti = (e: ReactPointerEvent) => {
    if (!parmaklar.current.has(e.pointerId)) return;
    // Güç ve yön parmağın kalktığı yerden: telefon yavaşken son hareket ayrı haber verilmeyebiliyor, vuruş kısa kalıyor ya da hiç olmuyordu (25 Aralık 2026).
    if (e.type === 'pointerup' && hareket.current.tur === 'nisan') oynadi(e);
    parmaklar.current.delete(e.pointerId);
    const h = hareket.current;
    if (h.tur === 'nisan' && h.kimlik === e.pointerId) {
      const n = durum.nisan;
      if (e.type === 'pointerup' && n.guc > 0 && durum.top.duruyor && !durum.kilitli) {
        // Vuruş: güç çekme boyundan, sınırı var (VURUS.enCokHiz; DENEME).
        const t = durum.top;
        durum.onceki = [t.x, t.y, t.z];
        durum.birikim = 0;
        vur(t, n.yonX, n.yonZ, vurusHizi(n.guc));
        efekt('vurus', 1, alttakiZemin(durum.delik.dunya, t.x, t.z)); // vuruş sesi (src/ses/ses.ts); vuruşta titreşim yok (Kemal, 8 Aralık)
        durum.vurusYapildi = true;
        setGeriAlinabilir(false);
        // Kamera top durana kadar topu izler.
        durum.takip = true;
        durum.hedefAci = null;
        setVuruslar((v) => v.map((s, i) => (i === sira ? s + 1 : s)));
      }
      nisanBirak();
    }
    hareket.current = { tur: 'yok' };
    // İki parmaktan biri kalkınca kalan parmak kamerayı çevirmeye devam eder.
    if (parmaklar.current.size === 1) {
      const [kimlik, son] = [...parmaklar.current.entries()][0];
      hareket.current = { tur: 'cevir', kimlik, son };
    }
  };

  // Bilgisayarda deneme için: fare tekeri yakınlaştırır.
  const teker = (e: React.WheelEvent) => {
    durum.ortala = null;
    durum.yakinlik = Math.min(KAMERA.enYakin, Math.max(KAMERA.enUzak, durum.yakinlik * Math.exp(-e.deltaY * 0.0015)));
  };

  // --- Düğmeler
  // Topa dön (Kemal, 9 Aralık 2026): kamera topa ve başlangıçtaki yakınlık ile eğime yumuşakça döner (yön aynı kalır).
  const topaDon = () => {
    durum.takip = false;
    durum.hedefAci = null;
    durum.ortala = { yakinlik: KAMERA.yakinlik, egim: KAMERA.egim, aci: null };
  };
  // Deliğe bak: kamera topun arkasına döner, delik topun önünde kalır.
  const deligeBak = () => {
    durum.takip = false;
    durum.hedefAci = delikYonu(durum);
  };
  // Geri al (Kemal, 19 Kasım 2026): top son vuruştan önceki yere döner; geri alınan vuruş sayılır, üstüne KURAL.geriAlEk ceza (5 Aralık).
  const geriAl = () => {
    const t = durum.top;
    if (!geriAlinabilir || !t.duruyor || durum.kilitli || asama !== 'oyun') return;
    const [x, y, z] = durum.onceki;
    durum.top = yeniTop(x, y, z);
    durum.birikim = 0;
    durum.tahmin = null;
    if (KURAL.geriAlEk > 0) setVuruslar((v) => v.map((n, i) => (i === sira ? n + KURAL.geriAlEk : n)));
    if (KURAL.geriAlTertemiziBozar) setCezalar((v) => v.map((n, i) => (i === sira ? n + 1 : n)));
    setGeriAlinabilir(false);
    setDisari(false);
    setGeriAlindi(true);
    setDurusSayaci((n) => n + 1);
  };
  const temizle = () => {
    parmaklar.current.clear();
    hareket.current = { tur: 'yok' };
    sonUzaklik.current = '';
    setDisari(false);
    setGeriAlindi(false);
    setGeriAlinabilir(false);
    setAyarAcik(false);
  };
  const delikYeniden = () => {
    temizle();
    setVuruslar((v) => v.map((s, i) => (i === sira ? 0 : s)));
    setCezalar((v) => v.map((s, i) => (i === sira ? 0 : s)));
    setSinirda((v) => v.map((b, i) => (i === sira ? false : b)));
    setTekrar((n) => n + 1);
    setAsama('oyun');
  };
  const sonraki = () => {
    temizle();
    if (sira + 1 < OYUN_SIRASI.length) {
      setSira(sira + 1);
      setAsama('oyun');
    } else {
      efekt('turSonu'); // tur sonu ezgisi (9 Aralık 2026)
      setAsama('turSonu');
    }
  };
  const bastan = () => {
    temizle();
    pulIslendi.current = false;
    setTurPulu(null);
    setVuruslar(OYUN_SIRASI.map(() => 0));
    setCezalar(OYUN_SIRASI.map(() => 0));
    setSinirda(OYUN_SIRASI.map(() => false));
    setSira(0);
    setTekrar((n) => n + 1);
    setAsama('oyun');
  };

  const toplam = vuruslar.reduce((a, b) => a + b, 0);
  const toplamPar = OYUN_SIRASI.reduce((a, d) => a + parDegeri(d), 0);
  const toplamYildiz = OYUN_SIRASI.reduce((a, d, i) => a + yildizSayisi(d, vuruslar[i]), 0);

  // Kilit kuralı için (Kemal, 1 Aralık 2026; turlar.ts): turun bütün delikleri oynanınca tur "bitti" sayılır ve
  // yıldızı telefonda saklanır (en iyisi kalır). Tek delik ve eksik tur sayılmaz.
  const turTam = mod === 'tur' && new Set(OYUN_SIRASI).size >= turDelikSayisi;
  // Pul (Kemal, 5 Aralık 2026 akşam: "Her tur kendi pullarını versin"; src/pul/kazanma.ts): turu baştan sona her bitirişte
  // o turun sıradaki pulu; seri tamamsa "tamam". Aynı tur sonu iki kez işlenmesin diye işaret (yeniden oynayınca sıfırlanır).
  const [turPulu, setTurPulu] = useState<TurPulu | 'tamam' | null>(null);
  const pulIslendi = useRef(false);
  useEffect(() => {
    if (asama !== 'turSonu' || !turTam) return;
    turBittiYaz(turKimlik, toplamYildiz);
    if (pulIslendi.current) return;
    pulIslendi.current = true;
    setTurPulu(turBittiPul(turKimlik) ?? 'tamam');
  }, [asama, turTam, turKimlik, toplamYildiz]);

  return (
    <div className="oy">
      <div className="oy-alan" ref={alanRef} onPointerDown={basildi} onPointerMove={oynadi} onPointerUp={kalkti} onPointerCancel={kalkti} onWheel={teker}>
        <Canvas
          shadows
          orthographic
          dpr={[1, 2]}
          camera={{ position: [0, 20, 0], zoom: KAMERA.yakinlik, near: 0.1, far: ARKA_PLAN.kameraUzak }}
          onCreated={({ gl }) => {
            gl.localClippingEnabled = true;
          }}
        >
          <Suspense fallback={null}>
            <OyunSahnesi key={`${no}-${tekrar}`} durum={durum} olay={olay} kare={kare} renkKorlugu={renkKorlugu} />
            <Isinma bitti={isindi} />
          </Suspense>
          <KuyrukSiniri />
        </Canvas>
      </div>

      {!yuklendi && <div className="oy-yukleniyor">{m('oyna.yukleniyor')}</div>}

      {/* Üst bilgi: delik numarası, yer, vuruş, deliğe uzaklık */}
      <div className="oy-ust">
        {/* Duraklat (Kemal, 9 Aralık 2026): eskiden doğrudan ana ekrana dönen düğme; şimdi duraklat ekranını açar. */}
        <button
          type="button"
          className="oy-ev"
          onClick={() => {
            parmaklariBirak();
            setAyarAcik(false);
            setDuraklat('ana');
          }}
          aria-label={m('duraklat.ac')}
          title={m('duraklat.ac')}
          data-deneme="duraklat-ac"
        >
          <Simge ad="duraklat" boy={20} kalinlik={1.8} />
        </button>
        <div className="oy-kunye">
          <div className="oy-delik">
            <b data-deneme="delik-no">{m('oyna.delik', no)}</b>
            <span data-deneme="sira">{mod === 'tur' ? m('oyna.sira', sira + 1, OYUN_SIRASI.length) : m('oyna.tekDelik')}</span>
          </div>
          <div className="oy-yer">
            {yerAdi(no)}
            {/* Hareketli engel kapalıysa (ayarlar.ts → CILA.hareketli) "bugün sabit" yazar */}
            {durum.delik.veri.sabitHareketli && !durum.delik.dunya.hareketli && <span data-deneme="sabit-hareketli"> · {m('oyna.sabitHareketli')}</span>}
          </div>
          <div className="oy-sayilar">
            <span className="oy-vurus">
              <Simge ad="top" boy={13} kalinlik={1.7} />
              {m('oyna.vurus', vuruslar[sira])} <b data-deneme="vurus">{vuruslar[sira]}</b>
            </span>
            <span data-deneme="par">
              {m('oyna.par', parDegeri(no))}
            </span>
            <span ref={uzaklikRef} data-deneme="uzaklik" />
          </div>
        </div>
        <KucukPlan delik={durum.delik} topRef={planTopRef} />
      </div>

      {/* Deliği gösteren ok (delik ekranın dışındayken) */}
      <div className="oy-gosterge-mesafe" ref={gostergeRef} style={{ display: 'none' }} data-deneme="gosterge-mesafe" />
      <div className="oy-ok" ref={okRef} style={{ display: 'none' }} data-deneme="delik-oku">
        <svg ref={okSimgeRef} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M4 12h13M12 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span ref={okYaziRef} />
      </div>

      {disari && (
        <div className="oy-bildirim" data-deneme="disari">
          {m('oyna.disari', KURAL.disariCeza)}
        </div>
      )}
      {geriAlindi && !disari && (
        <div className="oy-bildirim" data-deneme="geri-alindi">
          {KURAL.geriAlEk > 0 ? m('oyna.geriAlindiEk', KURAL.geriAlEk) : m('oyna.geriAlindi')}
        </div>
      )}

      {/* Alt: ipucu ya da güç; deliği baştan düğmesi */}
      <div className="oy-alt" style={{ visibility: asama === 'oyun' ? 'visible' : 'hidden' }}>
        <div className="oy-guc" ref={gucRef} style={{ visibility: 'hidden' }}>
          <div className="oy-guc-cubuk">
            <div className="oy-guc-dolu" ref={gucDoluRef} />
            {/* Barem: %25, %50, %75 çentikleri */}
            {[25, 50, 75].map((c) => (
              <i key={c} className="oy-guc-centik" style={{ left: `${c}%` }} data-deneme="guc-centik" />
            ))}
          </div>
          <span ref={gucYaziRef} />
          {/* Kemal, 19 Kasım: atış bırakılmadan cezasız iptal edilebilir (parmağı topa geri getirip bırakmak). */}
          <small className="oy-guc-ipucu" data-deneme="iptal-ipucu">
            {m('oyna.iptalIpucu')}
          </small>
        </div>
        <div className="oy-arac">
          {CILA.geriAl && (
            <button type="button" className="oy-dugme-kucuk" onClick={geriAl} disabled={!geriAlinabilir} data-deneme="geri-al">
              <Simge ad="geriAl" boy={16} kalinlik={1.8} />
              {m('oyna.geriAl')}
              {/* Kemal, 5 Aralık gece: geri al +1 ceza; düğmede görünür. */}
              {KURAL.geriAlEk > 0 && (
                <span className="oy-geri-al-ceza" data-deneme="geri-al-ceza">
                  {m('oyna.geriAlCeza', KURAL.geriAlEk)}
                </span>
              )}
            </button>
          )}
          <button type="button" className="oy-dugme-yuvarlak" onClick={topaDon} aria-label={m('oyna.topaDon')} title={m('oyna.topaDon')} data-deneme="topa-don">
            <Simge ad="topaDon" boy={20} kalinlik={1.8} />
          </button>
          <button type="button" className="oy-dugme-kucuk" onClick={deligeBak} data-deneme="delige-bak">
            <Simge ad="bayrak" boy={16} kalinlik={1.8} />
            {m('oyna.deligeBak')}
          </button>
        </div>
        <div className="oy-alt-satir">
          <button type="button" className="oy-dugme-ince" onClick={delikYeniden} data-deneme="delik-yeniden">
            {m('oyna.delikYeniden')}
          </button>
          <div className="oy-ipucu">
            <div>{m('oyna.ipucu')}</div>
            <div>{m('oyna.ipucuKamera')}</div>
          </div>
          {WEB_DENEMESI && (
            <span className="oy-rozet" data-deneme="web-deneme-yazisi">
              {m('oyna.deneme')}
            </span>
          )}
          <button type="button" className="oy-dugme-simge" onClick={() => setAyarAcik((a) => !a)} aria-label={m('oyna.ayarlar')} data-deneme="ayarlar">
            <Simge ad="ayarlar" boy={19} kalinlik={1.6} />
          </button>
        </div>
      </div>

      {/* Küçük ayar menüsü: kolay mod, engelin arkasındaki topun halkasının rengi */}
      {ayarAcik && asama === 'oyun' && (
        <div className="oy-ayar cift-cerceve ince" data-deneme="ayar-menusu">
          <div className="oy-ayar-baslik">
            <Simge ad="ayarlar" boy={15} kalinlik={1.6} />
            {m('oyna.ayarlar')}
          </div>
          <AyarSecenekleri kolay={kolay} setKolay={setKolay} halkaRengi={halkaRengi} setHalkaRengi={setHalkaRengi} />
          <button type="button" className="hap hap-cizgili hap-kucuk" onClick={() => setAyarAcik(false)}>
            {m('oyna.kapat')}
          </button>
        </div>
      )}

      {duraklat !== null && (
        <Duraklat
          gorunum={duraklat}
          git={duraklatGit}
          tur={mod === 'tur'}
          bilgi={m('duraklat.bilgi', no, vuruslar[sira], parDegeri(no))}
          delikBastan={delikYeniden}
          cik={anaEkran}
        />
      )}

      {asama === 'delikSonu' && (
        <div className="oy-perde">
          <div className="oy-kart cift-cerceve" data-deneme="delik-sonu">
            <Kurdele className={`oy-kurdele${sinirda[sira] ? ' oy-kurdele-genis' : ''}`}>{sinirda[sira] ? m('oyna.sinirBaslik', no) : m('oyna.delikBitti', no)}</Kurdele>
            <div className="oy-kart-sayi">{vuruslar[sira]}</div>
            <div className="oy-kart-alt">
              {m('oyna.vurus', vuruslar[sira])} · <span data-deneme="delik-par">{m('oyna.par', parDegeri(no))}</span>
            </div>
            {sinirda[sira] && (
              <div className="oy-sinir-not" data-deneme="vurus-siniri">
                {m('oyna.sinirNot', KURAL.vurusSiniri)}
              </div>
            )}
            <Yildizlar adet={yildizSayisi(no, vuruslar[sira])} />
            {mod === 'tur' ? (
              <button type="button" className="hap" onClick={sonraki} data-deneme="sonraki">
                {sira + 1 < OYUN_SIRASI.length ? m('oyna.sonrakiNo', OYUN_SIRASI[sira + 1]) : m('oyna.sonuclar')}
              </button>
            ) : (
              <button type="button" className="hap" onClick={delikListesi} data-deneme="delik-listesi">
                {m('oyna.delikListesi')}
              </button>
            )}
            <div className="oy-kart-satir">
              <button type="button" className="hap hap-cizgili hap-kucuk" onClick={delikYeniden} data-deneme="yeniden">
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

      {asama === 'turSonu' && (
        <div className="oy-perde">
          <div className="oy-kart oy-skor cift-cerceve" data-deneme="tur-sonu">
            {/* Skor kartı (kit sayfa 8): solda flama, ortada yazı logosu, sağda mühür */}
            <div className="oy-skor-bas">
              <Logo ad="flama" boy={30} />
              <Logo ad="yazi" boy={50} />
              <Logo ad="muhur" boy={46} />
            </div>
            <div className="oy-kart-ust">
              <Simge ad="kupa" boy={15} kalinlik={1.7} />
              {m(WEB_DENEMESI ? 'oyna.turBitti' : 'oyna.turBitti.magaza')}
            </div>
            <div className="oy-kart-alt" data-deneme="tur-notu">
              {OYUN_SIRASI.length < turDelikSayisi ? m('oyna.turNotu', OYUN_SIRASI.length, turDelikSayisi) : m('oyna.turNotuTam', OYUN_SIRASI.length, turDelikSayisi)}
            </div>
            <table className={OYUN_SIRASI.length > 12 ? 'oy-tablo oy-tablo-sik oy-tablo-cok-sik' : OYUN_SIRASI.length > 4 ? 'oy-tablo oy-tablo-sik' : 'oy-tablo'}>
              <thead>
                <tr>
                  <th>{m('oyna.liste.delik')}</th>
                  <th className="oy-tablo-orta">{m('oyna.liste.par')}</th>
                  <th className="oy-tablo-orta">{m('oyna.vurus')}</th>
                  <th className="oy-tablo-sag">{m('oyna.liste.yildiz')}</th>
                </tr>
              </thead>
              <tbody>
                {OYUN_SIRASI.map((d, i) => (
                  <tr key={d} data-deneme="liste-satir">
                    <td>
                      <div className="oy-tablo-delik">
                        <b>{m('oyna.delik', d)}</b>
                        {/* Rozetler: küçük simge, yalnız listede (pulun yerine geçmez) */}
                        <span className="oy-rozetler" data-deneme="rozetler">
                          {(sinirda[i] ? [] : rozetler(d, vuruslar[i], cezalar[i])).map((r) => (
                            <RozetSimgesi key={r} tur={r} />
                          ))}
                        </span>
                      </div>
                      <div className="oy-tablo-yer">{yerAdi(d)}</div>
                    </td>
                    <td className="oy-tablo-orta">
                      {parDegeri(d)}
                    </td>
                    <td className="oy-tablo-orta oy-tablo-sayi">
                      {vuruslar[i]}
                      {/* Vuruş sınırına gelip biten delik: küçük işaret (açıklaması tablonun altında) */}
                      {sinirda[i] && (
                        <span className="oy-sinir-isaret" title={m('oyna.sinirAciklama', KURAL.vurusSiniri)} data-deneme="sinir-isaret">
                          {m('oyna.sinirIsaret')}
                        </span>
                      )}
                    </td>
                    <td className="oy-tablo-sag">
                      <Yildizlar adet={yildizSayisi(d, vuruslar[i])} kucuk />
                    </td>
                  </tr>
                ))}
                <tr className="oy-tablo-toplam">
                  <td>{m('oyna.toplam')}</td>
                  <td className="oy-tablo-orta">{toplamPar}</td>
                  <td className="oy-tablo-orta oy-tablo-sayi" data-deneme="toplam">
                    {toplam}
                  </td>
                  <td className="oy-tablo-sag" data-deneme="toplam-yildiz">
                    <YildizRozet renk="yesil" boy={13} className="oy-yildiz-toplam" />
                    {m('oyna.yildizToplam', toplamYildiz, OYUN_SIRASI.length * PUAN.yildizSayisi)}
                  </td>
                </tr>
              </tbody>
            </table>
            {sinirda.some(Boolean) && (
              <div className="oy-sinir-aciklama" data-deneme="sinir-aciklama">
                <span className="oy-sinir-isaret">{m('oyna.sinirIsaret')}</span> {m('oyna.sinirAciklama', KURAL.vurusSiniri)}
              </div>
            )}
            {/* Rozetlerin açıklaması: adlar Kemal'in (1 Aralık); simgeler deneme */}
            <div className="oy-rozet-aciklama" data-deneme="rozet-aciklama">
              <span>{m('oyna.rozet.baslik')}</span>
              {PUAN.rozetler.map((r) => (
                <span key={r}>
                  <RozetSimgesi tur={r} />
                  {m(`oyna.rozet.${r}` as MetinAnahtari)}
                </span>
              ))}
            </div>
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
                // Kazanılan pul: turun sıradaki pulu; seri de tamamlandıysa büyük pul da (açılışı Pullar'da bir kez oynar)
                <div className="oy-pul-kazanildi" data-deneme="tur-sonu-pul" data-pul={turPulu.anahtar}>
                  <Pul anahtar={turPulu.anahtar} durum="kazanildi" etiket={m('pul.turSonu', pulTurAdi(turPulu.tur), turPulu.sira)} />
                  {turPulu.buyuk && <Pul anahtar={turPulu.buyuk} durum="kazanildi" buyuk etiket={m('pul.turSonuBuyuk')} />}
                  <div>
                    <b>{m('pul.turSonuBaslik')}</b>
                    <span>{m('pul.turSonu', pulTurAdi(turPulu.tur), turPulu.sira)}</span>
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
