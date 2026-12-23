// ANA EKRAN VE OYNANABİLİR DELİKLER · deneme botu (29 Kasım 2026; 10 ve 11 eklenince on iki, adım 4 ve 5 ile 18 delik). Oyunu telefon boyutunda (390 × 844), dokunmatik olarak açar:
// ana ekrandan delik listesine gider, tek delik oynar, ana ekrana döner; sonra "Oyna" ile turu baştan sona (oynanabilir bütün delikler)
// gerçek parmak hareketleriyle oynar ve tur sonu listesine bakar. Vuruşu oyunun kendi fizik koduyla arayarak bulur
// (scripts/oyna-bot.mjs gibi); oyunun içine müdahale etmez, yalnız ?bot=1 ile açılan okuma kancasını okur.
//
// Kullanım (Playwright ayrıca kurulu olmalı; depoya bağımlılık olarak eklenmedi):
//   npm run dev -- --port 5311          (ayrı pencerede)
//   node scripts/derle-fizik.mjs /tmp/minigolf-fizik.mjs
//   node scripts/delik-bot.mjs http://localhost:5311/ /tmp/minigolf-fizik.mjs <görüntü klasörü>
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [adres = 'http://localhost:5311/', fizikYolu = '/tmp/minigolf-fizik.mjs', klasor = '/tmp/minigolf-delik-bot'] = process.argv.slice(2);
const F = await import(pathToFileURL(fizikYolu).href);
mkdirSync(klasor, { recursive: true });
const yaz = (...a) => console.log(...a);
const hatalar = [];
const dogrula = (kosul, ne) => {
  yaz(`${kosul ? '  TAMAM' : '  HATA '} · ${ne}`);
  if (!kosul) hatalar.push(ne);
};

// ---------- Vuruş arama: oyunun fizik koduyla ----------
function dene(delik, bas, aci, guc) {
  const t = F.yeniTop(bas.x, bas.y, bas.z);
  F.vur(t, Math.cos(aci), Math.sin(aci), F.vurusHizi(guc));
  F.durana(t, delik.dunya, 40);
  return t;
}
// Önerilen yol boyunca deliğe kalan yol. 14'te yol çizilmedi: bölmelerin açık yanlarından zikzak (tasarım belgesi 4.8).
const YOLLAR = { 14: [[0.6, 0.75], [1.5, 2.2], [3.1, 0.5], [4.7, 2.2], [5.6, 0.75]] };
function yolKalan(delik, x, z) {
  const c = delik.dunya.delik;
  const yol = YOLLAR[delik.no] ?? delik.veri.yollar?.[0] ?? [[delik.baslangic[0], delik.baslangic[2]], [c.x, c.z]];
  const ns = [...yol.slice(0, -1), [c.x, c.z]];
  let enIyi = Infinity;
  for (let i = 0; i < ns.length - 1; i++) {
    const [ax, az] = ns[i];
    const [bx, bz] = ns[i + 1];
    const dx = bx - ax;
    const dz = bz - az;
    const L = Math.hypot(dx, dz);
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (L * L)));
    let sonra = L * (1 - t);
    for (let j = i + 1; j < ns.length - 1; j++) sonra += Math.hypot(ns[j + 1][0] - ns[j][0], ns[j + 1][1] - ns[j][1]);
    enIyi = Math.min(enIyi, sonra + 1.5 * Math.hypot(x - (ax + dx * t), z - (az + dz * t)));
  }
  return enIyi;
}
function kalan(delik, t) {
  const c = delik.dunya.delik;
  if (t.delikte) return -1000;
  if (t.disarida) return 5000;
  if (delik.no === 7) {
    const sira = [5, 4, 3].find((s) => Math.abs(t.y - delik.dunya.topYaricap - F.siraY(s)) < 0.02);
    if (sira === undefined) return 4000;
    if (sira === 3) return Math.hypot(t.x - c.x, t.z - c.z);
    const [b0, b1] = F.koltukX(F.BOS_KOLTUK[sira]);
    return (sira - 3) * 100 + Math.abs(t.x - ((b0 + b1) / 2 + 0.6));
  }
  return Math.min(yolKalan(delik, t.x, t.z), 3 * Math.hypot(t.x - c.x, t.z - c.z));
}
// Oyunda en kısa çekmenin altı vuruş sayılmaz (VURUS.enAzCekme); bot ondan kısa çekmez (29 Kasım: 18'de delik ağzına yakın top).
const EN_AZ_GUC = F.VURUS.enAzCekme / F.VURUS.enCokCekme + 0.01;
function ara(delik, bas) {
  const adaylar = [];
  for (let derece = 0; derece < 360; derece += 2) {
    for (let guc = EN_AZ_GUC; guc <= 1.0001; guc += 0.04) {
      const aci = (derece * Math.PI) / 180;
      adaylar.push({ aci, guc, puan: kalan(delik, dene(delik, bas, aci, guc)) + guc * 0.01 });
    }
  }
  adaylar.sort((a, b) => a.puan - b.puan);
  // En iyilerin çevresinde ince arama; küçük sapmalarda da iyi kalanı seç (parmak kusursuz değildir).
  let enIyi = null;
  for (const a of adaylar.slice(0, 8)) {
    for (let da = -1.5; da <= 1.5; da += 0.5) {
      for (let dg = -0.03; dg <= 0.0301; dg += 0.01) {
        const aci = a.aci + (da * Math.PI) / 180;
        const guc = Math.min(1, Math.max(EN_AZ_GUC, a.guc + dg));
        let enKotu = -Infinity;
        for (const [sa, sg] of [[0, 0], [0.3, 0], [-0.3, 0], [0, 0.012], [0, -0.012]]) {
          enKotu = Math.max(enKotu, kalan(delik, dene(delik, bas, aci + (sa * Math.PI) / 180, guc * (1 + sg))));
        }
        enKotu += guc * 0.01;
        if (!enIyi || enKotu < enIyi.puan) enIyi = { aci, guc, puan: enKotu };
      }
    }
  }
  return { ...enIyi, beklenen: dene(delik, bas, enIyi.aci, enIyi.guc) };
}

// ---------- Tarayıcı: telefon boyutu, dokunmatik ----------
const tarayici = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const baglam = await tarayici.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const sayfa = await baglam.newPage();
sayfa.on('pageerror', (e) => hatalar.push(`sayfa hatası: ${String(e).slice(0, 200)}`));
sayfa.on('console', (m) => m.type() === 'error' && hatalar.push(`konsol: ${m.text().slice(0, 200)}`));
const cdp = await baglam.newCDPSession(sayfa);
const dokun = (tur, noktalar) => cdp.send('Input.dispatchTouchEvent', { type: tur, touchPoints: noktalar.map((n, i) => ({ x: n[0], y: n[1], id: n[2] ?? i })) });
const bekle = (ms) => sayfa.waitForTimeout(ms);
const durum = () => sayfa.evaluate(() => window.__minigolf.durum());
const ekran = (x, y, z) => sayfa.evaluate(([a, b, c]) => window.__minigolf.ekran(a, b, c), [x, y, z]);
const goruntu = (ad) => sayfa.screenshot({ path: `${klasor}/${ad}.png` });
const metin = async (secici) => ((await sayfa.textContent(secici)) ?? '').trim();

async function hazirOl() {
  await sayfa.waitForFunction(() => window.__minigolf && window.__minigolf.durum().hazir, null, { timeout: 120000 });
  await bekle(1500);
}
async function topDursun(sinir = 120000) {
  const bas = Date.now();
  for (;;) {
    const d = await durum();
    if (d.top.duruyor || d.asama !== 'oyun') return d;
    if (Date.now() - bas > sinir) throw new Error('top durmadı');
    await bekle(150);
  }
}
async function cekBirak(aci, guc) {
  const d = await durum();
  const [tx, ty] = d.topEkran;
  const [gx, gy] = await ekran(d.top.x - Math.cos(aci), d.top.y, d.top.z - Math.sin(aci));
  const [ox, oy] = await ekran(d.top.x, d.top.y, d.top.z);
  const boy = Math.hypot(gx - ox, gy - oy);
  const L = F.VURUS.enCokCekme * guc; // güç = çekme boyu / en çok çekme (Oyun.tsx)
  const sx = tx + ((gx - ox) / boy) * L;
  const sy = ty + ((gy - oy) / boy) * L;
  await dokun('touchStart', [[tx, ty]]);
  for (let i = 1; i <= 8; i++) {
    await dokun('touchMove', [[tx + ((sx - tx) * i) / 8, ty + ((sy - ty) * i) / 8]]);
    await bekle(30);
  }
  for (let i = 0; i < 60; i++) {
    const once = await durum();
    if (Math.abs(once.nisan.guc - Math.min(1, guc)) < 0.02 && i >= 4) break;
    await bekle(100);
  }
  await dokun('touchEnd', []);
}

// Bir deliği deliğe düşene kadar oynar; vuruş sayısını verir.
async function deligiOyna(no) {
  const delik = F.oyunDeligi(no);
  let enCokSapma = 0;
  let sekme = 0;
  const izler = [];
  for (let v = 1; v <= 14; v++) {
    const d = await durum();
    if (d.asama !== 'oyun') break;
    const plan = ara(delik, d.top);
    await cekBirak(plan.aci, plan.guc);
    await bekle(400);
    const son = await topDursun();
    const sapma = son.top.delikte && plan.beklenen.delikte ? 0 : Math.hypot(son.top.x - plan.beklenen.x, son.top.z - plan.beklenen.z);
    enCokSapma = Math.max(enCokSapma, sapma);
    sekme += son.top.carpma;
    izler.push(`${((plan.aci * 180) / Math.PI).toFixed(1)}° %${Math.round(plan.guc * 100)}${son.top.delikte ? ' DELİK' : ''}`);
    yaz(`  vuruş ${v}: yön ${((plan.aci * 180) / Math.PI).toFixed(1)}°, güç %${Math.round(plan.guc * 100)} → (${son.top.x.toFixed(2)}, ${son.top.y.toFixed(2)}, ${son.top.z.toFixed(2)}), çarpma ${son.top.carpma}, sapma ${(sapma * 100).toFixed(1)} cm${son.top.delikte ? ' · DELİKTE' : ''}${son.top.disarida ? ' · DIŞARI' : ''}`);
    if (son.top.delikte || son.asama !== 'oyun') break;
    await bekle(300);
  }
  await sayfa.waitForFunction(() => window.__minigolf.durum().asama === 'delikSonu', null, { timeout: 30000 }).catch(() => {});
  const d = await durum();
  const vurus = d.vuruslar[d.sira];
  dogrula(d.asama === 'delikSonu' && d.top.delikte, `delik ${no}: top deliğe düştü (${vurus} vuruş, par ${F.parDegeri(no)})`);
  dogrula(enCokSapma < 0.05, `delik ${no}: oyundaki sonuç hesapla aynı (en çok sapma ${(enCokSapma * 100).toFixed(1)} cm)`);
  dogrula((await metin('[data-deneme="delik-par"]')).includes(String(F.parDegeri(no))), `delik ${no}: delik sonunda par ${F.parDegeri(no)} yazıyor`);
  return { vurus, sekme, izler };
}

// ---------- 1) Ana ekran ----------
await sayfa.goto(`${adres}?bot=1`);
await sayfa.waitForSelector('[data-deneme="ana"]');
await bekle(9000); // 3B vitrin yüklensin
yaz('Ana ekran');
dogrula(await sayfa.isVisible('[data-deneme="oyna"]'), '"Oyna" düğmesi ekranda');
dogrula(await sayfa.isVisible('[data-deneme="delik-sec"]'), '"Delik seç" düğmesi ekranda');
dogrula((await metin('[data-deneme="oynanabilir"]')).includes(`${F.OYNANABILIR.length} / 18`), `turda kaç delik oynandığı yazıyor ("${await metin('[data-deneme="oynanabilir"]')}")`);
dogrula((await sayfa.locator('[data-deneme="alt-menu"] [data-sekme]').count()) === 4, 'alt menü: Oyna, Turlar, Pullar, Ayarlar');
await goruntu('menu-1-ana-ekran');
for (const s of ['turlar', 'pullar', 'ayarlar']) {
  await sayfa.tap(`[data-deneme="alt-menu"] [data-sekme="${s}"]`);
  await sayfa.waitForSelector(`[data-deneme="${s}"]`);
  await bekle(s === 'pullar' ? 500 : 7000);
  dogrula(await sayfa.isVisible(`[data-deneme="${s}"]`), `alt menüden ${s} açıldı`);
  await goruntu(`menu-${s === 'turlar' ? 3 : s === 'pullar' ? 4 : 5}-${s}`);
}
// Ayarlar ana ekrandan da değişir ve oyunla aynı yere yazılır.
await sayfa.locator('[data-deneme="ayarlar"] label.oy-ayar-satir').first().tap();
await bekle(200);
dogrula((await sayfa.evaluate(() => window.localStorage.getItem('minigolf.kolayMod'))) === '1', 'Ayarlar: kolay mod açıldı ve hatırlandı');
await sayfa.locator('[data-deneme="ayarlar"] label.oy-ayar-satir').first().tap();
await bekle(200);
dogrula((await sayfa.evaluate(() => window.localStorage.getItem('minigolf.kolayMod'))) === '0', 'Ayarlar: kolay mod kapandı');
await sayfa.tap('[data-deneme="alt-menu"] [data-sekme="oyna"]');
await sayfa.waitForSelector('[data-deneme="ana"]');

// ---------- 2) Delik listesi ve tek delik ----------
yaz('Delik listesi');
await sayfa.tap('[data-deneme="delik-sec"]');
await sayfa.waitForSelector('[data-deneme="delikler"]');
const satirlar = await sayfa.$$eval('[data-deneme="delik-satir"]', (l) => l.map((s) => [Number(s.getAttribute('data-no')), s.getAttribute('data-oynanir')]));
dogrula(satirlar.length === 18, `listede 18 delik (${satirlar.length})`);
const oynanir = satirlar.filter(([, o]) => o === '1').map(([n]) => n);
dogrula(JSON.stringify(oynanir) === JSON.stringify(F.OYNANABILIR), `oynanabilir delikler: ${oynanir.join(', ')}`);
await goruntu('menu-2-delik-listesi');
await sayfa.tap('[data-deneme="delik-satir"][data-no="5"]');
await hazirOl();
{
  const d = await durum();
  dogrula(d.no === 5 && d.mod === 'tek' && d.liste.length === 1, 'listeden 5. delik tek başına açıldı');
  dogrula((await metin('[data-deneme="sira"]')) === 'Tek delik', '"Tek delik" yazıyor');
}
const tek = await deligiOyna(5);
dogrula(await sayfa.isVisible('[data-deneme="delik-listesi"]'), 'tek delikte delik sonunda "Delik listesi" düğmesi');
await goruntu('oyna-tek-delik-sonu');
await sayfa.tap('[data-deneme="delik-listesi"]');
await sayfa.waitForSelector('[data-deneme="delikler"]');
dogrula(true, '"Delik listesi" listeye döndü');
await sayfa.tap('[data-deneme="geri"]');
await sayfa.waitForSelector('[data-deneme="ana"]');
dogrula(true, 'listeden geri: ana ekran');

// ---------- 3) Oyna: tur baştan, delik sırasıyla ----------
yaz('Tur');
await sayfa.tap('[data-deneme="oyna"]');
await hazirOl();
const sonuc = {};
for (let i = 0; i < F.OYNANABILIR.length; i++) {
  const no = F.OYNANABILIR[i];
  const d = await durum();
  yaz(`Delik ${no}`);
  dogrula(d.no === no && d.mod === 'tur', `turun ${i + 1}. deliği ${no}`);
  dogrula((await metin('[data-deneme="sira"]')) === `${i + 1} / ${F.OYNANABILIR.length}`, `üstte "${i + 1} / ${F.OYNANABILIR.length}"`);
  await goruntu(`oyna-tur-delik-${no}`);
  sonuc[no] = await deligiOyna(no);
  if (i === 0) await goruntu('oyna-tur-delik-sonu');
  await sayfa.tap('[data-deneme="sonraki"]');
  if (i + 1 < F.OYNANABILIR.length) await hazirOl();
  else await bekle(1000);
}
yaz('Tur sonu');
{
  const d = await durum();
  dogrula(d.asama === 'turSonu', 'son delikten sonra tur sonu listesi');
  dogrula((await sayfa.locator('[data-deneme="liste-satir"]').count()) === F.OYNANABILIR.length, `listede ${F.OYNANABILIR.length} delik`);
  dogrula((await metin('[data-deneme="tur-notu"]')).includes(`${F.OYNANABILIR.length} / 18`), `tur sonunda "${await metin('[data-deneme="tur-notu"]')}"`);
  const toplam = Number(await metin('[data-deneme="toplam"]'));
  dogrula(toplam === d.vuruslar.reduce((a, b) => a + b, 0), `toplam vuruş ${toplam}`);
  await goruntu('oyna-tur-sonu');
  await sayfa.tap('[data-deneme="tur-sonu-ana"]');
  await sayfa.waitForSelector('[data-deneme="ana"]');
  dogrula(true, 'tur sonundan ana ekrana dönüldü');
}
// Oyunun içinden ana ekrana dönüş: duraklat → Turdan çık → Evet (Kemal, 9 Aralık 2026: ayrı duraklat ekranı).
await sayfa.tap('[data-deneme="oyna"]');
await hazirOl();
await sayfa.tap('[data-deneme="duraklat-ac"]');
await sayfa.waitForSelector('[data-deneme="duraklat"]');
await sayfa.tap('[data-deneme="duraklat-cik"]');
await sayfa.tap('[data-deneme="cik-evet"]');
await sayfa.waitForSelector('[data-deneme="ana"]');
dogrula(true, 'duraklat ekranından (onaylı çıkış) ana ekrana dönüldü');

yaz('');
yaz(`Tek delik (5): ${tek.vurus} vuruş`);
yaz(`Tur: ${F.OYNANABILIR.map((n) => `${n} → ${sonuc[n].vurus} (par ${F.parDegeri(n)})`).join(' · ')}`);
yaz(hatalar.length ? `HATA: ${hatalar.length}\n- ${hatalar.join('\n- ')}` : 'Hepsi tamam.');
await tarayici.close();
process.exit(hatalar.length ? 1 : 0);
