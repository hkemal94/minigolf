import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, type Group, type Material, type Mesh } from 'three';
import { TOP_YARICAP } from '../maket/olculer';
import { renk } from '../sahne/renkler';
import { RENK_KORLUGU, VURUS } from './ayarlar';
import type { Dunya, Top } from './fizik';
import { tahminEt, type Tahmin } from './tahmin';

// VURUŞ GÖSTERGESİ (Kemal, 9 Aralık 2026: "ince kırmızı çizgi beğenilmedi, topun ne kadar gideceği anlaşılmıyor"; denenen üç
// seçenekten sonra "seçenek 1 kalıcı olsun"). Kalın ok: güç arttıkça dolar, rengi yeşilden sarıya, sonra kiremide döner; arkasında
// en çok güçteki boyu soluk görünür. Topun duracağı yer oyunun kendi fiziğiyle hesaplanır (kolay moddaki gibi, sekmeler dahil);
// ekranda topun altında "yaklaşık X m" diye yazılır (hareketli engeller hesap ile vuruş arasında yer değiştirebilir).
// Stadyum (src/oyun/Sahne.tsx) ve Fener (src/fener/Oyna.tsx) turları aynı göstergeyi kullanır. Bütün değerler DENEME.

export const VURUS_GOSTERGESI = {
  // DENEME · Rengin üç durağı: az güç, orta güç, tam güç. Yeşil ve sarı marka kitinde yok (sahada görünsün diye açık ton);
  // kiremit marka renginin kendisi.
  yesil: '#6CC17A', // DENEME
  sari: '#F2C14E', // DENEME
  kiremit: renk.kiremit,
  // DENEME · Renk körlüğü modunda (Ayarlar → Görünüm) aynı üç durak o modun paletinden: açık mavi, sarı, turuncu
  // (kırmızı-yeşil ayrımına dayanmaz; src/oyun/ayarlar.ts → RENK_KORLUGU).
  rkAz: RENK_KORLUGU.acikMavi, // DENEME
  rkOrta: '#F0E442', // DENEME
  rkTam: RENK_KORLUGU.turuncu,
  // DENEME · Okun gövde kalınlığı ve ucunun eni, boyu (m; başlangıç yakınlığında).
  okKalinlik: 0.05,
  okUcEn: 0.13,
  okUcBoy: 0.12,
  // DENEME · Arkadaki en çok güç izinin opaklığı.
  izOpaklik: 0.4,
  // DENEME · Hareketli engel varsa tahmin saniyede birkaç kez yenilenir.
  yenileme: 0.25,
} as const;

const G = VURUS_GOSTERGESI;
const DURAKLAR = {
  normal: [new Color(G.yesil), new Color(G.sari), new Color(G.kiremit)],
  rk: [new Color(G.rkAz), new Color(G.rkOrta), new Color(G.rkTam)],
};
// Güce göre renk: 0 ilk durak, 0,5 orta, 1 son (arası yumuşak).
export function gucRengi(guc: number, hedef: Color, renkKorlugu = false): Color {
  const [a, b, c] = renkKorlugu ? DURAKLAR.rk : DURAKLAR.normal;
  return guc < 0.5 ? hedef.copy(a).lerp(b, guc / 0.5) : hedef.copy(b).lerp(c, (guc - 0.5) / 0.5);
}

// Yere yatık üçgen: tabanı okun gövdesine dik, ucu ileri (x yönü).
function ucGeometrisi() {
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute([0, 0, -G.okUcEn / 2, 0, 0, G.okUcEn / 2, G.okUcBoy, 0, 0], 3));
  g.computeVertexNormals();
  return g;
}

// "yaklaşık X m" yazısının ekrandaki ortası: topun, okun tersi tarafında (top: topun ekrandaki yeri, ok: okun önündeki bir nokta).
const YAZI_ARASI = 30; // DENEME · topun ortasından yazının ortasına (piksel)
export function gostergeYazisiYeri(tx: number, ty: number, ox: number, oy: number): [number, number] {
  const dx = ox - tx;
  const dy = oy - ty;
  const boy = Math.hypot(dx, dy);
  if (boy < 1) return [tx, ty + YAZI_ARASI];
  return [tx - (dx / boy) * YAZI_ARASI, ty - (dy / boy) * YAZI_ARASI];
}

// Göstergenin her karede okuduğu durum (iki turun sahnesi kendi durumundan doldurur).
export type GostergeDurumu = {
  top: Top;
  nisan: { aktif: boolean; yonX: number; yonZ: number; guc: number };
  dunya: Dunya;
  kaldirma: number; // topun çizimdeki yükseklik farkı (m; Stadyum'da delik kaldırması, Fener'de 0)
  acik: boolean; // vuruş kilitli değil (sahne başka bir şey göstermiyor)
  olcek: number; // uzaklaşınca ok ekranda incelmesin diye kalınlık çarpanı
  renkKorlugu: boolean;
};

type Onbellek = { yonX: number; yonZ: number; guc: number; zaman: number; t: Tahmin };

// Bir ok: gövde (kutu, boyu ölçekle) ve uç. Yere yatık; grup topun dibinde, x yönü nişan yönü.
function Ok({ govdeRef, ucRef, renkDegeri, opaklik = 1, sira }: { govdeRef: React.RefObject<Mesh | null>; ucRef: React.RefObject<Mesh | null>; renkDegeri: string; opaklik?: number; sira: number }) {
  const uc = useMemo(ucGeometrisi, []);
  return (
    <>
      <mesh ref={govdeRef} renderOrder={sira}>
        <boxGeometry args={[1, 0.004, G.okKalinlik]} />
        <meshBasicMaterial color={renkDegeri} transparent opacity={opaklik} depthTest={false} depthWrite={false} />
      </mesh>
      <mesh ref={ucRef} geometry={uc} renderOrder={sira}>
        <meshBasicMaterial color={renkDegeri} side={DoubleSide} transparent opacity={opaklik} depthTest={false} depthWrite={false} />
      </mesh>
    </>
  );
}

// Oku verilen boya getirir (bas: topun önünden başlangıç; kalınlık ekranda aynı kalsın diye olcek).
function okBoyu(govde: Mesh | null, uc: Mesh | null, bas: number, boy: number, olcek: number) {
  const govdeBoy = Math.max(0.001, boy - G.okUcBoy * olcek);
  if (govde) {
    govde.scale.set(govdeBoy, 1, olcek);
    govde.position.x = bas + govdeBoy / 2;
  }
  if (uc) {
    uc.scale.setScalar(olcek);
    uc.position.x = bas + govdeBoy;
  }
}

// oku: göstergenin durumu (her karede). mesafe: topun duracağı yere yaklaşık uzaklık (m; gösterge görünmüyorken -1).
export function VurusGostergesi({ oku, mesafe }: { oku: () => GostergeDurumu; mesafe: (m: number) => void }) {
  const okGrup = useRef<Group>(null);
  const izGovde = useRef<Mesh>(null);
  const izUc = useRef<Mesh>(null);
  const doluGovde = useRef<Mesh>(null);
  const doluUc = useRef<Mesh>(null);
  const onbellek = useRef<Onbellek | null>(null);
  const renkYardim = useMemo(() => new Color(), []);

  useFrame(() => {
    const d = oku();
    const t = d.top;
    const n = d.nisan;
    const gorunur = n.aktif && n.guc > 0 && t.duruyor && d.acik;
    if (okGrup.current) okGrup.current.visible = gorunur;
    if (!gorunur) {
      mesafe(-1);
      return;
    }

    // Topun duracağı yer (nişan değişince yeniden; hareketli engel varsa saniyede birkaç kez).
    const hz = d.dunya.hareketli?.zaman ?? 0;
    const o = onbellek.current;
    if (!o || o.yonX !== n.yonX || o.yonZ !== n.yonZ || o.guc !== n.guc || Math.abs(hz - o.zaman) > G.yenileme) {
      onbellek.current = { yonX: n.yonX, yonZ: n.yonZ, guc: n.guc, zaman: hz, t: tahminEt(d.dunya, t, n.yonX, n.yonZ, n.guc) };
    }
    const th = onbellek.current!.t;
    mesafe(Math.hypot(th.x - t.x, th.z - t.z));

    const g = okGrup.current!;
    g.position.set(t.x, t.y + d.kaldirma - TOP_YARICAP + 0.006, t.z);
    g.rotation.y = Math.atan2(-n.yonZ, n.yonX);
    // Arkada en çok güçteki boy (soluk krem), önde güce göre dolan renkli ok.
    const bas = TOP_YARICAP * 1.6;
    okBoyu(izGovde.current, izUc.current, bas, VURUS.okEnCok, d.olcek);
    okBoyu(doluGovde.current, doluUc.current, bas, VURUS.okEnAz + (VURUS.okEnCok - VURUS.okEnAz) * n.guc, d.olcek);
    gucRengi(n.guc, renkYardim, d.renkKorlugu);
    for (const m of [doluGovde.current, doluUc.current]) if (m) (m.material as Material & { color: Color }).color.copy(renkYardim);
  });

  return (
    <group ref={okGrup} visible={false}>
      <Ok govdeRef={izGovde} ucRef={izUc} renkDegeri={renk.krem} opaklik={G.izOpaklik} sira={13} />
      <Ok govdeRef={doluGovde} ucRef={doluUc} renkDegeri={G.yesil} sira={14} />
    </group>
  );
}
