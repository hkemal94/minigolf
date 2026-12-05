import { PUL_BASLANGIC } from './pullar';
import { ayinCeyregi, ceyrekTamamMi } from './seri';
import { acilisKurulumu } from './acilis';

// PUL KAZANMA · Minigolf (Kemal, 5 Aralık 2026; tasarım belgesi 8 ve 9):
// - Ayın turu baştan sona (18 deliğin hepsi) bitince o ayın pulu gelir.
// - Geçen ayın turu sonradan da bitirilip pulu alınabilir.
// - Şimdilik tek tur Stadyum Turu: Ocak, Şubat, Mart 2027'nin üçünde de ayın turu o. Çeyreğin büyük pulu üç ay
//   tamamlanınca (seri.ts kendisi hesaplar).
// Hangi ayın pulu: bir tur bitişi tek pul verir. Önce bu ayın pulu (ayın turu bu tursa ve henüz alınmadıysa);
// o alınmışsa ayın turu bu tur olan, henüz alınmamış en yakın geçmiş ay. (Ajansın yorumu; Kemal'e soru, belge 7. bölüm.)
// Kazanılan aylar bu cihazda saklanır ("YYYY-AA" listesi); kazanılan pul kaybolmaz.

// Ayların turu (Kemal, 5 Aralık 2026). Listede olmayan ayın turu yok: o ayın pulu kazanılamaz (karar Kemal'in).
export const AYIN_TURU: Record<string, string> = {
  '2027-01': 'stadyum',
  '2027-02': 'stadyum',
  '2027-03': 'stadyum',
};

const ANAHTAR = 'minigolf.pul';
const AY_BICIMI = /^\d{4}-(0[1-9]|1[0-2])$/;

// DENEME (5 Aralık 2026; Kemal onaylamadı, yalnız denemek için): Ocak 2027 gelmeden pulu görmek için adreste
// ?pulDeneme=1 (sahte tarih 2027-01-15) ya da ?pulDeneme=2027-02 (o ayın 15'i). Yalnız o açılışta geçerli,
// telefonun saati ve başka hiçbir kayıt değişmez. Kazanılan deneme pulu yine bu cihaza yazılır.
const DENEME_VARSAYILAN = '2027-01-15';
function denemeTarihi(): string | null {
  if (typeof window === 'undefined') return null;
  const d = new URLSearchParams(window.location.search).get('pulDeneme');
  if (d === null) return null;
  return AY_BICIMI.test(d) ? `${d}-15` : DENEME_VARSAYILAN;
}
const DENEME = denemeTarihi();
export const pulDenemesi = (): string | null => DENEME;

const iki = (n: number) => String(n).padStart(2, '0');
// Bugün "YYYY-AA-GG" (telefonun yerel saatiyle; deneme açıksa sahte tarih)
export function bugun(): string {
  if (DENEME) return DENEME;
  const t = new Date();
  return `${t.getFullYear()}-${iki(t.getMonth() + 1)}-${iki(t.getDate())}`;
}

export const basladiMi = (gun: string = bugun()) => gun.slice(0, 7) >= PUL_BASLANGIC;

export function kazanilanAylar(): string[] {
  try {
    const h = JSON.parse(localStorage.getItem(ANAHTAR) ?? 'null') as unknown;
    if (Array.isArray(h)) return [...new Set(h.filter((a): a is string => typeof a === 'string' && AY_BICIMI.test(a)))].sort();
  } catch {
    // Okunamadı; koleksiyon boş görünür.
  }
  return [];
}

// Saf: bu tur bitince hangi ayın pulu gelir (yoksa null).
export function hangiAy(turKimlik: string, kazanilan: string[], gun: string): string | null {
  const buAy = gun.slice(0, 7);
  const adaylar = Object.keys(AYIN_TURU)
    .filter((a) => AYIN_TURU[a] === turKimlik && a >= PUL_BASLANGIC && a <= buAy && !kazanilan.includes(a))
    .sort()
    .reverse(); // önce bu ay, sonra en yakın geçmiş ay
  return adaylar[0] ?? null;
}

export interface TurPulu {
  ay: string; // kazanılan ayın pulu "YYYY-AA"
  buyuk: string | null; // çeyrek de tamamlandıysa büyük pulun anahtarı "YYYY-Qn"
}

// Tur sonunda (bütün delikler oynandıysa) bir kez çağrılır. Pul verirse kaydeder ve döndürür.
export function turBittiPul(turKimlik: string): TurPulu | null {
  const liste = kazanilanAylar();
  acilisKurulumu(liste); // açılış kaydı yoksa şimdi kurulur; yeni pulun açılışı Pullar'da bir kez oynar
  const ay = hangiAy(turKimlik, liste, bugun());
  if (!ay) return null;
  const yeni = [...liste, ay].sort();
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify(yeni));
  } catch {
    // Saklanamadı; pul yalnız bu açılışta görünür.
  }
  const buyuk = ceyrekTamamMi(yeni, ay) ? `${ay.slice(0, 4)}-Q${ayinCeyregi(Number(ay.slice(5, 7)))}` : null;
  return { ay, buyuk };
}
