// ZEYTİNYAĞI FABRİKASI · TASLAK · 3, 6 ve 10. deliğin krokileri (22 Aralık 2026). Oyunun kendi planından çizilir (src/zeytinyagi/planYeni.ts;
// 3'ün avlusu plan.ts). Kural (Kemal, 9 Aralık 2026): krokiden oyuna birebir.
//
//   node scripts/zeytinyagi-yeni-kroki.mjs        → docs/galeri/zeytinyagi/delik-03.svg, delik-06.svg, delik-10.svg
//
// Kuşbakışı; yukarı = pistin yönü. Ölçü, par, zorluk DENEME. Ad yok.
import { createServer } from 'vite';
import { KOK, cizim } from './imperial-kroki-cizim.mjs';

const sunucu = await createServer({ root: KOK, logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] } });
try {
  const P1 = await sunucu.ssrLoadModule('/src/zeytinyagi/plan.ts');
  const P = await sunucu.ssrLoadModule('/src/zeytinyagi/planYeni.ts');
  const { PIST, AVLU, ARA_DUVAR, BINA, SUSLER } = P1;
  const R = P.RENK_YENI;
  const ENGEL = 'stroke="#0E1C4F" stroke-width="1.4"';
  const BILGI = {
    3: {
      baslik: 'Avlu, eski ezme taşının çevresi', O: 58, sinir: [-2.4, 5.0, -11.4, -0.4], olcek: 'pist eni 0,9 m · yaklaşık 10,5 m yol (DENEME)',
      lejant: [['cim', 'Çim (pist)'], ['tas', 'Taş (pist, hızlı)'], ['kenar', 'Kenar'], ['degirmen', 'Eski ezme taşı (duruyor)'], ['avlu', 'Avlu döşemesi (oynanmaz)'], ['siva', 'Sıvalı duvar'], ['cati', 'Fabrika binası, kiremit çatı'], ['dograma', 'Kapı'], ['kup', 'Toprak küp'], ['blok', 'Taş yalak'], ['sandik', 'Zeytin kasası'], ['teneke', 'Yağ tenekesi'], ['zeytin', 'Zeytin ağacı']],
      notlar: ['Pist duran taşın çevresini döner;', 'topu yaylı dış kenar çevirir.', 'Taş ve avlu 1. delikteki yerinde.', '18. delikte aynı taş dönecek.'],
    },
    6: {
      baslik: 'Zeytinlik, ağaç sıralarının arası', O: 56, sinir: [-3.7, 5.4, -10.9, 1.5], olcek: 'pist eni 1,5 m · yaklaşık 9,8 m yol (DENEME)',
      lejant: [['pistToprak', 'Toprak (pist, yavaş)'], ['kenar', 'Kenar'], ['govde', 'Zeytin gövdesi (engel)'], ['zeytin', 'Ağacın tacı (yukarıda)'], ['toprak', 'Kuru toprak (oynanmaz)'], ['ortu', 'Hasat örtüsü'], ['sandik', 'Zeytin kasası']],
      notlar: ['Gövdeler sırayla solda ve sağda;', 'dipleri pistte, taçları pistin', 'yanında, yukarıda.', '', 'Zeytinlik künyede (Çiftlik);', 'ağaçların yeri, örtü, kasa öneri.'],
    },
    10: {
      baslik: 'Fabrikanın önü, hasat alanı', O: 46, sinir: [-5.4, 6.2, -14.9, 2.2], olcek: 'pist eni 2 m · yaklaşık 8 m yol (DENEME)',
      lejant: [['tas', 'Taş (pist, hızlı)'], ['kenar', 'Kenar'], ['sandik', 'Zeytin kasası (pistte engel)'], ['avlu', 'Taş döşeme (oynanmaz)'], ['toprak', 'Kuru toprak (oynanmaz)'], ['beton', 'Yükleme yeri'], ['cati', 'Fabrika binası, kiremit çatı'], ['dograma', 'Sürgülü kapı'], ['depo', 'Yağ deposu'], ['kamyonet', 'Kamyonet (duruyor)'], ['zeytin', 'Zeytin ağacı']],
      notlar: ['İki kasa sırası iki dar geçit bırakır:', 'önce sağda, sonra solda. Top yan', 'kenardan sektirilir.', '', 'Hasat kooperatifin önünde: künye.', 'Yükleme yeri, depo, kamyonet:', 'Kemal, yalnız oyunda. Biçimleri', 'ajansın 3B modelinden; kasa', 'dizilişi öneri.'],
    },
  };
  for (const no of [3, 6, 10]) {
    const d = P.YENI_PLANLAR[no];
    const b = BILGI[no];
    const a = cizim({
      no, dis: true, plan: 'planYeni', baslik: b.baslik, alt: 'yukarı = pistin yönü', par: d.par, O: b.O, sinir: b.sinir, renk: R, yolRenk: '#0E1C4F', olcek: b.olcek, lejant: b.lejant, notlar: b.notlar,
      tur: { turAdi: 'Zeytinyağı fabrikası', klasor: 'zeytinyagi', betik: 'zeytinyagi-yeni-kroki', yolZemini: P.zeminRengi(d.bolgeler[0].tur) },
    });
    const don = (x, z, aci, ic) => {
      a.s.push(`    <g transform="rotate(${-aci} ${a.px(x)} ${a.py(z)})">`);
      ic();
      a.s.push('    </g>');
    };
    const kasa = (k, cizgi = a.cizgi) =>
      don(k.x, k.z, k.aci ?? 0, () => {
        a.kutu(k.x - P.KASA.en / 2, k.x + P.KASA.en / 2, k.z - P.KASA.derin / 2, k.z + P.KASA.derin / 2, R.sandik, cizgi);
        a.kutu(k.x - P.KASA.en / 2 + 0.05, k.x + P.KASA.en / 2 - 0.05, k.z - P.KASA.derin / 2 + 0.05, k.z + P.KASA.derin / 2 - 0.05, R.zeytinTanesi);
      });
    const agac = (x, z, r = 0.95, ek = 'opacity="0.9"') => a.daire(x, z, r, R.zeytin, ek);

    // Çevre.
    if (no === 3) {
      const t = AVLU.kalinlik;
      a.kutu(-20, 20, -40, 20, R.toprak);
      a.kutu(AVLU.x0, AVLU.x1, AVLU.z0, AVLU.z1, R.avlu);
      a.kutu(AVLU.x0 - t - 0.25, AVLU.x1 + t + 0.25, AVLU.z0 - BINA.derinlik, AVLU.z0 + BINA.sacak, R.cati, a.cizgi);
      a.kutu(BINA.kapi.x0, BINA.kapi.x1, AVLU.z0 + BINA.sacak - 0.04, AVLU.z0 + BINA.sacak + 0.05, R.dograma);
      a.kutu(AVLU.x0 - t, AVLU.x0, AVLU.z0 + BINA.sacak, -4, R.siva, a.cizgi);
      a.kutu(AVLU.x0 - t, AVLU.x0, -4, AVLU.z1, R.siva, `${a.cizgi} stroke-dasharray="4 3"`);
      a.kutu(ARA_DUVAR.x0, ARA_DUVAR.kapi.x0, ARA_DUVAR.z - ARA_DUVAR.kalinlik / 2, ARA_DUVAR.z + ARA_DUVAR.kalinlik / 2, R.siva, a.cizgi);
      a.kutu(ARA_DUVAR.kapi.x1, ARA_DUVAR.x1, ARA_DUVAR.z - ARA_DUVAR.kalinlik / 2, ARA_DUVAR.z + ARA_DUVAR.kalinlik / 2, R.siva, a.cizgi);
      for (const y of SUSLER.yalak) a.kutu(y.x - y.en / 2, y.x + y.en / 2, y.z - y.derin / 2, y.z + y.derin / 2, R.blok, a.cizgi);
      for (const k of SUSLER.kasalar) kasa(k);
      for (const k of SUSLER.kupler) a.daire(k.x, k.z, 0.2 * k.olcek, R.kup, a.cizgi);
      for (const tn of SUSLER.tenekeler) for (let i = 0; i < tn.sira; i++) a.kutu(tn.x - 0.12, tn.x + 0.12, tn.z - i * 0.27 - 0.12, tn.z - i * 0.27 + 0.12, R.teneke, a.cizgi);
      for (const z of SUSLER.zeytinler) agac(z.x, z.z);
    } else if (no === 6) {
      a.kutu(-20, 20, -40, 20, R.toprak);
      for (const o of P.ORTULER6) don(o.x, o.z, o.aci, () => a.kutu(o.x - o.en / 2, o.x + o.en / 2, o.z - o.boy / 2, o.z + o.boy / 2, R.ortu, a.cizgi));
      for (const k of P.KASALAR6) kasa(k);
      for (const z of P.sira6()) agac(z.x, z.z, 1.1 * z.olcek);
    } else {
      a.kutu(-20, 20, -40, 20, R.toprak);
      a.kutu(P.HASAT.x0, P.HASAT.x1, P.HASAT.z0, P.HASAT.z1, R.avlu);
      const zT = P.ON.on + P.YUKLEME.derin;
      a.kutu(P.YUKLEME.x1, P.YUKLEME.x1 + 0.6, P.ON.on + 0.35, zT - 0.35, R.beton, a.cizgi);
      a.kutu(P.YUKLEME.x0, P.YUKLEME.x1, P.ON.on, zT, R.beton, a.cizgi);
      for (const z of P.DEPOLAR) {
        a.daire(z.x, z.z, z.r, R.depo, a.cizgi);
        a.daire(z.x, z.z, z.r * 0.3, '#6E6A60');
      }
      a.kutu(P.ON.x0, P.ON.x1 + 0.25, P.ON.on - P.ON.derinlik - P.ON.sacak, P.ON.on + P.ON.sacak, R.cati, a.cizgi);
      for (const k of P.KAPILAR10) a.kutu(k.x - k.en / 2, k.x + k.en / 2, P.ON.on + P.ON.sacak - 0.04, P.ON.on + P.ON.sacak + 0.08, R.dograma);
      const K = P.KAMYONET;
      a.kutu(K.x - K.en / 2, K.x + K.en / 2, K.z - K.boy / 2, K.z + K.boy / 2, R.kamyonet, `rx="8" ${a.cizgi}`);
      a.kutu(K.x - K.en / 2 + 0.12, K.x + K.en / 2 - 0.12, K.z + 0.42, K.z + 1.05, R.kamyonet, a.cizgi);
      a.yazi(K.x, K.z + 1.5, 'burun', 'font-size="10" opacity="0.7"');
      for (const [dx, dz] of P.KAMYONET_KASALARI) kasa({ x: K.x + dx, z: K.z + dz });
      for (const k of P.SUS_KASALAR10) kasa(k);
      for (const z of P.ZEYTINLER10) agac(z.x, z.z);
    }

    // Pist.
    for (const g of d.bolgeler) a.s.push(`    <path d="${a.yol(g.cokgen)} Z" fill="${P.zeminRengi(g.tur)}"/>`);
    a.s.push(`    <path d="${a.yol(d.pist)} Z" fill="none" stroke="${R.kenar}" stroke-width="${+(PIST.kenarEn * a.O + 1).toFixed(1)}" stroke-linejoin="round"/>`);
    if (no === 3) {
      a.daire(P.EZME_TASI.m[0], P.EZME_TASI.m[1], P.EZME_TASI.r, R.degirmen, ENGEL);
      a.daire(P.EZME_TASI.m[0], P.EZME_TASI.m[1], 0.07, '#7A5A3C');
    }
    if (no === 10) for (const k of P.KASALAR10) kasa(k, ENGEL);
    if (no === 6)
      for (const { yer: [x, z], yon } of P.YOL_AGACLARI) {
        a.s.push(`    <path d="${a.yol([[x, z], [x + yon * 1.25, z]])}" stroke="${R.govde}" stroke-width="${0.17 * a.O}" stroke-linecap="round"/>`);
        a.daire(x, z, P.GOVDE.r, R.govde, ENGEL);
        agac(x + yon * 1.6, z, 0.95, 'opacity="0.85"');
      }
    a.isaretler(d.yol, d.baslangic, d.delik);
    a.bitir();
  }
} finally {
  await sunucu.close();
}
