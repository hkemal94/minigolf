// PİST VERİSİ · bütün deliklerin düz veri dosyası (Kemal, 22 Aralık 2026: motor değişse de her şey net olarak hazır olsun).
//
//   npm run pist-verisi             → docs/pist-verisi/<tur>.json (elle düzenlenmez; açıklaması docs/pist-verisi/README.md)
//   npm run pist-verisi -- --dogrula  → yazmaz; dosyadan kurulan pistte aynı vuruşlar oyundakiyle aynı yere mi gidiyor, bakar
//
// Kaynak oyunun kendi kodu: deliğin planı ve fizik kutuları. Ekrana, kameraya, Three.js'e ait bir şey yazılmaz.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const KLASOR = join(KOK, 'docs/pist-verisi');
const dogrula = process.argv.includes('--dogrula');
const y5 = (v) => { const s = Math.round(v * 1e5) / 1e5; return s === 0 ? 0 : s; };
const nokta = (p) => p.map(y5);
const derece = (k) => y5((Math.atan2(k.sin, k.cos) * 180) / Math.PI);

const sunucu = await createServer({ root: KOK, logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] } });
const al = (yol) => sunucu.ssrLoadModule(yol);
try {
  const { oyunDeligi, OYNANABILIR } = await al('/src/oyun/dunya.ts');
  const { parDegeri } = await al('/src/oyun/puan.ts');
  const { TASLAK_DELIKLER } = await al('/src/fener/deliklerTaslak.ts');
  const { kenarZincirleri } = await al('/src/fener/yumusakKose.ts');
  const { FIZIK } = await al('/src/oyun/ayarlar.ts');
  const { KENAR_OLCUSU } = await al('/src/sahne/yumusak.ts');
  const F = await al('/src/oyun/fizik.ts');
  const { vurusHizi } = await al('/src/oyun/tahmin.ts');
  const Z = await al('/src/zeytinyagi/plan.ts');
  const ZY = await al('/src/zeytinyagi/planYeni.ts');
  const ZF = { 1: (await al('/src/zeytinyagi/delik.ts')).ZEYTIN_DELIGI, ...Object.fromEntries(Object.entries(await al('/src/zeytinyagi/yeniDelik.ts')).filter(([a]) => /^ZEYTIN_\d/.test(a)).map(([a, d]) => [a.slice(7), d])) };
  const I = { 17: await al('/src/imperial/plan.ts'), 14: await al('/src/imperial/plan14.ts'), 13: await al('/src/imperial/plan13.ts'), 15: await al('/src/imperial/plan15.ts'), dis: await al('/src/imperial/planDis.ts') };
  const IF = Object.fromEntries((await Promise.all(['delik', 'delik14', 'icDelik', 'disDelik'].map((d) => al(`/src/imperial/${d}.ts`)))).flatMap((m) => Object.entries(m).filter(([a]) => /^IMPERIAL_\d+$/.test(a)).map(([a, d]) => [a.slice(9), d])));
  const boyI = I[17].PIST.kenarYukseklik;

  const kapat = (n) => (Math.hypot(n[0][0] - n[n.length - 1][0], n[0][1] - n[n.length - 1][1]) < 1e-6 ? n : [...n, n[0]]);
  const duz = (n, y, boy) => ({ n, y: n.map(() => y), boy });
  const imperialKenar = (no) => {
    if (no === 17) return [duz(I[17].KENAR, 0, boyI)];
    if (no === 14) return [duz(I[14].KENAR14, 0, boyI)];
    if (no === 13) return [duz(I[13].KENAR13, 0, boyI)];
    if (no === 15) return [I[15].KENAR15, ...I[15].ARALIKLAR].map((n) => duz(n, 0, boyI));
    return I.dis.DIS_PLANLAR[no].kenar.map((n) => duz(n, 0, boyI));
  };
  // Tur → delikler: fizik, kenar çizgileri, par, zorluk, turdaki yeri.
  const TURLAR = {
    stadyum: OYNANABILIR.map((no) => {
      const d = oyunDeligi(no);
      return { no, dunya: d.dunya, baslangic: d.baslangic, par: parDegeri(no), zorluk: d.veri.zorluk.split('.').pop(), yer: { konum: [0, 0, 0], aci: 0 }, kenar: d.bordurler.map((b) => duz(b.noktalar, b.y, KENAR_OLCUSU.boy)) };
    }),
    fener: TASLAK_DELIKLER.map((d) => ({ no: d.no, dunya: d.dunya, baslangic: d.baslangic, par: d.par, zorluk: d.zorluk, yer: { konum: d.konum, aci: d.aci }, kenar: kenarZincirleri(d.parcalar).map((z) => ({ n: z.n, y: z.y, boy: KENAR_OLCUSU.boy })) })),
    zeytinyagi: Object.entries(ZF).map(([no, d]) => ({ no: +no, dunya: d.dunya, baslangic: d.baslangic, par: d.par, zorluk: d.zorluk, yer: { konum: d.konum, aci: d.aci }, kenar: [duz(kapat(+no === 1 ? Z.DIS_CIZGI : ZY.YENI_PLANLAR[no].pist), 0, KENAR_OLCUSU.boy)] })),
    imperial: Object.entries(IF).map(([no, d]) => ({ no: +no, dunya: d.dunya, baslangic: d.baslangic, par: d.par, zorluk: d.zorluk, yer: { konum: d.konum, aci: d.aci }, kenar: imperialKenar(+no) })),
  };
  const DURUM = { stadyum: 'oyunda', fener: 'taslak', zeytinyagi: 'taslak', imperial: 'taslak' };

  const kutuVerisi = (k) => ({
    bicim: k.silindir ? 'silindir' : 'kutu',
    merkez: nokta([k.cx, k.cz]),
    ...(k.silindir ? { yaricap: y5(k.hx) } : { en: y5(k.hx * 2), boy: y5(k.hz * 2), aci: derece(k) }),
    altY: y5(k.y0),
    ustY: y5(k.y1),
    ...(k.egim !== undefined && { egim: y5(k.egim) }),
    sekme: y5(k.sekme),
    surtunme: y5(k.surtunme),
    ...(k.zemin && { zemin: k.zemin }),
    ...(k.delikli && { delikli: true }),
    ...(k.asmaHizi !== undefined && { asmaHizi: k.asmaHizi, asmaY: y5(k.asmaY) }),
  });

  const delikVerisi = (d) => {
    // Kenarın parçaları fizikte ayrı kutular; dosyada tek çizgi. Kutu, çizginin bir parçasının ortasındaysa kenardır.
    const orta = d.kenar.flatMap(({ n }) => n.slice(1).map((b, i) => [(n[i][0] + b[0]) / 2, (n[i][1] + b[1]) / 2]));
    const hareketli = new Set(d.dunya.hareketli?.kutular ?? []);
    const kenarMi = (k) => !k.silindir && !k.zemin && Math.abs(k.hz - KENAR_OLCUSU.en / 2) < 1e-6 && orta.some((o) => Math.hypot(o[0] - k.cx, o[1] - k.cz) < 1e-4);
    const kutular = d.dunya.kutular.filter((k) => !hareketli.has(k));
    const kenarKutu = kutular.filter(kenarMi);
    if (kenarKutu.length !== orta.length) throw new Error(`delik ${d.no}: ${orta.length} kenar parçası çizildi, fizikte ${kenarKutu.length}`);
    const c = d.dunya.delik;
    const h = d.dunya.hareketli;
    const ornek = [];
    if (h) {
      for (let t = 0; t <= 20 + 1e-9; t += 0.25) {
        h.kur(t);
        ornek.push({ t, kutular: h.kutular.map((k) => ({ merkez: nokta([k.cx, k.cz]), aci: derece(k) })) });
      }
      h.kur(0);
    }
    return {
      no: d.no,
      par: d.par,
      zorluk: d.zorluk,
      yer: { konum: nokta(d.yer.konum), aci: y5((d.yer.aci * 180) / Math.PI) },
      baslangic: nokta(d.baslangic),
      delik: { merkez: nokta([c.x, c.y, c.z]), yaricap: y5(c.yaricap), derinlik: y5(c.derinlik) },
      kenarlar: d.kenar.map(({ n, y, boy }) => ({
        kapali: n.length > 3 && Math.hypot(n[0][0] - n[n.length - 1][0], n[0][1] - n[n.length - 1][1]) < 1e-6,
        en: KENAR_OLCUSU.en,
        boy: y5(boy),
        noktalar: n.map((p, i) => nokta([p[0], y[i], p[1]])),
      })),
      kenarFizigi: { sekme: y5(kenarKutu[0]?.sekme ?? FIZIK.bordurSekme), surtunme: y5(kenarKutu[0]?.surtunme ?? FIZIK.duvarSurtunme) },
      zeminler: kutular.filter((k) => k.zemin).map(kutuVerisi),
      engeller: kutular.filter((k) => !k.zemin && !kenarMi(k)).map(kutuVerisi),
      ...(h && { hareketli: { kutular: h.kutular.map(kutuVerisi), ornek } }),
    };
  };

  const satirla = (o) => JSON.stringify(o, null, 1).replace(/\[\s+(-?[\d.e-]+(?:,\s+-?[\d.e-]+)*)\s+\]/g, (m, s) => `[${s.replace(/\s+/g, ' ')}]`);
  if (!dogrula) mkdirSync(KLASOR, { recursive: true });
  for (const [tur, delikler] of Object.entries(TURLAR)) {
    const dosya = join(KLASOR, `${tur}.json`);
    if (!dogrula) {
      const veri = {
        surum: 1,
        tur,
        durum: DURUM[tur],
        aciklama: 'Elle düzenlenmez: npm run pist-verisi. Birim metre, açı derece; x sağa, y yukarı, z geriye. Ayrıntı README.md.',
        top: { yaricap: y5(delikler[0].dunya.topYaricap) },
        fizik: { yercekimi: FIZIK.yercekimi, adim: y5(FIZIK.adim) },
        delikler: delikler.map(delikVerisi).sort((a, b) => a.no - b.no),
      };
      writeFileSync(dosya, satirla(veri) + '\n');
      console.log(`${tur}: ${veri.delikler.length} delik, ${veri.delikler.reduce((t, d) => t + d.kenarlar.length, 0)} kenar çizgisi, ${veri.delikler.reduce((t, d) => t + d.engeller.length, 0)} engel`);
      continue;
    }
    // Doğrulama: pist yalnız dosyadan kurulur; aynı vuruş iki pistte de 5 cm içinde aynı yerde mi durur (ya da aynı sonucu mu verir).
    const veri = JSON.parse(readFileSync(dosya, 'utf8'));
    for (const v of veri.delikler) {
      const d = delikler.find((x) => x.no === v.no);
      const kur = (k) => {
        const a = (k.aci ?? 0) * (Math.PI / 180);
        const [hx, hz] = k.bicim === 'silindir' ? [k.yaricap, k.yaricap] : [k.en / 2, k.boy / 2];
        return { cx: k.merkez[0], cz: k.merkez[1], hx, hz, cos: Math.cos(a), sin: Math.sin(a), y0: k.altY, y1: k.ustY, sekme: k.sekme, surtunme: k.surtunme, kap: k.bicim === 'silindir' ? hx * Math.SQRT2 : Math.hypot(hx, hz), ...(k.bicim === 'silindir' && { silindir: true }), ...(k.egim !== undefined && { egim: k.egim }), ...(k.zemin && { zemin: k.zemin }), ...(k.delikli && { delikli: true }), ...(k.asmaHizi !== undefined && { asmaHizi: k.asmaHizi, asmaY: k.asmaY }) };
      };
      const kenar = v.kenarlar.flatMap((k) => k.noktalar.slice(1).map((b, i) => { const a = k.noktalar[i]; return F.duvar([a[0], a[2]], [b[0], b[2]], Math.min(a[1], b[1]), Math.max(a[1], b[1]) + k.boy, k.en, v.kenarFizigi.sekme, v.kenarFizigi.surtunme); }));
      const yeni = { ...d.dunya, hareketli: undefined, delik: { x: v.delik.merkez[0], y: v.delik.merkez[1], z: v.delik.merkez[2], yaricap: v.delik.yaricap, derinlik: v.delik.derinlik }, kutular: [...v.zeminler.map(kur), ...v.engeller.map(kur), ...kenar, ...(v.hareketli?.kutular ?? []).map(kur)] };
      d.dunya.hareketli?.kur(0);
      const eski = { ...d.dunya, hareketli: undefined };
      // Kontrol: oyunun kendi kutuları, yalnız sırası değişik. Çok seken vuruş en küçük farkta başka yere gider; dosyanın oranı kontrolünkine yakınsa
      // eksik bilgi yok demektir.
      const kontrol = { ...eski, kutular: [...eski.kutular].reverse().sort((a, b) => Number(!!b.zemin) - Number(!!a.zemin)) };
      const ayniMi = (p, q) => (p.delikte && q.delikte) || (p.disarida && q.disarida) || (p.disarida === q.disarida && Math.hypot(p.x - q.x, p.z - q.z) < 0.05);
      let ayni = 0;
      let kontrolAyni = 0;
      let n = 0;
      for (let a = 0; a < 360; a += 10) for (const g of [0.3, 0.5, 0.8]) {
        const [p, q, s] = [eski, yeni, kontrol].map((w) => { const t = F.yeniTop(...v.baslangic); F.vur(t, Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180), vurusHizi(g)); F.durana(t, w, 25); return t; });
        n++;
        if (ayniMi(p, q)) ayni++;
        if (ayniMi(p, s)) kontrolAyni++;
      }
      console.log(`${tur} ${v.no}: ${ayni} / ${n} vuruş aynı (kontrol ${kontrolAyni})`);
    }
  }
} finally {
  await sunucu.close();
}
