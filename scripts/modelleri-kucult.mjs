// MODELLERİ KÜÇÜLTME (Kemal, 8 Aralık 2026): stat ve fener modelleri meshoptimizer ile sıkıştırılır (EXT_meshopt_compression);
// görünüş değişmez. Oyun three.js'in kendi çözücüsüyle açar (src/sahne/meshopt.ts). Arka plan (arka-plan.glb) zaten kendi
// üretecinde (scripts/arka-plani-uret.mjs) aynı yolla sıkıştırılıyor.
//
// Ne yapılır:
// - Köşeler önbelleğe göre yeniden sıralanır (reorder; şekil değişmez).
// - Konumlar 16 bit, normaller 10 bit tam sayıya çevrilir (KHR_mesh_quantization; 200 m'lik statta ≈ 3 mm). Doku yok.
// - KORU listesindeki malzemelerin köşeleri hiç yuvarlanmaz (asıl hâli, yalnız sıkıştırılır): fenerin kulesi. Kesitte
//   (Fener 16, içerideki merdiven) iç yüzler üst üste biniyor; en küçük yuvarlama bile şeritlerin yerini değiştiriyordu.
//   Liste src/fener/FenerOnizleme.tsx → KULE_PARCALARI ile aynı.
// - Malzeme ve düğüm adları aynı kalır (oyun malzemeleri adıyla bulur: kesim, doku, rüzgâr, lamba).
//
// Kaynak: sıkıştırılmamış asıl model. Asılları Kems-Ajans'ta (assetler/3b/binalar/dirlik-stadi.glb,
// assetler/3b/deniz/deniz-feneri.glb) ve bu deponun git geçmişinde (0c20669) durur. Sıkıştırılmış dosya bir daha
// sıkıştırılmaz: betik girdide meshopt görürse durur.
//
// Kullanım (paketler depoya bağımlılık olarak eklenmedi; yalnız üretirken, kaydetmeden kurulur):
//   npm i --no-save @gltf-transform/core@4 @gltf-transform/extensions@4 @gltf-transform/functions@4 meshoptimizer
//   node scripts/modelleri-kucult.mjs <asıl dirlik-stadi.glb> public/modeller/dirlik-stadi.glb
//   node scripts/modelleri-kucult.mjs <asıl deniz-feneri.glb> public/modeller/deniz-feneri.glb
import { readFileSync, statSync } from 'node:fs';
import { basename } from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { prune, quantize, reorder } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';

// Modele göre yuvarlanmayacak malzemeler (mesh adları malzeme adlarıyla aynı).
const KORU = {
  'deniz-feneri.glb': ['tas4', 'badana2', 'beyaz', 'harc', 'cam', 'demir', 'kirmizi', 'isik', 'kursun', 'bakir', 'tas_koyu', 'ahsap_koyu'],
};

const [girdi, cikti] = process.argv.slice(2);
if (!girdi || !cikti) {
  console.error('Kullanım: node scripts/modelleri-kucult.mjs <asıl.glb> <çıktı.glb>');
  process.exit(1);
}
const b = readFileSync(girdi);
const json = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString());
if ((json.extensionsUsed ?? []).some((e) => /meshopt|quantization/i.test(e))) {
  console.error(`${girdi} zaten sıkıştırılmış; asıl (sıkıştırılmamış) modeli verin.`);
  process.exit(1);
}

await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(girdi);
const koru = new Set(KORU[basename(cikti)] ?? []);

// Korunan meshlerin asıl köşeleri yedek adla aynı primitive'de durur (yeniden sıralama onları da birlikte sıralar),
// yuvarlamadan sonra yerine konur; düğümün konumu, dönüşü, ölçeği de eski hâline döner.
const yedek = [];
for (const m of doc.getRoot().listMeshes()) {
  if (!koru.has(m.getName())) continue;
  for (const p of m.listPrimitives()) {
    for (const s of p.listSemantics()) {
      p.setAttribute(`_ASIL_${s}`, p.getAttribute(s).clone());
      yedek.push([p, s]);
    }
  }
}
const dugumler = doc
  .getRoot()
  .listNodes()
  .filter((n) => n.getMesh() && koru.has(n.getMesh().getName()))
  .map((n) => [n, n.getTranslation(), n.getRotation(), n.getScale()]);

await doc.transform(
  reorder({ encoder: MeshoptEncoder }),
  quantize({ pattern: /^(POSITION|NORMAL)$/, quantizePosition: 16, quantizeNormal: 10, cleanup: false }),
);
for (const [p, s] of yedek) {
  const asil = p.getAttribute(`_ASIL_${s}`);
  p.setAttribute(`_ASIL_${s}`, null);
  p.setAttribute(s, asil);
}
for (const [n, t, r, o] of dugumler) n.setTranslation(t).setRotation(r).setScale(o);
await doc.transform(prune());

doc
  .createExtension(EXTMeshoptCompression)
  .setRequired(true)
  .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
await io.write(cikti, doc);
const kb = (y) => (statSync(y).size / 1024).toFixed(0);
console.log(`${basename(girdi)}: ${kb(girdi)} KB → ${cikti}: ${kb(cikti)} KB${koru.size ? ` (yuvarlanmayan: ${[...koru].join(', ')})` : ''}`);
