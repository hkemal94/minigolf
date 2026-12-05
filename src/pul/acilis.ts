import { useEffect, useState } from 'react';

// Pulun açılışı (Kemal, 1 Aralık 2026): pul kazanılınca, onu ilk gösteren ekranda bir kez soluktan
// renkliye açılır, hafifçe büyüyüp yerine oturur (Pul.tsx, pul.css: .pul.pul-acilis). Hangi pulların
// açılışı gösterildi, bu cihazda saklanır; ikinci açılışta oynamaz.
// İlk kurulum: bu kayıt hiç yokken o ana kadar kazanılan bütün pullar "gösterildi" sayılır; açılış yalnız
// bundan sonra kazanılan pulda oynar. Anahtarlar kazanma.ts'tekiyle aynı ("stadyum-1", "stadyum-buyuk").

const ANAHTAR = 'minigolf.pulAcilislari';

function oku(): string[] | null {
  try {
    const v = JSON.parse(localStorage.getItem(ANAHTAR) ?? 'null') as unknown;
    return Array.isArray(v) ? v.filter((a): a is string => typeof a === 'string') : null;
  } catch {
    return null;
  }
}

function yaz(liste: string[]) {
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify([...new Set(liste)].sort()));
  } catch {
    // Saklanamadı; açılış bir kez daha oynayabilir, oyun sürer.
  }
}

// Kayıt yoksa kurar (bkz. yukarı). Kayıt varsa hiçbir şey yapmaz.
export function acilisKurulumu(kazanilanPullar: string[]) {
  if (oku() === null) yaz(kazanilanPullar);
}

// Bu pullar "gösterildi" sayılır (eski kayıttan taşınan pullar; kazanma.ts). Kayıt yoksa kurulumla aynı.
export function acilisaEkle(pullar: string[]) {
  if (!pullar.length) return;
  yaz([...(oku() ?? []), ...pullar]);
}

const bekliyorMu = (anahtar: string) => {
  const l = oku();
  return !!anahtar && l !== null && !l.includes(anahtar);
};

// Bu pulun açılışı şimdi oynasın mı. Ekran açılırken bir kez bakılır; oynayan pul "gösterildi" olur.
export function usePulAcilisi(anahtar: string, kazanildi: boolean): boolean {
  const [acilis] = useState(() => kazanildi && bekliyorMu(anahtar));
  useEffect(() => {
    if (!acilis) return;
    const l = oku() ?? [];
    if (!l.includes(anahtar)) yaz([...l, anahtar]);
  }, [acilis, anahtar]);
  return acilis;
}
