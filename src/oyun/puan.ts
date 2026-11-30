import { PUAN } from './ayarlar';
import { ORNEK_DELIKLER } from '../maket/ornekDelikler';

// Par, yıldız ve rozet hesabı (değerler DENEME: ayarlar.ts → PUAN). Ekrandan ayrı tutulur.
export type RozetTuru = (typeof PUAN.rozetler)[number];

// Par: 1, 3, 7 Kemal'in kararı (19 Kasım); öbürleri zorluk kuralından (kolay 2, orta 3, zor 4).
// Par kuralı Kemal'in onayıyla kesin (1 Aralık); ekranda "deneme" işareti yok.
export function parDegeri(no: number): number {
  if (PUAN.par[no] !== undefined) return PUAN.par[no];
  const d = ORNEK_DELIKLER.find((o) => o.no === no);
  return d ? (PUAN.parZorluk[d.zorluk] ?? 0) : 0;
}

// Vuruş sayısına göre yıldız (bitmemiş delikte 0). Par ya da altı en çok yıldız; her eşik aşıldıkça bir eksilir; en az 1.
export function yildizSayisi(no: number, vurus: number): number {
  if (vurus <= 0) return 0;
  const fazla = vurus - parDegeri(no);
  let yildiz: number = PUAN.yildizSayisi;
  for (const esik of PUAN.yildizEsik) if (fazla > esik) yildiz -= 1;
  return Math.max(1, yildiz);
}

// Bitmiş bir deliğin rozetleri. ceza: o delikte alınan ceza vuruşu sayısı.
export function rozetler(no: number, vurus: number, ceza: number): RozetTuru[] {
  if (vurus <= 0) return [];
  const liste: RozetTuru[] = [];
  if (vurus === 1) liste.push('tekVurus');
  if (vurus < parDegeri(no)) liste.push('parAlti');
  if (ceza === 0) liste.push('cezasiz');
  return liste;
}
