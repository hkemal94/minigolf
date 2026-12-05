import { Pul } from './Pul';
import { turSerisi, type PulDurumu, SERI_BOYU } from './seri';

// Pul koleksiyonu sayfası (Minigolf; 5 Aralık 2026 akşam, Kemal: "Her tur kendi pullarını versin"). Takvim yok:
// her tur bir bölüm; bölümde turun adı, kaç pul toplandığı, üç pul ve büyük 4. pul, küçük pulların altında sırası.
// Açılmamış turun (delikleri henüz yok ya da kilidi açılmadı) serisi soluk ve kilitli. Pullar yazısız.
// Yazılar oyunun metin dosyasından gelir; oyun onları `yazilar` ile verir (bu klasör metin dosyasını kendisi okumaz).
// Yeni kazanılan pul burada ilk kez görünüyorsa açılışı bir kez oynar (acilis.ts).

export interface PulYazilari {
  pulEtiketi: (tur: string, sira: number, durum: PulDurumu) => string; // ekran okuyucu
  buyukEtiketi: (tur: string, durum: PulDurumu) => string; // ekran okuyucu
  sira: (sira: number) => string; // küçük pulun altındaki yazı ("1. pul")
  turDurumu: (kazanilan: number, toplam: number, acik: boolean) => string; // "1 / 3" ya da "Tur açılınca"
  sayac: (kucuk: number, buyuk: number) => string;
}

export interface SeriTuru {
  kimlik: string; // src/oyun/turlar.ts'teki kimlik; pul anahtarlarının başı
  ad: string; // ekrandaki adı (turun adı ya da yeri)
  acik: boolean; // tur oynanabilir mi
}

interface Ozellik {
  turlar: SeriTuru[];
  kazanilan: string[];
  yazilar: PulYazilari;
}

export function KoleksiyonSayfasi({ turlar, kazanilan, yazilar }: Ozellik) {
  const seriler = turlar.map((t) => ({ t, s: turSerisi(t.kimlik, kazanilan, t.acik) }));
  const kucuk = seriler.reduce((a, { s }) => a + s.kazanilan, 0);
  const buyuk = seriler.filter(({ s }) => s.buyuk.durum === 'kazanildi').length;
  return (
    <div className="pul-koleksiyonu" data-deneme="pul-koleksiyonu">
      <p className="pul-sayac" data-deneme="pul-sayac">{yazilar.sayac(kucuk, buyuk)}</p>
      {seriler.map(({ t, s }) => (
        <section key={t.kimlik} className={`pul-tur ${t.acik ? '' : 'kilitli'}`} data-deneme="pul-tur" data-tur={t.kimlik}>
          <div className="pul-tur-ust">
            <h2>{t.ad}</h2>
            <span className="pul-tur-durum">{yazilar.turDurumu(s.kazanilan, SERI_BOYU, t.acik)}</span>
          </div>
          <div className="pul-seri">
            {s.pullar.map((p) => (
              <span key={p.anahtar} className={`pul-hucre ${p.durum}`} data-deneme="pul" data-pul={p.anahtar} data-durum={p.durum}>
                <Pul anahtar={p.anahtar} durum={p.durum} acilabilir etiket={yazilar.pulEtiketi(t.ad, p.sira, p.durum)} />
                <span className="pul-ay">{yazilar.sira(p.sira)}</span>
              </span>
            ))}
            <span className="pul-hucre buyuk" data-deneme="pul" data-pul={s.buyuk.anahtar} data-durum={s.buyuk.durum}>
              <Pul anahtar={s.buyuk.anahtar} durum={s.buyuk.durum} buyuk acilabilir etiket={yazilar.buyukEtiketi(t.ad, s.buyuk.durum)} />
            </span>
          </div>
        </section>
      ))}
    </div>
  );
}
