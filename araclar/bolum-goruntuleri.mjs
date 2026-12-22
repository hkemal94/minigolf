// BÖLÜMLER · KKM'nin okuduğu delik listesi ve her deliğin oyundan başlangıç görüntüsü (9 Aralık 2026; Kemal: KKM → Minigolf →
// Bölümler, her delik bir kart: kroki, oyundan görüntü, yer adı, par, zorluk).
//
// Tek komut:  npm run bolum-goruntuleri            (bütün delikler)
//             npm run bolum-goruntuleri -- fener:18 stadyum:3   (yalnız bu deliklerin görüntüsü; liste yine baştan yazılır)
//             npm run bolum-goruntuleri -- --yalniz-veri        (görüntü çekmez, yalnız docs/bolumler.json'u yeniler)
//
// Ne yapar:
// 1. Oyunun deneme sunucusunu (vite) kendisi açar; iş bitince kapatır.
// 2. Delik bilgisini oyunun kendi kodundan okur (par, zorluk, oynanabilir mi) ve yer adını src/metinler/tr.json'dan alır;
//    docs/bolumler.json'u baştan yazar. Biçim KKM'yle sabit; değiştirilmez.
// 3. Telefon boyutunda (390 × 844) her deliği oyunun deneme kancalarıyla açar ve başlangıç görüntüsünü alır:
//    Stadyum ?oyna=1&bot=1&delik=N, Fener ?fenerOnizleme=1&oyna=N&bot=1&temiz, Zeytinyağı fabrikası (TASLAK tur, 1, 3, 6 ve 10)
//    ?tur=zeytinyagi&delik=N&bot=1&temiz, The Imperial Kemsköy (TASLAK, 1–3, 13–15 ve 17) ?imperialOnizleme=1&delik=N&bot=1&temiz. Görüntü her zaman aynı yola yazılır
//    (docs/bolumler/<tur>-<NN>.jpg); yol değişmediği için KKM'deki kart kendiliğinden yenilenir. JPEG, en çok ~120 KB.
//
// Oyunun içine müdahale etmez. Playwright depoya bağımlılık olarak eklenmedi (öbür deneme botları gibi): yerelde ya da
// genel kurulumda (npm root -g) bulunur.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const VERI = join(KOK, 'docs/bolumler.json');
const KLASOR = 'docs/bolumler';
const EN_COK_BAYT = 120 * 1024;
const BEKLEME_MS = 2500; // delik hazır olduktan sonra ışık, gölge ve modellerin oturması için

const require = createRequire(import.meta.url);
function playwrightBul() {
  try {
    return require('playwright');
  } catch {
    const genel = execSync('npm root -g').toString().trim();
    return require(join(genel, 'playwright'));
  }
}

const argumanlar = process.argv.slice(2);
const yalnizVeri = argumanlar.includes('--yalniz-veri');
const secilen = argumanlar.filter((a) => a.includes(':')); // ör. fener:18
const secildiMi = (tur, no) => secilen.length === 0 || secilen.includes(`${tur}:${no}`);

const bugun = () => {
  const d = new Date();
  const iki = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;
};
const iki = (n) => String(n).padStart(2, '0');

// ---------- Sunucu ----------
const sunucu = await createServer({ root: KOK, logLevel: 'error', server: { host: '127.0.0.1', port: 5391, strictPort: false, fs: { strict: false } } });
await sunucu.listen();
const adres = sunucu.resolvedUrls.local[0];
let tarayici = null;
try {
  // ---------- Delik bilgisi: oyunun kendi kodundan ----------
  const tr = JSON.parse(readFileSync(join(KOK, 'src/metinler/tr.json'), 'utf8'));
  const { TURLAR } = await sunucu.ssrLoadModule('/src/oyun/turlar.ts');
  const { parDegeri } = await sunucu.ssrLoadModule('/src/oyun/puan.ts');
  const { ORNEK_DELIKLER } = await sunucu.ssrLoadModule('/src/maket/ornekDelikler.ts');
  const { OYNANABILIR } = await sunucu.ssrLoadModule('/src/oyun/dunya.ts');
  const { FENER_DELIKLERI } = await sunucu.ssrLoadModule('/src/fener/delikler.ts');
  const { TASLAK_DELIKLER } = await sunucu.ssrLoadModule('/src/fener/deliklerTaslak.ts');
  const { ZEYTIN_DELIGI } = await sunucu.ssrLoadModule('/src/zeytinyagi/delik.ts');
  const { ZEYTIN_3, ZEYTIN_6, ZEYTIN_10 } = await sunucu.ssrLoadModule('/src/zeytinyagi/yeniDelik.ts');
  const { IMPERIAL_17 } = await sunucu.ssrLoadModule('/src/imperial/delik.ts');
  const turAdi = (kimlik) => {
    const t = TURLAR.find((x) => x.kimlik === kimlik);
    return t?.ad ? tr[t.ad] : t?.yer ? tr[t.yer] : '';
  };
  const turHazir = (kimlik) => TURLAR.find((x) => x.kimlik === kimlik)?.hazir === true;
  // Biçimde zorluk üç değer alır (kolay | orta | zor); Fener'in finalindeki "en zor" burada "zor" yazılır.
  const zorlukDegeri = (z) => (z === 'enZor' ? 'zor' : String(z).replace('maket.zorluk.', ''));
  const kroki = (yol) => (existsSync(join(KOK, yol)) ? yol : '');

  const eski = existsSync(VERI) ? JSON.parse(readFileSync(VERI, 'utf8')) : { turlar: [] };
  const eskiTarih = (tur, no) => eski.turlar?.find((t) => t.id === tur)?.delikler?.find((d) => d.no === no)?.goruntuTarihi ?? '';

  const stadyum = ORNEK_DELIKLER.map((d) => d.no)
    .sort((a, b) => a - b)
    .map((no) => ({
      no,
      yer: tr[`maket.yer.${no}`] ?? '',
      par: parDegeri(no),
      zorluk: zorlukDegeri(ORNEK_DELIKLER.find((o) => o.no === no).zorluk),
      durum: turHazir('stadyum') && OYNANABILIR.includes(no) ? 'oyunda' : 'taslak',
      // Par kuralı Kemal'in onayıyla kesin (src/oyun/puan.ts, 1 Aralık 2026).
      deneme: false,
      kroki: kroki(`docs/plan/ornek-delik-${no}.png`),
      oyunda: `${KLASOR}/stadyum-${iki(no)}.jpg`,
      goruntuTarihi: eskiTarih('stadyum', no),
    }));
  // Oynanabilir taslağı olan delikte par ve zorluk taslaktan (oyunda geçen değer), yoksa turun kaba planından.
  const taslak = (no) => TASLAK_DELIKLER.find((t) => t.no === no);
  const fener = FENER_DELIKLERI.map((d) => ({
    no: d.no,
    yer: tr[`fener.yer.${d.no}`] ?? '',
    par: taslak(d.no)?.par ?? d.par,
    zorluk: zorlukDegeri(taslak(d.no)?.zorluk ?? d.zorluk),
    // Fener turu henüz açılmadı (turlar.ts → hazir: false): delikleri oynanabilir taslak.
    durum: turHazir('fener') ? 'oyunda' : 'taslak',
    // Fener'in ölçü, par ve zorluğu DENEME (src/fener/deliklerTaslak.ts).
    deneme: true,
    kroki: kroki(`docs/galeri/fener-plan/delik-${iki(d.no)}.svg`),
    oyunda: taslak(d.no) ? `${KLASOR}/fener-${iki(d.no)}.jpg` : '',
    goruntuTarihi: eskiTarih('fener', d.no),
  }));
  // Zeytinyağı fabrikası: TASLAK tur, yalnız ?tur=zeytinyagi ile açılır (ana ekranda kartı yok; src/oyun/turlar.ts'te değil).
  // Deneme delikleri 1, 3, 6 ve 10; ölçü, par, zorluk DENEME (src/zeytinyagi/plan.ts, planYeni.ts). Tur ve delik adı yok.
  const zeytinyagi = [
    { d: ZEYTIN_DELIGI, yer: 'zeytinyagi.delik' },
    { d: ZEYTIN_3, yer: 'zeytinyagi.yer3' },
    { d: ZEYTIN_6, yer: 'zeytinyagi.yer6' },
    { d: ZEYTIN_10, yer: 'zeytinyagi.yer10' },
  ].map(({ d, yer }) => ({
    no: d.no,
    yer: tr[yer] ?? '',
    par: d.par,
    zorluk: zorlukDegeri(d.zorluk),
    durum: 'taslak',
    deneme: true,
    kroki: kroki(`docs/galeri/zeytinyagi/delik-${iki(d.no)}.svg`),
    oyunda: `${KLASOR}/zeytinyagi-${iki(d.no)}.jpg`,
    goruntuTarihi: eskiTarih('zeytinyagi', d.no),
  }));
  // The Imperial Kemsköy: TASLAK tur, yalnız ?imperialOnizleme=1 ile açılır (oyuncuya kapalı). Deneme delikleri 1, 2, 3, 13, 14, 15 ve 17 (Kemal, 22 Aralık 2026);
  // ölçü, par, zorluk DENEME (src/imperial/plan.ts). Tur ve delik adı yok.
  const { IMPERIAL_1, IMPERIAL_2, IMPERIAL_3 } = await sunucu.ssrLoadModule('/src/imperial/disDelik.ts');
  const { IMPERIAL_13, IMPERIAL_15 } = await sunucu.ssrLoadModule('/src/imperial/icDelik.ts');
  const { IMPERIAL_14 } = await sunucu.ssrLoadModule('/src/imperial/delik14.ts');
  const imperial = [
    { d: IMPERIAL_1, yer: 'imperial.yer1' },
    { d: IMPERIAL_2, yer: 'imperial.yer2' },
    { d: IMPERIAL_3, yer: 'imperial.yer3' },
    { d: IMPERIAL_13, yer: 'imperial.yer13' },
    { d: IMPERIAL_14, yer: 'imperial.yer14' },
    { d: IMPERIAL_15, yer: 'imperial.yer15' },
    { d: IMPERIAL_17, yer: 'imperial.yer' },
  ].map(({ d, yer }) => ({
    no: d.no,
    yer: tr[yer] ?? '',
    par: d.par,
    zorluk: zorlukDegeri(d.zorluk),
    durum: 'taslak',
    deneme: true,
    kroki: kroki(`docs/galeri/imperial/delik-${iki(d.no)}.svg`),
    oyunda: `${KLASOR}/imperial-${iki(d.no)}.jpg`,
    goruntuTarihi: eskiTarih('imperial', d.no),
  }));
  const veri = {
    surum: 1,
    guncellendi: bugun(),
    turlar: [
      { id: 'stadyum', ad: turAdi('stadyum'), delikler: stadyum },
      { id: 'fener', ad: turAdi('fener'), delikler: fener },
      { id: 'zeytinyagi', ad: `${tr['zeytinyagi.yer']} (taslak)`, delikler: zeytinyagi },
      { id: 'imperial', ad: `${tr['imperial.tur']} (taslak)`, delikler: imperial },
    ],
  };
  const veriYaz = () => writeFileSync(VERI, JSON.stringify(veri, null, 2) + '\n');
  veriYaz();
  console.log(`docs/bolumler.json yazıldı: ${stadyum.length} + ${fener.length} + ${zeytinyagi.length} + ${imperial.length} delik`);

  if (!yalnizVeri) {
    // ---------- Görüntüler ----------
    mkdirSync(join(KOK, KLASOR), { recursive: true });
    const { chromium } = playwrightBul();
    tarayici = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    const baglam = await tarayici.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });

    const kaydet = async (sayfa, yol) => {
      let kalite = 75;
      let veriler = await sayfa.screenshot({ type: 'jpeg', quality: kalite });
      while (veriler.length > EN_COK_BAYT && kalite > 40) {
        kalite -= 7;
        veriler = await sayfa.screenshot({ type: 'jpeg', quality: kalite });
      }
      writeFileSync(join(KOK, yol), veriler);
      return { kb: Math.round(veriler.length / 1024), kalite };
    };

    const isler = [
      ...stadyum.filter((d) => d.durum === 'oyunda').map((d) => ({ tur: 'stadyum', d, url: `${adres}?oyna=1&bot=1&delik=${d.no}` })),
      ...fener.filter((d) => d.oyunda).map((d) => ({ tur: 'fener', d, url: `${adres}?fenerOnizleme=1&oyna=${d.no}&bot=1&temiz&olc` })),
      ...zeytinyagi.map((d) => ({ tur: 'zeytinyagi', d, url: `${adres}?tur=zeytinyagi&delik=${d.no}&bot=1&temiz` })),
      ...imperial.map((d) => ({ tur: 'imperial', d, url: `${adres}?imperialOnizleme=1&delik=${d.no}&bot=1&temiz` })),
    ].filter((i) => secildiMi(i.tur, i.d.no));

    const hatalar = [];
    for (const { tur, d, url } of isler) {
      const sayfa = await baglam.newPage();
      const sayfaHatasi = [];
      sayfa.on('pageerror', (e) => sayfaHatasi.push(e.message));
      try {
        await sayfa.goto(url);
        if (tur === 'stadyum') {
          await sayfa.waitForFunction((no) => window.__minigolf && window.__minigolf.durum().hazir && window.__minigolf.durum().no === no, d.no, { timeout: 180000 });
        } else {
          // Fener ve Zeytinyağı fabrikası aynı oynanış sahnesini kullanır (src/fener/Oyna.tsx): kanca ve bekleme aynı.
          await sayfa.waitForFunction(() => typeof window.__fenerOyun === 'function', null, { timeout: 180000 });
          // Fener'de top ve kamera sahnenin geri kalanından (arazi, pistler, duvarlar, fener; dokular ve model) önce hazır
          // olur: kanca gelince sahne daha yükleniyor olabilir. Yükleme bitmeden çekilen görüntü boş lacivert arka plan
          // çıkıyordu (fener 1, 7, 12, 14; 11 Aralık 2026). Bu yüzden dokular ve model inene dek (ağ durulana dek) beklenir.
          // Renge bakarak denetim konmadı: Fener 7 gibi kıyı deliklerinde deniz de lacivert.
          await sayfa.waitForLoadState('networkidle', { timeout: 180000 });
          // 14 Aralık 2026: ağ durulduktan sonra da sahne (arazi, pistlerin birleşik çizimi, fener) bir süre kurulabiliyor; Fener'de
          // sahnenin gerçekten çizildiğini çizim sayacından bekle (&olc; FenerOnizleme.tsx → Olcum). Zeytinyağı'nda sayaç yok.
          if (tur === 'fener') await sayfa.waitForFunction(() => window.__bilgi && window.__bilgi.cizim > 15, null, { timeout: 180000, polling: 200 });
          // 18 ve 15: hareketli parçalar başlangıç anında dursun (görüntü her seferinde aynı olsun).
          await sayfa.evaluate(() => window.__fenerSaat?.(0));
        }
        await sayfa.waitForTimeout(BEKLEME_MS);
        if (sayfaHatasi.length) throw new Error(sayfaHatasi[0]);
        const { kb, kalite } = await kaydet(sayfa, d.oyunda);
        d.goruntuTarihi = bugun();
        veriYaz();
        console.log(`  ${d.oyunda} · ${kb} KB · kalite ${kalite}`);
      } catch (e) {
        hatalar.push(`${tur}:${d.no} · ${e.message.split('\n')[0]}`);
        console.log(`  HATA ${tur}:${d.no} · ${e.message.split('\n')[0]}`);
      }
      await sayfa.close();
    }
    if (hatalar.length) {
      console.log(`${hatalar.length} delikte görüntü alınamadı:\n${hatalar.join('\n')}`);
      process.exitCode = 1;
    } else console.log(`${isler.length} görüntü alındı.`);
  }
} finally {
  if (tarayici) await tarayici.close();
  await sunucu.close();
}
