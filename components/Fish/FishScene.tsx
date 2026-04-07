'use client';

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import GuppyFishSwim from "./GuppyFish";
import KoiFishSwim from "./KoiFish";

export default function FishScene() {
  return (
    <Canvas
      className="fish-canvas"
      camera={{ position: [0, 0, 18], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight
        position={[6, 12, 12]}
        intensity={0.8}
        castShadow={false}
      />
      <directionalLight
        position={[-6, -8, -10]}
        intensity={0.4}
        castShadow={false}
      />
      <Suspense fallback={null}>
        <GuppyFishSwim
          speed={1.6}
          xRange={26}
          verticalOffset={0.9}
        />
        <KoiFishSwim
          speed={1.6}
          xRange={26}
          verticalOffset={-0.4}
        />
        <Environment background={false}>
          <group>
            <Lightformer
              intensity={2.2}
              rotation={[0, Math.PI / 3, 0]}
              position={[8, 4, 4]}
              scale={[8, 4, 1]}
            />
            <Lightformer
              intensity={1.4}
              rotation={[0, -Math.PI / 4, 0]}
              position={[-6, -2, -6]}
              scale={[6, 3, 1]}
            />
            <Lightformer
              form="ring"
              intensity={1.2}
              rotation={[Math.PI / 2, 0, 0]}
              position={[0, -6, 2]}
              scale={6}
            />
          </group>
        </Environment>
      </Suspense>
    </Canvas>
  );
}

