import { Pul } from './Pul';
import { ceyreginAylari, pulDurumu, type Ceyrek, type PulDurumu } from './seri';

// Pul koleksiyonu sayfası (ortak standart: Kems Ajans docs/pul-koleksiyonu.md; kart oyunundaki
// src/pul/KoleksiyonSayfasi.tsx'in kopyası, 5 Aralık 2026). Oyundan bağımsız: girdi "kazanılan aylar"
// ("YYYY-AA"), bugün ve koleksiyonun ilk yılı. Yazılar oyunun metin dosyasından gelir; oyun onları
// `yazilar` ile verir (bu klasör metin dosyasını kendisi okumaz).
// Sayfa: her yıl bir bölüm; her çeyrek bir satır: üç aylık pul ve yanında büyük 4. pul, altında
// çeyreğin ve yılın adı. Pullar yazısız; her aylık pulun altında ayın adı.
// Minigolf'te kart oyunundaki "süren ayın ilerlemesi" ve Ödüller kartı yok (ayın pulu tek bir tur bitişiyle
// gelir; pul ekranı alt menüde). Yeni kazanılan pul burada ilk kez görünüyorsa açılışı bir kez oynar (acilis.ts).

export interface PulYazilari {
  yil: (yil: number) => string; // bölüm başlığı
  ceyrek: (yil: number, ilkAy: number, sonAy: number) => string; // "Ocak–Mart 2027"
  ayEtiketi: (yil: number, ay: number, durum: PulDurumu) => string; // ekran okuyucu
  buyukEtiketi: (yil: number, ceyrek: Ceyrek, durum: PulDurumu) => string; // ekran okuyucu
  ayAdi: (ay: number) => string; // aylık pulun altındaki ad
  sayac: (ayPulu: number, buyukPul: number) => string;
}

interface Ozellik {
  kazanilanAylar: string[];
  bugun: string;
  ilkYil: number;
  yazilar: PulYazilari;
}

export function KoleksiyonSayfasi({ kazanilanAylar, bugun, ilkYil, yazilar }: Ozellik) {
  const k = pulDurumu(kazanilanAylar, bugun, ilkYil);
  return (
    <div className="pul-koleksiyonu" data-deneme="pul-koleksiyonu">
      <p className="pul-sayac" data-deneme="pul-sayac">{yazilar.sayac(k.ayPulu, k.buyukPul)}</p>
      {[...k.yillar].reverse().map((y) => (
        <section key={y.yil} className="pul-yil">
          <h2>{yazilar.yil(y.yil)}</h2>
          {y.ceyrekler.map((c) => {
            const [ilk, , son] = ceyreginAylari(c.ceyrek);
            return (
              <figure key={c.anahtar} className="pul-ceyrek">
                <div className="pul-seri">
                  {c.aylar.map((a) => (
                    <span key={a.anahtar} className={`pul-hucre ${a.durum}`} data-deneme="pul" data-ay={a.anahtar} data-durum={a.durum}>
                      <Pul anahtar={a.anahtar} durum={a.durum} acilabilir etiket={yazilar.ayEtiketi(a.yil, a.ay, a.durum)} />
                      <span className="pul-ay">{yazilar.ayAdi(a.ay)}</span>
                    </span>
                  ))}
                  <span className="pul-hucre buyuk" data-deneme="pul" data-ay={c.anahtar} data-durum={c.buyuk}>
                    <Pul anahtar={c.anahtar} durum={c.buyuk} buyuk acilabilir etiket={yazilar.buyukEtiketi(c.yil, c.ceyrek, c.buyuk)} />
                  </span>
                </div>
                <figcaption>{yazilar.ceyrek(c.yil, ilk, son)}</figcaption>
              </figure>
            );
          })}
        </section>
      ))}
    </div>
  );
}
