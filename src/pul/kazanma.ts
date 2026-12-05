import { siradakiPul } from './seri';
import { acilisKurulumu, acilisaEkle } from './acilis';

// PUL KAZANMA · Minigolf (Kemal, 5 Aralık 2026 akşam: "Her tur kendi pullarını versin"; tasarım belgesi 8 ve 9):
// - Her turun kendi pul serisi var: 3 pul ve büyük 4. pul (seri.ts).
// - Turu baştan sona (18 deliğin hepsi) her bitirişte o turun sıradaki pulu gelir; 3. pulla birlikte büyük pul.
// - Hangi ayda oynandığı fark etmez; takvim yok ("ayın turu" kalktı).
// - Seri tamamlanınca turu yeniden bitirmek pul vermez.
// Kazanılan pullar bu cihazda saklanır (anahtar listesi, ör. ["stadyum-1", "stadyum-2"]); kazanılan pul kaybolmaz.

const ANAHTAR = 'minigolf.turPullari';
// Takvimli düzenin kaydı (5 Aralık 2026, ilk sürüm): kazanılan aylar ("2027-01" gibi). Yalnız bir kez okunur (aşağıda).
const ESKI_ANAHTAR = 'minigolf.pul';
const AY_BICIMI = /^\d{4}-(0[1-9]|1[0-2])$/;
const PUL_BICIMI = /^[a-z0-9-]+-([1-9]|buyuk)$/;

function oku(): string[] | null {
  try {
    const v = JSON.parse(localStorage.getItem(ANAHTAR) ?? 'null') as unknown;
    if (Array.isArray(v)) return [...new Set(v.filter((a): a is string => typeof a === 'string' && PUL_BICIMI.test(a)))].sort();
  } catch {
    // Okunamadı; aşağıda boş sayılır.
  }
  return null;
}

function yaz(liste: string[]) {
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify([...new Set(liste)].sort()));
  } catch {
    // Saklanamadı; pul yalnız bu açılışta görünür.
  }
}

// Eski ilerlemenin taşınması (tek seferlik, kendiliğinden; yalnız bu cihazın kaydı): takvimli düzende kazanılmış her ay pulu
// Stadyum Turu'nun bir bitişiydi (Ocak, Şubat, Mart 2027'nin üçünde de ayın turu oydu). Bu yüzden eski kayıttaki ay sayısı kadar
// Stadyum pulu sırayla verilir (en çok 3; 3'üyle büyük pul). Taşınan pullar "açılışı gösterildi" sayılır (yeniden oynamaz).
// Eski kayıt silinmez; yeni kayıt bir kez yazılınca bir daha okunmaz.
function eskiKaydiTasi(): string[] {
  let aylar: string[] = [];
  try {
    const v = JSON.parse(localStorage.getItem(ESKI_ANAHTAR) ?? 'null') as unknown;
    if (Array.isArray(v)) aylar = [...new Set(v.filter((a): a is string => typeof a === 'string' && AY_BICIMI.test(a)))];
  } catch {
    // Okunamadı; taşınacak bir şey yok.
  }
  let liste: string[] = [];
  for (let i = 0; i < aylar.length; i++) {
    const p = siradakiPul('stadyum', liste);
    if (!p) break;
    liste = [...liste, p.anahtar, ...(p.buyuk ? [p.buyuk] : [])];
  }
  yaz(liste);
  acilisaEkle(liste);
  return liste;
}

// Kazanılan bütün pulların anahtarları (küçük ve büyük)
export function kazanilanPullar(): string[] {
  return oku() ?? eskiKaydiTasi();
}

export interface TurPulu {
  tur: string;
  anahtar: string; // kazanılan pul, ör. "stadyum-2"
  sira: number; // serideki sırası (1–3)
  buyuk: string | null; // seri de tamamlandıysa büyük pulun anahtarı ("stadyum-buyuk")
}

// Tur sonunda (bütün delikler oynandıysa) bir kez çağrılır. Pul verirse kaydeder ve döndürür; seri tamamsa null.
export function turBittiPul(turKimlik: string): TurPulu | null {
  const liste = kazanilanPullar();
  acilisKurulumu(liste); // açılış kaydı yoksa şimdi kurulur; yeni pulun açılışı Pullar'da bir kez oynar
  const p = siradakiPul(turKimlik, liste);
  if (!p) return null;
  yaz([...liste, p.anahtar, ...(p.buyuk ? [p.buyuk] : [])]);
  return { tur: turKimlik, ...p };
}
