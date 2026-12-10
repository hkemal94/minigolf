import { m, type MetinAnahtari } from '../metinler';
import { PUAN } from './ayarlar';
import { denemeAcikMi } from './deneme';

// TURLAR VE KİLİT KURALI (Kemal, 1 Aralık 2026). 3B koddan bağımsız: ana ekran bunun için 3B yüklemez.
// Kural (Kemal'in kararı): kilitli tur, önceki tur BİTİNCE ve önceki turda belli bir YILDIZ sayısına ulaşınca açılır;
// ikisi birlikte. Yıldız sayısı aşağıda (KILIT.yildiz; Kemal, 1 Aralık: 30; tasarım belgesi 3.1).

export type Tur = {
  kimlik: string;
  delik: number; // turun delik sayısı (her tur 18 delik; Kemal, 16 Kasım)
  ad?: MetinAnahtari; // turun adı; yalnız adı kararlaşmış turda
  yer?: MetinAnahtari; // turun yeri; yalnız yeri kararlaşmış turda (kilitli kartta bu yazar)
  hazir: boolean; // delikleri oyunda var mı
};

// Sıra önemlidir: her tur kendinden öncekine bağlıdır. Sonraki turların yeri ve sırası [Kemal]; kartta "Sonraki tur" yazar.
// 2. tur Deniz Feneri ve Fener Burnu (Kemal, 5 Aralık 2026): yeri kararlaştı, ekranda yer adı yazar; turun adı [Kemal].
// 18 deliği oyunda (src/fener/); 9 Aralık 2026'dan beri tam tur: bitişi, yıldızı ve pulu Stadyum'daki gibi kaydedilir.
// Kilidi bir ayarla açılıp kapanır: KILIT.fenerKilidi (aşağıda; Kemal, 10 Aralık: "Şimdilik kilitsiz, kilit çıkıştan önce gelsin").
// Kimlik "fener" ekranda görünmez; pul serisinin anahtarı da bu (src/pul/pullar.ts).
export const TURLAR: Tur[] = [
  { kimlik: 'stadyum', delik: 18, ad: 'maket.tur.ad', yer: 'maket.tur.yer', hazir: true },
  { kimlik: 'fener', delik: 18, yer: 'tur.fener.yer', hazir: true },
  { kimlik: 'sonraki-2', delik: 18, hazir: false },
  { kimlik: 'sonraki-3', delik: 18, hazir: false },
];

// Turun ekrandaki adı: adı kararlaşmışsa adı, yoksa yeri, o da yoksa "Sonraki tur" (Kemal, 1 Aralık 2026).
export const turAdi = (t: Tur) => (t.ad ? m(t.ad) : t.yer ? m(t.yer) : m('maket.turlar.kilitli'));

export const KILIT = {
  // Önceki turda en az bu kadar yıldız (Kemal, 1 Aralık 2026: 30). Bir turda en çok 18 × 3 = 54 yıldız; turu bitiren
  // en az 18 alır (her delik en az 1).
  yildiz: 30,
  // Fener turunun kilidi (Kemal, 10 Aralık 2026: "Şimdilik kilitsiz, kilit çıkıştan önce gelsin"). false: Fener kartı her zaman
  // oynanır (bugünkü gibi). true: Fener de yukarıdaki kurala girer; Stadyum Turu bitmiş ve en iyi turu en az `yildiz` yıldız
  // olmadan açılmaz, kartta kilit ve "N / 30 yıldız" görünür. Yayından önce Kemal true yapar.
  fenerKilidi: false as boolean,
} as const;

// Kilidi ayarla kapatılmış tur: kural uygulanmaz, her zaman açık sayılır (bugün yalnız Fener).
export const kilitKapali = (t: Tur) => t.kimlik === 'fener' && !KILIT.fenerKilidi;

// Kilit ilerlemesi: önceki turun en iyi yıldızı (yalnız bitmiş turda yazılır, bitmemişse 0) ve gereken sayı.
export function kilitIlerlemesi(sira: number, oku: (kimlik: string) => TurKaydi = turKaydiOku): { onceki: Tur; yildiz: number; gereken: number } {
  const onceki = TURLAR[Math.max(0, sira - 1)];
  const k = oku(onceki.kimlik);
  return { onceki, yildiz: k.bitti ? k.enIyiYildiz : 0, gereken: KILIT.yildiz };
}

// Bir turun en çok yıldızı.
export const turEnCokYildiz = (t: Tur) => t.delik * PUAN.yildizSayisi;

// --- Telefonda hatırlanan sonuç: tur bitti mi, bitmiş bir turda en çok kaç yıldız.
export type TurKaydi = { bitti: boolean; enIyiYildiz: number };
const ANAHTAR = 'minigolf.turlar';

function hepsiniOku(): Record<string, TurKaydi> {
  try {
    const v = JSON.parse(window.localStorage.getItem(ANAHTAR) ?? '{}');
    return v && typeof v === 'object' ? (v as Record<string, TurKaydi>) : {};
  } catch {
    return {};
  }
}

export function turKaydiOku(kimlik: string): TurKaydi {
  const k = hepsiniOku()[kimlik];
  return { bitti: k?.bitti === true, enIyiYildiz: typeof k?.enIyiYildiz === 'number' ? k.enIyiYildiz : 0 };
}

// Tur sonunda çağrılır. Yalnız bütün delikleri oynanmış tur "bitti" sayılır ve en iyi yıldızı yazılır.
export function turBittiYaz(kimlik: string, yildiz: number): void {
  try {
    const hepsi = hepsiniOku();
    const eski = turKaydiOku(kimlik);
    hepsi[kimlik] = { bitti: true, enIyiYildiz: Math.max(eski.enIyiYildiz, yildiz) };
    window.localStorage.setItem(ANAHTAR, JSON.stringify(hepsi));
  } catch {
    // Saklanamazsa sonuç yalnız bu açılışta görünür.
  }
}

// Kural: ilk tur hep açık; öbürü önceki tur bitmiş VE önceki turda en az KILIT.yildiz yıldız varsa açık.
export function kosulTamam(sira: number, oku: (kimlik: string) => TurKaydi = turKaydiOku): boolean {
  if (sira <= 0) return true;
  if (denemeAcikMi()) return true; // gizli deneme anahtarı (src/oyun/deneme.ts): yıldız kilidi açık
  const onceki = oku(TURLAR[sira - 1].kimlik);
  return onceki.bitti && onceki.enIyiYildiz >= KILIT.yildiz;
}

// Oynanabilir mi: koşul tamam ve delikleri hazır. Delikleri hazır olmayan tur koşul tamam olsa da kilitli görünür.
// Kilidi kapatılmış tur (kilitKapali) koşulsuz açıktır.
export const turAcik = (sira: number, oku?: (kimlik: string) => TurKaydi) =>
  TURLAR[sira].hazir && (kilitKapali(TURLAR[sira]) || kosulTamam(sira, oku));
