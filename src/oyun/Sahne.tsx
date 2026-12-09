import { useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { meshoptBagla } from '../sahne/meshopt';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { BoxGeometry, BufferGeometry, Color, DirectionalLight, DoubleSide, Float32BufferAttribute, Mesh, MeshStandardMaterial, Object3D, Plane, Quaternion, TextureLoader, Vector3, type Group, type InstancedMesh, type Material, type OrthographicCamera } from 'three';
import { renk } from '../sahne/renkler';
import { DENEME, GOLF, MODEL, TOP_YARICAP, WMF } from '../maket/olculer';
import { BOS_KOLTUK, MERDIVEN_X0, koltukX, koltukZ, siraOn, siraY } from '../maket/ornekDelikler';
import { BarajMankenleri, BayrakKolu, Birikinti, DusOdasi, FinalEngelleri, KAPALI_TRIBUN_KESIMI, KapaliKoltuklar, KOLTUK_BOLGELERI, KOPRU_KESIMI, KapaliSaydamCati, KapaliTribunBlok, KapiYeri, Kopru, Kum, ODALAR, SUNDURMA_KESIMI, SahaKenariBanklari, SaydamCatilar, SoyunmaOdasi, MiniKaleVeTopFilesi, TUNEL_KESIMI, Tunel, VurguKenar } from '../maket/OrnekDelik';
import type { Kesim } from '../maket/StatSahnesi';
import { FIZIK, GORUNTU, GORUNUS, GORUS, KAMERA, KUTLAMA, ORTAM, OYUNCU, RENK_KORLUGU, SEFFAFLIK, VURUS, type HalkaRengi } from './ayarlar';
import { DENEME as GORUNUM_DENEMESI } from './gorunumDenemesi';
import { zeminGecisMalzemesi, zeminGecisMi } from './zeminGecisi';
import { engelArkasinda, seffafDegerler, seffafYap } from './seffaflik';
import { hareketAzMi } from './gorunum';
import { ArkaPlan } from './ArkaPlan';
import { Ortam, RUZGAR, agacMalzemesi, cimeRuzgar, yeniOrtamDurumu, type OrtamDurumu } from './Ortam';
import { carpma, efektleriOndenYukle } from '../ses/ses';
import { yuvarlanma, yuvarlanmaDur, zeminSesi } from '../ses/yuvarlanma';
import { DOKU_DOSYALARI, dokuBellegi, dokulariHazirla, dunyaYerlesimi, fileDokusu, fileGeometrisi, gokYansimasi, modelDokusu, modelMalzemesi, modelYerlesimi, topKabartisi, type Dokular } from './dokular';
import { adimAt, hareketliItme, yeniTop, zamaniIlerlet, type Top } from './fizik';
import { HareketliEngeller } from './HareketliEngeller';
import type { HareketliDelik } from './hareketli';
import { tahminEt, type Tahmin } from './tahmin';
import { GOSTERGE, VurusGostergesi } from './VurusGostergesi';
import type { OyunDeligi } from './dunya';

// OYNANABİLİR PROTOTİP · 3B sahne. Stat modeli maketle aynı dosya (public/modeller/dirlik-stadi.glb);
// saha işaretleri modelin kendisinde (19 Kasım 2026), burada kodla çizilmez.
const STAT_MODELI = `${import.meta.env.BASE_URL}modeller/dirlik-stadi.glb`;

// DENEME · Hareketli engelli delikte kolay moddaki tahminin yenilenme aralığı (sn; engeller yer değiştirdikçe).
const TAHMIN_YENILEME = 0.25;

// Oyunun her karede değişen hâli. React'in dışında tutulur (her karede ekran yeniden kurulmasın diye).
export type Durum = {
  delik: OyunDeligi;
  top: Top;
  onceki: [number, number, number]; // son vuruştan önce topun yeri
  vurusYapildi: boolean; // bu delikte (bu açılışta) en az bir vuruş yapıldı mı (geri al için)
  birikim: number; // hesaplanmayı bekleyen süre
  aci: number; // kameranın baktığı yön (radyan; x'ten z'ye)
  egim: number; // kameranın yerden açısı (radyan)
  hedefAci: number | null; // "Deliğe bak": kameranın döneceği yön
  // Topa dönüş (Kemal, 9 Aralık 2026; GORUS, DENEME): top durunca ya da "Topa dön" düğmesiyle kameranın yumuşakça geleceği
  // yakınlık ve eğim (yön verilmişse o yön de). Oyuncu kamerayı eliyle oynatınca bırakılır.
  ortala: { yakinlik: number; egim: number; aci: number | null } | null;
  takip: boolean; // vuruştan sonra kamera topu izliyor (top durana ya da oyuncu kamerayı elle çevirene kadar)
  yakinlik: number;
  hedef: Vector3; // kameranın izlediği nokta (topu yumuşak izler)
  nisan: { aktif: boolean; yonX: number; yonZ: number; guc: number };
  kolay: boolean; // kolay mod: çekerken topun duracağı yer görünür
  halkaRengi: HalkaRengi; // engelin arkasındaki topun halkası (ayar menüsünden; Kemal, 19 Kasım)
  renkKorlugu: boolean; // renk körlüğü modu (Ayarlar → Görünüm; Kemal, 9 Aralık 2026): kiremit yerine turuncu, "dışarı" mavi ve çarpı
  duraklat: boolean; // duraklat ekranı açık: fizik ve hareketli engeller durur (Kemal, 9 Aralık 2026)
  sekmeYolu: number; // kolay moddaki sekme çizgisinde o an görünen nokta sayısı (deneme için)
  // Kolay moddaki tahmin ve hangi nişan için hesaplandığı (nişan değişmedikçe yeniden hesaplanmaz).
  tahmin: (Tahmin & { yonX: number; yonZ: number; guc: number; zaman: number }) | null;
  tahminGorunur: boolean; // işaret şu an ekranda mı (deneme için)
  gostergeMesafe: number; // vuruş göstergesi denemesi (?gosterge=1|2|3): topun duracağı yere uzaklık (m); gösterge yokken -1
  topEkran: [number, number]; // topun ekrandaki yeri (piksel)
  kamera: OrthographicCamera | null;
  en: number;
  boy: number;
  kilitli: boolean; // delik bitti: vuruş alınmaz
  // Son karenin çizim yükü ve süresi (deneme için); doku sayısı, dokuların yaklaşık belleği (MB), gölge açık mı.
  // engel: top bir engelin arkasında mı (0–1; şeffaflığın o anki gücü). delikEngel: aynısı delik için.
  cizim: { cagri: number; ucgen: number; kare: number; doku: number; dokuMB: number; golge: boolean; engel: number; delikEngel: number };
  bakisNoktasi: [number, number, number] | null; // deneme için (?bot=1): kamera topu değil bu noktayı izler
  // Kutlama: top deliğe düştükten sonra geçen süre (sn); kutlama yokken -1.
  kutlama: number;
  kutlamaDur: number | null; // deneme için (?bot=1): kutlama bu saniyede bekler, kart açılmaz (görüntü almak için)
  bayrakKalkis: number; // bayrağın o an yerden kalktığı boy (m; deneme için)
  ortam: OrtamDurumu; // kuşlar ve insanlar (deneme için okunur)
};

export function yeniDurum(delik: OyunDeligi): Durum {
  const [x, y, z] = delik.baslangic;
  return {
    delik,
    top: yeniTop(x, y, z),
    onceki: [x, y, z],
    vurusYapildi: false,
    birikim: 0,
    aci: Math.atan2(delik.bakis[1], delik.bakis[0]),
    egim: KAMERA.egim,
    hedefAci: null,
    ortala: null,
    takip: false,
    yakinlik: KAMERA.yakinlik,
    hedef: new Vector3(x, y, z),
    nisan: { aktif: false, yonX: 0, yonZ: 0, guc: 0 },
    kolay: false,
    halkaRengi: OYUNCU.halkaRengi,
    renkKorlugu: false,
    duraklat: false,
    sekmeYolu: 0,
    tahmin: null,
    tahminGorunur: false,
    gostergeMesafe: -1,
    topEkran: [-1, -1],
    kamera: null,
    en: 1,
    boy: 1,
    kilitli: false,
    cizim: { cagri: 0, ucgen: 0, kare: 0, doku: 0, dokuMB: 0, golge: true, engel: 0, delikEngel: 0 },
    bakisNoktasi: null,
    kutlama: -1,
    kutlamaDur: null,
    bayrakKalkis: 0,
    ortam: yeniOrtamDurumu(),
  };
}

// İki yön arasındaki en kısa dönüş (radyan, -π…π).
export function aciFarki(a: number, b: number): number {
  let f = (a - b) % (2 * Math.PI);
  if (f > Math.PI) f -= 2 * Math.PI;
  if (f < -Math.PI) f += 2 * Math.PI;
  return f;
}

// "Deliğe bak": kameranın topun arkasından deliğe bakan yönü.
export const delikYonu = (d: Durum): number => Math.atan2(d.delik.dunya.delik.z - d.top.z, d.delik.dunya.delik.x - d.top.x);

// Ekrandaki bir noktanın, verilen yükseklikteki yatay düzlemde denk geldiği yer.
export function yerNoktasi(d: Durum, px: number, py: number, y: number): [number, number] | null {
  const k = d.kamera;
  if (!k) return null;
  const bas = new Vector3((px / d.en) * 2 - 1, -((py / d.boy) * 2 - 1), -1).unproject(k);
  const yon = k.getWorldDirection(new Vector3());
  if (Math.abs(yon.y) < 1e-6) return null;
  const t = (y - bas.y) / yon.y;
  return [bas.x + yon.x * t, bas.z + yon.z * t];
}

// Dünyadaki bir noktanın ekrandaki yeri (piksel).
export function ekranNoktasi(d: Durum, x: number, y: number, z: number): [number, number] {
  if (!d.kamera) return [-1, -1];
  const v = new Vector3(x, y, z).project(d.kamera);
  return [((v.x + 1) / 2) * d.en, ((1 - v.y) / 2) * d.boy];
}

// ---------- Stat modeli ----------
// Tribün deliklerinde (6, 7, 8) modelin oturma tahtaları koltuk bölgesinde çizilmez; yerlerine tek tek koltuk gelir
// (Kemal, 18 Kasım 2026). 8 ve 9'da arka duvarda köprünün geçidi açılır. Model dosyasına dokunulmaz.
// (Maketteki OrnekDelik.tsx ile aynı bölgeler.)
const tahtaKesimi = (b: { x0: number; x1: number }): Kesim => ({ x0: b.x0, x1: b.x1, z0: siraOn(MODEL.acikTribunSira) - 0.7, z1: siraOn(1), malzemeler: ['krem', 'lacivert'] });
function kesimler(no: number): Kesim[] {
  const liste: Kesim[] = [];
  if (KOLTUK_BOLGELERI[no]) liste.push(tahtaKesimi(KOLTUK_BOLGELERI[no]));
  if (no === 8 || no === 9) liste.push(KOPRU_KESIMI);
  // 10: sundurmanın ve binanın çatısı kesilir, yerine maketteki yarı saydam çatı (altındaki pist ve top görünsün).
  if (no === 10) liste.push(SUNDURMA_KESIMI);
  // 12: tünelin geçtiği yerde tribünün basamakları, tahtaları ve korkuluğu kesilir (tünel kodla çizilir).
  if (no === 12) liste.push(TUNEL_KESIMI);
  // 12 ve 16: kapalı tribünün tahtaları ve çatısı kesilir; yerine tek tek koltuk ve yarı saydam çatı (10'daki gibi).
  if (no === 12 || no === 16) liste.push(KAPALI_TRIBUN_KESIMI);
  return liste;
}

// Modelin zemin malzemeleri: topun üstünde durduğu yer; engel sayılmaz, şeffaflaşmaz. File oyunda çizilmez.
const ZEMIN_MALZEMELERI = new Set(['zemin', 'cim', 'cim2', 'cizgi', 'file']);

function StatModeli({ no, dokular }: { no: number; dokular: Dokular }) {
  const gltf = useLoader(GLTFLoader, STAT_MODELI, meshoptBagla);
  const sahne = useMemo(() => {
    const kopya = gltf.scene.clone(true);
    // Malzemeye göre kesilecek bölge (bir malzemede en çok bir bölge).
    const duzlemler = new Map<string, Plane[]>();
    for (const k of kesimler(no)) {
      const d = [new Plane(new Vector3(-1, 0, 0), k.x0), new Plane(new Vector3(1, 0, 0), -k.x1), new Plane(new Vector3(0, 0, -1), k.z0), new Plane(new Vector3(0, 0, 1), -k.z1)];
      // Yükseklik verilmişse yalnız o arası kesilir (10: sundurmanın çatısı; maketteki StatSahnesi ile aynı).
      if (k.y0 !== undefined) d.push(new Plane(new Vector3(0, -1, 0), k.y0));
      if (k.y1 !== undefined) d.push(new Plane(new Vector3(0, 1, 0), -k.y1));
      for (const ad of k.malzemeler ?? ['krem', 'lacivert']) duzlemler.set(ad, d);
    }
    kopya.traverse((o: Object3D) => {
      if (!(o instanceof Mesh)) return;
      o.castShadow = true;
      o.receiveShadow = true;
      const ad = (o.material as Material).name;
      // Dokulu gerçekçi görünüş (Kemal, 19 Kasım): çim, toprak, beton, taş, ahşap. Modelde doku yerleşimi yok;
      // dünyadaki yerinden verilir. Modelin kendi rengi korunur (dokular.ts).
      const dokulu = modelMalzemesi(dokular, o.material as Material);
      const doku = modelDokusu(ad);
      if (dokulu && doku && zeminGecisMi(ad)) {
        // ?zemin=gecis (görünüm denemesi, src/oyun/zeminGecisi.ts): çim ve toprak geçişli; esinti ve toprağın geri itilmesi içinde.
        o.geometry = modelYerlesimi(o, GORUNUS.dokuBoyu[doku]);
        o.material = zeminGecisMalzemesi(gltf.scene, dokular, ad, dokulu as MeshStandardMaterial);
      } else if (dokulu && doku) {
        o.geometry = modelYerlesimi(o, GORUNUS.dokuBoyu[doku]);
        o.material = dokulu;
        // Maçsız gün (Kemal, 19 Kasım): çimin üstünden esinti geçer.
        if (doku === 'cim') cimeRuzgar(dokulu);
      } else if (ad === 'zeytin') {
        // Ağaçların yaprakları rüzgârda hafifçe salınır (model dosyası aynı kalır).
        o.material = agacMalzemesi(o.material as Material);
      } else if (ad === 'demir') {
        const demir = (o.material as Material).clone() as Material & { metalness: number; roughness: number };
        demir.metalness = 0.5;
        demir.roughness = 0.55;
        o.material = demir;
      }
      if (ad === 'zemin' && !zeminGecisMi(ad)) {
        // Toprak zemin ile çimin tabanı üst üste titremesin diye zemin geriye itilir.
        const zemin = (o.material as Material).clone();
        zemin.polygonOffset = true;
        zemin.polygonOffsetFactor = 2;
        zemin.polygonOffsetUnits = 8;
        o.material = zemin;
      }
      if (ad === 'file') {
        // Kale filesi modelde dolu kutu (yerde ince bir levha ve arkada bir duvar): saydam çizilince cam gibi
        // görünüyor, yerdeki levha çimle üst üste binip titriyordu (Kemal, 19 Kasım). Oyunda çizilmez;
        // yerine KaleFilesi gelir. Model dosyasına dokunulmaz.
        o.visible = false;
      }
      const kes = duzlemler.get(ad);
      if (kes) {
        const kesik = (o.material as Material).clone();
        kesik.clippingPlanes = kes;
        kesik.clipIntersection = true;
        kesik.clipShadows = true;
        o.material = kesik;
      }
      // Engelin arkasında kalan top: zemin şeffaflaşmaz (top onun üstünde durur); öbür her şey engeldir.
      if (ZEMIN_MALZEMELERI.has(ad)) o.userData.engelDegil = true;
      else seffafYap(o.material as Material);
    });
    return kopya;
  }, [gltf, no, dokular]);
  return <primitive object={sahne} />;
}

// ---------- Kutu yığını: çok sayıda kutuyu tek çizimle çizer (telefonda akıcılık) ----------
type KutuCizimi = { x: number; y: number; z: number; sx: number; sy: number; sz: number; aci?: number; renk: string };
function KutuYigini({ kutular, golge = true }: { kutular: KutuCizimi[]; golge?: boolean }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const ag = ref.current;
    if (!ag) return;
    const o = new Object3D();
    const c = new Color();
    kutular.forEach((k, i) => {
      o.position.set(k.x, k.y, k.z);
      o.rotation.set(0, k.aci ?? 0, 0);
      o.scale.set(k.sx, k.sy, k.sz);
      o.updateMatrix();
      ag.setMatrixAt(i, o.matrix);
      ag.setColorAt(i, c.set(k.renk));
    });
    ag.instanceMatrix.needsUpdate = true;
    if (ag.instanceColor) ag.instanceColor.needsUpdate = true;
    ag.computeBoundingSphere();
    seffafYap(ag.material as Material);
  }, [kutular]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, kutular.length]} castShadow={golge} receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial roughness={0.7} />
    </instancedMesh>
  );
}

// Tribün koltukları: oturak, ayak, sırtlık (maketteki çizimle aynı ölçüler; koltuk ölçüsü DENEME). Koltuk dizisi
// merdivenden merdivene; boş koltuklar yalnız 7. delikte (topun alt sıraya geçtiği yerler).
function koltukKutulari(no: number): KutuCizimi[] {
  const bolge = KOLTUK_BOLGELERI[no];
  if (!bolge) return [];
  const bos: Record<number, number> = no === 7 ? BOS_KOLTUK : {};
  const liste: KutuCizimi[] = [];
  const kalin = MODEL.tahtaKalinlik;
  const derin = MODEL.tahtaEn;
  const sirt = DENEME.koltukSirt;
  const oturakEn = DENEME.koltukEn - 0.07;
  for (let sira = 1; sira <= MODEL.acikTribunSira; sira++) {
    const acik = sira === 2 || sira === 5; // modeldeki tahtaların sırasıyla: 2. ve 5. sıra krem
    const koltukRengi = acik ? renk.krem : renk.lacivertAcik;
    const ayakRengi = acik ? renk.kremKoyu : renk.lacivert;
    const xler: number[] = [];
    for (let i = 0; koltukX(i)[1] <= Math.min(bolge.x1, MODEL.bMerdivenX0); i++) if (bos[sira] !== i && koltukX(i)[0] >= bolge.x0) xler.push((koltukX(i)[0] + koltukX(i)[1]) / 2);
    for (let x = MERDIVEN_X0 - DENEME.koltukAralik / 2; x - DENEME.koltukEn / 2 >= bolge.x0; x -= DENEME.koltukAralik) if (x + DENEME.koltukEn / 2 <= bolge.x1) xler.push(x);
    const [z0, z1] = koltukZ(sira);
    const y = siraY(sira);
    for (const x of xler) {
      liste.push({ x, y: y + kalin / 4, z: (z0 + z1) / 2, sx: DENEME.koltukEn, sy: kalin / 2, sz: derin, renk: ayakRengi });
      liste.push({ x, y: y + kalin * 0.75, z: (z0 + z1) / 2 + 0.01, sx: oturakEn, sy: kalin / 2, sz: derin - 0.04, renk: koltukRengi });
      liste.push({ x, y: y + kalin + sirt / 2, z: z0 + 0.03, sx: oturakEn, sy: sirt, sz: 0.05, renk: koltukRengi });
    }
  }
  return liste;
}

// Maketten gelen eşya çizimleri (mini kale, manken, köprü, bank, duş odası): engel sayılır, top arkalarında kalınca
// şeffaflaşır. Yer gibi yatan yüzeyler (duşun zemini, birikinti) zemin sayılır, şeffaflaşmaz.
function SeffafGrup({ children }: { children: ReactNode }) {
  const ref = useRef<Group>(null);
  useLayoutEffect(() => {
    ref.current?.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      const tur = o.geometry.type;
      if (tur === 'PlaneGeometry' || tur === 'CircleGeometry') o.userData.engelDegil = true;
      else seffafYap(o.material as Material);
    });
  });
  return <group ref={ref}>{children}</group>;
}

function bordurKutulari(delik: OyunDeligi): KutuCizimi[] {
  const h = DENEME.bordurYukseklik;
  const e = DENEME.bordurEn;
  return delik.bordurler.flatMap((b) =>
    b.noktalar.slice(0, -1).map((a, i) => {
      const s = b.noktalar[i + 1];
      const dx = s[0] - a[0];
      const dz = s[1] - a[1];
      return { x: (a[0] + s[0]) / 2, y: b.y + h / 2, z: (a[1] + s[1]) / 2, sx: Math.hypot(dx, dz) + e, sy: h, sz: e, aci: Math.atan2(-dz, dx), renk: renk.kiremit };
    }),
  );
}

// Antrenman hunileri (1. delik; DENEME, Kemal onaylamadı): taban ve koni. Yeri delik verisinden.
function Huniler({ delik }: { delik: OyunDeligi }) {
  const huniler = delik.veri.kutular.filter((k) => k.tur === 'huni');
  const ref = useRef<Group>(null);
  useLayoutEffect(() => {
    ref.current?.traverse((o) => {
      if (o instanceof Mesh) seffafYap(o.material as Material);
    });
  }, [huniler]);
  return (
    <group ref={ref}>
      {huniler.map((k, i) => {
        const t = k.x1 - k.x0;
        return (
          <group key={i} position={[(k.x0 + k.x1) / 2, delik.zeminY + delik.kaldirma, (k.z0 + k.z1) / 2]}>
            <mesh position={[0, 0.01, 0]} castShadow receiveShadow>
              <boxGeometry args={[t, 0.02, t]} />
              <meshStandardMaterial color={renk.lacivertAcik} roughness={1} />
            </mesh>
            <mesh position={[0, 0.02 + GORUNTU.huniBoy / 2, 0]} castShadow>
              <cylinderGeometry args={[0.02, t / 2 - 0.02, GORUNTU.huniBoy, 16]} />
              <meshStandardMaterial color={renk.krem} roughness={1} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// Kale filesi (Kemal, 19 Kasım: "titriyor, cam gibi"; sonra: "gerçek ağ"): ip dokulu, arası boş yüzeyler.
// Fizikteki ağlarla aynı yerde: iki yan file, arka file ve üstte kale direğinden arkaya inen file.
// Derinliğe yazmaz (yüzeyler birbirini kesmez, titremez); uzaktan ipler incelip solar.
// Göz aralığı ve ip kalınlığı DENEME (GORUNTU.fileGoz, GORUNUS.fileIp).
function KaleFilesi() {
  const geo = useMemo(() => fileGeometrisi(), []);
  const doku = useMemo(() => fileDokusu(), []);
  return (
    <mesh geometry={geo} renderOrder={2}>
      <meshBasicMaterial map={doku} transparent depthWrite={false} side={DoubleSide} />
    </mesh>
  );
}

// Renk körlüğü modu (Kemal, 9 Aralık 2026; ayarlar.ts → RENK_KORLUGU): kiremidin yerine turuncu (çimin yeşilinden renk
// körlüğünde de ayrılır, daha açık). Halka seçeneklerinden kiremit de turuncu görünür.
const vurguRengi = (rk: boolean) => (rk ? RENK_KORLUGU.turuncu : renk.kiremit);
const halkaRenkKodu = (r: HalkaRengi, rk: boolean) => (rk && r === 'kiremit' ? RENK_KORLUGU.turuncu : renk[r]);

// Bordür: kiremit rengi korunur (düz renk); yüzeyi boyalı beton gibi hafif pürüzlü (beton kabartısı). Tek çizim.
// Renk körlüğü modunda turuncu (rk).
function Bordurler({ kutular, dokular, rk }: { kutular: KutuCizimi[]; dokular: Dokular; rk: boolean }) {
  const geo = useMemo(() => {
    const parcalar = kutular.map((k) => {
      const g = new BoxGeometry(k.sx, k.sy, k.sz);
      g.rotateY(k.aci ?? 0);
      g.translate(k.x, k.y, k.z);
      return g;
    });
    const hepsi = mergeGeometries(parcalar);
    parcalar.forEach((g) => g.dispose());
    const sonuc = dunyaYerlesimi(hepsi, null, GORUNUS.dokuBoyu.beton);
    hepsi.dispose();
    return sonuc;
  }, [kutular]);
  const malzeme = useMemo(() => {
    const m = new MeshStandardMaterial({ color: vurguRengi(rk), roughness: 0.8, normalMap: dokular.beton.normal });
    m.normalScale.setScalar(GORUNUS.kabarti.bordur);
    seffafYap(m);
    return m;
  }, [dokular, rk]);
  useEffect(() => () => geo.dispose(), [geo]);
  useEffect(() => () => malzeme.dispose(), [malzeme]);
  return <mesh geometry={geo} material={malzeme} castShadow receiveShadow />;
}

// Delik bayrağı: donuk durmaz, hafif rüzgârda dalgalanır (Kemal, 19 Kasım); esinti arttıkça dalga büyür.
// Top deliğe düşünce kutlama: bayrak delikten kalkar ve bir süre daha geniş dalgalanır (carpan; KUTLAMA).
// Bez direğe bağlı kenarda durur, uca doğru daha çok oynar. Genlik ve hız DENEME (GORUNUS).
const BAYRAK = { boy: 0.22, en: 0.16, dilim: 10, sira: 3 };
function bayrakGeometrisi(): BufferGeometry {
  const g = new BufferGeometry();
  const { dilim, sira } = BAYRAK;
  const sira1 = sira + 1;
  g.setAttribute('position', new Float32BufferAttribute(new Float32Array((dilim + 1) * sira1 * 3), 3));
  const sirala: number[] = [];
  for (let i = 0; i < dilim; i++) {
    for (let j = 0; j < sira; j++) {
      const a = i * sira1 + j;
      sirala.push(a, a + sira1, a + 1, a + 1, a + sira1, a + sira1 + 1);
    }
  }
  g.setIndex(sirala);
  return g;
}
function bayrakDalgalandir(g: BufferGeometry, t: number, carpan: number) {
  const p = g.getAttribute('position');
  const { boy, en, dilim, sira } = BAYRAK;
  for (let i = 0; i <= dilim; i++) {
    const u = i / dilim; // 0 direk, 1 uç
    const dalga = Math.sin(u * GORUNUS.bayrakDalga * 2 * Math.PI - t * GORUNUS.bayrakHiz) + 0.4 * Math.sin(u * 5.1 - t * GORUNUS.bayrakHiz * 1.7 + 1);
    const yana = GORUNUS.bayrakGenlik * carpan * u * dalga;
    for (let j = 0; j <= sira; j++) {
      // Uç hafifçe sarkar (dalgayla birlikte)
      const sarkma = 0.006 * u * u * (1 + 0.5 * Math.sin(t * GORUNUS.bayrakHiz * 0.6));
      p.setXYZ(i * (sira + 1) + j, yana, (j / sira - 0.5) * en - sarkma, u * boy);
    }
  }
  p.needsUpdate = true;
  g.computeVertexNormals();
}

// Nişan okunun ucu: yere yatık üçgen.
function useUcgen() {
  return useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute([0, 0, -0.045, 0, 0, 0.045, 0.1, 0, 0], 3));
    g.computeVertexNormals();
    return g;
  }, []);
}

// Güneşin hedefe uzaklığı (m). Gölge kutusunun derinliği bunun 25 m önü ve arkası: dar tutulur ki küçük
// eşyaların (top 4 cm, bordür 8 cm) gölgesi kaybolmasın.
const GUNES_UZAKLIK = Math.hypot(...GORUNUS.gunesYon);

// Kalite (yalnız deneme için adresle): ?kalite=yuksek gölgeleri hep açık tutar, ?kalite=dusuk baştan kapatır.
// Yazılmazsa oyun kare hızını ölçüp kendisi karar verir.
const KALITE = new URLSearchParams(window.location.search).get('kalite');
// Gölgeler bir kez kapandıysa sonraki deliklerde de kapalı kalır (her delikte yeniden ölçülüp takılmasın).
let golgeKapandi = KALITE === 'dusuk';

export type Olay = 'durdu' | 'delik' | 'disari';

type Ozellik = {
  durum: Durum;
  olay: (o: Olay) => void;
  // Her karede ekrandaki yazı ve işaretleri günceller (React'i yormadan).
  kare: (d: Durum) => void;
  renkKorlugu?: boolean; // renk körlüğü modu (değişince malzemelerin rengi yeniden kurulur)
};

export function OyunSahnesi({ durum, olay, kare, renkKorlugu = false }: Ozellik) {
  const rk = renkKorlugu;
  const delik = durum.delik;
  const topRef = useRef<Mesh>(null);
  const okRef = useRef<Group>(null);
  const govdeRef = useRef<Mesh>(null);
  const ucRef = useRef<Mesh>(null);
  const cekmeRef = useRef<Mesh>(null);
  const bayrakRef = useRef<Group>(null);
  const engelRef = useRef<Group>(null);
  const seffafHalkaRef = useRef<Mesh>(null);
  const siluetRef = useRef<Group>(null);
  // Engelin arkasında kalan top: ışının zamanlayıcısı, sonucu ve şeffaflığın o anki gücü (SEFFAFLIK; DENEME).
  const seffaf = useMemo(() => ({ bekle: 0, arkada: false, guc: 0, yon: new Vector3(), top: new Vector3(), ara: new Vector3(), sonTop: new Vector3(1e9, 0, 0), sonYon: new Vector3() }), []);
  // Engelin arkasında kalan delik (Kemal, 19 Kasım: "aynısı delik için de olsun"): delik yerinden oynamaz; ışın yalnız
  // kamera oynayınca atılır (saniyede en çok SEFFAFLIK.bakisSikligi kez).
  const seffafDelik = useMemo(() => ({ bekle: 0, arkada: false, guc: 0, sonKam: new Vector3(1e9, 0, 0), sonYon: new Vector3(), ara: new Vector3() }), []);
  const delikHalkaRef = useRef<Mesh>(null);
  const halkaRef = useRef<(Mesh | null)[]>([null, null]);
  const gl = useThree((s) => s.gl);
  // Dokular (Poly Haven, ambientCG; docs/lisanslar.md) ve kodla hesaplananlar (top gamzeleri, file, gök yansıması).
  const yuklenen = useLoader(TextureLoader, DOKU_DOSYALARI);
  const dokular = useMemo(() => dokulariHazirla(yuklenen, gl), [yuklenen, gl]);
  const gamze = useMemo(() => topKabartisi(), []);
  const gok = useMemo(() => gokYansimasi(gl), [gl]);
  const bayrakGeo = useMemo(() => bayrakGeometrisi(), []);
  useEffect(() => () => bayrakGeo.dispose(), [bayrakGeo]);
  const isik = useMemo(() => new DirectionalLight(), []);
  // Kalite ölçümü: kare hızı düşükse gölgeler kapanır (GORUNUS.golgeKapatFps; DENEME).
  const olcum = useRef({ sure: 0, kare: 0, bekleme: GORUNUS.olcumBekleme as number, dusuk: 0, bitti: KALITE === 'yuksek' || golgeKapandi });
  const donus = useMemo(() => ({ eksen: new Vector3(), q: new Quaternion() }), []);
  useLayoutEffect(() => {
    durum.cizim.golge = !golgeKapandi;
    durum.cizim.dokuMB = dokuBellegi([...yuklenen, gamze, fileDokusu()], golgeKapandi ? 0 : GORUNUS.golgeBoyu);
  }, [durum, yuklenen, gamze]);
  useEffect(() => () => isik.dispose(), [isik]);
  const tahminRef = useRef<Group>(null);
  const tahminHalkaRef = useRef<Mesh>(null);
  const tahminNoktaRef = useRef<Mesh>(null);
  const tahminCarpiRef = useRef<Group>(null);
  const sekmeRef = useRef<InstancedMesh>(null);
  // Sekme noktalarının yeri için tek yardımcı nesne (her karede yeni nesne kurulmasın); noktalar yere yatık.
  const sekmeNesne = useMemo(() => {
    const o = new Object3D();
    o.rotation.x = -Math.PI / 2;
    return o;
  }, []);
  const ucgen = useUcgen();
  const bordurler = useMemo(() => bordurKutulari(delik), [delik]);
  const koltuklar = useMemo(() => koltukKutulari(delik.no), [delik]);
  // 13, 14, 15: soyunma odası, duşlar, soyunma odasının kapısı kapalı tribünün altında; odalar modelde yok, maketteki gibi
  // kodla çizilir (stat, arka plan, kuşlar çizilmez).
  const kapali = ODALAR.includes(delik.no);
  const c = delik.dunya.delik;
  const r = GOLF.delikCap / 2;
  const isaretY = delik.zeminY + delik.kaldirma;

  // Gölge kutusu deliğin tamamını kaplar (sabit; top ilerledikçe gölge titremesin).
  const ox = (delik.cerceve.x0 + delik.cerceve.x1) / 2;
  const oz = (delik.cerceve.z0 + delik.cerceve.z1) / 2;
  const yari = Math.hypot(delik.cerceve.x1 - delik.cerceve.x0, delik.cerceve.z1 - delik.cerceve.z0) / 2 + 2;

  // Delik ekranı açılınca efekt dosyaları önden iner; kapanınca yuvarlanma sesi durur.
  useEffect(() => {
    efektleriOndenYukle();
    return () => yuvarlanmaDur();
  }, []);

  useFrame((s, gecen) => {
    const d = durum;
    const t = d.top;
    // --- Fizik: sabit adımlarla
    const dunya = d.delik.dunya;
    if (d.duraklat) {
      // Duraklat ekranı açık: top ve hareketli engeller yerinde bekler (birikim sıfırlanır, dönünce sıçrama olmaz).
      d.birikim = 0;
    } else if (dunya.hareketli) {
      // Hareketli engeller (15–18): zaman top dursa da akar; duran topa çarpan engel onu yola çıkarır (vuruş sayılmaz).
      d.birikim += Math.min(gecen, 1 / 15);
      let son: Olay | null = null;
      let sert = 0; // bu karedeki en sert çarpmanın hızı (titreşim ve ses; src/ses/ses.ts)
      while (d.birikim >= FIZIK.adim) {
        d.birikim -= FIZIK.adim;
        zamaniIlerlet(dunya);
        // Deliğe düşen top dibe oturana kadar hesaplanır (durunca 'delik'); delikte duran topa engel dokunmaz.
        if (d.kilitli || t.disarida) continue;
        if (t.duruyor) hareketliItme(t, dunya);
        if (t.duruyor) continue;
        adimAt(t, dunya);
        if (t.enHizliCarpma > sert) sert = t.enHizliCarpma;
        if (t.disarida) son = 'disari';
        else if (t.duruyor) son = t.delikte ? 'delik' : 'durdu';
        if (son === 'disari' || son === 'delik') break;
      }
      if (d.birikim > FIZIK.adim) d.birikim = 0;
      if (sert > 0) carpma(sert);
      if (son) olay(son);
    } else if (!t.duruyor && !t.disarida) {
      d.birikim += Math.min(gecen, 1 / 15);
      let sert = 0; // bu karedeki en sert çarpmanın hızı (titreşim ve ses; src/ses/ses.ts)
      while (d.birikim >= FIZIK.adim && !t.duruyor && !t.disarida) {
        adimAt(t, d.delik.dunya);
        if (t.enHizliCarpma > sert) sert = t.enHizliCarpma;
        d.birikim -= FIZIK.adim;
      }
      if (sert > 0) carpma(sert);
      if (t.disarida) olay('disari');
      else if (t.duruyor) olay(t.delikte ? 'delik' : 'durdu');
    }
    // --- Yuvarlanma sesi (9 Aralık 2026; src/ses/yuvarlanma.ts): yerde yuvarlanan topun hızı ve altındaki zemin.
    const yuvarlaniyor = !d.duraklat && !t.duruyor && !t.disarida && !t.delikte && t.yerde;
    yuvarlanma(yuvarlaniyor ? Math.hypot(t.vx, t.vz) : 0, zeminSesi(t.zeminSurtunme * FIZIK.yercekimi));

    // --- Kamera: topu yumuşak izler; top ekranın ortasının biraz altında durur.
    const kam = s.camera as OrthographicCamera;
    d.kamera = kam;
    d.en = s.size.width;
    d.boy = s.size.height;
    // Vuruştan sonra top durana kadar: daha sıkı izler, yavaşça topun gittiği yöne döner (topun arkasından bakar).
    if (d.takip && (t.duruyor || t.disarida)) d.takip = false;
    if (d.takip) {
      const hiz = Math.hypot(t.vx, t.vz);
      if (hiz > 0.05) {
        const oran = Math.min(1, hiz / KAMERA.takipHizi);
        const kd = 1 - Math.exp(-KAMERA.takipDonme * oran * gecen);
        d.aci += aciFarki(Math.atan2(t.vz, t.vx), d.aci) * kd;
      }
    }
    // "Deliğe bak": kamera yumuşakça topun arkasına, deliğe bakan yöne döner.
    if (d.hedefAci !== null) {
      const fark = aciFarki(d.hedefAci, d.aci);
      if (Math.abs(fark) < 1e-3) {
        d.aci = d.hedefAci;
        d.hedefAci = null;
      } else {
        d.aci += fark * (1 - Math.exp(-KAMERA.delikBakisi * gecen));
      }
    }
    // Topa dönüş (top durunca ya da "Topa dön" düğmesi): yakınlık, eğim ve istenmişse yön yumuşakça yerine gelir.
    if (d.ortala) {
      const o = d.ortala;
      const kd = hareketAzMi() ? 1 : 1 - Math.exp(-GORUS.donus * gecen);
      d.yakinlik += (o.yakinlik - d.yakinlik) * kd;
      d.egim += (o.egim - d.egim) * kd;
      if (o.aci !== null) d.aci += aciFarki(o.aci, d.aci) * kd;
      const bitti = Math.abs(o.yakinlik - d.yakinlik) < 0.5 && Math.abs(o.egim - d.egim) < 1e-3 && (o.aci === null || Math.abs(aciFarki(o.aci, d.aci)) < 1e-3);
      if (bitti) {
        d.yakinlik = o.yakinlik;
        d.egim = o.egim;
        if (o.aci !== null) d.aci = o.aci;
        d.ortala = null;
      }
    }
    const k = 1 - Math.exp(-(d.takip ? KAMERA.takipIzleme : KAMERA.izleme) * gecen);
    d.hedef.x += (t.x - d.hedef.x) * k;
    d.hedef.y += (Math.max(t.y, d.delik.zeminY) - d.hedef.y) * k;
    d.hedef.z += (t.z - d.hedef.z) * k;
    if (d.bakisNoktasi) d.hedef.set(...d.bakisNoktasi);
    const fx = Math.cos(d.aci);
    const fz = Math.sin(d.aci);
    const ileri = (KAMERA.topAsagi * d.boy) / (d.yakinlik * Math.sin(d.egim));
    const hx = d.hedef.x + fx * ileri;
    const hz = d.hedef.z + fz * ileri;
    // Uzaklaşınca ve kamera yere yaklaşınca ekranın alt ucundaki yer kameranın gerisine düşüp kesiliyordu: kamera o
    // zaman kendi bakış çizgisinde geri çekilir (dik izdüşüm: görüntü küçülmez, yalnız kesilme kalkar).
    // Başlangıç yakınlığında kamera eskisi gibi KAMERA.uzaklik'ta durur.
    const altUc = (d.boy * (0.5 + KAMERA.topAsagi)) / d.yakinlik / Math.tan(d.egim) + KAMERA.kesilmePayi;
    const uzaklik = Math.max(KAMERA.uzaklik, altUc);
    const yatay = uzaklik * Math.cos(d.egim);
    kam.position.set(hx - fx * yatay, d.hedef.y + uzaklik * Math.sin(d.egim), hz - fz * yatay);
    kam.zoom = d.yakinlik;
    kam.lookAt(hx, d.hedef.y, hz);
    kam.updateProjectionMatrix();
    kam.updateMatrixWorld();

    // --- Top
    const ty = t.y + d.delik.kaldirma;
    const topAgi = topRef.current;
    if (topAgi) {
      topAgi.position.set(t.x, ty, t.z);
      // Top yuvarlanırken döner (yalnız görüntü; gamzeler kayıyor gibi durmasın). Fiziğe dokunmaz.
      const hiz = Math.hypot(t.vx, t.vz);
      if (hiz > 1e-4 && !t.duruyor) {
        donus.eksen.set(t.vz / hiz, 0, -t.vx / hiz);
        donus.q.setFromAxisAngle(donus.eksen, (hiz * gecen) / TOP_YARICAP);
        topAgi.quaternion.premultiply(donus.q);
      }
    }
    d.topEkran = ekranNoktasi(d, t.x, ty, t.z);

    // --- Engelin arkasında kalan top: saniyede birkaç kez toptan kameraya ışın; arkadaysa aradaki engel topun
    // çevresinde yumuşakça şeffaflaşır, topun çevresine halka çıkar (SEFFAFLIK; DENEME).
    seffaf.yon.copy(kam.getWorldDirection(seffaf.yon)).negate();
    seffaf.top.set(t.x, ty, t.z);
    seffaf.bekle -= gecen;
    if (seffaf.bekle <= 0 && engelRef.current) {
      seffaf.bekle = 1 / SEFFAFLIK.bakisSikligi;
      // Top da kamera da yerinde duruyorsa (nişan alırken) sonuç değişmez; ışın yeniden atılmaz.
      const degisti = seffaf.top.distanceToSquared(seffaf.sonTop) > 1e-8 || seffaf.yon.distanceToSquared(seffaf.sonYon) > 1e-8;
      if (degisti) {
        seffaf.sonTop.copy(seffaf.top);
        seffaf.sonYon.copy(seffaf.yon);
        // Kameranın yakın kesme düzlemine kadar (onun gerisi zaten çizilmez).
        const derinlik = -seffaf.yon.dot(seffaf.ara.copy(seffaf.top).sub(kam.position)) - kam.near;
        seffaf.arkada = !t.delikte && engelArkasinda(engelRef.current, seffaf.top, seffaf.yon, Math.max(0, derinlik), TOP_YARICAP);
      }
    }
    const adim = gecen / SEFFAFLIK.sure;
    seffaf.guc = seffaf.arkada ? Math.min(1, seffaf.guc + adim) : Math.max(0, seffaf.guc - adim);
    const yumusak = seffaf.guc * seffaf.guc * (3 - 2 * seffaf.guc);
    seffafDegerler.uGuc.value = yumusak;
    seffafDegerler.uTopMerkez.value.copy(seffaf.top);
    seffafDegerler.uKameraYonu.value.copy(seffaf.yon);
    seffafDegerler.uYaricap.value = SEFFAFLIK.pencere / d.yakinlik;
    seffafDegerler.uTopYaricap.value = TOP_YARICAP;
    d.cizim.engel = yumusak;
    // Silüet (Kemal, 9 Aralık 2026): engelin arkasındaki top, engelin önünde dolu bir daire ve ince lacivert dış hatla
    // çizilir; ekranda en az GORUS.siluetPiksel boyunda (DENEME). Halka silüetin dışında kalır.
    const siluetOlcek = Math.max(1, GORUS.siluetPiksel / d.yakinlik / TOP_YARICAP);
    const siluet = siluetRef.current;
    if (siluet) {
      siluet.visible = yumusak > 0.01;
      if (siluet.visible) {
        siluet.position.copy(seffaf.top);
        siluet.quaternion.copy(kam.quaternion);
        siluet.scale.setScalar(siluetOlcek);
        siluet.children.forEach((c) => ((c as Mesh).material as Material).opacity = GORUS.siluetOpaklik * yumusak);
      }
    }
    const halka = seffafHalkaRef.current;
    if (halka) {
      halka.visible = yumusak > 0.01;
      if (halka.visible) {
        halka.position.copy(seffaf.top);
        halka.quaternion.copy(kam.quaternion);
        halka.scale.setScalar(Math.max(1, KAMERA.yakinlik / d.yakinlik, siluetOlcek / 1.4));
        (halka.material as Material).opacity = SEFFAFLIK.halkaOpaklik * yumusak;
        (halka.material as Material & { color: Color }).color.set(halkaRenkKodu(d.halkaRengi, d.renkKorlugu));
      }
    }

    // --- Engelin arkasında kalan delik: aynı pencere deliğin (ve bayrağın) çevresinde; top ile aynı anda açık olabilir.
    seffafDelik.bekle -= gecen;
    if (seffafDelik.bekle <= 0 && engelRef.current) {
      seffafDelik.bekle = 1 / SEFFAFLIK.bakisSikligi;
      const degisti = kam.position.distanceToSquared(seffafDelik.sonKam) > 1e-8 || seffaf.yon.distanceToSquared(seffafDelik.sonYon) > 1e-8;
      if (degisti) {
        seffafDelik.sonKam.copy(kam.position);
        seffafDelik.sonYon.copy(seffaf.yon);
        const agiz = seffafDelik.ara.set(c.x, isaretY, c.z);
        const derinlik = -seffaf.yon.dot(agiz.clone().sub(kam.position)) - kam.near;
        // Üç ışın: delik ağzı, bayrağın ortası ve ucu.
        seffafDelik.arkada = engelArkasinda(engelRef.current, agiz, seffaf.yon, Math.max(0, derinlik), r, [0.01, DENEME.bayrakBoy * 0.5, DENEME.bayrakBoy * 0.95]);
      }
    }
    seffafDelik.guc = seffafDelik.arkada ? Math.min(1, seffafDelik.guc + adim) : Math.max(0, seffafDelik.guc - adim);
    const delikYumusak = seffafDelik.guc * seffafDelik.guc * (3 - 2 * seffafDelik.guc);
    seffafDegerler.uDelikGuc.value = delikYumusak;
    seffafDegerler.uDelikMerkez.value.set(c.x, isaretY + DENEME.bayrakBoy / 2, c.z);
    seffafDegerler.uDelikTaban.value = isaretY;
    seffafDegerler.uDelikPay.value = r;
    d.cizim.delikEngel = delikYumusak;
    const delikHalka = delikHalkaRef.current;
    if (delikHalka) {
      delikHalka.visible = delikYumusak > 0.01;
      if (delikHalka.visible) {
        delikHalka.position.set(c.x, isaretY + 0.01, c.z);
        delikHalka.quaternion.copy(kam.quaternion);
        delikHalka.scale.setScalar(Math.max(1, KAMERA.yakinlik / d.yakinlik));
        (delikHalka.material as Material).opacity = SEFFAFLIK.halkaOpaklik * delikYumusak;
        (delikHalka.material as Material & { color: Color }).color.set(halkaRenkKodu(d.halkaRengi, d.renkKorlugu));
      }
    }

    // --- Nişan oku: yön ve güç
    const ok = okRef.current;
    if (ok) {
      const n = d.nisan;
      // Vuruş göstergesi denemesi açıksa (?gosterge=1|2|3) ince ok yerine onun göstergesi çizilir.
      ok.visible = GOSTERGE === 0 && n.aktif && n.guc > 0;
      if (ok.visible) {
        ok.position.set(t.x, ty - TOP_YARICAP + 0.006, t.z);
        ok.rotation.y = Math.atan2(-n.yonZ, n.yonX);
        const boy = VURUS.okEnAz + (VURUS.okEnCok - VURUS.okEnAz) * n.guc;
        const bas = TOP_YARICAP * 1.6;
        if (govdeRef.current) {
          govdeRef.current.scale.x = boy;
          govdeRef.current.position.x = bas + boy / 2;
        }
        if (ucRef.current) ucRef.current.position.x = bas + boy;
        if (cekmeRef.current) {
          const cek = 0.05 + 0.3 * n.guc;
          cekmeRef.current.scale.x = cek;
          cekmeRef.current.position.x = -TOP_YARICAP - cek / 2;
        }
      }
    }

    // --- Kolay mod: çekerken topun duracağı yer (aynı fizikle; nişan değişince karede bir kez hesaplanır).
    const nis = d.nisan;
    const tg = tahminRef.current;
    d.tahminGorunur = d.kolay && nis.aktif && nis.guc > 0 && t.duruyor;
    if (d.tahminGorunur) {
      const eski = d.tahmin;
      // Hareketli engel varsa engeller yer değiştirdikçe tahmin de değişir: saniyede birkaç kez yeniden (DENEME).
      const hz = d.delik.dunya.hareketli?.zaman;
      const eskidi = hz !== undefined && eski !== null && Math.abs(hz - eski.zaman) > TAHMIN_YENILEME;
      if (!eski || eskidi || eski.guc !== nis.guc || eski.yonX !== nis.yonX || eski.yonZ !== nis.yonZ) {
        d.tahmin = { ...tahminEt(d.delik.dunya, t, nis.yonX, nis.yonZ, nis.guc), yonX: nis.yonX, yonZ: nis.yonZ, guc: nis.guc, zaman: hz ?? 0 };
      }
      const th = d.tahmin!;
      if (tg) {
        tg.visible = true;
        const [px, pz] = th.delikte ? [c.x, c.z] : [th.x, th.z];
        const py = th.delikte ? c.y : th.y - TOP_YARICAP;
        tg.position.set(px, py + d.delik.kaldirma + 0.004, pz);
        // Uzaklaşınca halka küçülüp kaybolmasın: ekranda en az başlangıç yakınlığındaki boyunda kalır.
        tg.scale.setScalar(Math.max(1, KAMERA.yakinlik / d.yakinlik));
      }
      const halka = tahminHalkaRef.current;
      // Top dışarı çıkacaksa halka kiremit; renk körlüğü modunda mavi ve ortada çarpı (renk yerine şekil de ayırır).
      if (halka) (halka.material as Material & { color: Color }).color.set(th.disarida ? (d.renkKorlugu ? RENK_KORLUGU.mavi : renk.kiremit) : renk.krem);
      if (tahminCarpiRef.current) tahminCarpiRef.current.visible = th.disarida && d.renkKorlugu;
      if (tahminNoktaRef.current) tahminNoktaRef.current.visible = !(th.disarida && d.renkKorlugu);
      // Sekme çizgisi (Kemal, 9 Aralık 2026: nişan oku sekmeyi yalnız kolay modda gösterir): topun yolu noktalarla, ilk sekmeye
      // kadar ve sekmeden sonra biraz (VURUS.sekmeSonrasi). Sekme noktası biraz daha büyük.
      const yolNoktalari = sekmeRef.current;
      if (yolNoktalari) {
        const adet = Math.min(th.yol.length / 3, VURUS.sekmeNoktaSayisi);
        const olcek = Math.max(1, KAMERA.yakinlik / d.yakinlik);
        let gorunen = 0;
        for (let i = 1; i < adet; i++) {
          sekmeNesne.position.set(th.yol[i * 3], th.yol[i * 3 + 1] - TOP_YARICAP + d.delik.kaldirma + 0.006, th.yol[i * 3 + 2]);
          sekmeNesne.scale.setScalar(olcek * (i === th.sekme ? 2.2 : 1));
          sekmeNesne.updateMatrix();
          yolNoktalari.setMatrixAt(gorunen++, sekmeNesne.matrix);
        }
        yolNoktalari.count = gorunen;
        yolNoktalari.instanceMatrix.needsUpdate = true;
        yolNoktalari.visible = gorunen > 0;
        d.sekmeYolu = gorunen;
      }
    } else if (tg) {
      tg.visible = false;
    }
    if (!d.tahminGorunur) {
      if (sekmeRef.current) sekmeRef.current.visible = false;
      d.sekmeYolu = 0;
    }

    // --- Kutlama (Kemal, 19 Kasım): top deliğe düşünce bayrak delikten kalkar, daha geniş dalgalanır; deliğin
    // çevresinde iki ince halka açılıp kaybolur. Kısa ve sakin; konfeti, ses, titreşim yok. Değerler DENEME.
    if (d.kutlama >= 0) d.kutlama = d.kutlamaDur === null ? d.kutlama + gecen : Math.min(d.kutlama + gecen, d.kutlamaDur);
    const kt = d.kutlama;
    let dalgaCarpani = 1 + ORTAM.bayrakEsinti * (RUZGAR.esinti.value - 0.5);
    d.bayrakKalkis = 0;
    if (kt >= 0) {
      const o = Math.min(1, kt / KUTLAMA.kalkisSuresi);
      // Yumuşak kalkış: sona doğru yavaşlar, hafifçe aşıp yerine oturur.
      const yumusak = 1 + 2.2 * Math.pow(o - 1, 3) + 1.2 * Math.pow(o - 1, 2);
      d.bayrakKalkis = KUTLAMA.kalkis * yumusak;
      dalgaCarpani *= 1 + (KUTLAMA.dalga - 1) * Math.exp(-kt / KUTLAMA.dalgaSonme);
    }
    halkaRef.current.forEach((halka, i) => {
      if (!halka) return;
      const o = kt < 0 ? -1 : (kt - i * KUTLAMA.halkaGecikme) / KUTLAMA.halkaSuresi;
      halka.visible = o >= 0 && o < 1;
      if (!halka.visible) return;
      const acilma = 1 - Math.pow(1 - o, 3);
      halka.scale.setScalar(1 + (KUTLAMA.halkaCap / (2 * r) - 1) * acilma);
      (halka.material as Material).opacity = 0.85 * (1 - o) * (1 - o);
    });

    // --- Bayrak: top deliğin dibindeyken kalkar (topun önünü kapatmasın); kutlamada geri gelir.
    if (bayrakRef.current) {
      bayrakRef.current.visible = kt >= 0 || Math.hypot(t.x - c.x, t.z - c.z) > 0.45;
      bayrakRef.current.position.y = d.bayrakKalkis;
    }

    // --- Bayrak: hafif rüzgâr (esintiyle büyür)
    if (bayrakRef.current?.visible) bayrakDalgalandir(bayrakGeo, s.clock.elapsedTime, dalgaCarpani);

    // --- Kalite: kare hızı düşükse gölgeler kapanır (bir kez; o açılış için)
    const o = olcum.current;
    if (!o.bitti) {
      if (o.bekleme > 0) o.bekleme -= gecen;
      else {
        o.sure += gecen;
        o.kare += 1;
        if (o.sure >= GORUNUS.olcumSuresi) {
          o.dusuk = o.kare / o.sure < GORUNUS.golgeKapatFps ? o.dusuk + 1 : 0;
          o.sure = 0;
          o.kare = 0;
          if (o.dusuk >= 2) {
            o.bitti = true;
            golgeKapandi = true;
            isik.castShadow = false;
            isik.shadow.map?.dispose();
            isik.shadow.map = null;
            d.cizim.golge = false;
            d.cizim.dokuMB = dokuBellegi([...yuklenen, gamze, fileDokusu()], 0);
          }
        }
      }
    }

    d.cizim.doku = s.gl.info.memory.textures;
    d.cizim.cagri = s.gl.info.render.calls;
    d.cizim.ucgen = s.gl.info.render.triangles;
    d.cizim.kare = gecen;
    kare(d);
  });

  return (
    <>
      {/* Işık: sakin gün ışığı. Tek güneş (gölge veren tek ışık) ve gökten, yerden gelen dolgu. Değerler DENEME. */}
      <hemisphereLight args={[GORUNUS.gokRenk, GORUNUS.yerRenk, GORUNUS.dolguGuc]} />
      <primitive
        object={isik}
        position={[ox + GORUNUS.gunesYon[0], GORUNUS.gunesYon[1], oz + GORUNUS.gunesYon[2]]}
        color={GORUNUS.gunesRenk}
        intensity={GORUNUS.gunesGuc}
        castShadow={!golgeKapandi}
        shadow-mapSize={[GORUNUS.golgeBoyu, GORUNUS.golgeBoyu]}
        shadow-camera-left={-yari}
        shadow-camera-right={yari}
        shadow-camera-top={yari}
        shadow-camera-bottom={-yari}
        shadow-camera-near={GUNES_UZAKLIK - 25}
        shadow-camera-far={GUNES_UZAKLIK + 25}
        shadow-bias={-0.0001}
        shadow-normalBias={0.008}
        shadow-radius={GORUNUM_DENEMESI.yeni ? GORUNUM_DENEMESI.golgeYumusaklik : 1}
      />
      {/* Işığın baktığı yer sahnede durmalı; yoksa güneş deliğe değil stadın köşesine bakar (gölge kutusu kayar). */}
      <primitive object={isik.target} position={[ox, 0, oz]} />
      {/* Engeller: top arkalarında kalınca topun çevresinde şeffaflaşır (seffaflik.ts). File zaten ağ; dışarıda. */}
      <group ref={engelRef}>
        {!kapali && <StatModeli no={delik.no} dokular={dokular} />}
        {koltuklar.length > 0 && <KutuYigini kutular={koltuklar} />}
        {/* 13'te kenar yok (odanın duvarları ve dolaplar) */}
        {bordurler.length > 0 && <Bordurler kutular={bordurler} dokular={dokular} rk={rk} />}
        <Huniler delik={delik} />
        <SeffafGrup>
          {delik.no === 2 && <MiniKaleVeTopFilesi />}
          {delik.no === 5 && <BarajMankenleri />}
          {delik.veri.vurguKenar && <VurguKenar a={delik.veri.vurguKenar[0]} b={delik.veri.vurguKenar[1]} y={delik.bordurler[0].y} />}
          {(delik.no === 8 || delik.no === 9) && <Kopru />}
          {delik.no === 9 && <SahaKenariBanklari />}
          {delik.no === 14 && <DusOdasi />}
          {delik.no === 12 && <Tunel />}
          {(delik.no === 12 || delik.no === 16) && <KapaliKoltuklar no={delik.no} />}
          {delik.no === 13 && <SoyunmaOdasi />}
          {delik.no === 15 && <KapiYeri kanat={!delik.dunya.hareketli} />}
          {delik.no === 16 && !delik.dunya.hareketli && <KapaliTribunBlok />}
          {delik.no === 17 && !delik.dunya.hareketli && <BayrakKolu />}
          {delik.no === 18 && !delik.dunya.hareketli && <FinalEngelleri />}
          {/* Hareketli engeller (5 Aralık 2026; src/oyun/hareketli.ts): kapı, kayan bloklar, dönen kollar */}
          {delik.dunya.hareketli && <HareketliEngeller hareketli={delik.dunya.hareketli as HareketliDelik} />}
          {delik.veri.birikinti && <Birikinti n={delik.veri.birikinti.n} r={delik.veri.birikinti.r} />}
        </SeffafGrup>
      </group>
      {/* 10: yarı saydam çatılar (engel değil, top altından geçer); 11: direğin dibindeki kum (zemin) */}
      {delik.no === 10 && <SaydamCatilar />}
      {(delik.no === 12 || delik.no === 16) && <KapaliSaydamCati />}
      {delik.veri.kum && <Kum n={delik.veri.kum.n} r={delik.veri.kum.r} />}
      {!kapali && <KaleFilesi />}
      {kapali && <color attach="background" args={[renk.kremKoyu]} />}

      {/* Başlangıç işareti: krem halka (çap WMF beton pistteki gibi 30 cm) */}
      <mesh position={[delik.baslangic[0], delik.baslangicY + delik.kaldirma + 0.003, delik.baslangic[2]]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[WMF.baslangicDairesi / 2 - 0.012, WMF.baslangicDairesi / 2, 40]} />
        <meshBasicMaterial color={renk.krem} />
      </mesh>

      {/* Delik: koyu daire ve çevresinde ince halka; bayrak */}
      <mesh position={[c.x, isaretY + 0.002, c.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[r, 32]} />
        <meshBasicMaterial color={renk.lacivert} />
      </mesh>
      <mesh position={[c.x, isaretY + 0.003, c.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[r, r + 0.008, 32]} />
        <meshBasicMaterial color={renk.krem} />
      </mesh>
      <group ref={bayrakRef}>
        <mesh position={[c.x, isaretY + DENEME.bayrakBoy / 2, c.z]} castShadow>
          <cylinderGeometry args={[0.008, 0.008, DENEME.bayrakBoy, 8]} />
          <meshStandardMaterial color={renk.lacivert} />
        </mesh>
        <mesh position={[c.x, isaretY + DENEME.bayrakBoy - 0.08, c.z]} geometry={bayrakGeo} castShadow frustumCulled={false}>
          <meshStandardMaterial color={vurguRengi(rk)} roughness={0.9} side={DoubleSide} />
        </mesh>
      </group>

      {/* Kutlama halkaları: deliğin çevresinde açılıp kaybolur (çimde krem, betonda lacivert) */}
      {[0, 1].map((i) => (
        <mesh
          key={i}
          ref={(ag) => {
            halkaRef.current[i] = ag;
          }}
          position={[c.x, isaretY + 0.004, c.z]}
          rotation={[-Math.PI / 2, 0, 0]}
          visible={false}
          renderOrder={3}
        >
          <ringGeometry args={[r + 0.006, r + 0.018, 48]} />
          <meshBasicMaterial color={delik.kaldirma > 0 ? renk.krem : renk.lacivert} transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}

      {/* Arka plan: gökyüzü, çevredeki mahalle, ağaçlar, uzakta ada ve deniz (engel değil; gölgeye girmez) */}
      {!kapali && <ArkaPlan dusuk={() => golgeKapandi} />}

      {/* Maçsız gün: kuşlar ve uzakta birkaç kişi (rüzgâr ağaçta, çimde ve bayrakta) */}
      {!kapali && <Ortam delik={delik} hal={durum.ortam} dusuk={() => golgeKapandi} />}

      {/* Kolay mod: topun duracağı yer (halka; top dışarı çıkacaksa kiremit). Engellerin arkasında da görünür. */}
      <group ref={tahminRef} visible={false} renderOrder={10}>
        <mesh ref={tahminHalkaRef} rotation={[-Math.PI / 2, 0, 0]} renderOrder={10}>
          <ringGeometry args={[TOP_YARICAP * 2.2, TOP_YARICAP * 3.2, 32]} />
          <meshBasicMaterial color={renk.krem} depthTest={false} transparent />
        </mesh>
        <mesh ref={tahminNoktaRef} rotation={[-Math.PI / 2, 0, 0]} renderOrder={10}>
          <circleGeometry args={[TOP_YARICAP * 0.7, 16]} />
          <meshBasicMaterial color={renk.lacivert} depthTest={false} transparent />
        </mesh>
        {/* Renk körlüğü modu: dışarı çıkacak topun yerinde çarpı */}
        <group ref={tahminCarpiRef} visible={false}>
          {[Math.PI / 4, -Math.PI / 4].map((a) => (
            <mesh key={a} rotation={[-Math.PI / 2, 0, a]} renderOrder={10}>
              <planeGeometry args={[TOP_YARICAP * 3.6, TOP_YARICAP * 0.7]} />
              <meshBasicMaterial color={RENK_KORLUGU.mavi} depthTest={false} transparent />
            </mesh>
          ))}
        </group>
      </group>
      {/* Kolay mod: sekme çizgisi (topun yolu noktalarla; Kemal, 9 Aralık 2026). Engellerin arkasında da görünür. */}
      <instancedMesh ref={sekmeRef} args={[undefined, undefined, VURUS.sekmeNoktaSayisi]} visible={false} renderOrder={12} frustumCulled={false}>
        <circleGeometry args={[TOP_YARICAP * 0.45, 12]} />
        <meshBasicMaterial color={renk.krem} depthTest={false} transparent opacity={0.95} />
      </instancedMesh>

      {/* Top */}
      <mesh ref={topRef} castShadow>
        <sphereGeometry args={[TOP_YARICAP, 40, 28]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.38} normalMap={gamze} envMap={gok} envMapIntensity={0.55} />
      </mesh>

      {/* Engelin arkasındaki top: silüeti (dolu daire, lacivert dış hat) engellerin önünde çizilir. */}
      <group ref={siluetRef} visible={false} renderOrder={11}>
        <mesh renderOrder={11}>
          <circleGeometry args={[TOP_YARICAP * 1.18, 28]} />
          <meshBasicMaterial color={renk.lacivert} depthTest={false} depthWrite={false} transparent opacity={0} />
        </mesh>
        <mesh renderOrder={12}>
          <circleGeometry args={[TOP_YARICAP, 28]} />
          <meshBasicMaterial color="#FFFFFF" depthTest={false} depthWrite={false} transparent opacity={0} />
        </mesh>
      </group>
      {/* Engelin arkasındaki top: topun çevresinde ince krem halka, engellerin önünde çizilir. */}
      <mesh ref={seffafHalkaRef} visible={false} renderOrder={11}>
        <ringGeometry args={[TOP_YARICAP * (SEFFAFLIK.halkaBoy - 0.35), TOP_YARICAP * SEFFAFLIK.halkaBoy, 32]} />
        <meshBasicMaterial color={renk.krem} depthTest={false} depthWrite={false} transparent opacity={0} />
      </mesh>
      {/* Engelin arkasındaki delik: deliğin çevresinde aynı halka (rengi aynı ayardan). */}
      <mesh ref={delikHalkaRef} visible={false} renderOrder={11}>
        <ringGeometry args={[r * (SEFFAFLIK.halkaBoy - 0.35), r * SEFFAFLIK.halkaBoy, 32]} />
        <meshBasicMaterial color={renk.krem} depthTest={false} depthWrite={false} transparent opacity={0} />
      </mesh>

      {/* Vuruş göstergesi denemesi (yalnız ?gosterge=1|2|3; src/oyun/VurusGostergesi.tsx) */}
      <VurusGostergesi durum={durum} />
      {/* Nişan oku (kiremit) ve geri çekme çizgisi (lacivert) */}
      <group ref={okRef} visible={false}>
        <mesh ref={govdeRef}>
          <boxGeometry args={[1, 0.004, DENEME.nisanKalinlik]} />
          <meshBasicMaterial color={vurguRengi(rk)} />
        </mesh>
        <mesh ref={ucRef} geometry={ucgen}>
          <meshBasicMaterial color={vurguRengi(rk)} side={DoubleSide} />
        </mesh>
        <mesh ref={cekmeRef}>
          <boxGeometry args={[1, 0.004, 0.01]} />
          <meshBasicMaterial color={renk.lacivert} transparent opacity={0.7} />
        </mesh>
      </group>
    </>
  );
}
