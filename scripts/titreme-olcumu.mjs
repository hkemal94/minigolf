// TİTREME ÖLÇÜMÜ (10 Aralık 2026; dar aralıkta titreme). Oyunun fizik koduyla, ekransız: her delikte başlangıçtan ve
// başlangıçtan atılan vuruşların pistte durduğu 10 yerden, 10°'de bir her yöne, 4 hızda (1,5 · 4 · 6,5 · 8,5 m/sn) atış.
// Titreme: 0,25 sn içinde 4 ya da daha çok sekme (duvara, engele; kayan değme sayılmaz). Yön dönüşü: topun yatay gidişi 90°'den
// çok döndü. Mühendislik taramasıyla (docs/plan/muhendislik-taramasi-09-12.md) aynı tanım; atış noktaları burada sabit tohumla.
//
// Kullanım:
//   node scripts/derle-fizik.mjs /tmp/minigolf-fizik.mjs
//   node scripts/titreme-olcumu.mjs /tmp/minigolf-fizik.mjs [delikler: s13,s16,f6,f13 | hepsi]
// (s = Stadyum, f = Fener). İki sürümü karşılaştırmak için iki derlemeyle ayrı ayrı çalıştırılır.
import { pathToFileURL } from 'node:url';

const [yol = '/tmp/minigolf-fizik.mjs', secim = 'hepsi'] = process.argv.slice(2);
const F = await import(pathToFileURL(yol).href);
const HIZLAR = [1.5, 4, 6.5, 8.5];
const PENCERE = 0.25;
const ESIK = 4;

let tohum = 1;
const rastgele = () => (tohum = (tohum * 1103515245 + 12345) % 2147483648) / 2147483648;

function delikler() {
  const liste = [];
  for (let no = 1; no <= 18; no++) {
    const d = F.oyunDeligi(no);
    liste.push({ ad: 's' + no, dunya: d.dunya, bas: d.baslangic });
  }
  for (const d of F.TASLAK_DELIKLER) liste.push({ ad: 'f' + d.no, dunya: d.dunya, bas: d.baslangic });
  return liste;
}

// Tek atış: sekme anları, yön dönüşü, süre. Hareketli engellerin saati atıştan sonra geri alınır.
function at(dunya, bas, aci, hiz) {
  const t = F.yeniTop(bas[0], bas[1], bas[2]);
  F.vur(t, Math.cos(aci), Math.sin(aci), hiz);
  const h = dunya.hareketli;
  const z0 = h ? h.zaman : 0;
  const sekmeler = [];
  let donus = 0;
  let px = t.vx;
  let pz = t.vz;
  const n = Math.ceil(30 / F.FIZIK.adim);
  for (let i = 0; i < n && !t.duruyor && !t.disarida; i++) {
    if (h) F.zamaniIlerlet(dunya);
    const once = t.carpma;
    F.adimAt(t, dunya);
    for (let k = once; k < t.carpma; k++) sekmeler.push(t.sure);
    const yatay = Math.hypot(t.vx, t.vz);
    if (yatay > 0.005) {
      if (t.vx * px + t.vz * pz < 0) donus++;
      px = t.vx;
      pz = t.vz;
    }
  }
  if (h) {
    h.zaman = z0;
    h.kur(z0);
  }
  let enCok = 0;
  for (let i = 0; i < sekmeler.length; i++) {
    let j = i;
    while (j < sekmeler.length && sekmeler[j] - sekmeler[i] < PENCERE) j++;
    enCok = Math.max(enCok, j - i);
  }
  return { t, enCok, donus };
}

const sonuc = {};
for (const d of delikler()) {
  if (secim !== 'hepsi' && !secim.split(',').includes(d.ad)) continue;
  tohum = 12345 + d.ad.charCodeAt(0) * 7 + Number(d.ad.slice(1));
  const noktalar = [d.bas];
  for (let deneme = 0; deneme < 400 && noktalar.length < 11; deneme++) {
    const r = at(d.dunya, d.bas, rastgele() * 2 * Math.PI, 1 + rastgele() * 6);
    if (r.t.duruyor && !r.t.delikte && !r.t.disarida) noktalar.push([r.t.x, r.t.y, r.t.z]);
  }
  let atis = 0;
  let titreme = 0;
  let donus = 0;
  let sure = 0;
  for (const p of noktalar) {
    for (let a = 0; a < 36; a++) {
      for (const hiz of HIZLAR) {
        const r = at(d.dunya, p, (a * 10 * Math.PI) / 180, hiz);
        atis++;
        if (r.enCok >= ESIK) titreme++;
        donus += r.donus;
        sure += r.t.sure;
      }
    }
  }
  sonuc[d.ad] = { atis, titreme, donus, ortalamaSure: +(sure / atis).toFixed(2) };
  console.log(`${d.ad.padEnd(4)} atış ${atis} · titreme ${titreme} · yön dönüşü ${donus} · ortalama süre ${(sure / atis).toFixed(2)} sn`);
}
const toplam = Object.values(sonuc).reduce((a, b) => a + b.titreme, 0);
console.log(`toplam titreme: ${toplam}`);
