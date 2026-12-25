// HATA DENETİMİ (23 Aralık 2026): oyuncunun yaşadığı, düzeltilmiş hatalar geri gelmesin diye derlenmiş oyunu telefon boyunda tarayıcıda dener.
// Bakılanlar: arka plandan dönünce ses; tur sonunda geri tuşu; nişan alırken duraklat; pist dışında kalmış eski kayıt, bozuk kayıt; Fener'in son
// deliğinden sonra çıkıp dönmek; Fener açılırken "yükleniyor" yazısı, 15'te göbeğe sıçrayan top, yenileyince vuruş ve ceza; Fener'de vuruş sınırı ve baştan başla; 3B açılamayan telefonun yazısı;
// dil değişince başlık ve menü; internet yokken 3B parça; kısa ve dar ekranda, büyük yazıda kartlar (TR, EN);
// oyunun üst panelinde ve alt düğmelerinde yazının taşması (TR, EN; 320–430).
// Gerçek telefonun yerine geçmez. Kenarı aşan top ayrı: scripts/kenar-denetimi.mjs (derlemede çalışır).
//
// Kullanım (Playwright ayrıca kurulu olmalı; depoya bağımlılık olarak eklenmedi):
//   npm run build && npx vite preview --port 4175 &
//   NODE_PATH=$(npm root -g) npm run denetim:hata          (ADRES=… başka adres, CIKTI=klasör: görüntüleri kaydeder,
//                                                          YALNIZ=Panel: yalnız adı böyle başlayan denemeler)
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ADRES = process.env.ADRES || 'http://localhost:4175/';
const CIKTI = process.env.CIKTI;
const TUR = Array.from({ length: 18 }, (_, i) => i + 1);
const s = (ad) => `[data-deneme="${ad}"]`;
const hatalar = [];
const dogrula = (kosul, ne) => {
  console.log(`${kosul ? '  TAMAM' : '  HATA '} · ${ne}`);
  if (!kosul) hatalar.push(ne);
};
// Stadyum'da yarım tur kaydı: ilk `sira` delik bitmiş.
const yarimTur = (sira, ek = {}) =>
  JSON.stringify({ surum: 1, turKimlik: 'stadyum', delikler: TUR, sira, vuruslar: TUR.map((_, i) => (i < sira ? 3 : 0)), cezalar: TUR.map(() => 0), top: null, ...ek });

// Sayfada, oyundan önce çalışır: kayıt konur (bir kez), ses bağlamı izlenir, arka plana gitme taklit edilir.
function hazirlik(kayit) {
  if (!sessionStorage.getItem('denetim')) {
    sessionStorage.setItem('denetim', '1');
    for (const [a, d] of Object.entries(kayit)) localStorage.setItem(a, d);
  }
  const Asil = window.AudioContext;
  window.AudioContext = class extends Asil {
    constructor() {
      super();
      window.sesBaglami = this;
    }
  };
  let gizli = false;
  Object.defineProperty(document, 'hidden', { get: () => gizli });
  Object.defineProperty(document, 'visibilityState', { get: () => (gizli ? 'hidden' : 'visible') });
  window.arkaPlan = (b) => {
    gizli = b;
    document.dispatchEvent(new Event('visibilitychange'));
  };
}

const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
async function dene(ad, { boy = [390, 844], kayit = {}, soru = '?bot=1' }, is) {
  if (process.env.YALNIZ && !ad.startsWith(process.env.YALNIZ)) return;
  console.log(ad);
  const c = await b.newContext({ viewport: { width: boy[0], height: boy[1] }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, locale: 'tr-TR' });
  await c.addInitScript(hazirlik, kayit);
  const p = await c.newPage();
  p.setDefaultTimeout(60000);
  const sayfaHatasi = [];
  p.on('pageerror', (e) => sayfaHatasi.push(e.message.slice(0, 160)));
  try {
    await p.goto(ADRES + soru);
    await p.waitForTimeout(600);
    await is(p, c);
    dogrula(sayfaHatasi.length === 0, `sayfa hatası yok${sayfaHatasi.length ? ` (${sayfaHatasi[0]})` : ''}`);
  } catch (e) {
    dogrula(false, `${ad}: yarıda kaldı (${e.message.split('\n')[0]})`);
  }
  await c.close();
}
const cek = (p, ad) => (CIKTI ? p.screenshot({ path: `${CIKTI}/${ad}.png` }) : null);
const hazir = (p) => p.waitForFunction(() => window.__minigolf?.durum().hazir);
const durum = (p) => p.evaluate(() => window.__minigolf.durum());
const ses = (p) => p.evaluate(() => window.sesBaglami?.state);
const oku = (p, a) => p.evaluate((x) => localStorage.getItem(x), a);
async function gitGel(p) {
  await p.evaluate(() => window.arkaPlan(true));
  await p.waitForTimeout(400);
  const arkada = await ses(p);
  await p.evaluate(() => window.arkaPlan(false));
  await p.waitForTimeout(600);
  return arkada;
}

const DENEME_YAZISI = /DENEME|TEST VALUE|TRIAL|\((deneme|trial)\)/;
const denemeYazisiYok = async (p, ne) => dogrula(!DENEME_YAZISI.test(await p.evaluate(() => document.getElementById('kok').textContent)), `${ne}: "(DENEME)" yazısı yok`);

await dene('Ses · menüdeyken arka plan', {}, async (p) => {
  await p.tap(s('delik-sec'));
  await p.waitForTimeout(400);
  dogrula((await gitGel(p)) === 'suspended', 'arka planda ses susuyor');
  dogrula((await ses(p)) === 'running', 'dönünce ses açık');
});
await dene('Ses · ortam sesi kapalı, delikte arka plan', { kayit: { 'minigolf.ses': '{"ortam":false}', 'minigolf.yarimTur': yarimTur(2) } }, async (p) => {
  await p.tap(s('oyna'));
  await hazir(p);
  await p.touchscreen.tap(200, 300);
  await p.waitForTimeout(400);
  await gitGel(p);
  dogrula((await ses(p)) === 'running', 'dönünce ses açık');
});
await dene('Tur sonunda geri tuşu', { kayit: { 'minigolf.yarimTur': yarimTur(18) } }, async (p) => {
  await p.tap(s('oyna'));
  await p.waitForSelector(s('tur-sonu-pul'));
  await p.goBack();
  await p.waitForSelector(s('ana'), { timeout: 3000 }).catch(() => {});
  dogrula(await p.isVisible(s('ana')), 'ana ekrana dönüyor (biten tur yeniden açılamıyor)');
  dogrula((await oku(p, 'minigolf.yarimTur')) === null, 'yarım tur kaydı yok');
  dogrula((await oku(p, 'minigolf.turPullari')) === '["stadyum-1"]', 'bir bitiş bir pul verdi');
});
await dene('Nişan alırken geri tuşu', { kayit: { 'minigolf.yarimTur': yarimTur(2) } }, async (p, c) => {
  await p.tap(s('oyna'));
  await hazir(p);
  await p.waitForTimeout(800);
  const [x, y] = (await durum(p)).topEkran;
  const cdp = await c.newCDPSession(p);
  const parmak = (type, n) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: n });
  await parmak('touchStart', [{ x, y }]);
  await parmak('touchMove', [{ x, y: y + 40 }]);
  await p.evaluate(() => window.history.back());
  await p.waitForTimeout(500);
  await parmak('touchMove', [{ x, y: y + 80 }]);
  await parmak('touchEnd', []);
  await p.waitForTimeout(300);
  const d = await durum(p);
  dogrula(d.duraklat === 'ana', 'duraklat açıldı');
  dogrula(d.vuruslar[2] === 0 && d.top.duruyor, 'parmak kalkınca topa vurulmuyor, vuruş sayılmıyor');
});
await dene('Eski kayıt: top bugünkü pistin dışında', { kayit: { 'minigolf.yarimTur': yarimTur(4, { top: [10.45, 0.021335, -30.4] }) } }, async (p) => {
  await p.tap(s('oyna'));
  await hazir(p);
  await p.waitForTimeout(400);
  const d = await durum(p);
  dogrula(d.no === 5 && Math.hypot(d.top.x - 16.5, d.top.z + 29) < 0.01, 'delik baştan açılıyor');
  await cek(p, 'eski-kayit');
});
await dene('Eski kayıt: top pistin içinde', { kayit: { 'minigolf.yarimTur': yarimTur(4, { top: [13, 0.021335, -29] }) } }, async (p) => {
  await p.tap(s('oyna'));
  await hazir(p);
  const d = await durum(p);
  dogrula(Math.hypot(d.top.x - 13, d.top.z + 29) < 0.01, 'kaldığı yerden sürüyor');
});
await dene('Bozuk kayıtlar', { kayit: { 'minigolf.yarimTur': '{bozuk', 'minigolf.turlar': '[]', 'minigolf.turPullari': '7', 'minigolf.ses': 'x', 'minigolf.dil': 'zz', 'minigolf.fenerTaslakTur': '{"sira":"a"}' } }, async (p) => {
  dogrula(await p.isVisible(s('oyna')), 'ana ekran açılıyor');
  await p.tap('[data-sekme="turlar"]');
  dogrula(await p.isVisible(s('tur-basla')), 'Turlar açılıyor');
});
await dene("Fener'in son deliği bitti, kart açıkken çıkıldı", { soru: '?bot=1&ekran=turlar', kayit: { 'minigolf.fenerTaslakTur': JSON.stringify({ sira: 18, vuruslar: TUR.map(() => 3), yildizlar: TUR.map(() => 2), delikler: TUR }) } }, async (p) => {
  dogrula(/tur sonu/.test(await p.textContent(s('fener-en-iyi'))), 'kartta "Kaldığın yer: tur sonu"');
  if (!(await p.isVisible(s('fener-basla')))) return; // kilitliyse açılmaz (turlar.ts → KILIT.fenerKilidi)
  await p.tap(s('fener-basla'));
  await p.waitForSelector(s('tur-sonu'), { timeout: 20000 }).catch(() => {});
  dogrula(await p.isVisible(s('tur-sonu')), 'tur sonu geliyor');
  dogrula((await oku(p, 'minigolf.turPullari')) === '["fener-1"]', 'turun pulu geliyor');
});
// Fener'in üç küçük kusuru (24 Aralık 2026). Kart kilitliyse (turlar.ts → KILIT.fenerKilidi) bu denemeler açılmaz, atlanır.
const FENER_KAYIT = 'minigolf.fenerTaslakTur';
const fenerKaydi = (sira, yarim) => ({ [FENER_KAYIT]: JSON.stringify({ sira, vuruslar: TUR.map((_, i) => (i < sira ? 3 : 0)), yildizlar: TUR.map((_, i) => (i < sira ? 2 : 0)), delikler: TUR, yarim }) });
const fenerAc = async (p) => {
  await p.waitForSelector(s('fener-en-iyi'));
  if (!(await p.isVisible(s('fener-basla')))) return false;
  await p.tap(s('fener-basla'));
  return true;
};
const fenerHazir = async (p) => {
  await p.waitForFunction(() => window.__fenerOyun);
  await p.waitForSelector(s('fener-yukleniyor'), { state: 'detached' });
  await p.waitForTimeout(300);
};
const fenerOyun = (p) => p.evaluate(() => window.__fenerOyun());
for (const [dil, yazi] of [['tr', 'Fener burnu yükleniyor'], ['en', 'Loading Fener Point']])
  await dene(`Fener açılırken yükleniyor yazısı (${dil})`, { soru: '?bot=1&ekran=turlar', kayit: { 'minigolf.dil': dil } }, async (p) => {
    // Yavaş internet: fenerin modeli bekletilir, gerisi iner.
    let birak;
    const bekle = new Promise((r) => (birak = r));
    await p.route('**/deniz-feneri*.glb', async (r) => (await bekle, r.continue()));
    if (!(await fenerAc(p))) return;
    await p.waitForSelector(s('fener-delik'));
    await p.waitForTimeout(2500);
    await cek(p, `fener-yukleniyor-${dil}`);
    dogrula((await p.innerText('body')).includes(yazi), `sahne gelmeden "${yazi}" yazıyor`);
    const renkler = await p.evaluate(() => {
      const e = document.querySelector('[data-deneme="fener-yukleniyor"]');
      return e && [getComputedStyle(e).color, getComputedStyle(e).backgroundColor];
    });
    dogrula(renkler?.[0] === 'rgb(14, 28, 79)' && renkler[1] !== renkler[0], 'yazı okunuyor (lacivert, krem üstünde)');
    birak();
    await p.waitForFunction((y) => !document.body.innerText.includes(y), yazi, { timeout: 30000 });
    await p.waitForTimeout(500);
    await cek(p, `fener-yuklendi-${dil}`);
    dogrula(await p.isVisible(s('fener-delik')), 'sahne gelince yazı kalkıyor');
  });
await dene('Fener 15: kolun göbeğine sıçrayan top', { soru: '?bot=1&ekran=turlar', kayit: fenerKaydi(14, { vurus: 1, top: [-0.204, 0.021335, 0.659] }) }, async (p) => {
  if (!(await fenerAc(p))) return;
  await fenerHazir(p);
  const once = await fenerOyun(p);
  // Deliğin ağzına sert vuruş: top zıplar, lambanın altındaki göbeğin üstünde durur (deneme kancasıyla, kolun saati 6. saniyede).
  await p.evaluate(() => (window.__fenerSaat(6), window.__fenerVur(91, 0.85), window.__fenerIleri(25)));
  await cek(p, 'fener-15-gobek');
  await p.waitForFunction((v) => window.__fenerOyun().vurus === v + 2 && window.__fenerOyun().duruyor, once.vurus, { timeout: 15000 }).catch(() => {});
  const son = await fenerOyun(p);
  await cek(p, 'fener-15-gobek-sonra');
  dogrula(once.yer[1] < 0.05 && Math.hypot(son.yer[0] - once.yer[0], son.yer[2] - once.yer[2]) < 0.001, 'top göbekte kalmıyor, son vuruşun yerine dönüyor');
  dogrula(son.vurus === once.vurus + 2, 'dışarı sayılıyor (vuruş ve +1)');
});
const fenerYenile = async (p) => (await p.reload(), await fenerAc(p), await fenerHazir(p), fenerOyun(p));
await dene('Fener: sayfa yenilenince ceza silinmiyor', { soru: '?bot=1&ekran=turlar', kayit: fenerKaydi(5) }, async (p) => {
  if (!(await fenerAc(p))) return;
  await fenerHazir(p);
  await p.evaluate(() => window.__fenerVur(180, 1)); // 6: denize doğru
  await p.waitForFunction(() => /penalty|ceza/.test(document.querySelector('.fo-ust').textContent), null, { timeout: 30000 });
  await cek(p, 'fener-ceza');
  const bekleyen = await fenerYenile(p);
  await cek(p, 'fener-ceza-yenilenince');
  dogrula(bekleyen.vurus === 2, `ceza yazısı ekrandayken yenileyince 2 vuruş (${bekleyen.vurus})`);
  await p.evaluate(() => window.__fenerVur(-90, 0.4));
  await p.evaluate(() => window.__fenerIleri(20)); // yavaş tarayıcıda beklememek için
  await p.waitForTimeout(500);
  const once = await fenerOyun(p);
  const sonra = await fenerYenile(p);
  dogrula(sonra.vurus === once.vurus && Math.hypot(...sonra.yer.map((n, i) => n - once.yer[i])) < 0.001, `top durunca yenileyince aynı vuruş, aynı yer (${once.vurus} → ${sonra.vurus})`);
  await p.tap(s('ana-ekran'));
  await p.tap('[data-sekme="turlar"]');
  await fenerAc(p);
  await fenerHazir(p);
  dogrula((await fenerOyun(p)).vurus === once.vurus, 'ana ekrana çıkıp dönünce de aynı');
  await p.tap(s('yeniden'));
  await p.waitForTimeout(400);
  dogrula((await fenerOyun(p)).vurus === 0, '"Yeniden" deliği baştan açıyor');
});
await dene('Fener: ilk delikte yenileme', { soru: '?bot=1&ekran=turlar' }, async (p) => {
  if (!(await fenerAc(p))) return;
  await fenerHazir(p);
  await p.evaluate(() => window.__fenerVur(-90, 0.3));
  await p.waitForTimeout(300);
  const son = await fenerYenile(p); // top yoldayken
  dogrula(son.vurus === 1 && son.duruyor, 'yoldaki vuruş sayılı, top vuruşun yerinde');
});
await dene('Fener: eski ve bozuk yarım delik kaydı', { soru: '?bot=1&ekran=turlar', kayit: fenerKaydi(6, { vurus: 2, top: [500, 0, 500] }) }, async (p) => {
  if (!(await fenerAc(p))) return;
  await fenerHazir(p);
  const d = await fenerOyun(p);
  dogrula(d.vurus === 2 && Math.hypot(d.yer[0], d.yer[2]) < 100, 'pist dışındaki yer yerine deliğin başı, vuruş sayılı');
  await p.evaluate((a) => {
    const k = JSON.parse(localStorage.getItem(a));
    k.yarim = 'x';
    localStorage.setItem(a, JSON.stringify(k));
  }, FENER_KAYIT);
  dogrula((await fenerYenile(p)).vurus === 0, 'bozuk ya da eski kayıtta delik baştan açılıyor');
});
// Telefon yavaşken (25 Aralık 2026; Android simülatöründe görüldü): parmak hızla çekilip kalkınca sayfa son hareketi ayrı haber vermeyebilir;
// güç parmağın kalktığı yerden hesaplanmalı. Burada son hareket bilerek gönderilmez.
for (const tur of ['stadyum', 'fener'])
  await dene(`Yavaş telefonda vuruş (${tur})`, { soru: `?bot=1${tur === 'fener' ? '&ekran=turlar' : ''}` }, async (p, c) => {
    if (tur === 'fener') {
      if (!(await fenerAc(p))) return;
      await fenerHazir(p);
    } else {
      await p.tap(s('oyna'));
      await hazir(p);
      await p.waitForTimeout(800);
    }
    const [x, y] = tur === 'fener' ? (await fenerOyun(p)).ekran : (await durum(p)).topEkran;
    const vurus = async () => (tur === 'fener' ? (await fenerOyun(p)).vurus : (await durum(p)).vuruslar[0]);
    await p.evaluate(([x, y]) => {
      const alan = document.elementFromPoint(x, y);
      const olay = (tip, yy) => alan.dispatchEvent(new PointerEvent(tip, { pointerId: 1, pointerType: 'touch', isPrimary: true, bubbles: true, cancelable: true, clientX: x, clientY: yy }));
      const asil = Element.prototype.setPointerCapture; // uydurma parmak yakalanamaz
      Element.prototype.setPointerCapture = () => {};
      olay('pointerdown', y);
      olay('pointermove', y + 5);
      olay('pointerup', y + 70);
      Element.prototype.setPointerCapture = asil;
    }, [x, y]);
    dogrula(await vurus().then(async (v) => v === 1 || (await p.waitForTimeout(1500), (await vurus()) === 1)), 'hızlı çekip bırakınca topa vuruluyor');
  });
// Fener'de vuruş sınırı ve "Baştan başla" (25 Aralık 2026). Sınırın değeri src/oyun/ayarlar.ts → KURAL.vurusSiniri.
const SINIR = Number(readFileSync(new URL('../src/oyun/ayarlar.ts', import.meta.url), 'utf8').match(/^\s*vurusSiniri: (\d+)/m)[1]);
const kisaBekle = (p, secici, ms = 8000) => p.waitForSelector(secici, { timeout: ms }).then(() => true, () => false);
await dene('Fener sınır: sınıra gelen vuruş delikte değilse delik biter', { soru: '?bot=1&ekran=turlar', kayit: fenerKaydi(0, { vurus: SINIR - 1, top: [500, 0, 500] }) }, async (p) => {
  if (!(await fenerAc(p))) return;
  await fenerHazir(p);
  dogrula((await fenerOyun(p)).vurus === SINIR - 1 && !(await p.isVisible(s('delik-sonu'))), `${SINIR - 1} vuruşta delik sürüyor`);
  await p.evaluate(() => (window.__fenerVur(-90, 0.2), window.__fenerIleri(20)));
  const bitti = await kisaBekle(p, s('vurus-siniri'), 30000);
  await cek(p, 'fener-sinir');
  dogrula(bitti, `${SINIR}. vuruştan sonra delik bitiyor, kartta sınır notu var`);
  if (!bitti) return console.log(`        (vuruş ${(await fenerOyun(p)).vurus}, kart yok)`);
  dogrula((await p.textContent('.oy-kart-sayi')) === String(SINIR), `skor ${SINIR}`);
  await denemeYazisiYok(p, 'Fener delik sonu');
  dogrula((await p.getAttribute(s('yildiz'), 'data-adet')) === '1', 'yıldız Stadyum kuralıyla 1');
  await p.reload();
  dogrula(/2$/.test(await p.textContent(s('fener-en-iyi'))), 'kart açıkken yenileyince sıradaki delikten sürüyor');
  const k = JSON.parse(await oku(p, FENER_KAYIT));
  dogrula(k.vuruslar[0] === SINIR && k.yildizlar[0] === 1 && k.sinirda?.[0] === true, 'kayıtta vuruş, yıldız ve sınır işareti');
});
await dene('Fener sınır: ceza sınırı aşınca', { soru: '?bot=1&ekran=turlar', kayit: fenerKaydi(5, { vurus: SINIR - 1, top: [500, 0, 500] }) }, async (p) => {
  if (!(await fenerAc(p))) return;
  await fenerHazir(p);
  await p.evaluate(() => window.__fenerVur(180, 1)); // 6: denize doğru
  dogrula((await kisaBekle(p, s('vurus-siniri'), 40000)) && (await p.textContent('.oy-kart-sayi')) === String(SINIR), `dışarı çıkan top: skor ${SINIR}, cezayla aşılmıyor`);
});
await dene('Fener sınır: sınırı geçmiş eski kayıt', { soru: '?bot=1&ekran=turlar', kayit: fenerKaydi(17, { vurus: SINIR + 4, top: [500, 0, 500] }) }, async (p) => {
  if (!(await fenerAc(p))) return;
  const bitti = await kisaBekle(p, s('vurus-siniri'), 30000);
  dogrula(bitti, 'açılınca delik sınırda bitiyor');
  if (!bitti) return;
  await p.tap(s('sonraki'));
  await p.waitForSelector(s('tur-sonu'));
  await p.waitForSelector(s('tur-sonu-pul'));
  await cek(p, 'fener-sinir-tur-sonu');
  dogrula((await p.textContent(s('toplam'))).trim() === String(17 * 3 + SINIR), 'tur sonu toplamı sınırlı skorla');
  await denemeYazisiYok(p, 'Fener tur sonu');
  dogrula((await p.locator(s('sinir-isaret')).count()) === 1 && (await p.isVisible(s('sinir-aciklama'))), 'yalnız o delikte SINIR işareti, altında açıklaması');
});
await dene('Fener baştan başla', { boy: [320, 568], soru: '?bot=1&ekran=turlar', kayit: { ...fenerKaydi(6, { vurus: 2, top: [500, 0, 500] }), 'minigolf.dil': 'en' } }, async (p) => {
  const var_ = await kisaBekle(p, s('fener-bastan'), 3000);
  dogrula(var_, 'yarım turda "Baştan başla" düğmesi var');
  if (!var_) return;
  await p.locator(s('fener-bastan')).scrollIntoViewIfNeeded();
  await cek(p, 'fener-bastan-320-en');
  dogrula(await p.evaluate(() => [...document.querySelectorAll('[data-deneme="fener-tur"] button')].every((d) => d.scrollWidth <= d.clientWidth && d.clientHeight < 60)), 'düğmelerin yazısı sığıyor');
  await p.tap(s('fener-bastan'));
  await fenerHazir(p);
  dogrula((await p.getAttribute(s('fener-delik'), 'data-no')) === '1' && (await fenerOyun(p)).vurus === 0, '1. delik, 0 vuruş');
  await p.tap(s('ana-ekran'));
  await p.tap('[data-sekme="turlar"]');
  dogrula(!(await p.isVisible(s('fener-bastan'))) && (await p.isVisible(s('fener-basla'))), 'yarım tur yokken yalnız "Başla"');
});
for (const [dil, boy] of [['tr', [390, 844]], ['en', [320, 568]]])
  await dene(`3B açılamayan telefon (${dil})`, { boy, soru: '?bot=1&ekran=turlar', kayit: { 'minigolf.dil': dil } }, async (p, c) => {
    await c.addInitScript(() => {
      const asil = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (tur, ...x) {
        return /webgl/.test(tur) ? null : asil.call(this, tur, ...x);
      };
    });
    await p.reload();
    for (const dugme of ['tur-basla', 'fener-basla']) {
      await p.tap(s(dugme));
      const dogru = await kisaBekle(p, s('cizim-acilamadi'), 15000);
      await cek(p, `cizim-acilamadi-${dil}`);
      dogrula(dogru && !/internet/i.test(await p.innerText('body')), `${dugme}: 3B yazısı geliyor, internet demiyor`);
      if (!dogru) return;
      await p.tap(s('cizim-ana'));
      dogrula(await p.isVisible(s('ana')), 'ana ekrana dönülüyor');
      await p.tap('[data-sekme="turlar"]');
    }
  });
// Ana ekranın stat vitrini kıpırdamaz; boştayken çizmemeli (25 Aralık 2026: saniyede yüzlerce çizim yapıyordu, telefonu boşuna yorar).
await dene('Vitrin boştayken çizmiyor', {}, async (p, c) => {
  await c.addInitScript(() => {
    window.cizim = 0;
    const asil = WebGL2RenderingContext.prototype.drawElements;
    WebGL2RenderingContext.prototype.drawElements = function (...x) {
      window.cizim++;
      return asil.apply(this, x);
    };
  });
  await p.reload();
  await p.waitForFunction(() => window.cizim > 0);
  await p.waitForTimeout(4000);
  const sayi = () => p.evaluate(() => window.cizim);
  const ilk = await sayi();
  await p.waitForTimeout(2000);
  dogrula((await sayi()) === ilk, 'boştayken yeni çizim yok');
  await p.evaluate(() => {
    window.kayip = document.querySelector('.mn-vitrin canvas').getContext('webgl2').getExtension('WEBGL_lose_context');
    window.kayip.loseContext();
  });
  await p.waitForTimeout(500);
  await p.evaluate(() => window.kayip.restoreContext());
  await p.waitForTimeout(2500);
  dogrula((await sayi()) > ilk, '3B belleği geri gelince yeniden çiziliyor');
});
// Sahne parça parça ısınır (src/sahne/Isinma.tsx; 25 Aralık 2026): bütün programlar tek karede derlenince yavaş telefonda ekran saniyelerce donuyordu.
for (const tur of ['stadyum', 'fener'])
  await dene(`Isınma: ilk kare ekranı dondurmuyor (${tur})`, { soru: `?bot=1${tur === 'fener' ? '&ekran=turlar' : ''}` }, async (p, c) => {
    await c.addInitScript(() => {
      const kareler = (window.programlar = []); // her karede derlenen program sayısı
      const asil = WebGL2RenderingContext.prototype.linkProgram;
      WebGL2RenderingContext.prototype.linkProgram = function (x) {
        kareler[kareler.length - 1]++;
        return asil.call(this, x);
      };
      const kare = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (is) => kare((t) => (kareler.push(0), is(t)));
    });
    await p.reload();
    await p.waitForTimeout(3000);
    await p.evaluate(() => (window.programlar.length = 0, window.programlar.push(0)));
    if (tur === 'fener') {
      if (!(await fenerAc(p))) return;
      await fenerHazir(p);
    } else {
      await p.tap(s('oyna'));
      await hazir(p);
    }
    await p.waitForTimeout(600);
    const { enCok, toplam } = await p.evaluate(() => ({ enCok: Math.max(...window.programlar), toplam: window.programlar.reduce((a, b) => a + b, 0) }));
    dogrula(toplam > 5 && enCok <= toplam / 2, `${toplam} program birden çok kareye yayılıyor (tek karede en çok ${enCok})`);
  });
// Eski tarayıcı (25 Aralık 2026): oyun yerine "Tarayıcını güncelle" sayfası çıkar. Burada tarayıcı eskiymiş gibi yapılır.
for (const [dil, yazi] of [['tr', 'Tarayıcını güncelle'], ['en', 'Update your browser']])
  await dene(`Eski tarayıcı (${dil})`, { boy: [320, 568], kayit: { 'minigolf.dil': dil } }, async (p, c) => {
    await c.addInitScript(() => (CSS.supports = () => false));
    await p.reload();
    await p.waitForURL('**/tarayici-guncelle.html', { timeout: 8000 }).catch(() => {});
    await cek(p, `eski-tarayici-${dil}`);
    dogrula((await p.innerText('body')).startsWith(yazi), `"${yazi}" sayfası geliyor, seçili dilde`);
  });
// 25 Aralık 2026: İngilizcede 1 vuruşta tekil. Kısa telefonda ışık direğinin tepesi kesilmesin; "Oyna" altındaki yazıya değmesin.
await dene('Tekil çoğul (en)', { kayit: { 'minigolf.dil': 'en', 'minigolf.yarimTur': yarimTur(2, { vuruslar: TUR.map((n) => (n === 1 ? 1 : 0)) }) } }, async (p) => {
  const devam = await p.innerText(s('oyna'));
  dogrula(/· 1 stroke$/m.test(devam), `ana ekran: "${devam.split('\n').pop()}"`);
  await p.tap(s('oyna'));
  await hazir(p);
  const ust = await p.innerText('.oy-vurus');
  dogrula(/^Strokes\s*0$/.test(ust.trim()), `üst panel, vuruş yokken: "${ust.trim().replace(/\s+/g, ' ')}"`);
  dogrula(!/[{|}]/.test(await p.innerText('body')), 'ekranda çözülmemiş {…} yok');
});
for (const boy of [[360, 640], [360, 780], [432, 768]])
  await dene(`Ana ekran kadrajı ${boy.join('x')}`, { boy }, async (p) => {
    await p.waitForSelector('.mn-vitrin canvas');
    await p.waitForTimeout(3000);
    // Vitrinin en üst satırında zeminden başka renk yok: direğin tepesi kesilmemiş.
    const dolu = await p.evaluate(() => {
      const c = document.querySelector('.mn-vitrin canvas');
      const k = Object.assign(document.createElement('canvas'), { width: c.width, height: c.height }).getContext('2d');
      k.drawImage(c, 0, 0);
      const d = k.getImageData(0, 0, c.width, c.height).data;
      const fark = (i) => Math.abs(d[i] - d[0]) + Math.abs(d[i + 1] - d[1]) + Math.abs(d[i + 2] - d[2]) > 30;
      let [ust, hepsi] = [0, 0];
      for (let i = 0; i < d.length; i += 4) if (fark(i)) (hepsi++, i < c.width * 8 && ust++);
      return { ust, hepsi };
    });
    dogrula(dolu.hepsi > 1000 && dolu.ust === 0, `stat çizili, üst kenarda kesilen yer yok (${dolu.ust} nokta)`);
  });
await dene('Hakkında: yer tutucu yok, kapalı test notu var', { soru: '?ekran=hakkinda' }, async (p) => {
  await p.tap(s('hakkinda-lisanslar'));
  dogrula(!/\[/.test(await p.innerText(s('lisanslar'))), 'Lisanslar ve emeği geçenler: köşeli yer tutucu yok');
  for (const sayfa of ['gizlilik', 'kosullar', 'kvkk']) {
    await p.tap(s(`hakkinda-${sayfa}`));
    dogrula((await p.innerText(s(`hukuk-${sayfa}`))).includes('Kapalı test sürümünde reklam yoktur'), `${sayfa}: kapalı test cümlesi`);
  }
});
await dene('Dil değişince', { soru: '?bot=1&ekran=ayarlar' }, async (p) => {
  await p.tap('[data-dil="en"]');
  await p.waitForTimeout(200);
  dogrula((await p.innerText('.mn-kurdele')) === 'Settings', 'başlık yeni dilde');
  dogrula(/Play/.test(await p.innerText(s('alt-menu'))), 'alt menü yeni dilde');
});
await dene('Menü açıkken internet gitti', {}, async (p, c) => {
  await p.waitForTimeout(1500);
  await c.setOffline(true);
  await p.tap(s('oyna'));
  await p.waitForTimeout(1500);
  dogrula(await p.isVisible(s('yuklenemedi')), 'boş ekran yerine "Oyun yüklenemedi"');
  await cek(p, 'yuklenemedi');
  if (!(await p.isVisible(s('yuklenemedi-ana')))) return;
  await p.tap(s('yuklenemedi-ana'));
  dogrula(await p.isVisible(s('ana')), 'ana ekrana dönülüyor');
  await p.tap(s('oyna'));
  await c.setOffline(false);
  await p.tap(s('yeniden-yukle'));
  await p.waitForSelector(s('ana'));
  await p.tap(s('oyna'));
  await hazir(p);
  dogrula(true, 'internet gelince oyun açılıyor');
});

// Kısa ve dar ekranlar
const kutu = (p, secici) => p.locator(secici).first().boundingBox();
for (const boy of [[360, 640], [390, 844], [412, 915]])
  for (const dil of ['tr', 'en'])
    for (const yazi of ['normal', 'buyuk']) {
      const kod = `${boy[0]}x${boy[1]}-${dil}-${yazi}`;
      const kayit = { 'minigolf.dil': dil, 'minigolf.yaziBoyu': yazi };
      await dene(`Ekran ${kod}`, { boy, soru: '?bot=1&ekran=turlar', kayit: { ...kayit, 'minigolf.turPullari': '["stadyum-1","stadyum-2"]', 'minigolf.yarimTur': yarimTur(17, { vuruslar: TUR.map((n) => (n === 18 ? 10 : 3)), sinirda: TUR.map((n) => n % 5 === 1) }) } }, async (p) => {
        const dugme = await kutu(p, s('tur-basla'));
        const altKart = await kutu(p, s('fener-tur'));
        dogrula(dugme.y + dugme.height <= altKart.y, 'Turlar: Başla düğmesi alttaki kartın altında kalmıyor');
        await cek(p, `turlar-${kod}`);
        await p.tap(s('tur-basla'));
        await p.waitForSelector(s('delik-sonu'));
        const tasan = await p.evaluate(() => {
          const y = document.querySelector('[data-deneme="delik-sonu"] .kurdele-yazi');
          return y.scrollWidth - y.clientWidth;
        });
        dogrula(tasan <= 0, 'delik sonu başlığı kesilmiyor');
        await p.tap(s('sonraki'));
        await p.waitForSelector(s('tur-sonu-pul'));
        await denemeYazisiYok(p, 'Stadyum tur sonu');
        const kart = await kutu(p, s('tur-sonu'));
        dogrula(kart.y >= 0 && kart.y + kart.height <= boy[1], 'tur sonu kartı ekrana sığıyor (gerekirse içi kayıyor)');
        const ana = await kutu(p, s('tur-sonu-ana'));
        dogrula(ana.y + ana.height <= boy[1], 'tur sonunda düğmeler görünüyor');
        const tablo = await kutu(p, '.oy-tablo');
        dogrula(tablo.x + tablo.width <= kart.x + kart.width - 8, 'tablo karttan taşmıyor');
        await cek(p, `tur-sonu-${kod}`);
      });
    }

// Menü ekranlarının başlığı en dar telefonda çerçevede kalıyor mu, oyuncuya "(DENEME)" görünüyor mu (25 Aralık 2026; DMC işareti taşıyordu).
for (const dil of ['tr', 'en'])
  for (const yazi of ['normal', 'buyuk'])
    await dene(`Başlık 320 ${dil} ${yazi}`, { boy: [320, 568], kayit: { 'minigolf.dil': dil, 'minigolf.yaziBoyu': yazi } }, async (p) => {
      await denemeYazisiYok(p, 'ana');
      for (const ekran of ['delikler', 'turlar', 'pullar', 'ayarlar', 'hakkinda']) {
        await p.goto(`${ADRES}?bot=1&ekran=${ekran}`);
        await p.waitForSelector('.mn-kurdele');
        const tasan = await p.evaluate(() => {
          const c = document.querySelector('.mn-cerceve').getBoundingClientRect();
          const l = [...document.querySelector('.mn-kurdele').parentElement.children].map((e) => e.getBoundingClientRect());
          const y = document.querySelector('.mn-kurdele .kurdele-yazi');
          return l.some((k) => k.left < c.left + 6 || k.right > c.right - 6) || y.scrollWidth > y.clientWidth;
        });
        await cek(p, `baslik-320-${dil}-${yazi}-${ekran}`);
        dogrula(!tasan, `${ekran}: başlık çerçevede, yazısı kesilmiyor`);
        await denemeYazisiYok(p, ekran);
      }
    });

// Oyunun üst paneli ve alt düğmeleri (24 Aralık 2026: İngilizcede "0.9 m to the hole" panelden taşıyordu). Yazının kendisi ölçülür, kutusu değil.
// Oyunda gerçek kayıtla açılır (9 vuruş); sonra 18 deliğin adı, 10 vuruş ve 10.5 m aynı kutulara yazılıp yeniden ölçülür.
const SOZLUK = Object.fromEntries(['tr', 'en'].map((d) => [d, JSON.parse(readFileSync(new URL(`../src/metinler/${d}.json`, import.meta.url), 'utf8'))]));
const EN_KUCUK_YAZI = 11;
function panelTasmalari({ yerler, uzak, enKucuk }) {
  const $ = (q) => document.querySelector(q);
  const yaziKutulari = (kok) => {
    const l = [];
    const w = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      if (!w.currentNode.data.trim()) continue;
      const r = document.createRange();
      r.selectNodeContents(w.currentNode);
      l.push({ yazi: w.currentNode.data, k: r.getBoundingClientRect(), satir: r.getClientRects().length, ust: w.currentNode.parentElement });
    }
    return l;
  };
  const sorun = new Set();
  const icinde = (yazilar, kutu, pay, ne) => {
    for (const { yazi, k } of yazilar)
      if (k.left < kutu.left + pay - 0.5 || k.right > kutu.right - pay + 0.5 || k.top < kutu.top - 0.5 || k.bottom > kutu.bottom + 0.5) sorun.add(`${ne}: "${yazi}" ${Math.round(Math.max(k.right - kutu.right + pay, kutu.left + pay - k.left))} px taşıyor`);
  };
  const kunye = $('.oy-kunye');
  const panel = (hal) => {
    const kutu = kunye.getBoundingClientRect();
    const yazilar = yaziKutulari(kunye);
    icinde(yazilar, kutu, 8, `üst panel (${hal})`);
    if (kutu.right > $('.oy-plan').getBoundingClientRect().left - 4) sorun.add(`üst panel küçük plana değiyor (${hal})`);
    for (const { yazi, satir, ust } of yazilar) {
      if (satir > 1) sorun.add(`üst panel (${hal}): "${yazi}" bölünüyor`);
      if (parseFloat(getComputedStyle(ust).fontSize) < enKucuk) sorun.add(`üst panel: "${yazi}" ${enKucuk} pikselden küçük`);
      if (getComputedStyle(ust).textOverflow === 'ellipsis') sorun.add(`üst panel: "${yazi}" kesilebilir`);
    }
  };
  panel('oyundaki hâli');
  for (const d of document.querySelectorAll('.oy-arac button, .oy-alt-satir button')) if (d.textContent.trim()) icinde(yaziKutulari(d), d.getBoundingClientRect(), 4, 'düğme');
  const alt = $('.oy-alt').getBoundingClientRect();
  for (const q of ['.oy-arac', '.oy-alt-satir']) {
    const satir = [...$(q).children].map((e) => e.getBoundingClientRect());
    if (satir.some((k) => k.left < alt.left - 0.5 || k.right > alt.right + 0.5)) sorun.add(`${q} ekrandan taşıyor`);
    if (satir.some((k, i) => i > 0 && k.left < satir[i - 1].right - 0.5)) sorun.add(`${q} içindekiler üst üste`);
    for (const e of $(q).children) if (e.scrollWidth > e.clientWidth + 1) sorun.add(`${q}: "${e.textContent}" kutusundan taşıyor`);
  }
  // En uzun hâller
  const ilkBoy = kunye.offsetHeight;
  $('[data-deneme="delik-no"]').textContent = $('[data-deneme="delik-no"]').textContent.replace(/\d+/, '18');
  $('[data-deneme="sira"]').textContent = '18 / 18';
  $('[data-deneme="vurus"]').textContent = '10';
  const u = $('[data-deneme="uzaklik"]');
  u.textContent = uzak;
  for (const y of yerler) {
    $('.oy-yer').firstChild.data = y;
    panel(`10 vuruş, ${uzak}, ${y}`);
  }
  if (kunye.offsetHeight !== ilkBoy) sorun.add('üst panelin boyu yazı uzayınca değişiyor (oyunda zıplar)');
  return [...sorun];
}
for (const boy of [[320, 568], [360, 640], [390, 844], [412, 915], [430, 932]])
  for (const dil of ['tr', 'en'])
    await dene(`Panel ${boy[0]} ${dil}`, { boy, kayit: { 'minigolf.dil': dil, 'minigolf.yarimTur': yarimTur(14, { vuruslar: TUR.map((n) => (n <= 14 ? 3 : n === 15 ? 9 : 0)) }) } }, async (p) => {
      await p.tap(s('oyna'));
      await hazir(p);
      await p.waitForTimeout(500);
      await cek(p, `panel-${boy[0]}-${dil}`);
      const sorun = await p.evaluate(panelTasmalari, { yerler: TUR.map((n) => SOZLUK[dil][`maket.yer.${n}`]), uzak: SOZLUK[dil]['oyna.uzaklik'].replace('{0}', dil === 'tr' ? '10,5 m' : '10.5 m'), enKucuk: EN_KUCUK_YAZI });
      await cek(p, `panel-${boy[0]}-${dil}-uzun`);
      dogrula(sorun.length === 0, `Panel ${boy[0]} ${dil}: yazılar sığıyor${sorun.length ? ` · ${sorun.length} sorun\n      ${sorun.slice(0, 12).join('\n      ')}` : ''}`);
    });

await b.close();
console.log(hatalar.length ? `\nHATA: ${hatalar.length}\n- ${[...new Set(hatalar)].join('\n- ')}` : '\nHepsi tamam.');
process.exit(hatalar.length ? 1 : 0);
