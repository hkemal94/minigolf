import { BufferGeometry, Color, DataTexture, Float32BufferAttribute, LinearFilter, MeshStandardMaterial, RGFormat, UnsignedByteType, Vector4, type Material } from 'three';
import { DENEME as ARAZI, kiyidanUzaklik } from './arazi';
import { TASLAK_DELIKLER, yerele } from './deliklerTaslak';
import { DIP_Y, GURULTU, cizilenYukseklik } from './zeminGecisi';

// FENER · KIYI SUYU (12 Aralık 2026). Kemal (9 Aralık, Fener 7): "Su kenarı sığ kıyı, renk geçişi, dalga ve köpükle; dik kenarlı düz su
// (küvet) yok." Eskiden deniz tek renkli, düz ve neredeyse opak bir yüzeydi; 7'nin kaya yatağı sudan dik bir kutu gibi çıkıyordu.
//   1. Sığlık: sudan çıkan kaya pistin (7) çevresinde su altında eğimli bir kaya sığlığı (yalnız çizim; fiziğe girmez). Kayanın dibinde
//      su birkaç santim, uzaklaştıkça derinleşir ve deniz dibine karışır. Pistin kendisi, kenarları, deliği değişmez.
//   2. Renk geçişi: suyun rengi derinliğe göre; sığda açık ve saydam (dip görünür), derinde koyu.
//   3. Dalga ve köpük: yüzeyde hafif, yavaş kıpırtı (ışık oynar); suyun kayaya ve kıyıya değdiği yerde titrek köpük, sığda kıyıya
//      doğru gelen ince açık çizgiler. "Hareketi azalt" açıkken su durur.
// Derinlik arazinin kendi yüksekliğinden (zeminGecisi.ts → cizilenYukseklik) ve sığlıktan okunur; bütün Fener denizi aynı yolla çizilir.
// Bütün değerler DENEME (yalnız görünüş; Kemal onaylamadı).

export const KIYI_SUYU = {
  // Sığlık: kayanın dibinde yüzeyden derinlik (m), uzaklaştıkça eğim (m / m). Arazinin dibine inince biter.
  sigUst: 0.06,
  sigEgim: 1.0,
  // Sığlığın ve yakın derinlik haritasının pistin çevresinde kapladığı pay (m) ve ızgarası (m).
  pay: 3,
  aralik: 0.1,
  gecisPayi: 2,
  // Derinlik haritaları: yakın (pist çevresi) ve genel (bütün deniz; ızgara m). Haritada saklanan en büyük derinlik (m).
  genelAralik: 0.5,
  yakinEnCok: 4,
  genelEnCok: 16,
  // Renk geçişi için derinliğin yumuşatıldığı yarıçap (m): yakın, genel.
  yakinYumusak: 1.2,
  genelYumusak: 3,
  // Renk: bu derinlikte (m) tam koyu.
  koyuDerinlik: 2.4,
  // Dip yalnız sığlıkta görünür: saydamlık bu derinlikler (m) arasında kapanır (arazinin dibindeki basamaklar suyun altında kalır).
  saydamSig: 0.6,
  saydamDerin: 0.97,
  saydamBas: 0.15,
  saydamSon: 1.05,
  // Köpük: kalınlığı (m derinlik), açıklığı. Sığdaki çizgilerin sıklığı (derinlikte), hızı, görünen payı; bu derinlikte (m) söner.
  kopukKalinlik: 0.1,
  kopukAciklik: 0.75,
  cizgiSiklik: 16,
  cizgiHiz: 1.4,
  cizgiAciklik: 0.22,
  cizgiSonu: 0.7,
  // Yüzeyin kıpırtısı: dalganın boyu (m), hızı, gücü (eğim).
  dalgaBoyu: 1.6,
  dalgaHiz: 0.35,
  dalgaGuc: 0.22,
  // Kaya eteği (14 Aralık 2026, 2. tur): sudaki kayanın düz yanlarının önündeki köşeli kaya blokları (Oyna.tsx → kiyiKayalari) bu kadar
  // (m) dışarı taşar; sığlık ve köpük blokların dışından başlar (köpük kayaların dibinde görünür, kutunun dibinde değil).
  kayaEtegi: 0.38,
} as const;
const K = KIYI_SUYU;

// Sudan çıkan kaya parçalar: altı deniz yüzeyinin altında, üstü yukarıda (bugün 7'nin kol, bant ve sekisi). Köprü ayakları gibi
// yalnız çizim parçalar ve iç mekân delikleri girmez.
const SUDAKI_KAYALAR = TASLAK_DELIKLER.filter((d) => !d.icMekan).flatMap((d) =>
  d.parcalar
    .filter((p) => !p.yalnizCizim && p.gorunus === 'kaya' && !p.kutu.silindir && d.konum[1] + p.kutu.y0 < -0.05 && d.konum[1] + p.kutu.y1 > 0)
    .map((p) => ({ d, k: p.kutu })),
);

// En yakın sudaki kayaya yatay uzaklık (m; kayanın üstünde 0).
function kayayaUzaklik(x: number, z: number): number {
  let u = Infinity;
  for (const { d, k } of SUDAKI_KAYALAR) {
    const [lx, lz] = yerele(d, x, z);
    const rx = lx - k.cx;
    const rz = lz - k.cz;
    const ax = Math.abs(rx * k.cos + rz * k.sin) - k.hx;
    const az = Math.abs(-rx * k.sin + rz * k.cos) - k.hz;
    u = Math.min(u, Math.hypot(Math.max(ax, 0), Math.max(az, 0)));
  }
  return Math.max(0, u - K.kayaEtegi);
}

// Sığlığın yüksekliği (m; deniz yüzeyi 0). Arazi daha yukarıdaysa arazi.
const sigY = (x: number, z: number) => Math.max(-K.sigUst - K.sigEgim * kayayaUzaklik(x, z), cizilenYukseklik(x, z));

// Sığlığın ve yakın haritanın alanı (dünyada): sudaki kayaların çevresi.
const YAKIN = (() => {
  if (!SUDAKI_KAYALAR.length) return null;
  const xs: number[] = [];
  const zs: number[] = [];
  for (const { d, k } of SUDAKI_KAYALAR) {
    const c = Math.cos(d.aci);
    const s = Math.sin(d.aci);
    for (const [lx, lz] of [[k.cx - k.kap, k.cz - k.kap], [k.cx + k.kap, k.cz - k.kap], [k.cx - k.kap, k.cz + k.kap], [k.cx + k.kap, k.cz + k.kap]]) {
      xs.push(d.konum[0] + lx * c + lz * s);
      zs.push(d.konum[2] - lx * s + lz * c);
    }
  }
  const x0 = Math.min(...xs) - K.pay;
  const z0 = Math.min(...zs) - K.pay;
  const nx = Math.ceil((Math.max(...xs) + K.pay - x0) / K.aralik);
  const nz = Math.ceil((Math.max(...zs) + K.pay - z0) / K.aralik);
  return { x0, z0, nx, nz };
})();

// ---------- Sığlık (su altındaki kaya) ----------
// Izgara; arazinin altında kalan köşe arazinin biraz altına iner (görünmez, arazi ile çakışıp titremez).
export function sigGeometrisi(): BufferGeometry | null {
  if (!YAKIN) return null;
  const { x0, z0, nx, nz } = YAKIN;
  const konum: number[] = [];
  const Y = (i: number, j: number) => {
    const x = x0 + i * K.aralik;
    const z = z0 + j * K.aralik;
    const zemin = cizilenYukseklik(x, z);
    const sig = -K.sigUst - K.sigEgim * kayayaUzaklik(x, z);
    return [x, sig > zemin ? sig : zemin - 0.05, z];
  };
  const noktalar: number[][] = [];
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) noktalar.push(Y(i, j));
  const n = (i: number, j: number) => noktalar[i * (nz + 1) + j];
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < nz; j++) {
      const [a, b, c, d] = [n(i, j), n(i, j + 1), n(i + 1, j + 1), n(i + 1, j)];
      // Bütünüyle arazinin altındaki kare çizilmez.
      if ([a, b, c, d].every((p) => p[1] < cizilenYukseklik(p[0], p[2]) - 0.01)) continue;
      // Derinde üstündeki su neredeyse opak: çizilmez (arazinin tek renk dibi yeter; kare süresi, 25 Aralık 2026).
      if ([a, b, c, d].every((p) => p[1] < 1.5 * DIP_Y)) continue;
      konum.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(konum, 3));
  g.computeVertexNormals();
  return g;
}

// ---------- Derinlik haritaları ----------
// R: derinlik; G: yumuşatılmış derinlik (renk geçişi için; arazinin dibindeki basamaklar suyun renginde çizgi olmasın).
function harita(x0: number, z0: number, nx: number, nz: number, aralik: number, enCok: number, yumusak: number, derinlik: (x: number, z: number) => number) {
  const W = nx + 1;
  const H = nz + 1;
  const ham = new Float32Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) ham[j * W + i] = Math.min(1, Math.max(0, derinlik(x0 + i * aralik, z0 + j * aralik) / enCok));
  // Kutu bulanıklığı, iki geçiş (yatay, dikey) iki kez.
  const r = Math.max(1, Math.round(yumusak / aralik));
  let a = ham.slice();
  let b = new Float32Array(W * H);
  for (let tur = 0; tur < 2; tur++)
    for (const yatay of [true, false]) {
      for (let j = 0; j < H; j++)
        for (let i = 0; i < W; i++) {
          let top = 0;
          let n = 0;
          for (let k = -r; k <= r; k++) {
            const ii = yatay ? i + k : i;
            const jj = yatay ? j : j + k;
            if (ii < 0 || jj < 0 || ii >= W || jj >= H) continue;
            top += a[jj * W + ii];
            n++;
          }
          b[j * W + i] = top / n;
        }
      [a, b] = [b, a];
    }
  const veri = new Uint8Array(W * H * 2);
  for (let k = 0; k < W * H; k++) {
    veri[k * 2] = Math.round(255 * ham[k]);
    veri[k * 2 + 1] = Math.round(255 * a[k]);
  }
  const t = new DataTexture(veri, W, H, RGFormat, UnsignedByteType);
  t.magFilter = LinearFilter;
  t.minFilter = LinearFilter;
  t.needsUpdate = true;
  // Alan: sol üst köşe ve 1 / genişlik (dokunun ilk ve son tekseli köşelere denk).
  return { t, alan: new Vector4(x0 - aralik / 2, z0 - aralik / 2, 1 / (W * aralik), 1 / (H * aralik)) };
}

function genelHarita() {
  const D = ARAZI;
  // Deniz arazinin batısında; kıyının en doğusu + biraz pay.
  let xSon: number = D.xMin;
  for (let z = D.zMin; z <= D.zMax; z += 1) xSon = Math.max(xSon, D.xMin + 1, -kiyidanUzaklik(0, z) + 4);
  const nx = Math.ceil((xSon - D.xMin) / K.genelAralik);
  const nz = Math.ceil((D.zMax - D.zMin) / K.genelAralik);
  return harita(D.xMin, D.zMin, nx, nz, K.genelAralik, K.genelEnCok, K.genelYumusak, (x, z) => (kiyidanUzaklik(x, z) > 3 ? 0 : -cizilenYukseklik(x, z)));
}

// ---------- Suyun malzemesi ----------
// deniz: derin suyun rengi (FenerOnizleme.tsx → DENIZ_RENGI); sığın rengi ondan açılır.
export function kiyiSuyuMalzemesi(deniz: Color): MeshStandardMaterial {
  const sig = deniz.clone().lerp(new Color('#8EC3C9'), 0.55);
  const koyu = deniz.clone().multiplyScalar(0.82);
  const krem = new Color('#F3EFE8');
  const genel = genelHarita();
  const yakin = YAKIN ? harita(YAKIN.x0, YAKIN.z0, YAKIN.nx, YAKIN.nz, K.aralik, K.yakinEnCok, K.yakinYumusak, (x, z) => -sigY(x, z)) : null;
  const m = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.45, metalness: 0.05, transparent: true });
  const s = (v: number) => v.toFixed(4);
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, {
      uKsZaman: { value: 0 },
      uKsGenel: { value: genel.t },
      uKsGenelAlan: { value: genel.alan },
      uKsYakin: { value: yakin?.t ?? genel.t },
      uKsYakinAlan: { value: yakin?.alan ?? new Vector4(0, 0, 0, 0) },
      uKsSig: { value: sig },
      uKsDerin: { value: deniz },
      uKsKoyu: { value: koyu },
      uKsKrem: { value: krem },
    });
    m.userData.shader = sh;
    sh.vertexShader =
      'varying vec3 vKsDunya;\n' +
      sh.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n vKsDunya = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader =
      `varying vec3 vKsDunya;
      uniform float uKsZaman; uniform sampler2D uKsGenel; uniform vec4 uKsGenelAlan; uniform sampler2D uKsYakin; uniform vec4 uKsYakinAlan;
      uniform vec3 uKsSig; uniform vec3 uKsDerin; uniform vec3 uKsKoyu; uniform vec3 uKsKrem;
      ${GURULTU}
      // x: derinlik (m), y: yumuşatılmış derinlik (m).
      vec2 ksDerinlik(vec2 p) {
        vec2 d = texture2D(uKsGenel, (p - uKsGenelAlan.xy) * uKsGenelAlan.zw).rg * ${s(K.genelEnCok)};
        vec2 v = (p - uKsYakinAlan.xy) * uKsYakinAlan.zw;
        // Yakın haritanın kenarında (gecisPayi metrede) genel haritaya karışır: suda dikdörtgen sınır görünmesin.
        vec2 kenar = min(v, 1.0 - v) / uKsYakinAlan.zw;
        float pay = uKsYakinAlan.z > 0.0 ? smoothstep(0.0, ${s(K.gecisPayi)}, min(kenar.x, kenar.y)) : 0.0;
        if (pay > 0.0) d = mix(d, texture2D(uKsYakin, v).rg * ${s(K.yakinEnCok)}, pay);
        return d;
      }
      float ksDalga(vec2 p) {
        float t = uKsZaman * ${s(K.dalgaHiz)};
        vec2 q = p / ${s(K.dalgaBoyu)};
        return zgGurultu(q + vec2(t, 0.6 * t)) + 0.5 * zgGurultu(q * 2.3 - vec2(0.7 * t, 1.1 * t) + 13.1);
      }
      ` +
      sh.fragmentShader
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          vec2 ksP = vKsDunya.xz;
          vec2 ksDD = ksDerinlik(ksP);
          float ksD = ksDD.x;
          float ksN = zgGurultu(ksP * 1.7 + uKsZaman * 0.15);
          // Renk geçişi: sığ açık, derin koyu.
          float ksK = smoothstep(0.0, ${s(K.koyuDerinlik)}, ksDD.y);
          vec3 ksRenk = mix(uKsSig, uKsDerin, smoothstep(0.0, 0.55, ksK));
          ksRenk = mix(ksRenk, uKsKoyu, smoothstep(0.55, 1.0, ksK));
          // Sığda kıyıya gelen ince açık çizgiler (dalga), kayanın ve kıyının dibinde titrek köpük.
          float ksCizgi = smoothstep(0.82, 1.0, sin(ksD * ${s(K.cizgiSiklik)} + uKsZaman * ${s(K.cizgiHiz)} + ksN * 4.0)) * (1.0 - smoothstep(0.12, ${s(K.cizgiSonu)}, ksD));
          ksRenk = mix(ksRenk, uKsKrem, ${s(K.cizgiAciklik)} * ksCizgi);
          float ksKopuk = 1.0 - smoothstep(0.0, ${s(K.kopukKalinlik)} * (0.7 + 0.8 * ksN + 0.25 * sin(uKsZaman * 1.3 + ksN * 6.0)), ksD);
          ksRenk = mix(ksRenk, uKsKrem, ${s(K.kopukAciklik)} * ksKopuk);
          diffuseColor.rgb = ksRenk;
          diffuseColor.a = max(mix(${s(K.saydamSig)}, ${s(K.saydamDerin)}, smoothstep(${s(K.saydamBas)}, ${s(K.saydamSon)}, ksD)), ksKopuk * 0.95);`,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
          {
            // Hafif kıpırtı: yüzeyin eğimi gürültünün eğiminden (ışık suyun üstünde oynar).
            float e = 0.05;
            float h0 = ksDalga(vKsDunya.xz);
            vec2 g = vec2(ksDalga(vKsDunya.xz + vec2(e, 0.0)) - h0, ksDalga(vKsDunya.xz + vec2(0.0, e)) - h0) / e;
            vec3 ksEgim = (viewMatrix * vec4(-g.x * ${s(K.dalgaGuc)}, 0.0, -g.y * ${s(K.dalgaGuc)}, 0.0)).xyz;
            normal = normalize(normal + ksEgim * ${s(K.dalgaBoyu)});
          }`,
        );
  };
  m.customProgramCacheKey = () => 'fener-kiyi-suyu';
  return m;
}

// Her karede zamanı ilerletir (FenerOnizleme.tsx → Deniz; hareketi azaltınca durur).
export function suyuIlerlet(m: Material, dt: number) {
  const sh = m.userData.shader as { uniforms: { uKsZaman: { value: number } } } | undefined;
  if (sh) sh.uniforms.uKsZaman.value += Math.min(dt, 0.1);
}
