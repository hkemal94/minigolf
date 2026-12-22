import { useLayoutEffect, useMemo, useRef } from 'react';
import { CanvasTexture, Color, DoubleSide, Object3D, RepeatWrapping, Shape, SRGBColorSpace, type InstancedMesh } from 'three';

import { renk } from '../sahne/renkler';
import { TARZ } from '../sahne/tarz';
import { StatSahnesi, EkranKonumu, type Kesim } from './StatSahnesi';
import { Bordur, Baslangic, Top, BayrakliDelik, KesikNisan, KalinCizgi, GucHalkasi } from './Pist';
import { DENEME, ESYA, MODEL, TOP_YARICAP } from './olculer';
import {
  ornekDelik,
  siraOn,
  siraY,
  MERDIVEN_X0,
  MERDIVEN_X1,
  KOPRU,
  KOPRU_BOY,
  KOPRU_INIS,
  KOPRU_AYAKLAR,
  BANKLAR,
  kopruY,
  BOS_KOLTUK,
  koltukX,
  koltukZ,
  DUS_BOY,
  DUS_EN,
  DUS_BOLMELER,
  HUNILER,
  MINI_KALE,
  TOP_FILESI,
  MANKENLER,
  TUNEL,
  TUNEL_KESIM,
  kapaliSiraOn,
  kapaliSiraY,
  SOYUNMA_BOY,
  SOYUNMA_EN,
  SOYUNMA_KAPI,
  SOYUNMA_BANKLARI,
  SOYUNMA_BANK_AYAKLARI,
  KAPI_BOY,
  KAPI_EN,
  KAPI_ACIKLIK,
  KAPI_KANAT,
  KAPI_DUVARI,
  BLOK16,
  KOL17,
  KOL17_GOBEK,
  KOL18,
  BLOK18,
  type Dikdortgen,
  type N3,
  type OrnekDelik,
} from './ornekDelikler';

// MAKET (öneri): yeni dille çizilen deliklerin 3B sahnesi. Oynanış değil; top atılmaz.

// Kamera topu yakından izler (Kemal, 18 Kasım 2026): top ve delik gerçek ölçüde olduğu için delik tek
// ekrana sığmaz; kamera topun yanındadır, deliğin yeri ekran kenarındaki okla ve küçük planla gösterilir.
// uzak: kameranın hedefe göre durduğu yön; ileri: hedefin toptan oyun yönüne kayması. Hepsi DENEME.
type Bakis = { uzak: N3; ileri: N3; zoom: number; golge: number };
// Adım 1 delikleri 3. delikle aynı uzaklıkta; kamera topun tam arkasına yakın durur ki ilerideki eşya
// (huniler, mini kale, köşe bayrağı, baraj) aynı ekrana girsin. Oyun yönü: 1, 4, 5 için -x; 2 için -z.
const eksiX = {
  genel: { uzak: [13.3, 17, 1.5], ileri: [-1.2, 0, -0.15], zoom: 200, golge: 6 },
  atis: { uzak: [13.3, 17, 1.5], ileri: [-0.5, 0, -0.05], zoom: 340, golge: 3 },
} satisfies { genel: Bakis; atis: Bakis };
const eksiZ = {
  genel: { uzak: [-1.5, 17, 13.3], ileri: [0.15, 0, -1.2], zoom: 200, golge: 6 },
  atis: { uzak: [-1.5, 17, 13.3], ileri: [0.05, 0, -0.5], zoom: 340, golge: 3 },
} satisfies { genel: Bakis; atis: Bakis };
const BAKISLAR: Record<number, { genel: Bakis; atis: Bakis }> = {
  1: eksiX,
  // 2: top filesi ve mini kale ekrana girsin diye kamera daha ileriye bakar ve biraz uzaklaşır (5 Aralık gece).
  2: { genel: { ...eksiZ.genel, ileri: [0.15, 0, -3.0], zoom: 115, golge: 8 }, atis: eksiZ.atis },
  4: eksiX,
  // 5: baraj 2,75 m ileride; ekrana girsin diye kamera biraz daha ileriye bakar.
  5: { genel: { ...eksiX.genel, ileri: [-1.75, 0, -0.1] }, atis: eksiX.atis },
  // 6: başlangıçta oyun yönü -z (tribüne doğru); korkuluk ve ilk basamak ekrana girsin diye ileriye bakar.
  // Atış anında oyun yönü +x (tribün boyunca).
  // Atış anında top korkuluğun arkasındaki dar yanda; kamera sahadan bakar ki korkuluğun borusu topu örtmesin.
  6: {
    genel: { ...eksiZ.genel, ileri: [0.1, 0, -1.75] },
    atis: { uzak: [-1.5, 17, 13.3], ileri: [0.38, 0, 0.05], zoom: 340, golge: 3 },
  },
  // 8: başlangıçta oyun yönü +x (oluk boyunca); atış anında -z (köprü boyunca).
  8: {
    genel: { uzak: [-12, 17, 4.45], ileri: [1.75, 0, -0.55], zoom: 200, golge: 6 },
    atis: { uzak: [-1.5, 17, 13.3], ileri: [0.05, 0, -0.6], zoom: 340, golge: 4 },
  },
  // 9: başlangıçta oyun yönü +x (koridor boyunca; köprünün ayağı ekrana girsin diye ileriye bakar);
  // atış anı ilk vuruş: nişan taş sırasındaki boşluğa.
  9: {
    genel: { uzak: [-12, 17, 4.45], ileri: [1.3, 0, -0.1], zoom: 200, golge: 7 },
    atis: { uzak: [-12, 17, 4.45], ileri: [0.42, 0, -0.35], zoom: 340, golge: 4 },
  },
  3: {
    genel: { uzak: [5.5, 17, -12.3], ileri: [-0.52, 0, 1.15], zoom: 200, golge: 5 },
    atis: { uzak: [5.5, 17, -12.3], ileri: [-0.19, 0, 0.42], zoom: 340, golge: 3 },
  },
  7: {
    genel: { uzak: [11.2, 19, 2.45], ileri: [-1.25, -0.25, -0.2], zoom: 200, golge: 5 },
    atis: { uzak: [11.2, 19, 2.45], ileri: [-0.4, 0, -0.085], zoom: 340, golge: 3 },
  },
  // 10: oyun yönü -z (sundurma boyunca). Kamera önerilen ilk vuruşun arkasından (duvara doğru) bakar: binanın duvarı
  // sağda; köşedeki direk topun arkasında kalır, topu örtmez.
  10: {
    genel: { uzak: [-5.5, 17, 12.3], ileri: [0.2, 0, -1.9], zoom: 200, golge: 6 },
    atis: { uzak: [-5.5, 17, 12.3], ileri: [0.32, 0, -0.62], zoom: 340, golge: 3 },
  },
  // 11: oyun yönü +z; kamera biraz doğudan bakar ki direğin gövdesi deliği örtmesin.
  11: {
    genel: { uzak: [3, 17, -13], ileri: [0, 0, 1.3], zoom: 200, golge: 6 },
    atis: { uzak: [3, 17, -13], ileri: [0.05, 0, 0.42], zoom: 340, golge: 3 },
  },
  14: {
    genel: { uzak: [-12, 17, 4.45], ileri: [1.2, 0, -0.45], zoom: 200, golge: 5 },
    atis: { uzak: [-12, 17, 4.45], ileri: [0.42, 0, -0.16], zoom: 340, golge: 3 },
  },
  // 12: oyun yönü sahadan tünele (+z'den 30° batıdan); kamera kolun arkasından, sahadan bakar.
  12: {
    genel: { uzak: [-6.2, 17, -11.3], ileri: [0.75, 0, 1.6], zoom: 200, golge: 6 },
    atis: { uzak: [-6.2, 17, -11.3], ileri: [0.25, 0, 0.5], zoom: 340, golge: 3 },
  },
  // 13 ve 15: odalar 14 gibi; oyun yönü +x.
  13: {
    genel: { uzak: [-12, 17, 4.45], ileri: [1.4, 0, -0.1], zoom: 200, golge: 5 },
    atis: { uzak: [-12, 17, 4.45], ileri: [0.42, 0, 0.1], zoom: 340, golge: 3 },
  },
  15: {
    genel: { uzak: [-12, 17, 4.45], ileri: [1.25, 0, -0.1], zoom: 200, golge: 5 },
    atis: { uzak: [-12, 17, 4.45], ileri: [0.42, 0, -0.05], zoom: 340, golge: 3 },
  },
  // 16: oyun yönü +x (üst sıra boyunca); kamera sahadan bakar, arka duvar topun arkasında kalır.
  16: {
    genel: { uzak: [-12, 17, -4.45], ileri: [1.5, 0, 0], zoom: 200, golge: 6 },
    atis: { uzak: [-12, 17, -4.45], ileri: [0.45, 0, 0.05], zoom: 340, golge: 3 },
  },
  // 18: oyun yönü -z; kamera topun arkasından.
  // 17: oyun yönü +z (duvara doğru); kamera topun arkasından, sahadan.
  17: {
    genel: { uzak: [-1.5, 17, -13.3], ileri: [0.05, 0, 1.6], zoom: 200, golge: 6 },
    atis: { uzak: [-1.5, 17, -13.3], ileri: [0.05, 0, 0.5], zoom: 340, golge: 3 },
  },
  18: { genel: { ...eksiZ.genel, ileri: [0.15, 0, -1.6] }, atis: eksiZ.atis },
};

// Tribün koltukları (Kemal, 18 Kasım 2026: oturma tahtası yerine tek tek koltuk). Modelde yok; kodla
// çizilir. Modelin tahtaları bu bölgede kesilir (StatSahnesi, kesimler). Koltuk: oturak ve sırtlık; sırtlık
// bir üst basamağa bakan yanda. Boş bırakılan koltuklar topun alt sıraya geçtiği yerlerdir (yalnız 7. delik).
// Koltuk dizisi merdivenden merdivene: ortadaki merdivenin doğusunda B ucundaki merdivene, batısında A ucundakine kadar.
type KoltukBolge = { x0: number; x1: number };
export const KOLTUK_BOLGELERI: Record<number, KoltukBolge> = {
  6: { x0: 35.5, x1: 50.5 },
  7: { x0: MERDIVEN_X0 - 4.5, x1: MERDIVEN_X1 + 9.75 },
  8: { x0: 51, x1: MODEL.yanDuvarX0 },
};
const tahtaKesimi = (b: KoltukBolge): Kesim => ({ x0: b.x0, x1: b.x1, z0: siraOn(MODEL.acikTribunSira) - 0.7, z1: siraOn(1) });
function TribunKoltuklari({ bolge, bos = {} }: { bolge: KoltukBolge; bos?: Record<number, number> }) {
  const koltuklar = useMemo(() => {
    const liste: { x: number; sira: number }[] = [];
    for (let sira = 1; sira <= MODEL.acikTribunSira; sira++) {
      // merdivenin doğusu
      for (let i = 0; koltukX(i)[1] <= Math.min(bolge.x1, MODEL.bMerdivenX0); i++) {
        if (bos[sira] !== i && koltukX(i)[0] >= bolge.x0) liste.push({ x: (koltukX(i)[0] + koltukX(i)[1]) / 2, sira });
      }
      // merdivenin batısı
      for (let x = MERDIVEN_X0 - DENEME.koltukAralik / 2; x - DENEME.koltukEn / 2 >= bolge.x0; x -= DENEME.koltukAralik) {
        if (x + DENEME.koltukEn / 2 <= bolge.x1) liste.push({ x, sira });
      }
    }
    return liste;
  }, [bolge, bos]);
  const kalin = MODEL.tahtaKalinlik;
  const derin = MODEL.tahtaEn;
  const sirt = DENEME.koltukSirt;
  // Renkler modeldeki tahtaların sırasıyla: 2. ve 5. sıra krem, öbürleri lacivert.
  const acik = (sira: number) => sira === 2 || sira === 5;
  const koltukRengi = (sira: number) => (acik(sira) ? renk.krem : renk.lacivertAcik);
  const ayakRengi = (sira: number) => (acik(sira) ? renk.kremKoyu : renk.lacivert);
  const oturakEn = DENEME.koltukEn - 0.07;
  return (
    <group>
      {koltuklar.map((k, i) => {
        const [z0, z1] = koltukZ(k.sira);
        const y = siraY(k.sira);
        return (
          <group key={i}>
            {/* Ayak: koltuğun altı dolu, top aradan geçmez */}
            <mesh position={[k.x, y + kalin / 4, (z0 + z1) / 2]} castShadow receiveShadow>
              <boxGeometry args={[DENEME.koltukEn, kalin / 2, derin]} />
              <meshStandardMaterial color={ayakRengi(k.sira)} roughness={1} />
            </mesh>
            {/* Oturak ve sırtlık: ayaktan dar, koltuklar tek tek okunur */}
            <mesh position={[k.x, y + kalin * 0.75, (z0 + z1) / 2 + 0.01]} castShadow receiveShadow>
              <boxGeometry args={[oturakEn, kalin / 2, derin - 0.04]} />
              <meshStandardMaterial color={koltukRengi(k.sira)} roughness={1} />
            </mesh>
            <mesh position={[k.x, y + kalin + sirt / 2, z0 + 0.03]} castShadow receiveShadow>
              <boxGeometry args={[oturakEn, sirt, 0.05]} />
              <meshStandardMaterial color={koltukRengi(k.sira)} roughness={1} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// Karo dokusu: tek karo ve derzi; zemine ve duvara tekrarlanır. Karo ölçüsü DENEME.
function useKaro(zeminRengi: string, derzRengi: string, tekrarX: number, tekrarY: number) {
  return useMemo(() => {
    const tuval = document.createElement('canvas');
    tuval.width = 64;
    tuval.height = 64;
    const c = tuval.getContext('2d')!;
    c.fillStyle = derzRengi;
    c.fillRect(0, 0, 64, 64);
    c.fillStyle = zeminRengi;
    c.fillRect(2, 2, 60, 60);
    const doku = new CanvasTexture(tuval);
    doku.wrapS = RepeatWrapping;
    doku.wrapT = RepeatWrapping;
    doku.repeat.set(tekrarX, tekrarY);
    doku.colorSpace = SRGBColorSpace;
    doku.anisotropy = 8;
    return doku;
  }, [zeminRengi, derzRengi, tekrarX, tekrarY]);
}

// Duşlar: oda 3B modelde yok (kapalı tribünün altına eklenecek); maket için kodla çizildi.
// Zemin karo, duvarlar içi görünsün diye kesik. Bütün ölçüler DENEME (oda boyu dışında).
export function DusOdasi() {
  const k = DENEME.karo;
  const h = DENEME.dusDuvarYukseklik;
  const hb = DENEME.dusBolmeYukseklik;
  const d = 0.12; // duvar kalınlığı, DENEME
  const zemin = useKaro('#E9E4DA', '#B9B2A4', DUS_BOY / k, DUS_EN / k);
  const duvarUzun = useKaro('#F4F1EA', '#C9C2B4', (DUS_BOY + 2 * d) / k, h / k);
  const duvarKisa = useKaro('#F4F1EA', '#C9C2B4', DUS_EN / k, h / k);
  const bolmeDoku = useKaro('#F4F1EA', '#C9C2B4', DENEME.dusBolmeBoy / k, hb / k);
  const kapi0 = 0.25;
  const kapi1 = 1.25; // kapı aralığı, DENEME
  // Duş başlıkları: bölmelerin arasındaki duvarlarda (yalnız görüntü).
  const basliklar: [number, number][] = [
    [0.75, 0],
    [3.1, 0],
    [5.5, 0],
    [2.3, DUS_EN],
    [3.9, DUS_EN],
  ];
  return (
    <group>
      {/* Duvarların kameraya bakan yüzü karanlık kalmasın diye dolgu ışığı */}
      <directionalLight position={[-6, 5, 7]} intensity={1.1} />
      <mesh position={[DUS_BOY / 2, 0, DUS_EN / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[DUS_BOY, DUS_EN]} />
        <meshStandardMaterial map={zemin} roughness={0.85} />
      </mesh>
      {/* Çevre zemini: odanın dışı (tribün altı betonu) */}
      <mesh position={[DUS_BOY / 2, -0.02, DUS_EN / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[DUS_BOY + 6, DUS_EN + 6]} />
        <meshStandardMaterial color="#C8C0AF" roughness={1} />
      </mesh>
      {/* Uzak iki duvar tam (kesik yükseklikte), yakın iki duvar alçak */}
      <mesh position={[DUS_BOY / 2, h / 2, -d / 2]} castShadow receiveShadow>
        <boxGeometry args={[DUS_BOY + 2 * d, h, d]} />
        <meshStandardMaterial map={duvarUzun} roughness={0.9} />
      </mesh>
      <mesh position={[DUS_BOY + d / 2, h / 2, DUS_EN / 2]} castShadow receiveShadow>
        <boxGeometry args={[d, h, DUS_EN]} />
        <meshStandardMaterial map={duvarKisa} roughness={0.9} />
      </mesh>
      <mesh position={[DUS_BOY / 2, 0.09, DUS_EN + d / 2]} receiveShadow>
        <boxGeometry args={[DUS_BOY + 2 * d, 0.18, d]} />
        <meshStandardMaterial color="#DAD4C7" roughness={1} />
      </mesh>
      {[
        [0, kapi0],
        [kapi1, DUS_EN],
      ].map(([z0, z1]) => (
        <mesh key={z0} position={[-d / 2, 0.09, (z0 + z1) / 2]} receiveShadow>
          <boxGeometry args={[d, 0.18, z1 - z0]} />
          <meshStandardMaterial color="#DAD4C7" roughness={1} />
        </mesh>
      ))}
      {DUS_BOLMELER.map((b) => (
        <mesh key={b.x} position={[b.x, hb / 2, (b.z0 + b.z1) / 2]} castShadow receiveShadow>
          <boxGeometry args={[DENEME.dusBolmeKalinlik, hb, b.z1 - b.z0]} />
          <meshStandardMaterial map={bolmeDoku} roughness={0.9} />
        </mesh>
      ))}
      {basliklar.map(([x, z]) => {
        const yon = z === 0 ? 1 : -1;
        const yuk = z === 0 ? h + 0.25 : 0.55;
        return (
          <group key={`${x}-${z}`}>
            <mesh position={[x, yuk / 2, z + yon * 0.03]}>
              <cylinderGeometry args={[0.02, 0.02, yuk, 8]} />
              <meshStandardMaterial color="#8C9299" roughness={0.5} />
            </mesh>
            <mesh position={[x, yuk, z + yon * 0.12]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.22, 8]} />
              <meshStandardMaterial color="#8C9299" roughness={0.5} />
            </mesh>
            <mesh position={[x, yuk - 0.03, z + yon * 0.22]}>
              <cylinderGeometry args={[0.07, 0.05, 0.05, 12]} />
              <meshStandardMaterial color="#8C9299" roughness={0.5} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function Birikinti({ n, r }: { n: [number, number]; r: number }) {
  return (
    <mesh position={[n[0], 0.006, n[1]]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.25, 0.85, 1]}>
      <circleGeometry args={[r, 36]} />
      <meshStandardMaterial color="#7FB0C8" transparent opacity={0.75} roughness={0.15} />
    </mesh>
  );
}

// Adım 1 (delik 1, 2, 4, 5): zemin sahanın çimi. Model 19 Kasım 2026'da düzeltildi: sahanın çimi çevre
// çimle aynı düzeyde, orta yuvarlak sürekli çizgi; köşe yayı, köşe bayrağı, penaltı ve orta noktası modelde.
// Bunlar artık kodla çizilmez.

// Antrenman hunileri (1. delik). Kemal, 19 Kasım 2026: kalsın, gerçeğe yakın. Biçim gerçek huni: kare taban,
// kesik uçlu koni, ortasında açık renk kuşak. Boy 30,5 cm (ESYA; kaynak olculer.ts); taban ve uç DENEME.
// Renk marka paletinden (kiremit, krem). Yazı, logo yok.
function Huniler() {
  const t = DENEME.huniTaban;
  const b = ESYA.huniBoy;
  const tabanKalin = 0.015;
  const altR = t / 2 - 0.02;
  const ustR = DENEME.huniUc / 2;
  const govde = b - tabanKalin;
  // Kuşak: gövdenin yüzde 45–70'i arasında, koninin o yükseklikteki yarıçapıyla.
  const rAt = (o: number) => altR + (ustR - altR) * o;
  return (
    <group>
      {HUNILER.map((n, i) => (
        <group key={i} position={[n[0], MODEL.cizgiUstu, n[1]]}>
          <mesh position={[0, tabanKalin / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[t, tabanKalin, t]} />
            <meshStandardMaterial color={renk.kiremit} roughness={0.9} />
          </mesh>
          <mesh position={[0, tabanKalin + govde / 2, 0]} castShadow>
            <cylinderGeometry args={[ustR, altR, govde, 28]} />
            <meshStandardMaterial color={renk.kiremit} roughness={0.9} />
          </mesh>
          <mesh position={[0, tabanKalin + govde * 0.575, 0]}>
            <cylinderGeometry args={[rAt(0.7) + 0.002, rAt(0.45) + 0.002, govde * 0.25, 28]} />
            <meshStandardMaterial color={renk.krem} roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// File dokusu: ince lacivert ipler, arası boş (mini kale ve top filesi). Göz aralığı DENEME (karede bir göz).
function useFileDokusu(tekrarX: number, tekrarY: number) {
  return useMemo(() => {
    const tuval = document.createElement('canvas');
    tuval.width = 32;
    tuval.height = 32;
    const c = tuval.getContext('2d')!;
    c.clearRect(0, 0, 32, 32);
    c.strokeStyle = renk.lacivert;
    c.lineWidth = 3;
    c.strokeRect(0, 0, 32, 32);
    const doku = new CanvasTexture(tuval);
    doku.wrapS = RepeatWrapping;
    doku.wrapT = RepeatWrapping;
    doku.repeat.set(tekrarX, tekrarY);
    doku.colorSpace = SRGBColorSpace;
    doku.anisotropy = 8;
    return doku;
  }, [tekrarX, tekrarY]);
}

// Mini kale ve içi top dolu file (2. delik). Kemal, 5 Aralık 2026 gece: sulama başlıklarının yerine "mini kale ve top filesi".
// Kodla çizildi (dış model yok). Kale: krem borular (iki direk, üst direk, arkada iki dikme ve üst çerçeve, yerde arka çubuk),
// yanlarda, arkada ve üstte file. Top filesi: içinde 5 numara futbol topları (çap 22 cm), çevresinde file. Renkler marka
// paletinden (krem, lacivert, kiremit); yazı, logo yok. Ölçüler DENEME (olculer.ts).
const FILE_GOZ = 0.06; // DENEME · filenin göz aralığı (m)
export function MiniKaleVeTopFilesi() {
  const H = DENEME.miniKaleYukseklik;
  const r = DENEME.miniKaleDirek / 2;
  const [d0, d1] = MINI_KALE.direkler;
  const en = d1 - d0;
  const derin = MINI_KALE.agiz - MINI_KALE.arka;
  const y0 = MODEL.cimUstu;
  const yan = useFileDokusu(derin / FILE_GOZ, H / FILE_GOZ);
  const arka = useFileDokusu(en / FILE_GOZ, H / FILE_GOZ);
  const ust = useFileDokusu(en / FILE_GOZ, derin / FILE_GOZ);
  const tf = TOP_FILESI;
  const tfBoy = DENEME.topFilesiBoy;
  const tfDoku = useFileDokusu((2 * Math.PI * tf.r) / FILE_GOZ, tfBoy / FILE_GOZ);
  const R = ESYA.futbolTopuCap / 2;
  // Filedeki toplar: altta üç, üstte iki, en üstte bir (yığın; yerleri DENEME).
  const toplar: [number, number, number, string][] = [
    [-0.085, R, -0.05, renk.krem],
    [0.085, R, -0.05, renk.krem],
    [0, R, 0.1, renk.kiremit],
    [-0.04, R * 2.6, 0.02, renk.lacivert],
    [0.06, R * 2.6, 0.0, renk.krem],
    [0.01, R * 4.0, 0.0, renk.krem],
  ];
  const boru = (args: [number, number, number, number]) => <cylinderGeometry args={args} />;
  const malzeme = <meshStandardMaterial color={renk.krem} roughness={0.55} />;
  const file = (doku: CanvasTexture) => <meshBasicMaterial map={doku} transparent alphaTest={0.3} side={DoubleSide} depthWrite={false} />;
  return (
    <group>
      <group position={[0, y0, 0]}>
        {/* Direkler ve üst direk */}
        {[d0, d1].map((x, i) => (
          <mesh key={i} position={[x, H / 2, MINI_KALE.agiz]} castShadow>
            {boru([r, r, H, 12])}
            {malzeme}
          </mesh>
        ))}
        <mesh position={[MINI_KALE.x, H, MINI_KALE.agiz]} rotation={[0, 0, Math.PI / 2]} castShadow>
          {boru([r, r, en + 2 * r, 12])}
          {malzeme}
        </mesh>
        {/* Arka dikmeler, üst çerçeve, yerde arka çubuk (ince) */}
        {[d0, d1].map((x, i) => (
          <mesh key={`a${i}`} position={[x, H / 2, MINI_KALE.arka]} castShadow>
            {boru([r * 0.6, r * 0.6, H, 10])}
            {malzeme}
          </mesh>
        ))}
        {[H, r].map((yy, i) => (
          <mesh key={`c${i}`} position={[MINI_KALE.x, yy, MINI_KALE.arka]} rotation={[0, 0, Math.PI / 2]} castShadow>
            {boru([r * 0.6, r * 0.6, en, 10])}
            {malzeme}
          </mesh>
        ))}
        {[d0, d1].map((x, i) => (
          <mesh key={`u${i}`} position={[x, H, (MINI_KALE.agiz + MINI_KALE.arka) / 2]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            {boru([r * 0.6, r * 0.6, derin, 10])}
            {malzeme}
          </mesh>
        ))}
        {/* File: iki yan, arka, üst */}
        {[d0, d1].map((x, i) => (
          <mesh key={`f${i}`} position={[x, H / 2, (MINI_KALE.agiz + MINI_KALE.arka) / 2]} rotation={[0, Math.PI / 2, 0]} renderOrder={2}>
            <planeGeometry args={[derin, H]} />
            {file(yan)}
          </mesh>
        ))}
        <mesh position={[MINI_KALE.x, H / 2, MINI_KALE.arka]} renderOrder={2}>
          <planeGeometry args={[en, H]} />
          {file(arka)}
        </mesh>
        <mesh position={[MINI_KALE.x, H, (MINI_KALE.agiz + MINI_KALE.arka) / 2]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
          <planeGeometry args={[en, derin]} />
          {file(ust)}
        </mesh>
      </group>
      {/* Top filesi */}
      <group position={[tf.n[0], y0, tf.n[1]]}>
        {toplar.map(([x, y, z, c], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <icosahedronGeometry args={[R, 2]} />
            <meshStandardMaterial color={c} roughness={0.6} flatShading />
          </mesh>
        ))}
        <mesh position={[0, tfBoy / 2, 0]} renderOrder={2}>
          <cylinderGeometry args={[tf.r * 0.85, tf.r, tfBoy, 24, 1, true]} />
          {file(tfDoku)}
        </mesh>
        <mesh position={[0, tfBoy + 0.02, 0]} castShadow>
          <sphereGeometry args={[0.025, 10, 8]} />
          <meshStandardMaterial color={renk.lacivert} roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

// Baraj mankenleri (5. delik). Kemal, 19 Kasım 2026: kalsın, gerçeğe yakın. Gerçek antrenman mankeni biçimi:
// baş, omuz ve gövde silueti tek parça düz kalıp (insan yüzü yok), altta direk ve yuvarlak ayak tabanı.
// Boy 1,80 m (ESYA; kaynak olculer.ts); en, kalınlık ve taban DENEME. Renk lacivert. Yazı, logo yok.
export function BarajMankenleri() {
  const en = DENEME.mankenEn;
  const boy = ESYA.mankenBoy;
  const kalin = DENEME.mankenKalinlik;
  const siluet = useMemo(() => {
    // Silüet (z, y) düzleminde çizilir: z yana, y yukarı. Oranlar DENEME.
    const w = en / 2;
    const s = new Shape();
    s.moveTo(-w * 0.34, boy * 0.3); // kalça
    s.lineTo(-w * 0.62, boy * 0.52); // bel
    s.lineTo(-w, boy * 0.74); // koltuk altı
    s.quadraticCurveTo(-w, boy * 0.845, -w * 0.5, boy * 0.855); // omuz
    s.lineTo(-w * 0.3, boy * 0.87); // boyun
    s.quadraticCurveTo(-w * 0.48, boy * 0.94, -w * 0.3, boy * 0.985); // baş
    s.quadraticCurveTo(0, boy * 1.012, w * 0.3, boy * 0.985);
    s.quadraticCurveTo(w * 0.48, boy * 0.94, w * 0.3, boy * 0.87);
    s.lineTo(w * 0.5, boy * 0.855);
    s.quadraticCurveTo(w, boy * 0.845, w, boy * 0.74);
    s.lineTo(w * 0.62, boy * 0.52);
    s.lineTo(w * 0.34, boy * 0.3);
    s.closePath();
    return s;
  }, [en, boy]);
  return (
    <group>
      {MANKENLER.map((n, i) => (
        <group key={i} position={[n[0], MODEL.cimUstu, n[1]]}>
          {/* Ayak tabanı ve direk */}
          <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[DENEME.mankenTaban / 2 - 0.02, DENEME.mankenTaban / 2, 0.04, 28]} />
            <meshStandardMaterial color="#2B2A28" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.04 + (boy * 0.3) / 2, 0]} castShadow>
            <boxGeometry args={[kalin * 0.8, boy * 0.3, 0.07]} />
            <meshStandardMaterial color={renk.lacivert} roughness={0.9} />
          </mesh>
          {/* Gövde silueti: düz kalıp, kaleye ve topa dönük */}
          <mesh position={[-kalin / 2, 0.04, 0]} rotation={[0, -Math.PI / 2, 0]} castShadow>
            <extrudeGeometry args={[siluet, { depth: kalin, bevelEnabled: false, curveSegments: 10 }]} />
            <meshStandardMaterial color={renk.lacivertAcik} roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Saha kenarı bankları (9. delik; Kemal, 19 Kasım 2026: taş sırasının yerine). Sırtsız alüminyum oyuncu bankı:
// oturak, uçlarda iki ayak (önde ve arkada dik direk, yerde bütün derinlik boyunca taban, oturağın altında kiriş).
// Bütün ölçüler DENEME. Top oturağın altından geçer; ayağın tabanı topu durdurur.
export function SahaKenariBanklari() {
  const z0 = MODEL.tasDuvarIcZ;
  const d = DENEME.bankDerinlik;
  const y = DENEME.bankYukseklik;
  const k = DENEME.bankOturakKalinlik;
  const a = DENEME.bankAyakEn;
  const t = DENEME.bankTabanYukseklik;
  const alu = '#C9CDD2';
  const demir = '#7C8288';
  return (
    <group>
      {BANKLAR.map((b, i) => (
        <group key={i}>
          <mesh position={[(b.x0 + b.x1) / 2, y - k / 2, z0 + d / 2]} castShadow receiveShadow>
            <boxGeometry args={[b.x1 - b.x0, k, d]} />
            <meshStandardMaterial color={alu} roughness={0.55} />
          </mesh>
          {b.ayaklar.map((x) => (
            <group key={x}>
              <mesh position={[x, t / 2, z0 + d / 2]} castShadow receiveShadow>
                <boxGeometry args={[a, t, d]} />
                <meshStandardMaterial color={demir} roughness={0.6} />
              </mesh>
              {[z0 + a / 2 + 0.01, z0 + d - a / 2 - 0.01].map((z) => (
                <mesh key={z} position={[x, (y - k) / 2, z]} castShadow>
                  <boxGeometry args={[a, y - k, a]} />
                  <meshStandardMaterial color={demir} roughness={0.6} />
                </mesh>
              ))}
              <mesh position={[x, y - k - 0.02, z0 + d / 2]}>
                <boxGeometry args={[a, 0.04, d]} />
                <meshStandardMaterial color={demir} roughness={0.6} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}

// Köprü (8. delik; 9. delikte üstte ve ayaklarıyla). Modelde yok, kodla çizilir. Yeri karar (Kemal: açık
// tribünün kulüp binası ucunda, tribünün arkasından taş duvara). Biçimi ve ölçüsü DENEME, Kemal onaylamadı:
// düz beton döşeme, kenarsız ve korkuluksuz; koridorda iki ayak. Tribünün arka duvarında köprünün eninde
// bir geçit açılır (modelin duvarı orada kesilir, basamak düzeyine kadar olan altı kodla doldurulur).
// Döşeme tribünden (2,52 m) taş duvarın üstüne (2,40 m) hafif iner; duvarın üstünde düz bir sahanlık olur.
export const KOPRU_KESIMI: Kesim = { x0: KOPRU.x0, x1: KOPRU.x1, z0: MODEL.arkaDuvarDisZ - 0.05, z1: MODEL.arkaDuvarIcZ, malzemeler: ['tas2'] };
export function Kopru() {
  const en = KOPRU.x1 - KOPRU.x0;
  const x = (KOPRU.x0 + KOPRU.x1) / 2;
  const k = DENEME.kopruKalinlik;
  const duvarKalin = MODEL.arkaDuvarIcZ - MODEL.arkaDuvarDisZ;
  const tasKalin = MODEL.tasDuvarIcZ - MODEL.tasDuvarDisZ;
  const egik = Math.hypot(KOPRU_BOY, KOPRU_INIS);
  const aci = -Math.atan2(KOPRU_INIS, KOPRU_BOY);
  const beton = '#C9C1B0';
  return (
    <group>
      {/* Geçidin altı: arka duvarın basamak düzeyine kadar olan kısmı (modeldeki duvarın rengi) */}
      <mesh position={[x, KOPRU.y0 / 2, MODEL.arkaDuvarDisZ + duvarKalin / 2]} castShadow receiveShadow>
        <boxGeometry args={[en, KOPRU.y0, duvarKalin]} />
        <meshStandardMaterial color="#C9B48F" roughness={1} />
      </mesh>
      {/* Döşeme: koridorun üstünde, tribünden duvara iner */}
      <mesh position={[x, (KOPRU.y0 + KOPRU.y1) / 2 - k / 2, (MODEL.arkaDuvarDisZ + MODEL.tasDuvarIcZ) / 2]} rotation={[aci, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[en, k, egik]} />
        <meshStandardMaterial color={beton} roughness={1} />
      </mesh>
      {/* Sahanlık: taş duvarın üstünde düz */}
      <mesh position={[x, KOPRU.y1 - 0.11, MODEL.tasDuvarDisZ + tasKalin / 2]} castShadow receiveShadow>
        <boxGeometry args={[en, 0.22, tasKalin]} />
        <meshStandardMaterial color={beton} roughness={1} />
      </mesh>
      {/* Ayaklar: koridorda, açıklığın üçte birlerinde */}
      {KOPRU_AYAKLAR.map((a, i) => {
        const ayakBoy = kopruY(a[1]) - k;
        return (
          <mesh key={i} position={[a[0], ayakBoy / 2, a[1]]} castShadow receiveShadow>
            <boxGeometry args={[DENEME.kopruAyak, ayakBoy, DENEME.kopruAyak]} />
            <meshStandardMaterial color="#B9B09D" roughness={1} />
          </mesh>
        );
      })}
    </group>
  );
}

// Sundurmanın ve binanın çatısı (10. delik): modelin çatıları makette kesilir, yerlerine aynı ölçüde yarı saydam çatılar
// çizilir ki altındaki pist, direkler, duvar ve top görünsün (oyunda engel şeffaflığı aynı işi görür, 6.4).
// Bu görünüm oyunda da böyle kalır (karar: Kemal, 29 Kasım 2026: şeffaflık şimdiki gibi). Model dosyası değişmedi. Binanın çatısı modelde x 94,6 … 102,4, z -62,4 … -49,6, 3,40 … 3,55.
export const SUNDURMA_KESIMI: Kesim = {
  x0: MODEL.sundurmaCatiX - 0.05,
  x1: MODEL.binaArkaX + 0.5,
  z0: MODEL.sundurmaCatiZ0 - 0.4,
  z1: MODEL.sundurmaCatiZ1 + 0.4,
  y0: MODEL.sundurmaCatiAltDis - 0.05,
  y1: MODEL.binaYukseklik + 0.2,
  malzemeler: ['kiremit1'],
};
const SAYDAM_CATI = { color: TARZ.cati, transparent: true, opacity: 0.22, depthWrite: false, roughness: 1 } as const;
export function SaydamCatilar() {
  const derin = MODEL.binaOnX - MODEL.sundurmaCatiX;
  const egim = MODEL.sundurmaCatiAltDuvar - MODEL.sundurmaCatiAltDis;
  const boy = MODEL.sundurmaCatiZ1 - MODEL.sundurmaCatiZ0;
  const k = MODEL.sundurmaCatiKalinlik;
  const aci = Math.atan2(egim, derin);
  return (
    <group>
      {/* Direklerin ve duvarın kameraya bakan yüzü karanlık kalmasın diye dolgu ışığı (yalnız yön; 14'teki gibi) */}
      <directionalLight position={[-6, 9, 12]} intensity={0.9} />
      <mesh
        position={[(MODEL.sundurmaCatiX + MODEL.binaOnX) / 2, (MODEL.sundurmaCatiAltDis + MODEL.sundurmaCatiAltDuvar) / 2 + k / 2, (MODEL.sundurmaCatiZ0 + MODEL.sundurmaCatiZ1) / 2]}
        rotation={[0, 0, aci]}
      >
        <boxGeometry args={[Math.hypot(derin, egim), k, boy]} />
        <meshStandardMaterial {...SAYDAM_CATI} />
      </mesh>
      {/* Binanın çatısı (model: x 94,6 … 102,4, z -62,4 … -49,6, 3,40 … 3,55) */}
      <mesh position={[98.5, 3.475, -56]}>
        <boxGeometry args={[7.8, 0.15, 12.8]} />
        <meshStandardMaterial {...SAYDAM_CATI} />
      </mesh>
    </group>
  );
}

// Kum (11. delik): ışık direğinin dibinde, topu yavaşlatır. Kum kalır (karar: Kemal, 29 Kasım 2026); yarıçapı DENEME.
export function Kum({ n, r }: { n: [number, number]; r: number }) {
  return (
    <group>
      <mesh position={[n[0], 0.004, n[1]]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[r, 48]} />
        <meshStandardMaterial color="#DCC9A0" roughness={1} />
      </mesh>
      <mesh position={[n[0], 0.005, n[1]]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[r - 0.03, r, 48]} />
        <meshStandardMaterial color="#B8A47C" roughness={1} />
      </mesh>
    </group>
  );
}

// =====================================================================================================
// Adım 4 ve 5 (delik 12, 13, 15, 16, 17, 18). Modelde olmayan yerler ve eşyalar kodla çizilir; model dosyası değişmedi.
// Ölçüleri DENEME (olculer.ts). Hareketli engeller (kapı kanadı, kayan blok, dönen kol) bugün sabit hâlleriyle.
// =====================================================================================================

// Kendi başına çizilen odalar (stat çizilmez): duşlar (14), soyunma odası (13), soyunma odasının kapısı (15).
export const ODALAR = [13, 14, 15];

const BETON = '#C9C1B0';
const DUVAR_BOYA = '#D9D2C3'; // tünelin ve odaların boyalı duvarı (DENEME)
const KAPI_RENGI = TARZ.tahta; // iç kapılar ahşap (22 Aralık 2026; önce mavi). Doğramanın koyu yeşili kapalı odada neredeyse siyah görünüyordu
const AHSAP = '#8A6A4A';
const AHSAP_ACIK = '#A9845C';
const DOLAP = '#5E7389';

function Kutu({ k, y0, y1, renkKodu, golge = true }: { k: Dikdortgen; y0: number; y1: number; renkKodu: string; golge?: boolean }) {
  return (
    <mesh position={[(k.x0 + k.x1) / 2, (y0 + y1) / 2, (k.z0 + k.z1) / 2]} castShadow={golge} receiveShadow>
      <boxGeometry args={[k.x1 - k.x0, y1 - y0, k.z1 - k.z0]} />
      <meshStandardMaterial color={renkKodu} roughness={0.9} />
    </mesh>
  );
}

// 12 · Oyuncu tüneli: kapalı tribünün içinden geçer. Tünelin geçtiği yerde modelin basamakları ve korkuluğu kesilir
// (TUNEL_KESIMI; orta merdiven de; tahtalar ve çatı KAPALI_TRIBUN_KESIMI ile); kesilen yerin iki yanı tünelin duvarıdır, üstleri basamakların hizasında. Tünelin üstü açık
// çizildi, içi görünsün diye (14'teki duşların kesik duvarları gibi; DENEME).
export const TUNEL_KESIMI: Kesim = { ...TUNEL_KESIM, y0: -0.5, y1: 5, malzemeler: ['beton', 'beton2', 'demir', 'tas3'] };
export function Tunel() {
  const td = DENEME.tunelDuvar;
  const zSon = TUNEL.z1 + td;
  const parcalar = useMemo(() => {
    const liste: { x0: number; x1: number; z0: number; z1: number; y: number }[] = [];
    for (let k = 1; k <= MODEL.kapaliTribunSira; k++) {
      const z0 = Math.max(TUNEL.z0, kapaliSiraOn(k));
      const z1 = Math.min(zSon, kapaliSiraOn(k + 1));
      if (z1 <= z0) continue;
      const y = kapaliSiraY(k);
      liste.push({ x0: TUNEL.x0 - td, x1: TUNEL.x0, z0, z1, y });
      liste.push({ x0: TUNEL.x1, x1: TUNEL.x1 + td, z0, z1, y });
    }
    return liste;
  }, [td, zSon]);
  const kapiY = 2.0; // kapının boyu, DENEME
  return (
    <group>
      <directionalLight position={[-6, 9, -12]} intensity={0.8} />
      {/* Tünelin zemini: beton */}
      <mesh position={[(TUNEL.x0 + TUNEL.x1) / 2, 0.003, (TUNEL.z0 + TUNEL.z1) / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[TUNEL.x1 - TUNEL.x0, TUNEL.z1 - TUNEL.z0]} />
        <meshStandardMaterial color={BETON} roughness={1} />
      </mesh>
      {parcalar.map((p, i) => (
        <Kutu key={i} k={p} y0={0} y1={p.y} renkKodu={DUVAR_BOYA} />
      ))}
      {/* Tünelin ucu: duvar (üstü bir üst basamağın hizasında) */}
      <Kutu k={{ x0: TUNEL.x0 - td, x1: TUNEL.x1 + td, z0: TUNEL.z1, z1: zSon }} y0={0} y1={kapaliSiraY(9)} renkKodu={DUVAR_BOYA} />
      {/* Soyunma odasının kapısı: batı duvarında (15. delik bu kapıdır; burada kapalı) */}
      <Kutu k={{ x0: TUNEL.x0 - 0.01, x1: TUNEL.x0 + 0.015, z0: DENEME.tunelKapiZ0, z1: DENEME.tunelKapiZ1 }} y0={0} y1={kapiY} renkKodu={KAPI_RENGI} golge={false} />
    </group>
  );
}

// Odaların duvarı: uzak yanlar kesik yükseklikte (1,1 m), yakın yanlar alçak (içi görünsün; 14'teki gibi). DENEME.
function OdaDuvari({ k, uzak }: { k: Dikdortgen; uzak: boolean }) {
  return <Kutu k={k} y0={0} y1={uzak ? DENEME.dusDuvarYukseklik : 0.18} renkKodu={uzak ? DUVAR_BOYA : '#DAD4C7'} golge={uzak} />;
}

// Dolaplar (13): duvar boyunca, kapak kapak. Uzak yandakiler kesik yükseklikte, yakın yandakiler alçak.
function Dolaplar({ z0, z1, uzak }: { z0: number; z1: number; uzak: boolean }) {
  const boy = uzak ? DENEME.dusDuvarYukseklik : 0.3;
  const say = Math.floor(SOYUNMA_BOY / DENEME.dolapEn);
  const en = SOYUNMA_BOY / say;
  const on = uzak ? z1 : z0; // dolabın odaya bakan yüzü
  const yon = uzak ? 1 : -1;
  return (
    <group>
      <Kutu k={{ x0: 0, x1: SOYUNMA_BOY, z0, z1 }} y0={0} y1={boy} renkKodu={DOLAP} />
      {Array.from({ length: say }, (_, i) => (
        <group key={i}>
          {/* Kapakların arası (ince koyu çizgi) ve küçük kulp: yalnız görüntü */}
          <mesh position={[i * en, boy / 2, on + yon * 0.004]}>
            <boxGeometry args={[0.012, boy - 0.02, 0.006]} />
            <meshStandardMaterial color="#33404E" roughness={0.8} />
          </mesh>
          <mesh position={[i * en + en * 0.78, Math.min(boy - 0.08, 0.85), on + yon * 0.012]}>
            <boxGeometry args={[0.02, 0.08, 0.016]} />
            <meshStandardMaterial color="#B8BEC5" roughness={0.4} metalness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// 13 · Soyunma odası (modelde yok; kapalı tribünün altında, Kemal 16 Kasım). Zemin karo; iki yanda dolaplar; ortada ve
// deliğin önünde ahşap banklar; altları açık, uçlarda ayaklar (Kemal, 1 Aralık 2026). Bütün ölçüler DENEME (oda boyu minyatür
// norm pist, 6,25 m).
export function SoyunmaOdasi() {
  const k = DENEME.karo;
  const zemin = useKaro('#E9E4DA', '#B9B2A4', SOYUNMA_BOY / k, SOYUNMA_EN / k);
  const d = 0.12;
  const DD = DENEME.dolapDerinlik;
  return (
    <group>
      <directionalLight position={[-6, 5, 7]} intensity={1.1} />
      <mesh position={[SOYUNMA_BOY / 2, 0, SOYUNMA_EN / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[SOYUNMA_BOY, SOYUNMA_EN]} />
        <meshStandardMaterial map={zemin} roughness={0.85} />
      </mesh>
      <mesh position={[SOYUNMA_BOY / 2, -0.02, SOYUNMA_EN / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[SOYUNMA_BOY + 6, SOYUNMA_EN + 6]} />
        <meshStandardMaterial color="#C8C0AF" roughness={1} />
      </mesh>
      <Dolaplar z0={0} z1={DD} uzak />
      <Dolaplar z0={SOYUNMA_EN - DD} z1={SOYUNMA_EN} uzak={false} />
      {/* Duvarlar: uzak uzun duvar ve duşlara bakan uç kesik yükseklikte; kapının olduğu uç alçak */}
      <OdaDuvari k={{ x0: -d, x1: SOYUNMA_BOY + d, z0: -d, z1: 0 }} uzak />
      <OdaDuvari k={{ x0: SOYUNMA_BOY, x1: SOYUNMA_BOY + d, z0: 0, z1: SOYUNMA_EN }} uzak />
      <OdaDuvari k={{ x0: -d, x1: SOYUNMA_BOY + d, z0: SOYUNMA_EN, z1: SOYUNMA_EN + d }} uzak={false} />
      <OdaDuvari k={{ x0: -d, x1: 0, z0: 0, z1: SOYUNMA_KAPI[0] }} uzak={false} />
      <OdaDuvari k={{ x0: -d, x1: 0, z0: SOYUNMA_KAPI[1], z1: SOYUNMA_EN }} uzak={false} />
      {/* Kapı (tünelden; kapalı): alçak çizilir */}
      <Kutu k={{ x0: -d, x1: 0, z0: SOYUNMA_KAPI[0], z1: SOYUNMA_KAPI[1] }} y0={0} y1={0.16} renkKodu={KAPI_RENGI} golge={false} />
      {/* Duşlara geçit: uzak uçta koyu bir açıklık (yalnız görüntü; top geçmez) */}
      <mesh position={[SOYUNMA_BOY - 0.005, 0.5, SOYUNMA_EN / 2]}>
        <boxGeometry args={[0.01, 0.98, 0.9]} />
        <meshStandardMaterial color="#9C968A" roughness={1} />
      </mesh>
      {/* Banklar: oturak yüksekte (altı açık), uçlardaki ayaklar yerden oturağa */}
      {SOYUNMA_BANKLARI.map((b, i) => (
        <Kutu key={i} k={b} y0={DENEME.soyunmaBankYukseklik - DENEME.bankOturakKalinlik} y1={DENEME.soyunmaBankYukseklik} renkKodu={AHSAP_ACIK} />
      ))}
      {SOYUNMA_BANK_AYAKLARI.map((a, i) => (
        <Kutu key={`a${i}`} k={a} y0={0} y1={DENEME.soyunmaBankYukseklik - DENEME.bankOturakKalinlik} renkKodu={AHSAP} />
      ))}
    </group>
  );
}

// 15 · Soyunma odasının kapısı (modelde yok). Bir yanda tünelin bir parçası (beton), öbür yanda odanın bir parçası (karo);
// arada tünelin duvarı ve kapı. Kanat bugün yarı açık durur (sabit; Kemal, 1 Aralık 2026); açılıp kapanan kapı sonra.
// Ölçüler DENEME.
// kanat: false ise kanat çizilmez (oyunda hareketli kanat ayrıca çizilir; src/oyun/HareketliEngeller.tsx).
export function KapiYeri({ kanat = true }: { kanat?: boolean } = {}) {
  const k = DENEME.karo;
  const odaBoy = KAPI_BOY - KAPI_DUVARI.x1;
  const zemin = useKaro('#E9E4DA', '#B9B2A4', odaBoy / k, KAPI_EN / k);
  const h = DENEME.dusDuvarYukseklik;
  const d = 0.12;
  return (
    <group>
      <directionalLight position={[-6, 5, 7]} intensity={1.1} />
      <mesh position={[KAPI_DUVARI.x0 / 2, 0, KAPI_EN / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[KAPI_DUVARI.x0, KAPI_EN]} />
        <meshStandardMaterial color={BETON} roughness={1} />
      </mesh>
      <mesh position={[KAPI_DUVARI.x1 + odaBoy / 2, 0, KAPI_EN / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[odaBoy, KAPI_EN]} />
        <meshStandardMaterial map={zemin} roughness={0.85} />
      </mesh>
      <mesh position={[KAPI_BOY / 2, -0.02, KAPI_EN / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[KAPI_BOY + 6, KAPI_EN + 6]} />
        <meshStandardMaterial color="#C8C0AF" roughness={1} />
      </mesh>
      {/* Tünelin öbür duvarı (yakın; alçak) */}
      <OdaDuvari k={{ x0: -0.2, x1: 0, z0: -0.4, z1: KAPI_EN + 0.4 }} uzak={false} />
      {/* Tünelin duvarı ve kapının kasası (kesik yükseklikte) */}
      <Kutu k={{ x0: KAPI_DUVARI.x0, x1: KAPI_DUVARI.x1, z0: -0.4, z1: KAPI_ACIKLIK[0] }} y0={0} y1={h} renkKodu={DUVAR_BOYA} />
      <Kutu k={{ x0: KAPI_DUVARI.x0, x1: KAPI_DUVARI.x1, z0: KAPI_ACIKLIK[1], z1: KAPI_EN }} y0={0} y1={h} renkKodu={DUVAR_BOYA} />
      {/* Odanın duvarları: uzak uzun duvar ve uç kesik yükseklikte */}
      <OdaDuvari k={{ x0: KAPI_DUVARI.x1, x1: KAPI_BOY + d, z0: -d, z1: 0 }} uzak />
      <OdaDuvari k={{ x0: KAPI_BOY, x1: KAPI_BOY + d, z0: 0, z1: KAPI_EN }} uzak />
      {/* Kapı kanadı: menteşesi kasanın oda yanında, yarı açık (sabit; hareketli kapı sonra). Kesik yükseklikte. */}
      {kanat && (
      <mesh
        position={[(KAPI_KANAT.a[0] + KAPI_KANAT.b[0]) / 2, (0.01 + h) / 2, (KAPI_KANAT.a[1] + KAPI_KANAT.b[1]) / 2]}
        rotation={[0, -Math.atan2(KAPI_KANAT.b[1] - KAPI_KANAT.a[1], KAPI_KANAT.b[0] - KAPI_KANAT.a[0]), 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[Math.hypot(KAPI_KANAT.b[0] - KAPI_KANAT.a[0], KAPI_KANAT.b[1] - KAPI_KANAT.a[1]) + DENEME.kapiKanatKalinlik, h - 0.01, DENEME.kapiKanatKalinlik]} />
        <meshStandardMaterial color={KAPI_RENGI} roughness={0.8} />
      </mesh>
      )}
      <mesh position={[KAPI_KANAT.a[0], h / 2, KAPI_KANAT.a[1]]}>
        <cylinderGeometry args={[0.025, 0.025, h, 10]} />
        <meshStandardMaterial color="#8C9299" roughness={0.5} metalness={0.4} />
      </mesh>
    </group>
  );
}

// 15 · Hareketli kapı kanadı (oyunda; 5 Aralık 2026): kendi ekseninde çizilir, menteşe başlangıçta, kanat +x yönünde.
// Yeri ve dönüşü oyun her karede verir (src/oyun/HareketliEngeller.tsx). Ölçü ve renk sabit kanatla aynı.
export function KapiKanadi() {
  const h = DENEME.dusDuvarYukseklik;
  const t = DENEME.kapiKanatKalinlik;
  const boy = DENEME.kapiEn - t;
  return (
    <mesh position={[boy / 2, (0.01 + h) / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[boy + t, h - 0.01, t]} />
      <meshStandardMaterial color={KAPI_RENGI} roughness={0.8} />
    </mesh>
  );
}

// Kapalı tribün (12 ve 16): modelin oturma tahtaları ve çatısı bütün tribün boyunca kesilir (model dosyası değişmedi).
// Tahtaların yerine tek tek koltuk (Kemal, 18 Kasım: tribünde tahta yerine koltuk), çatının yerine aynı ölçüde yarı saydam
// çatı (10'daki gibi) çizilir: çatının altındaki tünel ve üst sıra yukarıdan görünür.
export const KAPALI_TRIBUN_KESIMI: Kesim = {
  x0: MODEL.kapaliCatiX0 - 0.1,
  x1: MODEL.kapaliCatiX1 + 0.1,
  z0: MODEL.kapaliTribunOnZ - 0.1,
  z1: MODEL.kapaliCatiZ1 + 0.1,
  y0: -0.5,
  y1: MODEL.kapaliCatiArkaUst + 0.2,
  malzemeler: ['krem', 'lacivert', 'kiremit1'],
};
// Kapalı tribünün koltukları: tahtanın yerinde (basamağın önünden 0,1 m içeride, derinliği tahtanın eni), sırtlık arkada.
// Merdivenlerde ve haric verilen yerlerde (12: tünel, 16: pist) koltuk yok. Renkler tahtaların sırasıyla: 2, 5, 8 krem.
const KAPALI_MERDIVENLER: [number, number][] = [
  [23, 24.2],
  [MODEL.kapaliMerdivenOrtaX0, MODEL.kapaliMerdivenOrtaX1],
  [65.8, 67],
];
export function kapaliKoltukKutulari(haric: (Dikdortgen & { sira0: number; sira1: number })[]) {
  const liste: { x: number; y: number; z: number; sx: number; sy: number; sz: number; renk: string }[] = [];
  const kalin = MODEL.tahtaKalinlik;
  const derin = MODEL.tahtaEn;
  const sirt = DENEME.koltukSirt;
  const oturakEn = DENEME.koltukEn - 0.07;
  for (let sira = 1; sira <= MODEL.kapaliTribunSira; sira++) {
    const acik = sira === 2 || sira === 5 || sira === 8;
    const koltukRengi = acik ? renk.krem : renk.lacivertAcik;
    const ayakRengi = acik ? renk.kremKoyu : renk.lacivert;
    const z0 = kapaliSiraOn(sira) + MODEL.tahtaOndenBosluk;
    const z1 = z0 + derin;
    const y = kapaliSiraY(sira);
    for (let x = MODEL.kapaliTribunX0 + DENEME.koltukAralik / 2; x + DENEME.koltukEn / 2 <= MODEL.kapaliTribunX1; x += DENEME.koltukAralik) {
      const a = x - DENEME.koltukEn / 2;
      const b = x + DENEME.koltukEn / 2;
      if (KAPALI_MERDIVENLER.some(([m0, m1]) => b > m0 && a < m1)) continue;
      if (haric.some((h) => sira >= h.sira0 && sira <= h.sira1 && b > h.x0 && a < h.x1)) continue;
      liste.push({ x, y: y + kalin / 4, z: (z0 + z1) / 2, sx: DENEME.koltukEn, sy: kalin / 2, sz: derin, renk: ayakRengi });
      liste.push({ x, y: y + kalin * 0.75, z: (z0 + z1) / 2 - 0.01, sx: oturakEn, sy: kalin / 2, sz: derin - 0.04, renk: koltukRengi });
      liste.push({ x, y: y + kalin + sirt / 2, z: z1 - 0.03, sx: oturakEn, sy: sirt, sz: 0.05, renk: koltukRengi });
    }
  }
  return liste;
}
// 12 ve 16'da koltuk konmayan yerler.
export const KAPALI_HARIC: Record<number, (Dikdortgen & { sira0: number; sira1: number })[]> = {
  12: [{ x0: TUNEL.x0 - DENEME.tunelDuvar, x1: TUNEL.x1 + DENEME.tunelDuvar, z0: 0, z1: 0, sira0: 1, sira1: 8 }],
  16: [{ x0: 31, x1: 39, z0: 0, z1: 0, sira0: MODEL.kapaliTribunSira, sira1: MODEL.kapaliTribunSira }],
};
// Çok sayıda kutuyu tek çizimle çizer (koltuklar; telefonda akıcılık).
export function KutuTopu({ kutular }: { kutular: { x: number; y: number; z: number; sx: number; sy: number; sz: number; renk: string }[] }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const ag = ref.current;
    if (!ag) return;
    const o = new Object3D();
    const c = new Color();
    kutular.forEach((k, i) => {
      o.position.set(k.x, k.y, k.z);
      o.scale.set(k.sx, k.sy, k.sz);
      o.updateMatrix();
      ag.setMatrixAt(i, o.matrix);
      ag.setColorAt(i, c.set(k.renk));
    });
    ag.instanceMatrix.needsUpdate = true;
    if (ag.instanceColor) ag.instanceColor.needsUpdate = true;
    ag.computeBoundingSphere();
  }, [kutular]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, kutular.length]} castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial roughness={0.7} />
    </instancedMesh>
  );
}
export function KapaliKoltuklar({ no }: { no: number }) {
  const kutular = useMemo(() => kapaliKoltukKutulari(KAPALI_HARIC[no] ?? []), [no]);
  return <KutuTopu kutular={kutular} />;
}
export function KayanBlok({ k, y }: { k: Dikdortgen; y: number }) {
  const h = DENEME.blokYukseklik;
  return (
    <group>
      <Kutu k={k} y0={y} y1={y + h} renkKodu={renk.lacivert} />
      <Kutu k={{ x0: k.x0, x1: k.x1, z0: k.z0, z1: k.z1 }} y0={y + h} y1={y + h + 0.012} renkKodu={renk.krem} golge={false} />
    </group>
  );
}
// 16 · Üst sıradaki kayan blok (sabit hâli; kayan blok sonra).
export function KapaliTribunBlok() {
  return <KayanBlok k={BLOK16} y={kapaliSiraY(MODEL.kapaliTribunSira)} />;
}
export function KapaliSaydamCati() {
  const x0 = MODEL.kapaliCatiX0;
  const x1 = MODEL.kapaliCatiX1;
  const derin = MODEL.kapaliCatiZ1 - MODEL.kapaliCatiZ0;
  const egim = MODEL.kapaliCatiArkaUst - MODEL.kapaliCatiOnUst;
  const aci = -Math.atan2(egim, derin);
  return (
    <group>
      {/* Tribünün arka duvarı ve blok karanlık kalmasın diye dolgu ışığı (yalnız yön; 10'daki gibi) */}
      <directionalLight position={[-8, 9, -12]} intensity={0.9} />
      {/* Yarı saydam çatı: eğimli üst (önde 7,9, arkada 9,1) ve düz alt (7,82) */}
      <mesh position={[(x0 + x1) / 2, (MODEL.kapaliCatiOnUst + MODEL.kapaliCatiArkaUst) / 2 - 0.05, (MODEL.kapaliCatiZ0 + MODEL.kapaliCatiZ1) / 2]} rotation={[aci, 0, 0]}>
        <boxGeometry args={[x1 - x0, 0.1, Math.hypot(derin, egim)]} />
        <meshStandardMaterial color={TARZ.cati} transparent opacity={0.22} depthWrite={false} roughness={1} />
      </mesh>
    </group>
  );
}

// Dönen kol (sabit hâli): yere yakın lacivert kol, ortasında krem göbek. Hareketli kol sonra.
export function SabitKol({ k, gobek }: { k: Dikdortgen; gobek: [number, number] }) {
  return (
    <group>
      <Kutu k={k} y0={DENEME.kolAlt} y1={DENEME.kolUst} renkKodu={renk.lacivert} />
      <mesh position={[gobek[0], 0.07, gobek[1]]} castShadow>
        <cylinderGeometry args={[0.07, 0.08, 0.14, 20]} />
        <meshStandardMaterial color={renk.krem} roughness={0.9} />
      </mesh>
    </group>
  );
}

// 17 · Bayrak direğinin önündeki dönüşte kol (sabit). Direk modelde var (duvarın dışında).
export function BayrakKolu() {
  return <SabitKol k={KOL17} gobek={KOL17_GOBEK} />;
}

// 18 · Final: ortada iki kanatlı kol ve deliğin önünde kayan blok (ikisi de sabit hâli).
export function FinalEngelleri() {
  return (
    <group>
      <SabitKol k={KOL18} gobek={[(KOL18.x0 + KOL18.x1) / 2, (KOL18.z0 + KOL18.z1) / 2]} />
      <KayanBlok k={BLOK18} y={MODEL.cimUstu} />
    </group>
  );
}

// Öne çıkarılan kenar (4. delikteki eğik sektirme kenarı): öbür kenardan yüksek, üstü krem şerit.
export function VurguKenar({ a, b, y }: { a: [number, number]; b: [number, number]; y: number }) {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const boy = Math.hypot(dx, dz);
  const yuk = DENEME.vurguKenarYukseklik;
  const en = DENEME.bordurEn + 0.02;
  return (
    <group position={[(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2]} rotation={[0, Math.atan2(-dz, dx), 0]}>
      <mesh position={[0, yuk / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[boy, yuk, en]} />
        <meshStandardMaterial color={renk.kiremit} roughness={1} />
      </mesh>
      {/* Uçlar yuvarlak (22 Aralık 2026; öbür kenarlardaki gibi) */}
      {[-boy / 2, boy / 2].map((x) => (
        <mesh key={x} position={[x, (yuk + 0.012) / 2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[en / 2 + 0.006, en / 2 + 0.006, yuk + 0.012, 16]} />
          <meshStandardMaterial color={renk.kiremit} roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, yuk + 0.006, 0]}>
        <boxGeometry args={[boy, 0.012, en]} />
        <meshStandardMaterial color={renk.krem} roughness={1} />
      </mesh>
    </group>
  );
}

// Atış maketinin 3B parçaları: nişan çizgisi, parmağa giden çizgi, güç halkası.
function AtisIsaretleri({ delik, parmakBildir }: { delik: OrnekDelik; parmakBildir: (x: number, y: number) => void }) {
  const { top, yon, boy } = delik.atis;
  const y = top[1] + 0.008;
  const bas: N3 = [top[0] + yon[0] * TOP_YARICAP * 2, y, top[2] + yon[1] * TOP_YARICAP * 2];
  const son: N3 = [top[0] + yon[0] * boy, y, top[2] + yon[1] * boy];
  const parmak: N3 = [top[0] - yon[0] * boy * 0.3, y, top[2] - yon[1] * boy * 0.3]; // çekme boyu DENEME
  return (
    <>
      <KesikNisan bas={bas} son={son} />
      <KalinCizgi bas={[top[0], y, top[2]]} son={parmak} kalinlik={0.01} renkKodu={renk.lacivert} saydam={0.7} />
      <GucHalkasi merkez={top} oran={0.45} />
      <EkranKonumu nokta={parmak} bildir={parmakBildir} />
    </>
  );
}

type SahneOzellik = {
  no: number;
  atis?: boolean;
  parmakBildir?: (x: number, y: number) => void;
  // Deliğin ekrandaki yeri (ekranın dışındaysa kenarda ok çizilir).
  delikBildir?: (x: number, y: number) => void;
};

export function OrnekSahne({ no, atis = false, parmakBildir, delikBildir }: SahneOzellik) {
  const delik = ornekDelik(no);
  const bakis = BAKISLAR[delik.no][atis ? 'atis' : 'genel'];
  const top = atis ? delik.atis.top : delik.baslangic;
  const hedef: N3 = [top[0] + bakis.ileri[0], top[1] + bakis.ileri[1], top[2] + bakis.ileri[2]];
  const konum: N3 = [hedef[0] + bakis.uzak[0], hedef[1] + bakis.uzak[1], hedef[2] + bakis.uzak[2]];
  const kesimler = useMemo(() => {
    const liste: Kesim[] = [];
    if (KOLTUK_BOLGELERI[delik.no]) liste.push(tahtaKesimi(KOLTUK_BOLGELERI[delik.no]));
    if (delik.no === 8 || delik.no === 9) liste.push(KOPRU_KESIMI);
    if (delik.no === 10) liste.push(SUNDURMA_KESIMI);
    if (delik.no === 12) liste.push(TUNEL_KESIMI);
    if (delik.no === 12 || delik.no === 16) liste.push(KAPALI_TRIBUN_KESIMI);
    return liste.length ? liste : undefined;
  }, [delik.no]);
  return (
    <StatSahnesi
      konum={konum}
      hedef={hedef}
      zoom={bakis.zoom}
      golgeMerkez={hedef}
      golgeYaricap={bakis.golge}
      modelsiz={ODALAR.includes(delik.no)}
      kesimler={kesimler}
      arkaPlan={ODALAR.includes(delik.no) ? renk.kremKoyu : renk.krem}
    >
      {delik.no === 1 && <Huniler />}
      {delik.no === 2 && <MiniKaleVeTopFilesi />}
      {delik.no === 5 && <BarajMankenleri />}
      {delik.vurguKenar && <VurguKenar a={delik.vurguKenar[0]} b={delik.vurguKenar[1]} y={delik.bordurler[0].y} />}
      {KOLTUK_BOLGELERI[delik.no] && <TribunKoltuklari bolge={KOLTUK_BOLGELERI[delik.no]} bos={delik.no === 7 ? BOS_KOLTUK : undefined} />}
      {(delik.no === 8 || delik.no === 9) && <Kopru />}
      {delik.no === 9 && <SahaKenariBanklari />}
      {delik.no === 10 && <SaydamCatilar />}
      {delik.kum && <Kum n={delik.kum.n} r={delik.kum.r} />}
      {delik.no === 14 && <DusOdasi />}
      {delik.no === 12 && <Tunel />}
      {(delik.no === 12 || delik.no === 16) && <KapaliKoltuklar no={delik.no} />}
      {delik.no === 12 && <KapaliSaydamCati />}
      {delik.no === 13 && <SoyunmaOdasi />}
      {delik.no === 15 && <KapiYeri />}
      {delik.no === 16 && <KapaliTribunBlok />}
      {delik.no === 16 && <KapaliSaydamCati />}
      {delik.no === 17 && <BayrakKolu />}
      {delik.no === 18 && <FinalEngelleri />}
      {delik.birikinti && <Birikinti n={delik.birikinti.n} r={delik.birikinti.r} />}
      {delik.bordurler.map((b, i) => (
        <Bordur key={i} noktalar={b.noktalar} y={b.y} />
      ))}
      <Baslangic konum={delik.baslangic} />
      <BayrakliDelik konum={delik.cukur} izgara={delik.no === 14} />
      {atis && parmakBildir && <AtisIsaretleri delik={delik} parmakBildir={parmakBildir} />}
      {delikBildir && <EkranKonumu nokta={delik.cukur} bildir={delikBildir} />}
      <Top konum={top} />
    </StatSahnesi>
  );
}
