import { FIZIK } from './ayarlar';
import type { Kutu } from './fizik';

// ZEMİNLER · topun yuvarlandığı her yüzeyin yavaşlaması TEK YERDE (Kemal, 9 Aralık 2026: "top sürtünmesi her bölümde aynı
// değil; bazı delikler sanki buz üstünde"). Bütün turların bütün delikleri (Stadyum: src/oyun/dunya.ts, Fener:
// src/fener/deliklerTaslak.ts) zemin sürtünmesini yalnız buradan okur; delik içinde elle verilmiş zemin değeri yoktur.
// Ölçüm ve önce / sonra tablosu: docs/plan/surtunme-olcumu-09-12.md.
//
// Yavaşlama m/s²: düz zeminde yuvarlanan topun hızı saniyede bu kadar azalır (fizikte sürtünme = yavaşlama / yerçekimi;
// src/oyun/fizik.ts). Aynı vuruşta yuvarlanma yolu yavaşlamayla ters orantılıdır: yavaşlama yarıya inerse top iki kat gider.
// Eğimde aynı kural: eğimin yerçekimi payı (≈ 9,81 × eğim oranı) bu değerden büyükse duran top yokuş aşağı kendiliğinden kayar.
//
// Kural (9 Aralık 2026): bilinçli kaygan zemin yok; hiçbir zemin çimden hızlı değil. Sert zeminlerin (beton, karo, taş, kaya)
// farkı yuvarlanmada değil, düşen topun sekmesinde (ayarlar.ts → FIZIK.betonZeminSekme, Fener'de kayaZeminSekme).

export type Zemin = 'cim' | 'sahaToprak' | 'patikaToprak' | 'beton' | 'karo' | 'tas' | 'kaya' | 'kum' | 'kuruOt' | 'tahta';

// Çim: Kemal'in isteğiyle (6 Aralık 2026: "çimde top çok gidiyor", biraz yavaşlasın) 0,55 → 0,65; değer DENEME. Önceki değerin kaynağı: orta hızda
// golf yeşili, Stimpmeter topu 1,83 m/s ile bırakır, 10 fit (3,05 m) giderse 0,55 (İngilizce Vikipedi "Stimpmeter", 19 Kasım 2026'da
// okundu; "10 fit" seçimi DENEME).
const CIM = 0.65;

export const ZEMIN_YAVASLAMA: Record<Zemin, number> = {
  cim: CIM,
  // Stadyum'un toprağı (6. delikte tribünün önü, 9 koridor, 10, 11, 12 ve 17): Karar (Kemal, 6 Aralık 2026: "çimle aynı olsun"):
  // her zaman çimle aynı.
  sahaToprak: CIM,
  // Fener turunun toprak patikası: Karar (Kemal, 9 Aralık 2026: "uygun"; "toprak zemin buz gibi kayıyor" üzerine 0,65 → 1,0):
  // çimden yavaş, kuru ottan hızlı.
  patikaToprak: 1.0,
  // DENEME · Stadyum'un beton basamakları, köprü, tünel ve kapalı tribün (7, 8, 12, 15, 16). 9 Aralık 2026: 0,4 → 0,65 (çim kadar);
  // 0,4'te top aynı vuruşla çimin 1,6 katı gidiyordu ("buz gibi"). Kaynağı yok.
  beton: CIM,
  // DENEME · Duşların ve soyunma odasının karosu (13, 14, 15). 9 Aralık 2026: 0,4 → 0,65 (beton gibi). Kaynağı yok.
  karo: CIM,
  // DENEME · Fener: galeri döşemesi ve fener odası (14, 15), dönen merdivenin basamakları (16). 9 Aralık 2026: 0,4 → 0,65.
  // Merdivenin basamakları bilerek eğik (FENER_FIZIK.basamakEgim): eğimin payı (≈ 1,17) yavaşlamadan büyük, top durmadan iner.
  tas: CIM,
  // DENEME · Fener: kıyı kayalığı ve burnun tepesi (6, 7, 18). 9 Aralık 2026: 0,4 → 0,65. Kaynağı yok.
  kaya: CIM,
  // DENEME · Stadyum 11: ışık direğinin dibindeki kum; topu belirgin yavaşlatır (29 Kasım 2026). Kaynağı yok.
  kum: 2.5,
  // DENEME · Fener: kuru ot şeridi (4, 8, 10, 17); uzun çim gibi belirgin yavaşlatır, kumdan az. Kaynağı yok.
  kuruOt: 1.6,
  // DENEME · Fener 7'nin tahta köprüsü (9 Aralık 2026, Kemal: kısa yol tahta köprü olsun). Yeni satır; öbür değerler değişmedi.
  // Sert zeminler gibi çim kadar (kural: hiçbir zemin çimden hızlı değil). Farkı yuvarlanma sesi (tahta). Kaynağı yok.
  tahta: CIM,
};

// Fizikteki sürtünme katsayısı (kutuların `surtunme` alanı).
export const zeminSurtunme = (z: Zemin): number => ZEMIN_YAVASLAMA[z] / FIZIK.yercekimi;

// Bir zemin kutusunu türüyle işaretler; sürtünmesini bu tablodan yazar. Delikler zemini hep bununla kurar (yuvarlanma sesi türü
// buradan okur: src/ses/yuvarlanma.ts → zeminSesi).
export function zeminli<T extends Kutu>(z: Zemin, k: T): T {
  k.zemin = z;
  k.surtunme = zeminSurtunme(z);
  return k;
}
