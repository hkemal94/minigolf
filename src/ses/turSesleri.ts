// SESLERİN TURLARA DAĞILIMI (Kemal, 22 Aralık 2026, ses adaylarını dinledikten sonra: "Bunların hepsi farklı lokasyonlara uyabilir, neden
// hepsini lokasyona göre kullanmıyoruz ki"). Eşleme YALNIZ burada: bir sesi değiştirmek için aşağıdaki tabloda dosya adını değiştirmek yeter.
// Dosyalar public/sesler/efekt/<ad>.ogg|mp3 (kaynak ve lisans docs/lisanslar.md). Birden çok ad varsa sırayla çalar.
//
// Kural (öneri): her turun kendi vuruş, sekme, delik ve su sesi vardır; pistin zemini turun alışılmış zemininden belirgin farklıysa (tahta köprü,
// taş yol) vuruşta zemin turdan önce gelir, çünkü sopanın sesi topun durduğu yerden yankılanır. Tur sonu, başarı ezgisi, menü ve yuvarlanma tura
// göre DEĞİŞMEZ (src/ses/ses.ts, yuvarlanma.ts): tur sonu bütün turlarda tek ses (Kemal, 22 Aralık), öbürleri 9 Aralık kararları.
// Dağılım kayıtların adına, süresine ve ölçülen tizliğine göre yapıldı; KULAKLA DENENMEDİ (DENEME).
import type { Zemin } from '../oyun/zeminler';

export type SesTuru = 'stadyum' | 'fener' | 'zeytinyagi' | 'imperial';
export type TurOlayi = 'vurus' | 'carpma' | 'delik' | 'su';

type TurSesi = Record<TurOlayi, string[]> & {
  zemindeVurus?: Partial<Record<Zemin, string[]>>; // topun durduğu zemine göre vuruş (yazılmayan zemin: turun vuruşu)
};

const TAHTA_VURUS = { tahta: ['vurus-tahta'] };

export const TUR_SESLERI: Record<SesTuru, TurSesi> = {
  // Stadyum: bugünkü sesler olduğu gibi (oynanan tek tam tur; alışılan ses değişmez).
  stadyum: {
    vurus: ['vurus'], // çim saha: gerçek golf vuruşu, açık ve net
    carpma: ['carpma-1', 'carpma-2', 'carpma-3'], // sert kenar ve koltuk: üç kısa tahta vuruşu
    delik: ['delik-1', 'delik-2'], // çimde açılmış delik: tok düşüş
    su: ['su-1', 'su-2'], // duşlardaki sığ birikinti: çok kısa sıçrama
  },
  // Fener: toprak ve kayalık yamaç, açık hava, deniz.
  fener: {
    vurus: ['vurus-putt'], // toprakta top boğuk ses verir; adayların en pesi
    carpma: ['carpma-balsa'], // açık havada yankısız, hafif tahta
    delik: ['delik-putt'], // vuruşla aynı kaydın devamı; ikisi bir bütün gibi duyulur
    su: ['su-sicrama'], // deniz: adayların en uzun, en parlak sıçraması
    zemindeVurus: TAHTA_VURUS, // 7'nin tahta köprüsü
  },
  // Zeytinyağı: duvarla çevrili küçük avlu, tahta kasalar.
  zeytinyagi: {
    vurus: ['vurus-minigolf'], // gerçek minigolf pistinde kaydedilmiş; kenarlı küçük piste en yakın
    carpma: ['carpma-tahta-blok'], // tok tahta blok; zeytin kasalarını andırır
    delik: ['delik-minigolf'], // vuruşla aynı kaydın devamı
    su: ['su-damla'], // yıkama teknesi (14; henüz yok): durgun suda uzun damla
    zemindeVurus: TAHTA_VURUS, // 1. deliğin tahta kesimi, ileride 12'nin eğik tahtası
  },
  // Imperial: otelin içi ahşap, avlusu taş.
  imperial: {
    vurus: ['vurus-tahta'], // iç mekânda yumuşak tahta blok; sessiz salona uyar
    carpma: ['carpma-masa'], // masa ve banko: ahşap mobilyaya vuruş
    delik: ['delik-misket'], // sert zeminde kaba düşen misket: parlak ve kısa
    su: ['su-cesme'], // avludaki çeşme (16; henüz yok): tek, kısa damla sıçraması
    zemindeVurus: { tas: ['vurus-minigolf'], cim: ['vurus-minigolf'] }, // avludaki taş yol ve çim: tahta değil, parlak minigolf vuruşu
  },
};

// Bir turun olayının dosyaları; vuruşta zemin turdan önce gelir.
export function turunSesi(tur: SesTuru, olay: TurOlayi, zemin: Zemin | null = null): string[] {
  const t = TUR_SESLERI[tur];
  return (olay === 'vurus' && zemin && t.zemindeVurus?.[zemin]) || t[olay];
}

// Turda çalabilecek bütün dosyalar (önden indirmek için).
export const turunDosyalari = (tur: SesTuru): string[] => {
  const { zemindeVurus, ...olaylar } = TUR_SESLERI[tur];
  return [...new Set([...Object.values(olaylar), ...Object.values(zemindeVurus ?? {})].flat())];
};
