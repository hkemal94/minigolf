import { useMemo } from 'react';
import { Color, DoubleSide, Mesh } from 'three';
import { birlestir } from '../sahne/GunIsigi';
import { GORUNUS } from '../oyun/ayarlar';
import { dokuluMalzeme } from '../oyun/dokular';
import { Parcalar, golgeli, kutuGeo, levha, useDokular } from '../zeytinyagi/ZeytinyagiTuru';
import { PIST, type Nokta } from './plan';
import { PENCERE_EN } from './plan14';
import { AYAK, AYAKLAR, DELIK13, DUVARLAR13, KENAR13, MASA13, MASALAR13, MUTFAK_CAMI, PENCERELER13, PIST13, PIST_MASALARI, RENK13, ZEMIN13 } from './plan13';
import { Bayrak } from './LobiBar';
import { Y, duz, yapici } from './icYapi';
import { YUMUSAK, yumusat } from '../sahne/yumusak';

// Köşeleri yayla dönen ince tabla (ortası sıfırda).
function tablaGeo(en: number, boy: number) {
  const [x, z] = [en / 2, boy / 2];
  const kose: Nokta[] = [[-x, -z], [x, -z], [x, z], [-x, z]];
  return levha(yumusat(kose, kose, 0.12), 0.02, 0.04, 2);
}

// 13. deliğin sahnesi: restoran, sol kule dahil; çatısız maket (14'ün dili). Kaynaklar plan13.ts'in başında. Görünüşteki her şey DENEME.
export function Restoran() {
  const dokular = useDokular();
  const { parcalar, zemin } = useMemo(() => {
    const y = yapici(dokular);
    const Z: Mesh[] = [];
    Z.push(golgeli(new Mesh(levha(ZEMIN13, Y, 0.12, 2), dokuluMalzeme(dokular, 'beton', new Color(RENK13.zemin), 0.9, 0.2)), false));
    Z.push(golgeli(new Mesh(kutuGeo(-60, 60, Y - 0.4, Y - 0.12, -70, 50, 1.6), dokuluMalzeme(dokular, 'tas', new Color(RENK13.dis), 0.95, 0.8)), false));
    // Duvarlar: deniz cephesi pencereli (son çizginin son parçası), öbürleri düz.
    DUVARLAR13.forEach((n, i) => y.duvarCizgisi(i === 2 ? n.slice(0, -1) : n, 1));
    y.pencereliCephe(-3.5, -1, -14, 1, PENCERELER13, PENCERE_EN);
    // Mutfağın yanı: yarım duvar, üstü cam (cam aşağıda, saydam), ortada servis kapısı aralığı.
    const [a, b] = MUTFAK_CAMI;
    const orta = (a[1] + b[1]) / 2;
    y.kutu(8.5, 8.7, Y, 0.95, a[1], orta + 1, y.duvarM);
    y.kutu(8.5, 8.7, Y, 0.95, orta - 1, b[1], y.duvarM);
    for (const z of [a[1], orta + 1, orta - 1, b[1]]) y.kutu(8.53, 8.67, Y, 1.75, z - 0.05, z + 0.05, y.silme);
    y.kutu(8.53, 8.67, 1.7, 1.78, a[1], b[1], y.silme);

    // Masalar ve sandalyeler.
    const ortu = duz(RENK13.ortu, 0.8);
    const sandalye = duz(RENK13.sandalye);
    const govde = dokuluMalzeme(dokular, 'ahsap', new Color(RENK13.govde), 0.8);
    const M = MASA13;
    for (const [x, z] of MASALAR13) {
      y.silindir(x, z, 0.22, 0.05, Y, 0.1, govde);
      y.silindir(x, z, 0.05, 0.05, 0.1, M.boy - 0.03, govde, 8);
      y.tabla(x, z, M.r, M.boy - 0.05, M.boy, ortu);
      for (const [ux, uz] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
        const [cx, cz] = [x + ux * M.uzak, z + uz * M.uzak];
        y.yumusak(cx - M.yari, cx + M.yari, 0.34, 0.41, cz - M.yari, cz + M.yari, sandalye, YUMUSAK.kucuk);
        for (const i of [-1, 1]) for (const k of [-1, 1]) y.kutu(cx + i * M.yari, cx + i * (M.yari - 0.04), Y, 0.34, cz + k * M.yari, cz + k * (M.yari - 0.04), sandalye);
        if (ux) y.yumusak(cx + ux * M.yari, cx + ux * (M.yari - 0.05), 0.38, 0.86, cz - M.yari, cz + M.yari, sandalye, YUMUSAK.kucuk);
        else y.yumusak(cx - M.yari, cx + M.yari, 0.38, 0.86, cz + uz * M.yari, cz + uz * (M.yari - 0.05), sandalye, YUMUSAK.kucuk);
      }
    }
    // Pistteki masalar: ayaklar (engel) ve ayakların çevresindeki ince kuşak; tabla aşağıda, yarı saydam.
    const ayak = duz(RENK13.ayak, 0.6);
    for (const [x, z] of AYAKLAR) y.silindir(x, z, AYAK.yari, AYAK.yari, 0, AYAK.boy, ayak, 10);
    for (const m of PIST_MASALARI) {
      const [x0, x1, z0, z1] = [m.x - m.en / 2, m.x + m.en / 2, m.z - m.boy / 2, m.z + m.boy / 2];
      for (const z of [z0, z1]) y.kutu(x0, x1, AYAK.boy - 0.07, AYAK.boy, z - 0.025, z + 0.025, ayak);
      for (const x of [x0, x1]) y.kutu(x - 0.025, x + 0.025, AYAK.boy - 0.07, AYAK.boy, z0, z1, ayak);
    }
    const zeminler = birlestir(Z);
    for (const o of zeminler) o.userData.engelDegil = true;
    return { parcalar: birlestir(y.L), zemin: zeminler };
  }, [dokular]);
  // Pistteki masaların tablası: dört köşesi yuvarlak.
  const tablalar = useMemo(() => PIST_MASALARI.map((m) => tablaGeo(m.en + 0.16, m.boy + 0.16)), []);
  const [a, b] = MUTFAK_CAMI;
  return (
    <group>
      <Parcalar parcalar={zemin} />
      <Parcalar parcalar={parcalar} />
      {PIST_MASALARI.map((m, i) => (
        <mesh key={m.z} position={[m.x, AYAK.boy + 0.02, m.z]} renderOrder={2} userData={{ engelDegil: true }}>
          <primitive object={tablalar[i]} attach="geometry" />
          <meshStandardMaterial color={RENK13.ortu} roughness={0.8} transparent opacity={0.38} depthWrite={false} />
        </mesh>
      ))}
      <mesh position={[8.6, 1.32, (a[1] + b[1]) / 2]} rotation-y={Math.PI / 2} renderOrder={1} userData={{ engelDegil: true }}>
        <planeGeometry args={[a[1] - b[1], 0.75]} />
        <meshStandardMaterial color={RENK13.cam} roughness={0.15} transparent opacity={0.45} depthWrite={false} side={DoubleSide} />
      </mesh>
    </group>
  );
}

export function Pist13() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const y = yapici(dokular);
    y.L.push(golgeli(new Mesh(levha(PIST13, 0, PIST.kalinlik, GORUNUS.dokuBoyu.ahsap), dokuluMalzeme(dokular, 'ahsap', new Color(RENK13.tahta), 0.9)), false));
    y.kenar(KENAR13);
    return birlestir(y.L);
  }, [dokular]);
  return (
    <group>
      <Parcalar parcalar={parcalar} />
      <Bayrak x={DELIK13[0]} z={DELIK13[1]} />
    </group>
  );
}
