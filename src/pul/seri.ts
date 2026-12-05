// Pul serisi: her turun kendi 3+1 pulu (Kemal, 5 Aralık 2026 akşam: "Bu tur işinin takvimle olması canımı sıktı" →
// "Her tur kendi pullarını versin"). Saf hesap; girdi yalnız kazanılan pulların anahtarları ve turun açık olup olmadığı.
// Takvim yok: hangi ayda oynandığı fark etmez.
//
// - Turu baştan sona her bitirişte o turun sıradaki pulu gelir (1., 2., 3.).
// - 3. pulla birlikte serinin büyük 4. pulu gelir.
// - Durumlar: kazanildi; eksik (tur açık, pul henüz kazanılmadı); kilitli (tur henüz açık değil ya da delikleri yok).

export type PulDurumu = 'kazanildi' | 'eksik' | 'kilitli';

// Bir seride kaç küçük pul var (Kemal, 5 Aralık 2026: 3 pul + büyük pul)
export const SERI_BOYU = 3;

export const pulAnahtari = (tur: string, sira: number) => `${tur}-${sira}`;
export const buyukAnahtari = (tur: string) => `${tur}-buyuk`;

export interface SeriPulu {
  anahtar: string; // "stadyum-1"
  sira: number; // 1–3
  durum: PulDurumu;
}

export interface TurSerisi {
  tur: string;
  pullar: SeriPulu[]; // SERI_BOYU kadar
  buyuk: { anahtar: string; durum: PulDurumu };
  kazanilan: number; // kazanılan küçük pul sayısı (0–3)
}

// Bir turun serisinde kaç küçük pul kazanıldı. Pullar sırayla gelir; sayılan, kayıttaki 1..3 anahtarlarıdır.
export function kazanilanSayisi(tur: string, kazanilan: string[]): number {
  const k = new Set(kazanilan);
  let n = 0;
  for (let s = 1; s <= SERI_BOYU; s++) if (k.has(pulAnahtari(tur, s))) n++;
  return n;
}

export function turSerisi(tur: string, kazanilan: string[], acik: boolean): TurSerisi {
  const n = kazanilanSayisi(tur, kazanilan);
  const bos: PulDurumu = acik ? 'eksik' : 'kilitli';
  const pullar = Array.from({ length: SERI_BOYU }, (_, i): SeriPulu => {
    const anahtar = pulAnahtari(tur, i + 1);
    return { anahtar, sira: i + 1, durum: kazanilan.includes(anahtar) ? 'kazanildi' : bos };
  });
  return { tur, pullar, buyuk: { anahtar: buyukAnahtari(tur), durum: n >= SERI_BOYU ? 'kazanildi' : bos }, kazanilan: n };
}

// Tur bitince sıradaki pul (seri tamamsa null) ve onunla büyük pul gelir mi. Saf.
export function siradakiPul(tur: string, kazanilan: string[]): { anahtar: string; sira: number; buyuk: string | null } | null {
  const n = kazanilanSayisi(tur, kazanilan);
  if (n >= SERI_BOYU) return null;
  const sira = n + 1;
  return { anahtar: pulAnahtari(tur, sira), sira, buyuk: sira === SERI_BOYU ? buyukAnahtari(tur) : null };
}
