import { useMemo } from 'react';
import { Color, ConeGeometry, DoubleSide, IcosahedronGeometry, Mesh, MeshStandardMaterial } from 'three';
import { birlestir } from '../sahne/GunIsigi';
import { GORUNUS } from '../oyun/ayarlar';
import { dokuluMalzeme } from '../oyun/dokular';
import { Parcalar, golgeli, kutuGeo, levha, useDokular } from '../zeytinyagi/ZeytinyagiTuru';
import { PIST, RENK } from './plan';
import { ANAHTAR_DOLABI, ARALIKLAR, AVLU_SAKSI, AVLU_SERVI, ARKA_X, BANKO, BANKOLAR, BOLME, BOLMELER, DELIK15, KENAR15, KORIDOR, PERSONEL_X, PIST15, RENK15 } from './plan15';
import { Bayrak } from './LobiBar';
import { Y, duz, yapici } from './icYapi';
import { YUMUSAK, yumusakDortgen } from '../sahne/yumusak';

// 15. deliğin sahnesi: Reception, Concierge ve Bell team bankolarının önü; çatısız maket (14'ün dili). Kaynaklar plan15.ts'in başında.
// Yazı, tabela yok. Görünüşteki her şey DENEME.
export function Bankolar() {
  const dokular = useDokular();
  const { parcalar, zemin } = useMemo(() => {
    const y = yapici(dokular);
    const Z: Mesh[] = [];
    const K = KORIDOR;
    const doseme = dokuluMalzeme(dokular, 'beton', new Color(RENK15.zemin), 0.9, 0.2);
    Z.push(golgeli(new Mesh(kutuGeo(PERSONEL_X, K.x1, Y - 0.12, Y, K.z0, K.z1, 2), doseme), false));
    Z.push(golgeli(new Mesh(kutuGeo(-60, 60, Y - 0.4, Y - 0.13, -70, 50, GORUNUS.dokuBoyu.cim * 1.6), dokuluMalzeme(dokular, 'cim', new Color(RENK15.cim), 0.95)), false));

    // Avluya bakan boydan camın dikmeleri (cam aşağıda, saydam; kesik).
    const n = Math.round((K.z1 - K.z0) / 1.5);
    for (let i = 0; i <= n; i++) {
      const z = K.z0 + ((K.z1 - K.z0) * i) / n;
      y.kutu(K.x1, K.x1 + 0.12, Y, 1.5, z - 0.04, z + 0.04, y.silme);
    }
    y.kutu(K.x1 - 0.04, K.x1 + 0.16, Y - 0.12, 0.12, K.z0, K.z1, y.silme);
    y.kutu(K.x1 - 0.02, K.x1 + 0.14, 1.44, 1.5, K.z0, K.z1, y.silme);
    // Bankoların arkasındaki duvar.
    y.duvarCizgisi([[ARKA_X, K.z1], [ARKA_X, K.z0]], -1);
    y.duvarCizgisi([[PERSONEL_X, K.z1], [PERSONEL_X, K.z0]], -1); // otelin dış duvarı

    // Bankolar: önde yüksek tezgâh (piste bakan yüzü fizikteki duvar), arkada alçak masa, arkada dolap.
    const ust = duz(RENK15.ust, 0.5);
    const dolap = dokuluMalzeme(dokular, 'ahsap', new Color(RENK15.dolap), 0.8);
    const B = BANKO;
    for (const b of BANKOLAR) {
      const m = duz(RENK15[b.renk], 0.8);
      const t = YUMUSAK.tezgah;
      y.govde(yumusakDortgen(B.onX - B.onEn, B.onX, b.z0, b.z1, t), Y - 0.05, B.boy - 0.02, m);
      y.govde(yumusakDortgen(B.onX - B.onEn - 0.04, B.onX + 0.04, b.z0 - 0.03, b.z1 + 0.03, t), B.boy - 0.06, B.boy, ust);
      y.govde(yumusakDortgen(B.onX - B.onEn - B.masaEn, B.onX - B.onEn + 0.1, b.z0 + 0.1, b.z1 - 0.1, 0.1), Y - 0.05, B.masaBoy - 0.02, m);
      y.govde(yumusakDortgen(B.onX - B.onEn - B.masaEn - 0.03, B.onX - B.onEn + 0.1, b.z0 + 0.07, b.z1 - 0.07, 0.1), B.masaBoy - 0.05, B.masaBoy, ust);
      // Yüzdeki ince panolar (aynı renk, bir ton açık çizgi).
      const adet = Math.round((b.z1 - b.z0) / 1.1);
      for (let i = 1; i < adet; i++) y.kutu(B.onX, B.onX + 0.008, 0.1, B.boy - 0.14, b.z0 + ((b.z1 - b.z0) * i) / adet - 0.012, b.z0 + ((b.z1 - b.z0) * i) / adet + 0.012, ust, false);
      const orta = (b.z0 + b.z1) / 2;
      y.yumusak(ARKA_X + 0.05, ARKA_X + 0.4, Y - 0.05, 1.0, b.z0 + 0.3, orta - 0.8, dolap);
      y.yumusak(ARKA_X + 0.05, ARKA_X + 0.4, Y - 0.05, 1.0, orta + 0.8, b.z1 - 0.3, dolap);
    }
    for (const z of BOLMELER) y.yumusak(BOLME.x0, BOLME.x1, Y - 0.05, BOLME.boy, z - BOLME.kalinlik / 2, z + BOLME.kalinlik / 2, y.duvarM);
    // Anahtar dolabı (Kemal, 30 Kasım, B2): 4 × 5 kanca; numara yazılmaz.
    const A = ANAHTAR_DOLABI;
    y.yumusak(A.x0, A.x1, Y - 0.05, A.boy, A.z0, A.z1, dolap, YUMUSAK.kucuk);
    const pirinc = duz(RENK15.anahtar, 0.4);
    for (let i = 0; i < 5; i++) for (let k = 0; k < 4; k++) y.kutu(A.x0 + 0.24 + i * 0.28 - 0.025, A.x0 + 0.24 + i * 0.28 + 0.025, 0.85 + k * 0.25, 0.97 + k * 0.25, A.z1, A.z1 + 0.02, pirinc, false);
    // Avludaki servi ve saksı (17'deki yerinde).
    const cali = new MeshStandardMaterial({ color: RENK.cali, roughness: 1, flatShading: true });
    const servi = new ConeGeometry(0.75, 5.2, 7).toNonIndexed();
    servi.translate(AVLU_SERVI[0], 3.0, AVLU_SERVI[1]);
    y.L.push(golgeli(new Mesh(servi, cali)));
    const [sx, sz] = AVLU_SAKSI;
    y.yumusak(sx - 0.4, sx + 0.4, Y - 0.15, 0.5, sz - 0.4, sz + 0.4, duz(RENK.saksi));
    const top = new IcosahedronGeometry(0.48, 1);
    top.translate(sx, 0.9, sz);
    y.L.push(golgeli(new Mesh(top, cali)));
    const zeminler = birlestir(Z);
    for (const o of zeminler) o.userData.engelDegil = true;
    return { parcalar: birlestir(y.L), zemin: zeminler };
  }, [dokular]);
  const K = KORIDOR;
  return (
    <group>
      <Parcalar parcalar={zemin} />
      <Parcalar parcalar={parcalar} />
      <mesh position={[K.x1 + 0.06, 0.78, (K.z0 + K.z1) / 2]} rotation-y={Math.PI / 2} renderOrder={1} userData={{ engelDegil: true }}>
        <planeGeometry args={[K.z1 - K.z0, 1.32]} />
        <meshStandardMaterial color={RENK15.cam} roughness={0.15} transparent opacity={0.45} depthWrite={false} side={DoubleSide} />
      </mesh>
    </group>
  );
}

export function Pist15() {
  const dokular = useDokular();
  const parcalar = useMemo(() => {
    const y = yapici(dokular);
    y.L.push(golgeli(new Mesh(levha(PIST15, 0, PIST.kalinlik, 0.9), dokuluMalzeme(dokular, 'tas', new Color(RENK15.tas), 0.95)), false));
    y.kenar(KENAR15);
    for (const a of ARALIKLAR) y.kenar(a);
    return birlestir(y.L);
  }, [dokular]);
  return (
    <group>
      <Parcalar parcalar={parcalar} />
      <Bayrak x={DELIK15[0]} z={DELIK15[1]} />
    </group>
  );
}
