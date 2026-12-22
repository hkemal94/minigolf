import { BufferGeometry, Color, Mesh, Vector3, type Material, type MeshStandardMaterial, type Object3D } from 'three';
import { TARZ } from './tarz';

// STADYUM · Dirlik Stadı modelinin ortak tarza uyan boyası (22 Aralık 2026, Kemal: "yalnız geride kalan koyu direkler, keskin kenar
// uçları ve renkler düzelir"; tespit: docs/plan/stadyum-tarz-denetimi-22-12.md, madde 4, 5, 7). Fener ve Zeytinyağı'yla aynı renkler
// (tarz.ts). Model dosyası (public/modeller/dirlik-stadi.glb) değişmez; malzemeler yüklenirken boyanır. Zemin, çim, duvar taşları,
// koltuklar ve sahanın kulüp renkleri aynı kalır. Renkler DENEME.
export const STADYUM_MODEL_RENGI: Record<string, string> = {
  kiremit1: TARZ.cati,
  mavi_kapi: TARZ.dograma,
  badana: TARZ.siva,
  zeytin: TARZ.zeytin,
};

// Koyu direkler: modelde koltuk ve çatı altıyla ('lacivert') ya da korkulukla ('demir') aynı parçada. Bu kutuların içindeki üçgenler
// ayrılır, ahşap direk olarak çizilir. Yerler modelden ölçüldü (src/maket/olculer.ts → sundurmaDirekleriZ, kapaliCatiDirekleriX).
export const DIREK_ADI = 'direk';
type Bolge = { x0: number; x1: number; y0: number; y1: number; z0: number; z1: number };
const DIREKLER: Record<string, Bolge> = {
  lacivert: { x0: 92.9, x1: 93.3, y0: -0.1, y1: 2.6, z0: -62, z1: -50 }, // kulüp binasının sundurması (10. delik)
  demir: { x0: 22.5, x1: 63.5, y0: 5.2, y1: 9.1, z0: 13.3, z1: 13.75 }, // kapalı tribünün çatısı (12 ve 16. delik)
};

// Aynı köşeleri paylaşan iki biçim: direkler ve kalan. Model bir kez bölünür.
const bolmeDeposu = new WeakMap<BufferGeometry, [BufferGeometry, BufferGeometry]>();
function bol(o: Mesh, b: Bolge): [BufferGeometry, BufferGeometry] {
  const hazir = bolmeDeposu.get(o.geometry);
  if (hazir) return hazir;
  o.updateWorldMatrix(true, false);
  const p = o.geometry.getAttribute('position');
  const sira = o.geometry.index ? Array.from(o.geometry.index.array) : Array.from({ length: p.count }, (_, i) => i);
  const v = new Vector3();
  const icinde = (i: number) => {
    v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
    return v.x > b.x0 && v.x < b.x1 && v.y > b.y0 && v.y < b.y1 && v.z > b.z0 && v.z < b.z1;
  };
  const direk: number[] = [];
  const kalan: number[] = [];
  for (let i = 0; i < sira.length; i += 3) (icinde(sira[i]) && icinde(sira[i + 1]) && icinde(sira[i + 2]) ? direk : kalan).push(sira[i], sira[i + 1], sira[i + 2]);
  const parca = (liste: number[]) => {
    const g = new BufferGeometry();
    for (const ad of Object.keys(o.geometry.attributes)) g.setAttribute(ad, o.geometry.getAttribute(ad));
    g.setIndex(liste);
    return g;
  };
  const sonuc: [BufferGeometry, BufferGeometry] = [parca(direk), parca(kalan)];
  bolmeDeposu.set(o.geometry, sonuc);
  return sonuc;
}

// Modelin kopyasını boyar (oyun, ana ekranın vitrini ve maket aynı işlevi kullanır). Dokular ve şeffaflık sonra verilir.
export function statTarziUygula(kopya: Object3D): void {
  const parcalar: Mesh[] = [];
  kopya.traverse((o) => {
    if (o instanceof Mesh) parcalar.push(o);
  });
  const boyali = (m: Material, renkKodu: string, ad = m.name) => {
    const y = (m as MeshStandardMaterial).clone();
    y.name = ad;
    y.color = new Color(renkKodu);
    y.metalness = 0;
    return y;
  };
  for (const o of parcalar) {
    const m = o.material as Material;
    const renkKodu = STADYUM_MODEL_RENGI[m.name];
    if (renkKodu) o.material = boyali(m, renkKodu);
    const bolge = DIREKLER[m.name];
    if (!bolge) continue;
    const [direk, kalan] = bol(o, bolge);
    const yeni = o.clone(false) as Mesh;
    yeni.name = DIREK_ADI;
    yeni.geometry = direk;
    yeni.material = boyali(m, TARZ.tahta, DIREK_ADI);
    o.geometry = kalan;
    o.parent?.add(yeni);
  }
}
