import { BufferGeometry, Float32BufferAttribute, Vector3 } from 'three';

// GÖRÜNÜM DENEMESİ (9 Aralık 2026; Kemal görünce karar verecek, nihai değil). Yalnız adresle açılır:
//   ?gorunum=yeni  → yumuşak gölgelendirme (arazi, kaya, maki köşeli değil), Fener arazisinde ince ızgara, yumuşak gölge kenarı,
//                    eğik bakışta daha net doku.
//   ?zemin=gecis   → geçişli zemin, YALNIZ FENER (9 Aralık, Kemal 16 Aralık'ta bakacak): kuru ot, toprak, maki, kaya, kıyı ve su
//                    kenarı arasında keskin çizgi yok, gürültülü yumuşak geçiş, lekeler, ince doku; arazinin keskin köşeleri yumuşak.
//                    Yalnız görüntü (src/fener/zeminGecisi.ts). Stadyum'a dokunmaz (Kemal, 9 Aralık: "stadyum zeminleri zaten okeydi").
//                    Doğrudan bir Fener deliği: ?fenerOnizleme=1&oyna=7&zemin=gecis.
//   ?palet=1|2|3   → sahnenin renkleri (zemin, kaya, maki, deniz, gök, ışığın tonu) üç alternatiften biri; arayüz değişmez.
// Palet 1 (sıcak Ege) 9 Aralık'tan beri kalıcı (Kemal). Yumuşak görünüm yalnız adresle; değerleri DENEME.
// Paletler marka kitinin çerçevesinde (lacivert #0E1C4F, krem #F3EFE8, kiremit #F26B6F az): gök ve deniz lacivertin tonları, ufuk
// kremin, güneş ışığı sıcak; kiremit sahnede yok (yalnız pist kenarı, o değişmez).

const adres = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search);

export type PaletNo = 1 | 2 | 3;
const paletAdresi = Number(adres.get('palet'));

export const DENEME = {
  yeni: adres.get('gorunum') === 'yeni',
  // Geçişli zemin ve yumuşak arazi, yalnız Fener (src/fener/zeminGecisi.ts). Fizik değişmez.
  zemin: adres.get('zemin') === 'gecis',
  // Kemal (9 Aralık): palet 1, sıcak Ege, kalıcı. Adreste ?palet=2|3 öbürlerini, ?palet=0 eski renkleri gösterir.
  palet: (adres.get('palet') === '0' ? null : [1, 2, 3].includes(paletAdresi) ? paletAdresi : 1) as PaletNo | null,
  // Fener arazisinin ızgarası (m): deliklerin ve pistlerin çevresinde ince (1 m), uzakta bugünkü gibi 3 m (src/fener/arazi.ts).
  araziYakinAralik: 1,
  // Pistin çevresinde ince ızgaranın uzandığı pay (m).
  araziYakinPay: 6,
  // Gölge kenarının yumuşaklığı (gölge haritasında kaç nokta yayılır; bugün 1).
  golgeYumusaklik: 3,
  // Eğik bakışta doku netliği (telefonun izin verdiği en çok değerle sınırlı; bugün 4).
  dokuNetlik: 16,
} as const;

// Sahnenin renk adları. Fener: arazi, bitki, kaya, deniz, gök, ışık. Stadyum: gök, ışık (zemini dokulu modelden gelir).
export type SahneRengi =
  | 'kuruOt' | 'toprak' | 'maki' | 'kaya' | 'tac' | 'govde' | 'deniz' | 'gokUfuk' | 'gokTepe' | 'gunes' | 'hemiUst' | 'hemiAlt'
  | 'stadGunes' | 'stadGok' | 'stadYer' | 'stadGokUst' | 'stadGokAlt';

export const PALETLER: Record<PaletNo, Record<SahneRengi, string>> = {
  // 1 · Sıcak Ege: taş-krem kuru ot, zeytin yeşili maki, kumtaşı kaya; ışık bal rengi.
  1: {
    kuruOt: '#D2BC8A', toprak: '#B48C62', maki: '#6E7B46', kaya: '#A89B88', tac: '#7F8C55', govde: '#5E4A34',
    deniz: '#2F5C8C', gokUfuk: '#F3DCC4', gokTepe: '#33507F', gunes: '#FFC89A', hemiUst: '#E2D6C4', hemiAlt: '#6B5638',
    stadGunes: '#FFEBCB', stadGok: '#E8E2D4', stadYer: '#7D6A48', stadGokUst: '#C9D6E3', stadGokAlt: '#F3EFE8',
  },
  // 2 · Serin sabah: gri-mavi, açık taş, soluk yeşil; ışık beyaza yakın.
  2: {
    kuruOt: '#BDB49A', toprak: '#9C8A74', maki: '#5E6E52', kaya: '#A2A3A0', tac: '#71806A', govde: '#564A3E',
    deniz: '#3D6A93', gokUfuk: '#E6E4DE', gokTepe: '#6F88AA', gunes: '#F2E6D8', hemiUst: '#C9D3DE', hemiAlt: '#5C584E',
    stadGunes: '#F4F1EA', stadGok: '#D3DEE9', stadYer: '#6A6452', stadGokUst: '#B8C7D6', stadGokAlt: '#E4E6E6',
  },
  // 3 · Doygun yaz: altın ot, koyu yeşil maki, derin mavi deniz; ışık turuncuya yakın.
  3: {
    kuruOt: '#D9B865', toprak: '#B07A48', maki: '#4F7A34', kaya: '#9A8A76', tac: '#6E8F3E', govde: '#5A3E26',
    deniz: '#1F5FA0', gokUfuk: '#F6C8A0', gokTepe: '#1F3F7A', gunes: '#FFB884', hemiUst: '#BFD3EC', hemiAlt: '#7A5A34',
    stadGunes: '#FFF0D0', stadGok: '#C8E0F7', stadYer: '#86683F', stadGokUst: '#9CC3EC', stadGokAlt: '#F3E7D2',
  },
};

// Seçili paletin rengi; palet seçilmediyse bugünkü renk.
export function sahneRengi(ad: SahneRengi, bugunku: string): string {
  return DENEME.palet ? PALETLER[DENEME.palet][ad] : bugunku;
}

// Fener'in bitki ve kaya renkleri (önizleme ve oynanan pistler aynı rengi kullanır).
export const BITKI_RENGI = {
  maki: sahneRengi('maki', '#56643A'),
  govde: sahneRengi('govde', '#5A4632'),
  tac: sahneRengi('tac', '#7D8758'),
  kaya: sahneRengi('kaya', '#8A8174'),
};

// ?gorunum=yeni: her köşenin yönü merkezden dışarı (maki, taç, kaya yuvarlak gölgelenir; köşeli görünmez). Bugünkü hâlde dokunmaz.
export function yuvarlakNormal<T extends BufferGeometry>(g: T): T {
  if (!DENEME.yeni) return g;
  const p = g.getAttribute('position');
  const n: number[] = [];
  const v = new Vector3();
  for (let i = 0; i < p.count; i++) {
    v.set(p.getX(i), p.getY(i), p.getZ(i)).normalize();
    n.push(v.x, v.y, v.z);
  }
  g.setAttribute('normal', new Float32BufferAttribute(n, 3));
  return g;
}
