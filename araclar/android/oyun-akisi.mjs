// Oyunun kendi akışı, oyuncu gibi (25 Aralık 2026): 3B sahne açılır, topa parmakla vurulur, top yuvarlanıp durur; geri tuşu duraklatı açar;
// uygulama kapatılıp açılınca "Devam et" aynı vuruşla aynı yerden sürer; uçak modunda bir vuruş daha. Sonra aynısı Fener'de. En sonda
// geri tuşu → "Çıkmak istiyor musun?" → "Evet" uygulamayı kapatır.
// Dokunuşlar ekrana; oyunun sayfası yalnız okunur. Topun ekrandaki yerini oyunun okuma kancası söyler (?bot=1; adres satırı sayfa
// yenilenmeden değişir, oyunun davranışını değiştirmez). Stadyum: window.__minigolf, Fener: window.__fenerOyun.
import AYAR from './deneme-ayari.mjs';
import { bekle, kabuk } from './ortak.mjs';

const q = (ad) => `[data-deneme="${ad}"]`;
const varMi = (secici) => `!!document.querySelector(${JSON.stringify(secici)})`;
const SAHNE_SN = 180; // simülatörde ekran kartı yok, 3B sahneyi işlemci çizer
const DURMA_SN = 240;

const TURLAR = {
  stadyum: {
    ad: 'Stadyum',
    ac: async (s) => bas(s, q('oyna'), '.oy-alan canvas'),
    hazir: `!!window.__minigolf?.durum().hazir && !document.querySelector('.oy-yukleniyor')`,
    oku: `(() => { const d = window.__minigolf?.durum(); const a = document.querySelector('.oy-alan').getBoundingClientRect(); return d && { vurus: d.vuruslar[d.sira], duruyor: d.top.duruyor && !d.top.disarida, yer: [d.top.x, d.top.y, d.top.z], ekran: [a.x + d.topEkran[0], a.y + d.topEkran[1]] }; })()`,
    ekrandaki: `Number(document.querySelector('${q('vurus')}').textContent)`,
    geri: q('duraklat'),
  },
  fener: {
    ad: 'Fener',
    ac: async (s) => {
      await bas(s, '[data-sekme="turlar"]', q('turlar'));
      await s.oku(`document.querySelector('${q('fener-basla')}').scrollIntoView({ block: 'center' }); 1`);
      await bas(s, q('fener-basla'), '.fo-sayfa canvas');
    },
    hazir: `!!window.__fenerOyun && !document.querySelector('${q('fener-yukleniyor')}')`,
    oku: `(() => { const d = window.__fenerOyun?.(); const a = document.querySelector('.fo-sayfa canvas').getBoundingClientRect(); return d && { vurus: d.vurus, duruyor: d.duruyor && !d.ortala, yer: d.yer, ekran: [a.x + d.ekran[0], a.y + d.ekran[1]] }; })()`,
    ekrandaki: `Number(/(?:Vuruş|Stroke) (\\d+)/.exec(document.querySelector('.fo-ust').textContent)?.[1] ?? NaN)`,
    geri: q('ana'),
  },
};

export default async function oyunAkisi(d, { ucak, ozet }) {
  const adim = async (ad, is) => {
    const once = d.hatalar.length;
    await is();
    d.gunlukBak();
    ozet.push([ad, d.hatalar.length === once ? 'temiz' : 'HATA']);
  };
  // Simülatörde ekran kartı yok, 3B'yi işlemci çizer: tam boy ekranda Fener kare başına 4 saniyeyi geçiyor, Stadyum'da yavaş bir makinede
  // simülatörün ekran kartı taklidi takıldı ("stuck fence. Indicates GPU hang", 25 Aralık 2026). İki turda da ekran aynı düzenle (411 × 914)
  // daha az noktayla çizilir; açılışlar ve çıkış tam boy. Denenen adımlar ve "yanıt vermiyor" denetimi aynı.
  // Boy, gerçek ekranın tam onda dördü: yuvarlak olmayan boyda (411 × 914) Android 13 ve 14'ün simülatörü dört denemede dört kez kapandı.
  kabuk('wm size 432x960; wm density 168');
  await bekle(5);
  await adim('Stadyum: sahne, vuruş, geri tuşu, kapat-aç', () => birTur(d, 'stadyum', '4-stadyum', ucak));
  await adim('Fener: sahne, vuruş, geri tuşu, kapat-aç', () => birTur(d, 'fener', '5-fener', ucak));
  kabuk('wm size reset; wm density reset');
  await bekle(5);
  await adim('Çıkış: geri tuşu, "Evet" uygulamayı kapatır', () => cikis(d));
}

// Bir turun ilk deliğinde: vuruş, kapat-aç, uçak modunda ikinci vuruş.
async function birTur(d, tur, ad, ucak) {
  const t = TURLAR[tur];
  await d.ac(ad, 8);
  let s = await d.sayfa();
  await geriTusu(s, q('cikis-sorusu'));
  await geriTusu(s, q('ana'), q('cikis-sorusu')); // ikinci geri soruyu kapatır, oyun açık kalır
  await sahne(d, s, t, ad);
  let v = await vur(d, s, t, ad, 0);
  // Kapat, yeniden aç. Tarayıcı kaydı diske birkaç saniye sonra yazar; oyuncu gibi önce ana ekrana çıkılır.
  await geriTusu(s, t.geri);
  await s.cizildi();
  d.goruntu(`${ad}-geri`);
  kabuk('input keyevent KEYCODE_HOME');
  await bekle(12);
  s.kapat();
  d.gunlukBak(); // açılış günlüğü siler
  await ucak(true);
  await d.ac(`${ad}-devam`, 8);
  s = await d.sayfa();
  await sahne(d, s, t, `${ad}-devam`);
  const b = await s.oku(t.oku);
  if (b.vurus !== v.vurus || uzak(b.yer, v.yer) > 0.01) throw new Error(`${t.ad}: kapatıp açınca kaldığı yerden sürmedi (${JSON.stringify(b)}, önce ${JSON.stringify(v)})`);
  v = await vur(d, s, t, `${ad}-ucak`, v.vurus);
  s.kapat();
  await ucak(false);
  console.log(`${ad}: ${v.vurus} vuruş; kapatıp açınca aynı yerden sürdü, ikincisi uçak modunda`);
}

const uzak = (a, b) => Math.hypot(...a.map((n, i) => n - b[i]));

// Turu açar, 3B sahnenin gelmesini bekler.
async function sahne(d, s, t, ad) {
  await s.oku(`history.replaceState(history.state, '', '?bot=1'); 1`);
  await t.ac(s);
  const once = Date.now();
  // Sahne kurulurken sayfa, işlemciyle çizen simülatörde 15 saniyeden uzun cevap vermeyebilir (Fener); süre dolana kadar yeniden sorulur.
  // Uygulamanın gerçekten yanıt vermemesi (ANR) ayrıca günlükten yakalanır.
  let geldi = false;
  while (!geldi && Date.now() - once < SAHNE_SN * 1000) geldi = await s.oku(t.hazir).catch(() => false) || (await bekle(0.5), false);
  if (!geldi) {
    d.goruntu(`${ad}-sahne-yok`);
    throw new Error(`${t.ad}: 3B sahne ${SAHNE_SN} saniyede gelmedi`);
  }
  const kare = await s.oku('new Promise((r) => { const a = performance.now(); let n = 5; const k = () => (n-- ? requestAnimationFrame(k) : r((performance.now() - a) / 5)); requestAnimationFrame(k); })', 120);
  console.log(`${t.ad}: kare ${Math.round(kare)} ms (simülatör işlemciyle çiziyor; telefonun hızı değil)`);
  console.log(`${t.ad}: sahne ${Math.round((Date.now() - once) / 1000)} sn'de geldi`);
  await s.cizildi();
  d.goruntu(`${ad}-sahne`);
}

// Topa dokunur, aşağı çeker, bırakır; top yer değiştirip durana kadar bekler. Dönen: topun son hâli.
async function vur(d, s, t, ad, onceki) {
  if (!(await s.olana(`${t.oku}.duruyor`, 60))) throw new Error(`${t.ad}: top durmuyor`);
  const a = await s.oku(t.oku);
  if (a.vurus !== onceki) throw new Error(`${t.ad}: vuruş ${a.vurus}, beklenen ${onceki}`);
  await s.surukle(a.ekran, [a.ekran[0], a.ekran[1] + 70], 900);
  if (!(await s.olana(`${t.oku}.vurus > ${onceki}`, 40))) {
    d.goruntu(`${ad}-vurus-yok`);
    throw new Error(`${t.ad}: topa vurulmadı (${JSON.stringify(a)})`);
  }
  if (!(await s.olana(`${t.oku}.duruyor`, DURMA_SN))) throw new Error(`${t.ad}: top ${DURMA_SN} saniyede durmadı`);
  const b = await s.oku(t.oku);
  if (uzak(a.yer, b.yer) < 0.05) throw new Error(`${t.ad}: vurulan top yerinden oynamadı`);
  const yazan = await s.oku(t.ekrandaki);
  if (yazan !== b.vurus) throw new Error(`${t.ad}: ekranda ${yazan} vuruş yazıyor, oyunda ${b.vurus}`);
  await s.cizildi();
  d.goruntu(`${ad}-vurus`);
  console.log(`${t.ad}: top ${uzak(a.yer, b.yer).toFixed(2)} m gitti, vuruş ${b.vurus}`);
  return b;
}

async function cikis(d) {
  await d.ac('6-cikis', 8);
  const s = await d.sayfa();
  await geriTusu(s, q('cikis-sorusu'));
  await s.cizildi();
  d.goruntu('6-cikis-sorusu');
  await s.dokun(q('cikis-evet'));
  s.kapat();
  const acik = () => new RegExp(`(topResumedActivity|ResumedActivity).*${AYAR.uygulama.replaceAll('.', '\\.')}/`).test(kabuk('dumpsys activity activities'));
  for (let i = 0; i < 15 && acik(); i++) await bekle(1);
  if (acik()) throw new Error('"Evet"ten sonra uygulama kapanmadı');
  await bekle(2);
  d.goruntu('6-cikis-sonrasi');
  if (new RegExp(`ActivityRecord\\{[^}]*${AYAR.uygulama.replaceAll('.', '\\.')}/`).test(kabuk('dumpsys activity activities'))) throw new Error('"Evet"ten sonra uygulamanın ekranı arkada açık kaldı');
}

// Düğmeye basar, beklenen ekran gelene kadar bekler.
async function bas(s, dugme, gelen) {
  if (!(await s.olana(varMi(dugme), 10))) throw new Error(`düğme gelmedi: ${dugme}`);
  await bekle(0.5);
  if (!(await s.dokunOlana(dugme, varMi(gelen), 20))) throw new Error(`"${dugme}" düğmesinden sonra ekran gelmedi: ${gelen}`);
}

// Telefonun geri tuşu. `giden`: kapanması gereken pencere.
async function geriTusu(s, gelen, giden) {
  kabuk('input keyevent 4');
  if (!(await s.olana(`${varMi(gelen)}${giden ? ` && !${varMi(giden)}` : ''}`, 15))) throw new Error(`geri tuşu çalışmadı, gelmeyen ekran: ${gelen}`);
}
