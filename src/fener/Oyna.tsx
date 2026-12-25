import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ExtrudeGeometry, Shape, BoxGeometry, BufferGeometry, Color, CylinderGeometry, DodecahedronGeometry, DoubleSide, Euler, Float32BufferAttribute, IcosahedronGeometry, Matrix4, Mesh, Quaternion, MeshStandardMaterial, Plane, Raycaster, Vector2, Vector3, type Group, type Material, type PerspectiveCamera } from 'three';
import { pistIcinde } from '../sahne/yumusak';
import { kenarGeolari } from '../sahne/yumusakGeo';
import { kenarZincirleri, type KenarZinciri } from './yumusakKose';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { DENEME as OLCU, TOP_YARICAP } from '../maket/olculer';
import { FIZIK, GORUNUS, GORUS, PUAN, SEFFAFLIK, VURUS } from '../oyun/ayarlar';
import { engelArkasinda, seffafDegerler, seffafYap } from '../oyun/seffaflik';
import { hareketAzMi, renkKorluguOku } from '../oyun/gorunum';
import { adimAt, alttakiZemin, hareketliItme, vur, yeniTop, zamaniIlerlet, type Top } from '../oyun/fizik';
import { vurusHizi } from '../oyun/tahmin';
import { VurusGostergesi, gostergeYazisiYeri, type GostergeDurumu } from '../oyun/VurusGostergesi';
import { metre } from '../maket/metre';
import { m } from '../metinler';
import { carpma, deligeGirdi, efekt, efektleriOndenYukle, sesTuruAyarla, suyaDustu } from '../ses/ses';
import type { SesTuru } from '../ses/turSesleri';
import { yuvarlanma, yuvarlanmaDur, zeminSesi } from '../ses/yuvarlanma';
import { dokuluMalzeme, dunyaYerlesimi, type DokuAdi, type Dokular } from '../oyun/dokular';
import { renk } from '../sahne/renkler';
import { DENEME as GD, yuvarlakNormal } from '../oyun/gorunumDenemesi';
import type { YarimDelik } from './turKaydi';
import { FENER_ISIK, TASLAK_DELIKLER, dunyaya, taslakDelik, type Gorunus, type Parca, type TaslakDelik } from './deliklerTaslak';
import type { FenerDeligi } from './delikler';
import { ARAZI_RENGI, CIM_GORUNUSLU, GOMULU, PIST_RENGI } from './renkler';
import { TARZ } from '../sahne/tarz';
import { gorunenYukseklik } from './zeminGecisi';

// FENER TURU · taslak deliklerin çizimi ve oynanışı (yalnız ?fenerOnizleme=1). Fizik Stadyum'unki (src/oyun/fizik.ts);
// vuruş Stadyum'daki gibi: topa dokun, geri çek, bırak (güç çekme boyundan; VURUS). Tur, kayıt, pul yok.
// 18'deki hareketli kanat ve 15'teki dönen kol Stadyum'un hareketli delikleri gibi: zaman top dursa da akar (src/oyun/Sahne.tsx).

// Pistin görünüşü: dokusu ve rengi. Renkler 14 Aralık 2026'dan beri ortak tarzdan (src/fener/renkler.ts; krokiler de aynı renkle:
// scripts/fener-kroki-renk.mjs). Zemin türleri ve fizik aynı.
const GORUNUS_DOKUSU: Partial<Record<Gorunus, { doku: DokuAdi; renk: string }>> = {
  toprak: { doku: 'toprak', renk: PIST_RENGI.toprak },
  kaya: { doku: 'kaya', renk: PIST_RENGI.kaya },
  kuruOt: { doku: 'kuruot', renk: PIST_RENGI.kuruOt },
  tas: { doku: 'tas', renk: PIST_RENGI.tas },
};
// Köşesi yaylı zemin (yumusakKose.ts): üstten biçimi çokgen; eğik zeminde üst ve alt aynı eğimle iner. Grup 0 üst ve alt, 1 yanlar.
function cokgenMesh(p: Parca, malzeme: Material, dokuBoyu?: number): Mesh {
  const k = p.kutu;
  const kalin = k.egim !== undefined ? 0.3 : k.y1 - k.y0;
  const g = new ExtrudeGeometry(new Shape(p.cokgen!.map(([x, z]) => new Vector2(x - k.cx, k.cz - z))), { depth: kalin, bevelEnabled: false, curveSegments: 1 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, k.y1 - kalin, 0);
  if (k.egim) {
    const y = g.getAttribute('position');
    for (let i = 0; i < y.count; i++) y.setY(i, y.getY(i) + k.egim * (-y.getX(i) * k.sin + y.getZ(i) * k.cos));
    g.computeVertexNormals();
  }
  const m: Mesh = new Mesh(g, malzeme);
  m.position.set(k.cx, 0, k.cz);
  m.castShadow = true;
  m.receiveShadow = true;
  m.updateMatrix();
  if (dokuBoyu) m.geometry = dunyaYerlesimi(g, m.matrix, dokuBoyu);
  return m;
}

// Bir fizik kutusunu çizer (eğik üst yüzlü kutu yokuşta eğilir).
function kutuMesh(p: Parca, malzeme: Material, dokuBoyu?: number): Mesh {
  const k = p.kutu;
  const yukseklik = k.y1 - k.y0;
  const egik = k.egim !== undefined;
  if (p.cokgen) return cokgenMesh(p, malzeme, dokuBoyu);
  const geo = k.silindir ? new CylinderGeometry(k.hx, k.hx, yukseklik, 14) : new BoxGeometry(k.hx * 2, egik ? 0.3 : yukseklik, k.hz * 2);
  if (egik) {
    // Yokuş döndürülmez, köşeleri kaydırılır (çokgende de öyle): döndürünce üst ucu komşusundan 1-2 cm geri kalıyor, çimde ince bir ek
    // yeri çizgisi görünüyordu (18; 25 Aralık 2026). Üst yüz fizikteki düzlemle birebir.
    const y = geo.getAttribute('position');
    for (let i = 0; i < y.count; i++) y.setY(i, y.getY(i) + k.egim! * y.getZ(i));
    geo.computeVertexNormals();
  }
  const m: Mesh = new Mesh(geo, malzeme);
  m.position.set(k.cx, egik ? k.y1 - 0.15 : (k.y0 + k.y1) / 2, k.cz);
  m.rotation.copy(new Euler(0, -Math.atan2(k.sin, k.cos), 0));
  m.castShadow = true;
  m.receiveShadow = true;
  m.updateMatrix();
  if (dokuBoyu) m.geometry = dunyaYerlesimi(geo, m.matrix, dokuBoyu);
  return m;
}

// Aynı malzemeli parçalar tek çizime birleşir (16'nın merdiveni yüzlerce parça; telefonda çizim sayısı az kalsın).
function birlestir(parcalar: Mesh[]): Mesh[] {
  const gruplar = new Map<Material, BufferGeometry[]>();
  const tekler: Mesh[] = [];
  for (const m of parcalar) {
    if (Array.isArray(m.material) || m.geometry.type === 'IcosahedronGeometry' || m.geometry.type === 'DodecahedronGeometry') {
      tekler.push(m);
      continue;
    }
    const g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(m.matrix);
    for (const ad of Object.keys(g.attributes)) if (ad !== 'position' && ad !== 'normal' && ad !== 'uv') g.deleteAttribute(ad);
    const liste = gruplar.get(m.material as Material) ?? [];
    liste.push(g);
    gruplar.set(m.material as Material, liste);
  }
  const sonuc = [...tekler];
  for (const [malzeme, liste] of gruplar) {
    const g = mergeGeometries(liste);
    if (!g) continue;
    const m = new Mesh(g, malzeme);
    m.castShadow = true;
    m.receiveShadow = true;
    sonuc.push(m);
  }
  return sonuc;
}

// Çim görünüşü (14 Aralık 2026; renkler.ts → CIM_GORUNUSLU): fizik kutusu üstü ve yanları ayrı malzemeyle iki parça çizilir. Üst yüz
// çim (Zeytinyağı'nın çimi), yanlar toprak pistte arazinin rengi (dolgu gibi), kaya pistte köşeli kum-bej kaya. Kutunun yeri, ölçüsü, eğimi aynı; yalnız boya.
function ustuAyriKutu(p: Parca, ust: Material, ustBoy: number, yan: Material, yanBoy: number | null): Mesh[] {
  const m = kutuMesh(p, yan);
  const g = m.geometry;
  const ustGrup = p.cokgen ? 0 : p.kutu.silindir ? 1 : 2; // kutuda +y yüzü 2. grup, silindirde üst kapak 1. grup, çokgende 0
  const sonuc: Mesh[] = [];
  g.groups.forEach((gr, i) => {
    const parca = new BufferGeometry();
    for (const ad of Object.keys(g.attributes)) parca.setAttribute(ad, g.getAttribute(ad));
    parca.setIndex(g.index ? Array.from(g.index.array.slice(gr.start, gr.start + gr.count)) : Array.from({ length: gr.count }, (_, n) => gr.start + n));
    const ustMu = i === ustGrup;
    const boy = ustMu ? ustBoy : yanBoy;
    const yeni: Mesh = new Mesh(boy ? dunyaYerlesimi(parca, m.matrix, boy) : parca.toNonIndexed(), ustMu ? ust : yan);
    yeni.position.copy(m.position);
    yeni.rotation.copy(m.rotation);
    yeni.castShadow = true;
    yeni.receiveShadow = true;
    yeni.updateMatrix();
    sonuc.push(yeni);
  });
  g.dispose();
  return sonuc;
}

// Gömülü görünüş (14 Aralık 2026; renkler.ts → GOMULU): kenarlı yanın dışına, kenarın dibinden araziye doğru inen eğimli dolgu. Pistin
// kutu gibi havada durmasını örter (zemine oturmuş görünür). Yalnız çizim: fiziğe girmez, topun yolu ve yüksekliği aynı. İç yan, deliğin
// zemin kutularının hangi yanda kaldığına bakılarak bulunur; iki yanı da zemin (ya da hiçbiri) olan kenara dolgu konmaz. DENEME ölçüler.
const DOLGU = { en: 0.7, inis: 0.6 };
function zemindeMi(zeminler: Parca[], x: number, z: number): boolean {
  return zeminler.some(({ kutu: k, cokgen }) => {
    if (cokgen) return pistIcinde(cokgen, 0.01)(x, z);
    const dx = x - k.cx;
    const dz = z - k.cz;
    const lx = dx * k.cos + dz * k.sin;
    const lz = -dx * k.sin + dz * k.cos;
    return k.silindir ? Math.hypot(dx, dz) <= k.hx : Math.abs(lx) <= k.hx + 0.01 && Math.abs(lz) <= k.hz + 0.01;
  });
}
// Zincir boyunca tek şerit (22 Aralık 2026, yumuşak köşe; önce parça parçaydı): yayda da kesintisiz. İçe bakan yayda etek yayın merkezini
// geçmez; açık uçta en kadar uzar (komşu dolguyla örtüşür). 7'nin açık uçları suda biter, orada uzamaz (uc = 0): suyun üstünde sivri levha kalıyordu.
function dolgu(z: KenarZinciri, zeminler: Parca[], malzeme: Material, dokuBoyu: number | null, uc: number = DOLGU.en): Mesh | null {
  const { n, y, kapali } = z;
  const { en, inis } = DOLGU;
  const e = OLCU.bordurEn / 2;
  const son = n.length - 1;
  const yon = n.slice(1).map((b, i) => {
    const [dx, dz] = [b[0] - n[i][0], b[1] - n[i][1]];
    const boy = Math.hypot(dx, dz);
    return { d: [dx / boy, dz / boy], boy };
  });
  // Dış yan (yönün soluna +1, sağına -1): zemin hangi yanda değilse; iki yanı aynıysa o parçaya dolgu yok.
  const yan = yon.map(({ d }, i) => {
    const [mx, mz] = [(n[i][0] + n[i + 1][0]) / 2, (n[i][1] + n[i + 1][1]) / 2];
    const arti = zemindeMi(zeminler, mx - d[1] * (e + 0.15), mz + d[0] * (e + 0.15));
    const eksi = zemindeMi(zeminler, mx + d[1] * (e + 0.15), mz - d[0] * (e + 0.15));
    return arti === eksi ? 0 : arti ? -1 : 1;
  });
  const disi = yan.find((s) => s !== 0);
  if (!disi) return null;
  const nokta = n.map((p, i) => {
    const a = i > 0 ? yon[i - 1] : kapali ? yon[son - 1] : yon[0];
    const b = i < son ? yon[i] : kapali ? yon[0] : yon[son - 1];
    const t = [a.d[0] + b.d[0], a.d[1] + b.d[1]];
    const u = Math.hypot(t[0], t[1]);
    const dis = [(-t[1] / u) * disi, (t[0] / u) * disi];
    const donus = Math.asin(Math.max(-1, Math.min(1, (a.d[0] * b.d[1] - a.d[1] * b.d[0]) * disi))); // artı: dış yana döner (içe bakan yay)
    const r = donus > 1e-3 ? Math.min(a.boy, b.boy) / donus : Infinity;
    const g = Math.min(en, r * 0.95);
    const uzat = kapali ? 0 : i === 0 ? -uc : i === son ? uc : 0;
    return {
      ust: [p[0] + dis[0] * e, y[i], p[1] + dis[1] * e],
      alt: [p[0] + dis[0] * (e + g) + b.d[0] * uzat, y[i] - (inis * g) / en, p[1] + dis[1] * (e + g) + b.d[1] * uzat],
    };
  });
  const konum: number[] = [];
  yan.forEach((s, i) => {
    if (s !== disi) return;
    const [A, B] = [nokta[i], nokta[i + 1]];
    if (disi > 0) konum.push(...A.ust, ...A.alt, ...B.alt, ...A.ust, ...B.alt, ...B.ust);
    else konum.push(...A.ust, ...B.alt, ...A.alt, ...A.ust, ...B.ust, ...B.alt);
  });
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(konum, 3));
  const m: Mesh = new Mesh(dokuBoyu ? dunyaYerlesimi(g, null, dokuBoyu) : g, malzeme);
  m.geometry.computeVertexNormals();
  m.castShadow = false;
  m.receiveShadow = true;
  return m;
}

// Kıyı kayası (14 Aralık 2026, 2. tur; Kems'in incelemesi ve onaylı Antigravity görseli 1: "düz kahverengi yarlar yerine köşeli bej kaya
// yüzü; kıyıda köpüklü sığ su"). Sudan çıkan kaya pistin (bugün 7) düz yan yüzlerinin önüne, suyun içinden çıkan köşeli (low-poly) kum-bej
// kaya blokları dizilir. Blokların üstü pistin yüzünden aşağıda kalır (oynanan yüzey, kenar, delik aynı); yalnız çizim, fiziğe girmez:
// düşen top yine suya iner. Başka pist parçasına bitişik yanlara, köprünün çevresine ve arazinin pist boyunda olduğu yere konmaz. Sığlık ve
// köpük blokların dışından başlar (kiyiSuyu.ts → kayaEtegi). Hepsi tek çizim. Ölçüler DENEME.
const KIYI_KAYASI = { aralik: 0.4, disa: [0.04, 0.16], en: [0.26, 0.42], boy: [0.34, 0.52], derin: [0.22, 0.34], ustBosluk: 0.045, kopruPayi: 0.55 } as const;
const kar = (i: number, t: number) => {
  const v = Math.sin(i * 12.9898 + t * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const arada = (a: readonly [number, number], t: number) => a[0] + (a[1] - a[0]) * t;
function kutuIcinde(k: Parca['kutu'], x: number, z: number, pay: number): boolean {
  const dx = x - k.cx;
  const dz = z - k.cz;
  if (k.silindir) return Math.hypot(dx, dz) <= k.hx + pay;
  return Math.abs(dx * k.cos + dz * k.sin) <= k.hx + pay && Math.abs(-dx * k.sin + dz * k.cos) <= k.hz + pay;
}
function kiyiKayalari(d: TaslakDelik): BufferGeometry[] {
  const B = KIYI_KAYASI;
  const sonuc: BufferGeometry[] = [];
  const zeminler = d.parcalar.filter((p) => !p.yalnizCizim && p.kutu.zemin !== undefined);
  const kopruler = zeminler.filter((p) => p.gorunus === 'tahta');
  const sudakiler = zeminler.filter((p) => p.gorunus === 'kaya' && !p.kutu.silindir && p.kutu.egim === undefined && d.konum[1] + p.kutu.y0 < -0.05 && d.konum[1] + p.kutu.y1 > 0);
  const tas = new DodecahedronGeometry(1, 0);
  const mat = new Matrix4();
  const q = new Quaternion();
  let sayac = 0;
  sudakiler.forEach((p, pi) => {
    const k = p.kutu;
    const ex = [k.cos, k.sin]; // kutunun x ekseni (dünya-yerel)
    const ez = [-k.sin, k.cos]; // kutunun z ekseni
    for (const [eksen, yari, dik, dikYari] of [[ex, k.hx, ez, k.hz], [ez, k.hz, ex, k.hx]] as const)
      for (const yon of [-1, 1]) {
        const n = [dik[0] * yon, dik[1] * yon]; // yüzün dışa bakan yönü
        const adet = Math.max(1, Math.round((yari * 2) / B.aralik));
        for (let i = 0; i < adet; i++) {
          sayac++;
          const t = -yari + ((i + 0.5) / adet) * yari * 2 + (kar(sayac, pi + 1) - 0.5) * B.aralik * 0.4;
          const yuzX = k.cx + eksen[0] * t + n[0] * dikYari;
          const yuzZ = k.cz + eksen[1] * t + n[1] * dikYari;
          // Dışarıdaki komşu pist parçası (bitişik yan), köprünün çevresi ya da pist boyundaki arazi: kaya yok.
          if (zeminler.some((o) => o !== p && kutuIcinde(o.kutu, yuzX + n[0] * 0.2, yuzZ + n[1] * 0.2, 0.02))) continue;
          if (kopruler.some((o) => kutuIcinde(o.kutu, yuzX, yuzZ, B.kopruPayi))) continue;
          const [wx, , wz] = dunyaya(d, yuzX + n[0] * 0.3, 0, yuzZ + n[1] * 0.3);
          if (gorunenYukseklik(wx, wz) > d.konum[1] + k.y1 - 0.2) continue;
          const en = arada(B.en, kar(sayac, 11));
          const boy = arada(B.boy, kar(sayac, 13));
          const derin = arada(B.derin, kar(sayac, 17));
          const disa = arada(B.disa, kar(sayac, 19));
          const ust = k.y1 - B.ustBosluk - kar(sayac, 23) * 0.06;
          q.setFromEuler(new Euler((kar(sayac, 29) - 0.5) * 0.5, -Math.atan2(n[1], n[0]) + (kar(sayac, 31) - 0.5) * 0.9, (kar(sayac, 37) - 0.5) * 0.5));
          mat.compose(new Vector3(yuzX + n[0] * disa, ust - boy * 0.85, yuzZ + n[1] * disa), q, new Vector3(derin, boy, en));
          sonuc.push(tas.clone().applyMatrix4(mat));
        }
      }
  });
  tas.dispose();
  return sonuc;
}

// Taslak deliklerin pistleri, bayrakları (her zaman görünür; oynanmasa da yerleri belli olsun).
export function TaslakPistler({ dokular }: { dokular: Dokular }) {
  const gruplar = useMemo(() => {
    const kiremit = new MeshStandardMaterial({ color: TARZ.kenar, roughness: 0.6 });
    // ?gorunum=yeni: pürüzsüz gölgelendirme (gorunumDenemesi.ts). Renkler ortak tarzdan (14 Aralık 2026).
    const maki = new MeshStandardMaterial({ color: ARAZI_RENGI.maki, flatShading: !GD.yeni, roughness: 1 });
    const kayaEngel = Object.assign(dokuluMalzeme(dokular, 'kaya', new Color(ARAZI_RENGI.kaya), 0.95), { flatShading: !GD.yeni });
    // 4 · Zeytin: gövde ve taç (önizlemedeki zeytinlerin renkleri; taç yalnız görünüş).
    const govde = new MeshStandardMaterial({ color: TARZ.govde, flatShading: true, roughness: 1 });
    const tac = new MeshStandardMaterial({ color: TARZ.zeytin, flatShading: true, roughness: 1 });
    // 7 · Tahta köprü (kalaslar, ayaklar) ve suyun kayaya değdiği yerdeki köpük (yalnız görünüş; 9 Aralık 2026).
    const tahta = dokuluMalzeme(dokular, 'ahsap', new Color(PIST_RENGI.tahta), 0.85);
    const kopuk = new MeshStandardMaterial({ color: renk.krem, roughness: 0.9 });
    const malzemeler = new Map<Gorunus, Material>();
    for (const [g, t] of Object.entries(GORUNUS_DOKUSU)) malzemeler.set(g as Gorunus, dokuluMalzeme(dokular, t.doku, new Color(t.renk), 0.95));
    // Çim görünüşü ve gömülü dolgu (14 Aralık 2026, Kemal). Çim Zeytinyağı'nınki; çim görünüşlü kaya pistin yanları düz, köşeli kum-bej
    // kaya (low-poly, onaylı görsellerdeki gibi); dolgu arazinin kuru otu (7'de kaya).
    const cimM = dokuluMalzeme(dokular, 'cim', new Color(PIST_RENGI.cim), 0.95);
    const kayaYan = new MeshStandardMaterial({ color: PIST_RENGI.kaya, roughness: 1, flatShading: true });
    // Arazi oynarken de geçişli boyasıyla (açık kum-bej) çizildiğinden beri (seffaflik.ts → oncekiniKoru) dolgu arazinin rengine yakın:
    // kuru ot ile kaya arası; güneşe arkası dönük yanı koyu bir levha gibi durmasın diye rengin bir kısmı ışık gibi eklenir (DENEME).
    const dolguRengi = new Color(ARAZI_RENGI.kuruOt).lerp(new Color(ARAZI_RENGI.kaya), 0.5);
    const dolguOt = dokuluMalzeme(dokular, 'kuruot', dolguRengi, 1);
    dolguOt.side = DoubleSide;
    dolguOt.emissive = dolguRengi.clone().multiplyScalar(0.22);
    const dolguKaya = new MeshStandardMaterial({ color: ARAZI_RENGI.kaya, emissive: new Color(ARAZI_RENGI.kaya).multiplyScalar(0.22), roughness: 1, flatShading: true, side: DoubleSide });
    // Kıyı kayası (yukarıda kiyiKayalari): köşeli kum-bej, mat; bütün bloklar tek çizim.
    const kiyiKaya = new MeshStandardMaterial({ color: new Color(PIST_RENGI.kaya).lerp(new Color(renk.krem), 0.3), roughness: 1, flatShading: true }); // güneş arkadan: bir ton açık
    // Telefonda akıcılık (14 Aralık 2026): 18 deliğin pistleri eskiden delik delik çiziliyordu (her delikte malzeme başına bir çizim,
    // gölge geçişinde bir daha). Şimdi her parça yerine (dünyaya) konup bütün deliklerde aynı malzemeli parçalar tek çizim olur.
    // Bayrak, 18'in kanadı ve 15'in kolu deliğin kendi grubunda kalır (hareketli ya da tek).
    const hepsi: Mesh[] = [];
    const donus = new Quaternion();
    const bir = new Vector3(1, 1, 1);
    for (const d of TASLAK_DELIKLER) {
      const parcalar: Mesh[] = [];
      const cimli = CIM_GORUNUSLU.includes(d.no);
      const gomulu = GOMULU.includes(d.no);
      const zeminler = d.parcalar.filter((p) => p.kutu.zemin !== undefined);
      // Kiremit kenar: uç uca değen parçalar tek, üstü yuvarlak çizgi (src/sahne/yumusakGeo.ts).
      const zincirler = kenarZincirleri(d.parcalar);
      if (gomulu) {
        for (const z of zincirler) {
          const dm = d.no === 7 ? dolgu(z, zeminler, dolguKaya, null, 0) : dolgu(z, zeminler, dolguOt, GORUNUS.dokuBoyu.kuruot);
          if (dm) parcalar.push(dm);
        }
      }
      for (const z of zincirler)
        for (const g of kenarGeolari(z.n, OLCU.bordurYukseklik, z.y)) {
          const m: Mesh = new Mesh(g, kiremit);
          m.castShadow = true;
          m.receiveShadow = true;
          parcalar.push(m);
        }
      for (const p of d.parcalar) {
        if (p.gorunus === 'gizli') continue;
        if (p.gorunus === 'bordur') continue; // yukarıda, zincir olarak
        if (cimli && (p.gorunus === 'toprak' || p.gorunus === 'kaya') && p.kutu.zemin !== undefined) {
          // Zemin türü olan (topun yuvarlandığı) parça; 9'daki gibi fizikte gizli kutunun çizimi de (yalnız çizim, zeminli).
          const kaya = p.gorunus === 'kaya';
          // Toprak pistin yanları arazinin renginde (dolguyla aynı): çim, zemine serilmiş gibi durur; turuncu bir kutu yanı görünmez.
          parcalar.push(...ustuAyriKutu(p, cimM, GORUNUS.dokuBoyu.cim, kaya ? kayaYan : dolguOt, kaya ? null : GORUNUS.dokuBoyu.kuruot));
        } else if (p.gorunus === 'kopuk') {
          const m = kutuMesh(p, kopuk);
          m.castShadow = false;
          m.receiveShadow = false;
          parcalar.push(m);
        } else if (p.gorunus === 'tahta') {
          const k = p.kutu;
          if (p.yalnizCizim || k.silindir) parcalar.push(kutuMesh(p, tahta));
          else {
            // Köprünün yüzü enine kalaslar: fizikteki tek kutunun üstü (aralar 1 cm; top için yüz kesintisiz).
            const kalas = 0.14;
            const sayi = Math.max(1, Math.round((k.hz * 2) / kalas));
            const adim = (k.hz * 2) / sayi;
            const ux = -k.sin;
            const uz = k.cos;
            for (let i = 0; i < sayi; i++) {
              const t = -k.hz + adim * (i + 0.5);
              const m: Mesh = new Mesh(new BoxGeometry(k.hx * 2, k.y1 - k.y0, adim - 0.01), tahta);
              m.position.set(k.cx + ux * t, (k.y0 + k.y1) / 2, k.cz + uz * t);
              m.rotation.set(0, -Math.atan2(k.sin, k.cos), 0);
              m.castShadow = true;
              m.receiveShadow = true;
              m.updateMatrix();
              parcalar.push(m);
            }
          }
        }
        else if (p.gorunus === 'maki') {
          // Maki öbeği: fizikteki silindirin üstüne yuvarlak, köşeli (low-poly) bir çalı.
          const m: Mesh = new Mesh(yuvarlakNormal(new IcosahedronGeometry(1, 1)), maki);
          m.scale.set(p.kutu.hx * 1.15, (p.kutu.y1 - p.kutu.y0) * 0.75, p.kutu.hx * 1.15);
          m.position.set(p.kutu.cx, p.kutu.y0 + (p.kutu.y1 - p.kutu.y0) * 0.5, p.kutu.cz);
          m.castShadow = true;
          parcalar.push(m);
        } else if (p.gorunus === 'zeytin') {
          // Zeytin: fizikteki silindir gövde (köşeli, low-poly); üstünde yassı, köşeli taç (fiziğe girmez).
          const k = p.kutu;
          const g: Mesh = new Mesh(new CylinderGeometry(k.hx * 0.8, k.hx, k.y1 - k.y0, 6), govde);
          g.position.set(k.cx, (k.y0 + k.y1) / 2, k.cz);
          g.castShadow = true;
          g.updateMatrix();
          const t: Mesh = new Mesh(yuvarlakNormal(new IcosahedronGeometry(1, GD.yeni ? 1 : 0)), tac);
          t.scale.set(0.72, 0.48, 0.72);
          t.position.set(k.cx, k.y1 + 0.25, k.cz);
          t.rotation.y = k.cx * 3;
          t.castShadow = true;
          parcalar.push(g, t);
        } else if (p.gorunus === 'kayaEngel') {
          // Geçidin kayası: fizikteki kutunun üstüne köşeli (low-poly) bir kaya; kutudan biraz taşar, geçide bakan yüzü düz kalır.
          const k = p.kutu;
          const m: Mesh = new Mesh(yuvarlakNormal(new DodecahedronGeometry(1, 0)), kayaEngel);
          m.scale.set(k.hx * 1.25, (k.y1 - k.y0) * 1.1, k.hz * 1.15);
          m.position.set(k.cx + Math.sign(k.cx) * k.hx * 0.22, k.y0 + (k.y1 - k.y0) * 0.35, k.cz);
          m.rotation.y = 0.4;
          m.castShadow = true;
          m.receiveShadow = true;
          parcalar.push(m);
        } else {
          const t = GORUNUS_DOKUSU[p.gorunus]!;
          parcalar.push(kutuMesh(p, malzemeler.get(p.gorunus)!, GORUNUS.dokuBoyu[t.doku]));
        }
      }
      const kayalar = kiyiKayalari(d);
      if (kayalar.length) {
        const g = mergeGeometries(kayalar); // köşeli taşlar zaten sırasız (non-indexed)
        kayalar.forEach((g) => g.dispose());
        if (g) {
          for (const ad of Object.keys(g.attributes)) if (ad !== 'position' && ad !== 'normal' && ad !== 'uv') g.deleteAttribute(ad);
          const km: Mesh = new Mesh(g, kiyiKaya);
          km.castShadow = true;
          km.receiveShadow = true;
          parcalar.push(km);
        }
      }
      const delikM = new Matrix4().compose(new Vector3(...d.konum), donus.setFromAxisAngle(new Vector3(0, 1, 0), d.aci), bir);
      for (const m of parcalar) {
        m.updateMatrix();
        m.matrix.premultiply(delikM);
        m.matrix.decompose(m.position, m.quaternion, m.scale);
        hepsi.push(m);
      }
    }
    return birlestir(hepsi);
  }, [dokular]);
  useEffect(() => () => gruplar.forEach((m) => m.geometry.dispose()), [gruplar]);
  return (
    <group>
      {gruplar.map((m, i) => (
        <primitive key={i} object={m} />
      ))}
      {TASLAK_DELIKLER.map((d) => (
        <group key={d.no} position={d.konum} rotation-y={d.aci}>
          <DelikBayragi d={d} />
          {d.kapak && <GecitKanadi d={d} dokular={dokular} />}
          {d.kol && <DonenKol d={d} />}
        </group>
      ))}
    </group>
  );
}

// 18 · Geçidin ahşap kanadı: menteşede döner; açısını her karede fizikten okur (çizim ile çarpma aynı yerde).
function GecitKanadi({ d, dokular }: { d: TaslakDelik; dokular: Dokular }) {
  const ref = useRef<Group>(null);
  const malzeme = useMemo(() => dokuluMalzeme(dokular, 'ahsap', new Color(PIST_RENGI.tahta).multiplyScalar(0.85), 0.85), [dokular]);
  const k = d.kapak!;
  useFrame(() => {
    if (ref.current) ref.current.rotation.y = -k.aci;
  });
  return (
    <group ref={ref} position={[k.mentese[0], 0, k.mentese[1]]} rotation-y={-k.aci}>
      <mesh position={[k.boy / 2, FENER_ISIK.kanatYukseklik / 2, 0]} material={malzeme} castShadow receiveShadow>
        <boxGeometry args={[k.boy, FENER_ISIK.kanatYukseklik, FENER_ISIK.kanatKalinlik]} />
      </mesh>
      {/* Menteşe direği */}
      <mesh position={[0, FENER_ISIK.kanatYukseklik / 2 + 0.03, 0]} material={malzeme} castShadow>
        <cylinderGeometry args={[0.035, 0.035, FENER_ISIK.kanatYukseklik + 0.06, 8]} />
      </mesh>
    </group>
  );
}

// 15 · Lambanın altındaki göbek ve dönen kol (minigolf parçası; demir rengi, kiremit uçlu). Açısını her karede fizikten okur.
function DonenKol({ d }: { d: TaslakDelik }) {
  const ref = useRef<Group>(null);
  const k = d.kol!;
  const { demir, uc } = useMemo(() => ({ demir: new MeshStandardMaterial({ color: '#3A3A3E', roughness: 0.55, metalness: 0.3 }), uc: new MeshStandardMaterial({ color: renk.kiremit, roughness: 0.6 }) }), []);
  useFrame(() => {
    if (ref.current) ref.current.rotation.y = -k.aci;
  });
  const boy = k.dis - k.ic;
  return (
    <group>
      <mesh position={[0, k.gobekYukseklik / 2, 0]} material={demir} castShadow receiveShadow>
        <cylinderGeometry args={[k.gobek, k.gobek, k.gobekYukseklik, 24]} />
      </mesh>
      <group ref={ref} rotation-y={-k.aci}>
        <mesh position={[k.ic + boy / 2, k.yukseklik / 2, 0]} material={demir} castShadow receiveShadow>
          <boxGeometry args={[boy, k.yukseklik, k.kalinlik]} />
        </mesh>
        {/* Kolun ucu kiremit: ucu ile cam arasındaki aralık görünsün. */}
        <mesh position={[k.dis - 0.06, k.yukseklik / 2 + 0.001, 0]} material={uc}>
          <boxGeometry args={[0.12, k.yukseklik + 0.004, k.kalinlik + 0.004]} />
        </mesh>
      </group>
    </group>
  );
}

function DelikBayragi({ d }: { d: TaslakDelik }) {
  const c = d.dunya.delik;
  return (
    <group position={[c.x, c.y, c.z]}>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.004, 0]}>
        <circleGeometry args={[c.yaricap, 24]} />
        <meshBasicMaterial color="#141414" />
      </mesh>
      <mesh position={[0, OLCU.bayrakBoy / 2, 0]}>
        <cylinderGeometry args={[0.006, 0.006, OLCU.bayrakBoy, 6]} />
        <meshStandardMaterial color={renk.krem} />
      </mesh>
      <mesh position={[0.11, OLCU.bayrakBoy - 0.07, 0]}>
        <planeGeometry args={[0.22, 0.14]} />
        <meshStandardMaterial color={renk.kiremit} side={DoubleSide} />
      </mesh>
    </group>
  );
}

// ---------- Oynanış ----------
export type OyunBilgisi = {
  no: number;
  vurus: number;
  par: number;
  zorluk: FenerDeligi['zorluk'];
  guc: number | null; // nişan alınırken 0–1, değilse null
  durum: 'oyun' | 'disari' | 'delikte';
  yildiz: number;
  sinirda: boolean; // delik vuruş sınırına gelip bitti (top deliğe girmedi)
  kayit: YarimDelik; // telefona yazılacak hâli (turKaydi.ts): top yoldaysa ya da dışarıdaysa son vuruşun yeri, bekleyen ceza sayılmış
};

type Durum = {
  d: TaslakDelik;
  top: Top;
  onceki: [number, number, number];
  vurus: number;
  birikim: number;
  bekle: number; // dışarıdan sonra topun geri gelmesine kalan süre
  nisan: { aktif: boolean; yonX: number; yonZ: number; guc: number; basX: number; basY: number; kimlik: number };
  bitti: boolean;
  sinirda: boolean;
  saatDurdu?: boolean; // yalnız deneme kancası (?bot=1) durdurur
  sonDuruyor: boolean; // bir önceki karede top duruyor muydu (top durunca kamera topa döner)
  // Topa dönüş (Kemal, 9 Aralık 2026; GORUS, DENEME): kameranın yumuşakça gideceği hedef (top) ve kameranın ona göre yeri.
  // Kule kamerası olan deliklerde (11, 15, 16) yalnız "kule" işaretlenir; kule kamerası topa kendisi yerleşir.
  ortala: { hedef: Vector3; fark: Vector3 } | 'kule' | null;
  ortalaSure: number; // topa dönüşün başlangıcından beri geçen süre (sn); dönüş en çok 2,5 sn sürer
};

const yildizHesap = (par: number, vurus: number) => {
  const fazla = vurus - par;
  let y: number = PUAN.yildizSayisi;
  for (const esik of PUAN.yildizEsik) if (fazla > esik) y -= 1;
  return Math.max(1, y);
};

// engel: burnun arazisi, duvarları, feneri, bitkileri ve pistleri (src/fener/FenerOnizleme.tsx); top bunların arkasında kalınca
// aradaki yer topun çevresinde şeffaflaşır (src/oyun/seffaflik.ts, Stadyum'daki gibi). topaDon: "Topa dön" düğmesine her basışta artar.
// tur: hangi turun sesleri çalar (src/ses/turSesleri.ts; verilmezse Fener).
// acilis: yarıda kalan deliğin kaydı; kayıttaki yer pistte değilse top deliğin başına konur, vuruş yine sayılı kalır.
// sinir: delik başına vuruş sınırı (Fener turu verir: KURAL.vurusSiniri; 0 ya da verilmezse yok). Kural Stadyum'unki (src/oyun/Oyun.tsx).
// delik: Fener dışındaki taslak delik (Zeytinyağı fabrikası deneme deliği, src/zeytinyagi/; 14 Aralık 2026). Verilmezse Fener'in no. deliği.
export function OynaSahne({ no, kontrol, bildir, yeniden, engel, topaDon = 0, delik, tur = 'fener', acilis, sinir = 0 }: { no: number; kontrol: { current: OrbitControls | null }; bildir: (b: OyunBilgisi) => void; yeniden: number; engel?: { current: Group | null }; topaDon?: number; delik?: TaslakDelik; tur?: SesTuru; acilis?: YarimDelik | null; sinir?: number }) {
  const { camera, gl, size } = useThree();
  const d = delik ?? taslakDelik(no)!;
  // Delik açılınca efekt dosyaları önden iner; kapanınca yuvarlanma sesi durur (9 Aralık 2026).
  useEffect(() => {
    sesTuruAyarla(tur);
    efektleriOndenYukle();
    return () => yuvarlanmaDur();
  }, [tur]);
  const durum = useMemo<Durum>(
    () => {
      // Hareketli engelin zamanı her açılışta baştan (önizlemede ışık kendi döner; oyun başlayınca saat oyunun).
      const h = d.dunya.hareketli;
      if (h) {
        h.zaman = 0;
        h.kur(0);
      }
      const yer = acilis && d.dunya.pistte(...acilis.top) ? acilis.top : d.baslangic;
      return {
      d,
      top: yeniTop(...yer),
      onceki: [...yer],
      vurus: acilis?.vurus ?? 0,
      birikim: 0,
      bekle: 0,
      nisan: { aktif: false, yonX: 0, yonZ: -1, guc: 0, basX: 0, basY: 0, kimlik: -1 },
      bitti: false,
      sinirda: false,
      sonDuruyor: true,
      ortala: null,
      ortalaSure: 0,
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [no, yeniden],
  );
  const topRef = useRef<Mesh>(null);
  const grupRef = useRef<Group>(null);
  const halkaRef = useRef<Mesh>(null);
  // Vuruş göstergesi (Stadyum'la aynı; src/oyun/VurusGostergesi.tsx). Renk körlüğü ayarı delik açılırken okunur.
  const renkKorlugu = useMemo(() => renkKorluguOku(), []);
  const gostergeDurumu = (): GostergeDurumu => ({ top: durum.top, nisan: durum.nisan, dunya: d.dunya, kaldirma: 0, acik: !durum.bitti && durum.bekle <= 0, olcek: 1, renkKorlugu });
  // "yaklaşık X m" yazısı: topun altında küçük hap (oyun.css → .oy-gosterge-mesafe); sahnenin üstüne konur.
  const mesafeYazisi = useRef<{ kutu: HTMLDivElement | null; yazi: string }>({ kutu: null, yazi: '' });
  useEffect(() => {
    const kutu = document.createElement('div');
    kutu.className = 'oy-gosterge-mesafe';
    kutu.dataset.deneme = 'gosterge-mesafe';
    kutu.style.display = 'none';
    gl.domElement.parentElement!.appendChild(kutu);
    mesafeYazisi.current.kutu = kutu;
    return () => {
      kutu.remove();
      mesafeYazisi.current = { kutu: null, yazi: '' };
    };
  }, [gl]);
  const gostergeMesafe = (uzak: number) => {
    const my = mesafeYazisi.current;
    const kutu = my.kutu;
    if (!kutu) return;
    kutu.style.display = uzak >= 0 ? 'block' : 'none';
    if (uzak < 0) return;
    const yazi = m('oyna.gosterge.mesafe', metre(Math.round(uzak * 10) / 10));
    if (yazi !== my.yazi) {
      my.yazi = yazi;
      kutu.textContent = yazi;
    }
    // Yazı topun okun tersi tarafında (ok hangi yöne bakarsa baksın üstüne binmesin).
    const t = durum.top;
    const n = durum.nisan;
    const [x, y] = ekran(topDunya());
    const [ox, oy] = ekran(new Vector3(...dunyaya(d, t.x + n.yonX * 0.3, t.y, t.z + n.yonZ * 0.3)));
    const [gx, gy] = gostergeYazisiYeri(x, y, ox, oy);
    kutu.style.left = `${gx}px`;
    kutu.style.top = `${gy}px`;
  };
  const siluetRef = useRef<Group>(null);
  const siluetHalkaRef = useRef<Mesh>(null);
  // Engelin arkasında kalan top (Stadyum'daki gibi; SEFFAFLIK): ışının zamanlayıcısı, sonucu, şeffaflığın gücü.
  const seffaf = useMemo(() => ({ bekle: 0, tarama: 0, arkada: false, guc: 0, yon: new Vector3(), sonTop: new Vector3(1e9, 0, 0), sonKam: new Vector3(1e9, 0, 0) }), []);
  const kayit = (): YarimDelik => {
    const t = durum.top;
    return { vurus: durum.vurus + (durum.bekle > 0 ? 1 : 0), top: t.duruyor && !t.disarida ? [t.x, t.y, t.z] : [...durum.onceki] };
  };
  const bilgi = (degisen: Partial<OyunBilgisi> = {}) =>
    bildir({ no, vurus: durum.vurus, par: d.par, zorluk: d.zorluk, guc: durum.nisan.aktif ? durum.nisan.guc : null, durum: durum.bitti ? 'delikte' : 'oyun', yildiz: durum.bitti ? yildizHesap(d.par, durum.vurus) : 0, sinirda: durum.sinirda, kayit: kayit(), ...degisen });

  // Kamera deliğin başına (topun arkası); kontrol yakına izin verir.
  useLayoutEffect(() => {
    const k = kontrol.current;
    let hedef = dunyaya(d, ...d.bakis);
    camera.position.set(...dunyaya(d, ...d.kamera));
    // Kaldığı yerden açılan delikte kamera başta değil, topun yanında başlar.
    const t = durum.top;
    if (t.x !== d.baslangic[0] || t.z !== d.baslangic[2]) {
      const fark = camera.position.clone().sub(new Vector3(...hedef));
      const yeniHedef = d.kuleKamerasi ? kuleHedefi() : topDunya();
      hedef = [yeniHedef.x, yeniHedef.y, yeniHedef.z];
      if (d.kuleKamerasi) camera.position.copy(kuleKonumu());
      else camera.position.copy(yeniHedef).add(fark);
    }
    if (k) {
      k.minDistance = 0.6;
      k.target.set(...hedef);
      k.update();
    }
    camera.lookAt(...hedef);
    bilgi();
    return () => {
      if (k) k.minDistance = 6;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durum]);

  // Sahneden çıkınca pencere kapanır (Stadyum açılınca eski değer kalmasın).
  useEffect(
    () => () => {
      seffafDegerler.uGuc.value = 0;
    },
    [],
  );
  // Oyuncu kamerayı eliyle oynatınca topa dönüş o an bırakılır.
  useEffect(() => {
    const k = kontrol.current;
    if (!k) return;
    const birak = () => {
      durum.ortala = null;
    };
    k.addEventListener('start', birak);
    return () => k.removeEventListener('start', birak);
  }, [kontrol, durum]);
  // "Topa dön" düğmesi: kamera topa ve deliğin başındaki bakışa (topun arkasından, aynı uzaklık ve açı) döner.
  useEffect(() => {
    if (topaDon > 0) ortalamayaBasla(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topaDon]);

  // Topun dünyadaki yeri ve ekrandaki yeri.
  const topDunya = () => new Vector3(...dunyaya(d, durum.top.x, durum.top.y, durum.top.z));
  const ekran = (v: Vector3) => {
    const p = v.clone().project(camera);
    return [((p.x + 1) / 2) * size.width, ((1 - p.y) / 2) * size.height];
  };
  const isin = useMemo(() => new Raycaster(), []);
  const yerNoktasi = (x: number, y: number, yuk: number) => {
    isin.setFromCamera(new Vector2((x / size.width) * 2 - 1, -(y / size.height) * 2 + 1), camera);
    const v = new Vector3();
    return isin.ray.intersectPlane(new Plane(new Vector3(0, 1, 0), -yuk), v) ? v : null;
  };

  // Deneme botu için okuma kancası (?bot=1; Stadyum'daki gibi): topun ekrandaki yeri ve durumu. Oyuna müdahale etmez.
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has('bot')) return;
    // Deneme: yerel açı (derece) ve güçle vuruş (parmak yolu ayrıca denenir; burada yalnız deliğe girişin ekranı denenir).
    (window as unknown as Record<string, unknown>).__fenerVur = (aci: number, guc: number) => {
      const t = durum.top;
      if (!t.duruyor || durum.bitti) return;
      durum.onceki = [t.x, t.y, t.z];
      vur(t, Math.cos((aci * Math.PI) / 180), Math.sin((aci * Math.PI) / 180), vurusHizi(guc));
      durum.vurus += 1;
      bilgi();
    };
    // Deneme: zamanı hızlı ilerletir (yavaş tarayıcıda ekran görüntüsü için; fizik aynı adımlarla, kamera topla kayar).
    (window as unknown as Record<string, unknown>).__fenerIleri = (sn: number) => {
      const t = durum.top;
      const once = topDunya();
      for (let i = 0; i < Math.round(sn / FIZIK.adim); i++) {
        if (d.dunya.hareketli) {
          zamaniIlerlet(d.dunya);
          if (t.duruyor) hareketliItme(t, d.dunya);
        }
        if (!t.duruyor && !t.disarida) adimAt(t, d.dunya);
      }
      if (t.duruyor && t.delikte) durum.bitti = true;
      const kk = d.kuleKamerasi;
      if (kk) {
        const a = Math.atan2(t.z, t.x) + kk.onde;
        camera.position.set(...dunyaya(d, kk.uzaklik * Math.cos(a), t.y + kk.yukari, kk.uzaklik * Math.sin(a)));
        kontrol.current?.target.copy(kuleHedefi());
      } else {
        const fark = topDunya().sub(once);
        kontrol.current?.target.add(fark);
        camera.position.add(fark);
      }
      bilgi();
    };
    // Deneme: hareketli engelin saatini verilen ana getirip durdurur (ekran görüntüsü için; null verilirse saat yine akar).
    (window as unknown as Record<string, unknown>).__fenerSaat = (sn: number | null) => {
      const h = d.dunya.hareketli;
      if (!h) return;
      durum.saatDurdu = sn !== null;
      if (sn !== null) {
        h.zaman = sn;
        h.kur(sn);
      }
    };
    (window as unknown as Record<string, unknown>).__fenerOyun = () => ({ ekran: ekran(topDunya()), duruyor: durum.top.duruyor, delikte: durum.top.delikte, vurus: durum.vurus, zaman: d.dunya.hareketli?.zaman, yer: [durum.top.x, durum.top.y, durum.top.z], kamera: camera.position.toArray(), yon: camera.getWorldDirection(new Vector3()).toArray(), fov: (camera as unknown as { fov: number }).fov, hedef: kontrol.current?.target.toArray(), engel: seffaf.guc, ortala: durum.ortala !== null });
    // Deneme: kamerayı verilen yere koyar (dünya koordinatı; ekran görüntüsü için). Oyunda parmakla yapılanın aynısı.
    (window as unknown as Record<string, unknown>).__fenerKamera = (konum: [number, number, number], hedef: [number, number, number]) => {
      durum.ortala = null;
      camera.position.set(...konum);
      kontrol.current?.target.set(...hedef);
      kontrol.current?.update();
    };
  });

  // Dokunuş: topun yanına değen parmak nişan alır (kamera dönmez); başka yere değen parmak kamerayı çevirir.
  useEffect(() => {
    const alan = gl.domElement.parentElement!;
    const yer = (e: PointerEvent) => {
      const r = gl.domElement.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const basildi = (e: PointerEvent) => {
      const t = durum.top;
      if (durum.bitti || !t.duruyor || durum.bekle > 0 || durum.nisan.aktif) return;
      const [x, y] = yer(e);
      const [tx, ty] = ekran(topDunya());
      if (Math.hypot(x - tx, y - ty) > VURUS.dokunmaPayi) return;
      e.stopPropagation();
      e.preventDefault();
      durum.nisan = { aktif: true, yonX: 0, yonZ: -1, guc: 0, basX: x, basY: y, kimlik: e.pointerId };
      if (kontrol.current) kontrol.current.enabled = false;
      bilgi({ guc: 0 });
    };
    const oynadi = (e: PointerEvent) => {
      const n = durum.nisan;
      if (!n.aktif || e.pointerId !== n.kimlik) return;
      const [x, y] = yer(e);
      const cekme = Math.hypot(x - n.basX, y - n.basY);
      const yuk = topDunya().y;
      const a = yerNoktasi(n.basX, n.basY, yuk);
      const b = yerNoktasi(x, y, yuk);
      if (!a || !b || cekme < VURUS.enAzCekme) {
        n.guc = 0;
        bilgi({ guc: 0 });
        return;
      }
      // Dünyadaki yön (geri çekmenin tersi) yerel eksene çevrilir.
      const wx = a.x - b.x;
      const wz = a.z - b.z;
      const c = Math.cos(d.aci);
      const s = Math.sin(d.aci);
      const lx = wx * c - wz * s;
      const lz = wx * s + wz * c;
      const boy = Math.hypot(lx, lz) || 1;
      n.yonX = lx / boy;
      n.yonZ = lz / boy;
      n.guc = Math.min(1, cekme / VURUS.enCokCekme);
      bilgi({ guc: n.guc });
    };
    const kalkti = (e: PointerEvent) => {
      const n = durum.nisan;
      if (!n.aktif || e.pointerId !== n.kimlik) return;
      // Güç ve yön parmağın kalktığı yerden: telefon yavaşken son hareket ayrı haber verilmeyebiliyor, vuruş kısa kalıyor ya da hiç olmuyordu (25 Aralık 2026).
      if (e.type === 'pointerup') oynadi(e);
      n.aktif = false;
      if (kontrol.current) kontrol.current.enabled = true;
      if (e.type === 'pointerup' && n.guc > 0) {
        const t = durum.top;
        durum.onceki = [t.x, t.y, t.z];
        vur(t, n.yonX, n.yonZ, vurusHizi(n.guc));
        efekt('vurus', 1, alttakiZemin(d.dunya, durum.onceki[0], durum.onceki[2])); // vuruş sesi: tura ve zemine göre (22 Aralık 2026)
        durum.vurus += 1;
      }
      bilgi({ guc: null });
    };
    alan.addEventListener('pointerdown', basildi, true);
    window.addEventListener('pointermove', oynadi);
    window.addEventListener('pointerup', kalkti);
    window.addEventListener('pointercancel', kalkti);
    return () => {
      alan.removeEventListener('pointerdown', basildi, true);
      window.removeEventListener('pointermove', oynadi);
      window.removeEventListener('pointerup', kalkti);
      window.removeEventListener('pointercancel', kalkti);
      if (kontrol.current) kontrol.current.enabled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durum, size, camera, gl]);

  // 16, 11 ve 15: kamera kulenin dışında, topun açısıyla kulenin çevresinde döner (16: topla iner, kulenin kameraya bakan yarısı kesilir;
  // 15: camın dışından, saydam camın ardından odaya bakar).
  // Kule kamerasının baktığı yer: topun biraz altı; merkeze verilirse kulenin eksenine doğru kayar.
  const kuleHedefi = () => {
    const t = durum.top;
    const f = 1 - (d.kuleKamerasi?.merkeze ?? 0);
    return new Vector3(...dunyaya(d, t.x * f, t.y - 0.6, t.z * f));
  };
  const kuleKonumu = () => {
    const t = durum.top;
    const kk = d.kuleKamerasi!;
    const a = Math.atan2(t.z, t.x) + kk.onde;
    return new Vector3(...dunyaya(d, kk.uzaklik * Math.cos(a), t.y + kk.yukari, kk.uzaklik * Math.sin(a)));
  };
  const kuleKamerasi = (k: OrbitControls, dt: number) => {
    const hedefKamera = kuleKonumu();
    const oran = 1 - Math.exp(-3 * Math.min(dt, 0.1));
    camera.position.lerp(hedefKamera, oran);
    k.target.lerp(kuleHedefi(), oran);
  };

  // Topa dönüş: kamera topa döner. Kendiliğinden (top durunca) bugünkü yönü korur, yalnız uzaklığı ve yerden açısı sınıra
  // getirir; top bir engelin arkasındaysa kamera biraz yükselir. Düğmeyle: deliğin başındaki bakış (GORUS; DENEME).
  function ortalamayaBasla(dugme: boolean) {
    const k = kontrol.current;
    if (!k || durum.top.disarida) return;
    durum.ortalaSure = 0;
    if (d.kuleKamerasi) {
      durum.ortala = 'kule';
      return;
    }
    const hedef = topDunya();
    const fark = dugme ? new Vector3(...dunyaya(d, ...d.kamera)).sub(new Vector3(...dunyaya(d, ...d.bakis))) : camera.position.clone().sub(k.target);
    const boy = Math.min(GORUS.fenerEnUzak, Math.max(GORUS.fenerEnYakin, fark.length()));
    const yatay = Math.hypot(fark.x, fark.z) || 1;
    let aci = Math.atan2(fark.y, yatay);
    aci = Math.max(aci, GORUS.fenerEnAzAci);
    if (!dugme && seffaf.arkada) aci = Math.max(aci, GORUS.fenerEnCokAci);
    const yon = Math.atan2(fark.z, fark.x);
    fark.set(Math.cos(yon) * Math.cos(aci) * boy, Math.sin(aci) * boy, Math.sin(yon) * Math.cos(aci) * boy);
    durum.ortala = { hedef, fark };
  }
  function ortalamayiSurdur(k: OrbitControls, dt: number) {
    const o = durum.ortala;
    if (!o) return;
    // Kamera kontrolünün yumuşatması son milimetreleri oynatabilir: dönüş en çok 2,5 sn sürer.
    durum.ortalaSure += dt;
    if (durum.ortalaSure > 2.5) {
      durum.ortala = null;
      return;
    }
    if (o === 'kule') {
      kuleKamerasi(k, hareketAzMi() ? 1 : dt);
      if (k.target.distanceTo(kuleHedefi()) < 0.01) durum.ortala = null;
      return;
    }
    const oran = hareketAzMi() ? 1 : 1 - Math.exp(-GORUS.donus * Math.min(dt, 0.1));
    const kameraHedef = o.hedef.clone().add(o.fark);
    k.target.lerp(o.hedef, oran);
    camera.position.lerp(kameraHedef, oran);
    if (k.target.distanceTo(o.hedef) < 0.01 && camera.position.distanceTo(kameraHedef) < 0.03) {
      k.target.copy(o.hedef);
      camera.position.copy(kameraHedef);
      durum.ortala = null;
    }
  }

  useFrame((_, dt) => {
    const t = durum.top;
    const onceDunya = topDunya();
    if (durum.bekle > 0) {
      durum.bekle -= dt;
      if (durum.bekle <= 0) {
        // Dışarı: +1 ceza vuruşu, top son vuruşun yerine döner (belge 2. bölüm).
        Object.assign(t, yeniTop(...durum.onceki));
        durum.vurus += 1;
        bilgi();
      }
    } else if (d.dunya.hareketli && !durum.bitti) {
      // Hareketli engel (15, 18): zaman top dursa da akar; duran topa çarpan kol ya da kanat onu yola çıkarır (vuruş sayılmaz).
      const dunya = d.dunya;
      const durmustu = t.duruyor;
      let sert = 0; // bu karedeki en sert çarpma (ses ve titreşim; src/ses/ses.ts)
      durum.birikim += Math.min(dt, 0.05);
      // Deneme kancası (?bot=1) saati durdurunca top da bekler (bot vuruşu zamanla birlikte __fenerIleri ile ilerletir).
      if (durum.saatDurdu) durum.birikim = 0;
      while (durum.birikim >= FIZIK.adim) {
        durum.birikim -= FIZIK.adim;
        zamaniIlerlet(dunya);
        if (t.disarida) continue;
        if (t.duruyor) hareketliItme(t, dunya);
        if (t.duruyor) continue;
        adimAt(t, dunya);
        if (t.enHizliCarpma > sert) sert = t.enHizliCarpma;
        if (t.disarida || (t.delikte && t.duruyor)) break;
      }
      if (durum.birikim > FIZIK.adim) durum.birikim = 0;
      if (sert > 0) carpma(sert);
      if (t.disarida) {
        if (d.dunya.suda?.(t.x, t.z)) suyaDustu(); // suya düşme sesi (9 Aralık 2026)
        durum.bekle = 1.2;
        bilgi({ durum: 'disari' });
      } else if (t.duruyor && !durmustu) {
        if (t.delikte) {
          durum.bitti = true;
          deligeGirdi(durum.vurus < d.par); // deliğe giriş sesi ve titreşimi; par altındaysa başarı ezgisi (par DENEME)
        }
        bilgi();
      }
      const k = kontrol.current;
      if (k && !t.disarida && !t.duruyor && d.kuleKamerasi) kuleKamerasi(k, dt);
      else if (k && !t.disarida && !t.duruyor) {
        const fark = topDunya().sub(onceDunya);
        k.target.add(fark);
        camera.position.add(fark);
      }
    } else if (!t.duruyor) {
      durum.birikim += Math.min(dt, 0.05);
      let sert = 0; // bu karedeki en sert çarpma (ses ve titreşim; src/ses/ses.ts)
      while (durum.birikim >= FIZIK.adim && !t.duruyor && !t.disarida) {
        adimAt(t, d.dunya);
        if (t.enHizliCarpma > sert) sert = t.enHizliCarpma;
        durum.birikim -= FIZIK.adim;
      }
      if (sert > 0) carpma(sert);
      if (t.disarida) {
        if (d.dunya.suda?.(t.x, t.z)) suyaDustu(); // suya düşme sesi (9 Aralık 2026)
        durum.bekle = 1.2;
        bilgi({ durum: 'disari' });
      } else if (t.duruyor) {
        if (t.delikte) {
          durum.bitti = true;
          deligeGirdi(durum.vurus < d.par); // deliğe giriş sesi ve titreşimi; par altındaysa başarı ezgisi (par DENEME)
        }
        bilgi();
      }
      // Kamera topu izler: hedef ve kamera topla birlikte kayar.
      const k = kontrol.current;
      if (k && !t.disarida && d.kuleKamerasi) kuleKamerasi(k, dt);
      else if (k && !t.disarida) {
        const simdi = topDunya();
        const fark = simdi.clone().sub(onceDunya);
        k.target.add(fark);
        camera.position.add(fark);
      }
    }
    // Vuruş sınırı: sınıra gelen vuruştan sonra top durunca (delikte değilse) delik cezasız biter, skor = sınır. Ceza sayıyı sınırın üstüne
    // çıkarsa da skor sınırda kalır; sınırı geçmiş eski yarım kayıt da açılınca böyle biter.
    if (sinir > 0 && !durum.bitti && durum.vurus >= sinir && t.duruyor && !t.delikte && !t.disarida && durum.bekle <= 0) {
      durum.bitti = true;
      durum.sinirda = true;
      durum.vurus = sinir;
      if (durum.nisan.aktif) {
        durum.nisan.aktif = false;
        if (kontrol.current) kontrol.current.enabled = true;
      }
      bilgi();
    }
    // Top durunca (deliğe girmediyse) ya da dışarıdan geri gelince kamera kendiliğinden topa döner.
    const duruyor = t.duruyor && !t.disarida && durum.bekle <= 0;
    if (duruyor && !durum.sonDuruyor && !t.delikte && !durum.bitti) ortalamayaBasla(false);
    if (!t.duruyor) durum.ortala = null;
    durum.sonDuruyor = duruyor;
    if (kontrol.current && durum.ortala) ortalamayiSurdur(kontrol.current, dt);

    // Engelin arkasında kalan top: saniyede birkaç kez toptan kameraya ışın; arkadaysa aradaki tepe, duvar ya da bina topun
    // çevresinde şeffaflaşır ve topun silüeti önde çizilir (Stadyum'daki gibi; SEFFAFLIK, GORUS; DENEME).
    // Engel malzemeleri şeffaflaşabilir olur (pencere kapalıyken görünüş aynı; aynı malzeme ikinci kez işlenmez). Modeller ve
    // dokular sonradan yüklendiği için saniyede bir bakılır. Top, işaretler, gök ve deniz bu grubun dışında.
    seffaf.tarama -= dt;
    if (seffaf.tarama <= 0 && engel?.current) {
      seffaf.tarama = 1;
      engel.current.traverse((o) => {
        if (!(o instanceof Mesh) || o.userData.engelDegil) return;
        for (const mm of Array.isArray(o.material) ? o.material : [o.material]) seffafYap(mm as Material, true); // arazinin kendi eki korunur
      });
    }
    const topD = topDunya();
    const yerUzak = camera.position.distanceTo(topD);
    seffaf.yon.copy(camera.position).sub(topD).normalize();
    seffaf.bekle -= dt;
    if (seffaf.bekle <= 0 && engel?.current) {
      seffaf.bekle = 1 / SEFFAFLIK.bakisSikligi;
      if (topD.distanceToSquared(seffaf.sonTop) > 1e-8 || camera.position.distanceToSquared(seffaf.sonKam) > 1e-8) {
        seffaf.sonTop.copy(topD);
        seffaf.sonKam.copy(camera.position);
        const yakin = (camera as PerspectiveCamera).near ?? 0.1;
        seffaf.arkada = !t.delikte && !t.disarida && engelArkasinda(engel.current, topD, seffaf.yon, Math.max(0, yerUzak - yakin), TOP_YARICAP);
      }
    }
    const adim = dt / SEFFAFLIK.sure;
    seffaf.guc = seffaf.arkada ? Math.min(1, seffaf.guc + adim) : Math.max(0, seffaf.guc - adim);
    const yumusak = seffaf.guc * seffaf.guc * (3 - 2 * seffaf.guc);
    // Ekranın bir pikseline düşen yer (m), topun uzaklığında: pencere ve silüet ekranda aynı boyda kalsın.
    const fov = ((camera as PerspectiveCamera).fov ?? 40) * (Math.PI / 180);
    const pikselM = (2 * yerUzak * Math.tan(fov / 2)) / Math.max(1, size.height);
    seffafDegerler.uGuc.value = yumusak;
    seffafDegerler.uTopMerkez.value.copy(topD);
    seffafDegerler.uKameraYonu.value.copy(seffaf.yon);
    seffafDegerler.uYaricap.value = SEFFAFLIK.pencere * pikselM;
    seffafDegerler.uTopYaricap.value = TOP_YARICAP;
    seffafDegerler.uDelikGuc.value = 0;
    const siluet = siluetRef.current;
    if (siluet) {
      siluet.visible = yumusak > 0.01;
      if (siluet.visible) {
        siluet.position.copy(topD);
        siluet.quaternion.copy(camera.quaternion);
        siluet.scale.setScalar(Math.max(1, (GORUS.siluetPiksel * pikselM) / TOP_YARICAP));
        siluet.children.forEach((c) => (((c as Mesh).material as Material).opacity = (c === siluetHalkaRef.current ? SEFFAFLIK.halkaOpaklik : GORUS.siluetOpaklik) * yumusak));
      }
    }

    // Yuvarlanma sesi (9 Aralık 2026; src/ses/yuvarlanma.ts): yerde yuvarlanan topun hızı ve altındaki zemin.
    const yuvarlaniyor = !t.duruyor && !t.disarida && !t.delikte && t.yerde;
    yuvarlanma(yuvarlaniyor ? Math.hypot(t.vx, t.vz) : 0, zeminSesi(t.zemin));
    if (topRef.current) topRef.current.position.set(t.x, t.y, t.z);
    // Duran topun çevresinde halka (top küçük; Stadyum'daki gibi yeri belli olsun).
    const halka = halkaRef.current;
    if (halka) {
      halka.visible = t.duruyor && !t.delikte && durum.bekle <= 0;
      halka.position.set(t.x, t.y - TOP_YARICAP + 0.004, t.z);
    }
  });

  return (
    <>
    {/* Engelin arkasındaki top: silüeti (dolu daire, lacivert dış hat, krem halka) engellerin önünde çizilir. */}
    <group ref={siluetRef} visible={false}>
      <mesh renderOrder={20}>
        <circleGeometry args={[TOP_YARICAP * 1.18, 28]} />
        <meshBasicMaterial color={renk.lacivert} depthTest={false} depthWrite={false} transparent opacity={0} />
      </mesh>
      <mesh renderOrder={21}>
        <circleGeometry args={[TOP_YARICAP, 28]} />
        <meshBasicMaterial color="#FFFFFF" depthTest={false} depthWrite={false} transparent opacity={0} />
      </mesh>
      <mesh ref={siluetHalkaRef} renderOrder={21}>
        <ringGeometry args={[TOP_YARICAP * 1.55, TOP_YARICAP * 1.9, 32]} />
        <meshBasicMaterial color={renk.krem} depthTest={false} depthWrite={false} transparent opacity={0} />
      </mesh>
    </group>
    <group ref={grupRef} position={d.konum} rotation-y={d.aci}>
      <mesh ref={topRef} castShadow renderOrder={d.icMekan ? 5 : 0}>
        <sphereGeometry args={[TOP_YARICAP, 20, 14]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
      </mesh>
      {/* Vuruş göstergesi: Stadyum'daki kalın, güçle dolan ok (src/oyun/VurusGostergesi.tsx) */}
      <VurusGostergesi oku={gostergeDurumu} mesafe={gostergeMesafe} />
      <mesh ref={halkaRef} position={[d.baslangic[0], 0.003, d.baslangic[2]]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.06, 0.08, 28]} />
        <meshBasicMaterial color={renk.krem} />
      </mesh>
    </group>
    </>
  );
}
