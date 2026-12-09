import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Object3D, Vector3, type Group, type InstancedMesh, type Material, type Mesh } from 'three';
import { TOP_YARICAP } from '../maket/olculer';
import { renk } from '../sahne/renkler';
import { KAMERA, VURUS } from './ayarlar';
import { tahminEt, type Tahmin } from './tahmin';
import type { Durum } from './Sahne';

// VURUŞ GÖSTERGESİ DENEMESİ (Kemal, 9 Aralık 2026: "ince kırmızı çizgi beğenilmedi, topun ne kadar gideceği anlaşılmıyor").
// Üç seçenek, yalnız adresle açılır; adres yoksa oyun eskisi gibi (ince ok). Karar Kemal'in.
//   ?gosterge=1  kalın ok: güç arttıkça dolar, rengi yeşilden sarıya, sonra kiremide döner; arkasında en çok güçteki boyu soluk görünür.
//   ?gosterge=2  zeminde topun duracağı yer (halka) ve kısa kesik yön izi.
//   ?gosterge=3  topun yanında dikey güç çubuğu ve kalın kısa yön oku.
// Üçünde de topun duracağı yer oyunun kendi fiziğiyle hesaplanır (kolay moddaki gibi, sekmeler dahil); ekranda "yaklaşık"
// diye yazılır (hareketli engeller hesap ile vuruş arasında yer değiştirebilir). Bütün değerler DENEME.

export type GostergeTuru = 0 | 1 | 2 | 3;
export const GOSTERGE: GostergeTuru = (() => {
  const v = Number(new URLSearchParams(window.location.search).get('gosterge'));
  return v === 1 || v === 2 || v === 3 ? v : 0;
})();

export const VURUS_GOSTERGESI = {
  // DENEME · Rengin üç durağı: az güç, orta güç, tam güç. Yeşil ve sarı marka kitinde yok (sahada görünsün diye açık ton);
  // kiremit marka renginin kendisi.
  yesil: '#6CC17A', // DENEME
  sari: '#F2C14E', // DENEME
  kiremit: renk.kiremit,
  // DENEME · 1: okun gövde kalınlığı ve ucunun eni, boyu (m; başlangıç yakınlığında).
  okKalinlik: 0.05,
  okUcEn: 0.13,
  okUcBoy: 0.12,
  // DENEME · 1: arkadaki en çok güç izinin opaklığı.
  izOpaklik: 0.4,
  // DENEME · 2: kesik yön izinin boyu, bir çizginin boyu ve boşluk (m).
  yonIzi: 0.6,
  kesik: 0.07,
  bosluk: 0.05,
  // DENEME · 3: kısa yön okunun boyu (m), çubuğun boyu ve eni (ekran pikseli), toptan uzaklığı (piksel).
  kisaOk: 0.3,
  cubukBoy: 86,
  cubukEn: 12,
  cubukAra: 30,
  // DENEME · Hareketli engel varsa tahmin saniyede birkaç kez yenilenir.
  yenileme: 0.25,
} as const;

const G = VURUS_GOSTERGESI;
const yesil = new Color(G.yesil);
const sari = new Color(G.sari);
const kiremit = new Color(G.kiremit);
// Güce göre renk: 0 yeşil, 0,5 sarı, 1 kiremit (arası yumuşak).
export function gucRengi(guc: number, hedef: Color): Color {
  return guc < 0.5 ? hedef.copy(yesil).lerp(sari, guc / 0.5) : hedef.copy(sari).lerp(kiremit, (guc - 0.5) / 0.5);
}

// Yere yatık üçgen: tabanı okun gövdesine dik, ucu ileri (x yönü).
function ucGeometrisi() {
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute([0, 0, -G.okUcEn / 2, 0, 0, G.okUcEn / 2, G.okUcBoy, 0, 0], 3));
  g.computeVertexNormals();
  return g;
}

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

export function VurusGostergesi({ durum }: { durum: Durum }) {
  const tur = GOSTERGE;
  const okGrup = useRef<Group>(null);
  const izGovde = useRef<Mesh>(null);
  const izUc = useRef<Mesh>(null);
  const doluGovde = useRef<Mesh>(null);
  const doluUc = useRef<Mesh>(null);
  const halkaGrup = useRef<Group>(null);
  const kesikRef = useRef<InstancedMesh>(null);
  const cubukGrup = useRef<Group>(null);
  const cubukDolu = useRef<Mesh>(null);
  const onbellek = useRef<Onbellek | null>(null);
  const yardim = useMemo(() => ({ renk: new Color(), nesne: new Object3D(), sag: new Vector3() }), []);
  const kesikSayisi = Math.ceil(G.yonIzi / (G.kesik + G.bosluk));

  useFrame(({ camera }) => {
    const d = durum;
    const t = d.top;
    const n = d.nisan;
    const gorunur = tur !== 0 && n.aktif && n.guc > 0 && t.duruyor && !d.kilitli;
    if (okGrup.current) okGrup.current.visible = gorunur && tur !== 2;
    if (halkaGrup.current) halkaGrup.current.visible = gorunur && tur === 2;
    if (kesikRef.current) kesikRef.current.visible = gorunur && tur === 2;
    if (cubukGrup.current) cubukGrup.current.visible = gorunur && tur === 3;
    d.gostergeMesafe = -1;
    if (!gorunur) return;

    // Topun duracağı yer (nişan değişince yeniden; hareketli engel varsa saniyede birkaç kez).
    const hz = d.delik.dunya.hareketli?.zaman ?? 0;
    const o = onbellek.current;
    if (!o || o.yonX !== n.yonX || o.yonZ !== n.yonZ || o.guc !== n.guc || Math.abs(hz - o.zaman) > G.yenileme) {
      onbellek.current = { yonX: n.yonX, yonZ: n.yonZ, guc: n.guc, zaman: hz, t: tahminEt(d.delik.dunya, t, n.yonX, n.yonZ, n.guc) };
    }
    const th = onbellek.current!.t;
    d.gostergeMesafe = Math.hypot(th.x - t.x, th.z - t.z);

    const ty = t.y + d.delik.kaldirma;
    const yer = ty - TOP_YARICAP + 0.006;
    const aci = Math.atan2(-n.yonZ, n.yonX);
    const olcek = Math.max(1, KAMERA.yakinlik / d.yakinlik); // uzaklaşınca ok ekranda incelmesin
    gucRengi(n.guc, yardim.renk);
    const bas = TOP_YARICAP * 1.6;

    if (tur === 1 || tur === 3) {
      const g = okGrup.current!;
      g.position.set(t.x, yer, t.z);
      g.rotation.y = aci;
      if (tur === 1) {
        // Arkada en çok güçteki boy (soluk krem), önde güce göre dolan renkli ok.
        okBoyu(izGovde.current, izUc.current, bas, VURUS.okEnCok, olcek);
        okBoyu(doluGovde.current, doluUc.current, bas, VURUS.okEnAz + (VURUS.okEnCok - VURUS.okEnAz) * n.guc, olcek);
        if (izGovde.current) izGovde.current.visible = true;
        if (izUc.current) izUc.current.visible = true;
      } else {
        okBoyu(doluGovde.current, doluUc.current, bas, G.kisaOk * olcek, olcek);
        if (izGovde.current) izGovde.current.visible = false;
        if (izUc.current) izUc.current.visible = false;
      }
      for (const m of [doluGovde.current, doluUc.current]) if (m) (m.material as Material & { color: Color }).color.copy(yardim.renk);
    }

    if (tur === 2) {
      const h = halkaGrup.current!;
      const [px, pz] = th.delikte ? [d.delik.dunya.delik.x, d.delik.dunya.delik.z] : [th.x, th.z];
      const py = th.delikte ? d.delik.dunya.delik.y : th.y - TOP_YARICAP;
      h.position.set(px, py + d.delik.kaldirma + 0.005, pz);
      h.scale.setScalar(olcek);
      // Kesik yön izi: topun önünden nişan yönünde kısa çizgiler.
      const k = kesikRef.current!;
      for (let i = 0; i < kesikSayisi; i++) {
        const uzak = bas + (i * (G.kesik + G.bosluk) + G.kesik / 2) * olcek;
        yardim.nesne.position.set(t.x + n.yonX * uzak, yer, t.z + n.yonZ * uzak);
        yardim.nesne.rotation.set(0, aci, 0);
        yardim.nesne.scale.set(G.kesik * olcek, 1, olcek);
        yardim.nesne.updateMatrix();
        k.setMatrixAt(i, yardim.nesne.matrix);
      }
      k.count = kesikSayisi;
      k.instanceMatrix.needsUpdate = true;
    }

    if (tur === 3) {
      // Dikey güç çubuğu: kameraya dönük, topun sağında; ekranda hep aynı boyda (piksel ölçüsü).
      const c = cubukGrup.current!;
      yardim.sag.set(1, 0, 0).applyQuaternion(camera.quaternion);
      c.position.set(t.x, ty, t.z).addScaledVector(yardim.sag, G.cubukAra / d.yakinlik);
      c.quaternion.copy(camera.quaternion);
      c.scale.setScalar(1 / d.yakinlik);
      const dolu = cubukDolu.current;
      if (dolu) {
        dolu.scale.y = Math.max(0.001, n.guc);
        dolu.position.y = (-G.cubukBoy / 2) * (1 - n.guc);
        (dolu.material as Material & { color: Color }).color.copy(yardim.renk);
      }
    }
  });

  if (tur === 0) return null;
  return (
    <>
      <group ref={okGrup} visible={false}>
        {tur === 1 && <Ok govdeRef={izGovde} ucRef={izUc} renkDegeri={renk.krem} opaklik={G.izOpaklik} sira={13} />}
        <Ok govdeRef={doluGovde} ucRef={doluUc} renkDegeri={G.yesil} sira={14} />
      </group>
      {tur === 2 && (
        <>
          {/* Topun duracağı yer: krem halka, lacivert dış çizgi ve ortada nokta */}
          <group ref={halkaGrup} visible={false}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={13}>
              <ringGeometry args={[TOP_YARICAP * 2.1, TOP_YARICAP * 3.6, 40]} />
              <meshBasicMaterial color={renk.lacivert} depthTest={false} depthWrite={false} transparent opacity={0.85} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={14}>
              <ringGeometry args={[TOP_YARICAP * 2.4, TOP_YARICAP * 3.3, 40]} />
              <meshBasicMaterial color={renk.krem} depthTest={false} depthWrite={false} transparent />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={14}>
              <circleGeometry args={[TOP_YARICAP * 0.6, 16]} />
              <meshBasicMaterial color={renk.lacivert} depthTest={false} depthWrite={false} transparent />
            </mesh>
          </group>
          <instancedMesh ref={kesikRef} args={[undefined, undefined, kesikSayisi]} visible={false} renderOrder={13} frustumCulled={false}>
            <boxGeometry args={[1, 0.004, 0.022]} />
            <meshBasicMaterial color={renk.krem} depthTest={false} depthWrite={false} transparent opacity={0.95} />
          </instancedMesh>
        </>
      )}
      {tur === 3 && (
        <group ref={cubukGrup} visible={false}>
          {/* Çubuk: lacivert çerçeve, krem iç, güce göre alttan dolan renk (ölçü piksel) */}
          <mesh renderOrder={13}>
            <planeGeometry args={[G.cubukEn + 4, G.cubukBoy + 4]} />
            <meshBasicMaterial color={renk.lacivert} depthTest={false} depthWrite={false} transparent />
          </mesh>
          <mesh renderOrder={14}>
            <planeGeometry args={[G.cubukEn, G.cubukBoy]} />
            <meshBasicMaterial color={renk.krem} depthTest={false} depthWrite={false} transparent />
          </mesh>
          <mesh ref={cubukDolu} renderOrder={15}>
            <planeGeometry args={[G.cubukEn, G.cubukBoy]} />
            <meshBasicMaterial color={G.yesil} depthTest={false} depthWrite={false} transparent />
          </mesh>
        </group>
      )}
    </>
  );
}
