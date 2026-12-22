// THE IMPERIAL KEMSKÖY · TASLAK TUR · 15. deliğin planı: içeride, bankoların önü. Kemal, 22 Aralık 2026: üç iç delikten biri; 14'ün çatısız
// maket görünüşünü beğendi. Deliğin TEK kaynağı: sahne (Bankolar.tsx), fizik (delik15.ts), kroki (scripts/imperial-ic-kroki.mjs).
//
// Oynanış fikri (13 ve 14'ten ayrı): engel YOK, nefes deliği. Hızlı taşta uzun, dümdüz tek vuruş; iş yalnız gücü ayarlamak. Delik pistin sonunda
// değil: fazla güç deliği geçer, sondaki kenardan geri sektirir. Soldaki duvar üç bankonun yüzü.
//
// Nereden: koridorun ve bankoların yeri, sırası (Reception, Concierge, Bell team), arkadaki personel koridorunun duvarı Kemal'in 4 Kasım giriş
// katı planından. İki kademeli banko, aralarında alçak bölme (A1), anahtar panosu bar tarafındaki dolapta (B2), avlu duvarı boydan cam ve
// dikmeli (D3): Kemal, 30 Kasım (The Imperial Kemskoy docs/maket-sorulari.md); banko yükseklikleri aynı belgenin önerisi. Banko renkleri ve
// arkadaki dolaplar ajansın 3B modelinden (yer tutucu). ÖNERİ: pist. Pist ölçüsü, par, zorluk DENEME. Kanon değildir. Ad [Kemal].
//
// Saf veri. Birim metre. Plan yarım tur döner: girişten lobiye giden yön ekranda yukarı (-z), bankolar solda, avlu sağda (güneş bankoların
// yüzüne vurur):   x = 15 - (plandaki x) ; z = (plandaki y) - 20,6.
import { TARZ } from '../sahne/tarz';
import { type Nokta } from './plan';
import { RENK14 } from './plan14';
import { YUMUSAK, yumusat } from '../sahne/yumusak';

export const RENK15 = {
  tas: TARZ.tasDoseme, // pistin taşı (hızlı)
  kenar: TARZ.kenar,
  zemin: RENK14.zemin,
  duvar: RENK14.duvar,
  silme: RENK14.silme,
  cam: RENK14.cam,
  reception: '#B5403A',
  concierge: '#C77F1F',
  bell: '#2F6FB0',
  ust: '#F3EFE8', // bankonun üstü
  dolap: '#7A5C3A', // arkadaki dolaplar, anahtar dolabı
  anahtar: '#D9B45A',
  cim: '#A3B07C', // avlu
  delik: '#141414',
} as const;

// ---------- Oda ----------
export const KORIDOR = { x0: -3, x1: 3, z0: -25.6, z1: 4.4 } as const; // görünen parça (koridor plandaki gibi 6 m)
export const ARKA_X = -6; // bankoların arkasındaki duvar (plandaki x = 21)
export const PERSONEL_X = -9; // duvarın ardındaki personel koridorunun dış yanı (plandaki x = 24)

// Bankolar: önde yüksek tezgâh (misafir dayanır), arkada alçak çalışma masası; aralarında alçak bölme.
export const BANKO = { onX: -3.1, onEn: 0.35, masaEn: 0.75, boy: 1.1, masaBoy: 0.75 } as const;
export const BANKOLAR: { renk: 'reception' | 'concierge' | 'bell'; z0: number; z1: number }[] = [
  { renk: 'bell', z0: -5.1, z1: 0.9 },
  { renk: 'concierge', z0: -12.1, z1: -6.1 },
  { renk: 'reception', z0: -21.1, z1: -13.1 },
];
export const BOLMELER = [-5.6, -12.6] as const; // z
export const BOLME = { boy: 1.0, kalinlik: 0.15, x0: -6, x1: -3.2 } as const;
export const ANAHTAR_DOLABI = { x0: -5.1, x1: -3.5, z0: -21.85, z1: -21.5, boy: 1.9 } as const; // bar tarafında (B2)

// ---------- Pist (DENEME) ----------
export const EN15 = 1.4;
const X0 = BANKO.onX;
const X1 = X0 + EN15;
const BAS_Z = -0.9;
const SON_Z = -18.6;
// Karşı uç, sağ kenar, başlangıcın arkası; dört köşe de yayla döner (yumusak.ts), soldakiler bankonun yüzüne teğet.
const UCLAR: Nokta[] = [[X0, SON_Z], [X1, SON_Z], [X1, 0], [X0, 0]];
export const KENAR15: Nokta[] = yumusat(UCLAR, UCLAR);
// Bankoların arasındaki aralıklarda pistin kenarı (kiremit); bankonun önünde duvar bankonun kendisi. Uçlar bankoların yuvarlak köşesini örter.
export const ARALIKLAR: [Nokta, Nokta][] = [
  [[X0, -5.1 + YUMUSAK.tezgah], [X0, -6.1 - YUMUSAK.tezgah]],
  [[X0, -12.1 + YUMUSAK.tezgah], [X0, -13.1 - YUMUSAK.tezgah]],
];
export const PIST15: Nokta[] = KENAR15;
export const DUZ15 = { x0: X0, x1: X1, z0: SON_Z, z1: 0 } as const;
export const BASLANGIC15: Nokta = [(X0 + X1) / 2, BAS_Z];
export const DELIK15: Nokta = [(X0 + X1) / 2, -16.2];
export const PAR15 = 2; // DENEME (3.3'teki kural: kolay 2)
export const ZORLUK15 = 'kolay' as const; // DENEME
export const YOL15: Nokta[] = [BASLANGIC15, DELIK15];

// Camın ardındaki avlu: 17'nin planındaki servi ve saksı (plan.ts → SERVILER, SAKSILAR) aynı yerde.
export const AVLU_SERVI: Nokta = [4.5, -16.1];
export const AVLU_SAKSI: Nokta = [4.6, -19.85];
