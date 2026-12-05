import { useRef, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { DENEME, MODEL } from '../maket/olculer';
import { BLOK16, BLOK18, KAPALI_PIST, KOL17, KOL18 } from '../maket/ornekDelikler';
import { KapiKanadi, KayanBlok, SabitKol } from '../maket/OrnekDelik';
import type { HareketliDelik, ParcaAdi } from './hareketli';

// Hareketli engellerin çizimi (5 Aralık 2026; src/oyun/hareketli.ts). Her parça kendi ekseninde çizilir; yerini ve dönüşünü
// her karede fiziğin o anki hâlinden alır (çizim ile çarpma aynı yerde). Görünüş sabit hâlleriyle aynı.
const yari = (a: number, b: number) => (b - a) / 2;

function parcaCizimi(ad: ParcaAdi): ReactNode {
  if (ad === 'kapi') return <KapiKanadi />;
  if (ad === 'blok16') {
    const hx = yari(BLOK16.x0, BLOK16.x1);
    const hz = yari(BLOK16.z0, BLOK16.z1);
    return <KayanBlok k={{ x0: -hx, x1: hx, z0: -hz, z1: hz }} y={KAPALI_PIST.y} />;
  }
  if (ad === 'blok18') {
    const hx = yari(BLOK18.x0, BLOK18.x1);
    const hz = yari(BLOK18.z0, BLOK18.z1);
    return <KayanBlok k={{ x0: -hx, x1: hx, z0: -hz, z1: hz }} y={MODEL.cimUstu} />;
  }
  if (ad === 'kol17') {
    const hz = yari(KOL17.z0, KOL17.z1);
    return <SabitKol k={{ x0: -(KOL17.x1 - KOL17.x0), x1: 0, z0: -hz, z1: hz }} gobek={[0, 0]} />;
  }
  const hx = yari(KOL18.x0, KOL18.x1);
  const hz = yari(KOL18.z0, KOL18.z1) || DENEME.kolKalinlik / 2;
  return <SabitKol k={{ x0: -hx, x1: hx, z0: -hz, z1: hz }} gobek={[0, 0]} />;
}

export function HareketliEngeller({ hareketli }: { hareketli: HareketliDelik }) {
  const refler = useRef<(Group | null)[]>([]);
  useFrame(() => {
    hareketli.parcalar.forEach((p, i) => {
      const g = refler.current[i];
      if (!g) return;
      g.position.set(p.poz.x, 0, p.poz.z);
      g.rotation.y = -p.poz.aci;
    });
  });
  return (
    <>
      {hareketli.parcalar.map((p, i) => (
        <group
          key={p.ad}
          ref={(g) => {
            refler.current[i] = g;
          }}
          position={[p.poz.x, 0, p.poz.z]}
          rotation={[0, -p.poz.aci, 0]}
        >
          {parcaCizimi(p.ad)}
        </group>
      ))}
    </>
  );
}
