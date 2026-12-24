// KENAR DENETİMİ (23 Aralık 2026; derlemenin başında çalışır). Delik ağzına hızlı çarpan top zıplayıp kiremit kenarı aşabilir. Eskiden kenarın
// hemen dışında durunca dışarı sayılmıyor, oyuncu kenarın arkasında kalıyordu (src/oyun/dunya.ts → kenarDisiDuramaz).
// Bakılanlar: (1) eskiden dışarıda kalan kayıtlı vuruşlar (aşağıda) dışarı sayılıyor; bir vuruş artık başka yere gidiyorsa ve içeride duruyorsa
// sorun değil, dışarıda duruyorsa hata; Fener 15'te kolun göbeğinin üstünde duran top da dışarı sayılır (24 Aralık 2026); (2) 18 deliğin başlangıcı ve delikten uzak vuruşlarda duran top pistte sayılıyor (haksız dışarı yok).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const gecici = mkdtempSync(join(tmpdir(), 'minigolf-kenar-'));
const fizik = join(gecici, 'fizik.mjs');
execFileSync(process.execPath, [join(KOK, 'scripts/derle-fizik.mjs'), fizik], { cwd: KOK, stdio: ['ignore', 'ignore', 'inherit'] });
const F = await import(pathToFileURL(fizik).href);
rmSync(gecici, { recursive: true, force: true });

// [delik, topun yeri, açı (radyan), güç]
const KAYITLI = [
  [1, [39.30196470167889, 0.021335, -35.74195388342104], 2.8402083123694144, 0.5576865659910254],
  [1, [40.38330898977667, 0.021335, -36.22834927566657], 2.747173576441652, 0.5146432594279758],
  [4, [-0.3407979060123545, 0.021335, -55.0774013300852], 0.49053170598286494, 0.7924600372905843],
  [4, [-0.2785406852774709, 0.021335, -54.74291376173673], -0.35673338301804847, 0.49509878529934215],
  [5, [11.047287647070167, 0.021335, -28.90637955400993], -2.098015380297493, 0.5056375747895799],
  [5, [11.836730201171017, 0.021335, -29.325266298851055], 2.7964076569208904, 0.4800627140211873],
  [6, [42.641396564196135, 0.021335, -62.549161410344986], -0.09816422288153472, 0.9613065978395753],
  [6, [45.00270538301576, 0.021335, -62.880157569771605], 1.652634584145371, 0.6077166881295852],
  [7, [47.27244921377705, 1.2813350000000001, -65.31879409716159], -3.1139969905016938, 0.5821223148028366],
  [10, [92.551335, 0.021335, -58.426231262789926], -0.4528296301401589, 0.6026265866938048],
  [10, [93.37262418262084, 0.021335, -57.84827499850156], -1.863089531767182, 0.48369708888931195],
  [11, [96.69270849774762, 0.021335, 10.119143454494067], 1.3010847491088704, 0.6127047041314654],
  [11, [97.57102955149533, 0.021335, 8.260571030518115], 1.7724451926896936, 0.7455286151147447],
];
const hatalar = [];

// a → b doğrusu p → q ile kesişiyor mu
const kesis = (p, q, a, b) => {
  const c = (u, v, w) => (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]);
  return c(a, b, p) * c(a, b, q) < 0 && c(p, q, a) * c(p, q, b) < 0;
};
// Vuruşu oynatır; top kenarın çizgisini tek sayıda geçtiyse kenarın dışındadır.
function oynat(o, yer, aci, guc) {
  const parcalar = o.bordurler.flatMap((b) => b.noktalar.slice(0, -1).map((a, i) => [a, b.noktalar[i + 1]]));
  const t = F.yeniTop(...yer);
  F.vur(t, Math.cos(aci), Math.sin(aci), F.vurusHizi(guc));
  let gecis = 0;
  for (let i = 0; i < 480 * 35 && !t.duruyor && !t.disarida; i++) {
    const once = [t.x, t.z];
    if (o.dunya.hareketli) F.zamaniIlerlet(o.dunya);
    F.adimAt(t, o.dunya);
    for (const [a, b] of parcalar) if (kesis(once, [t.x, t.z], a, b)) gecis++;
  }
  return { t, disinda: gecis % 2 === 1 };
}

let yakalanan = 0;
for (const [no, yer, aci, guc] of KAYITLI) {
  const { t, disinda } = oynat(F.oyunDeligi(no), yer, aci, guc);
  if (disinda && t.duruyor && !t.disarida) hatalar.push(`delik ${no}: top kenarın dışında duruyor (${t.x.toFixed(2)}, ${t.z.toFixed(2)}), dışarı sayılmadı`);
  if (t.disarida) yakalanan++;
}
if (yakalanan === 0) hatalar.push('kayıtlı vuruşların hiçbiri artık kenarı aşmıyor: deliklerin yeri değişmiş olabilir, örnekleri yenile');

for (const no of F.OYNANABILIR) {
  const o = F.oyunDeligi(no);
  if (!o.dunya.pistte(...o.baslangic)) hatalar.push(`delik ${no}: başlangıç pistte sayılmıyor`);
  for (let i = 0; i < 24; i++) {
    const { t, disinda } = oynat(o, o.baslangic, (i * Math.PI) / 12, 0.45);
    // Kenarı hiç aşmadan duran top dışarı sayılmamalı (havadan ya da suya giden top hariç: yalnız zeminde duran).
    if (!disinda && t.duruyor && t.disarida && !t.delikte && o.dunya.icerde(t.x, t.y, t.z) && Math.abs(t.y - o.baslangic[1]) < 0.01) {
      hatalar.push(`delik ${no}: kenarın içinde duran top dışarı sayıldı (${t.x.toFixed(2)}, ${t.z.toFixed(2)})`);
    }
  }
}
// Fener 15: delik ağzından sıçrayıp lambanın altındaki göbeğe çıkan kayıtlı vuruşlar [kolun saati, topun yeri, açı (derece), güç].
const FENER_15 = [
  [6, [-0.204, 0.021335, 0.659], 91, 0.85],
  [5, [-0.218, 0.021335, 0.73], 90, 0.86],
  [1, [-0.19, 0.021335, 1.063], 101, 0.84],
];
{
  const { dunya, baslangic } = F.TASLAK_DELIKLER.find((d) => d.no === 15);
  let gobekte = 0;
  for (const [saat, yer, aci, guc] of FENER_15) {
    dunya.hareketli.zaman = saat;
    dunya.hareketli.kur(saat);
    const t = F.yeniTop(...yer);
    F.vur(t, Math.cos((aci * Math.PI) / 180), Math.sin((aci * Math.PI) / 180), F.vurusHizi(guc));
    F.durana(t, dunya, 40);
    if (t.y > baslangic[1] + 0.05) gobekte++;
    if (t.duruyor && !t.disarida && t.y > baslangic[1] + 0.05) hatalar.push(`Fener 15: top kolun göbeğinin üstünde duruyor (${t.x.toFixed(2)}, ${t.z.toFixed(2)}), dışarı sayılmadı`);
  }
  if (gobekte === 0) hatalar.push('Fener 15: kayıtlı vuruşların hiçbiri artık göbeğe çıkmıyor, örnekleri yenile');
}
if (hatalar.length) {
  console.error('kenar-denetimi:\n  ' + hatalar.join('\n  '));
  process.exit(1);
}
console.log(`Kenar denetimi temiz: kenarı aşan ${yakalanan} kayıtlı vuruş dışarı sayıldı, 18 delikte haksız dışarı yok`);
