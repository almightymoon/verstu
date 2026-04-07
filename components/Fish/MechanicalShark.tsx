"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import { Group, MathUtils } from "three";

const MODEL_PATH = "/models/mechanical_shark/scene.gltf";
useGLTF.preload(MODEL_PATH);

function MechanicalSharkModel() {
  const group = useRef<Group>(null);
  const { scene } = useGLTF(MODEL_PATH);
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.position.y = Math.sin(t * 1.2) * 0.4;
    group.current.rotation.y = MathUtils.lerp(
      group.current.rotation.y,
      Math.sin(t * 0.8) * 0.25,
      0.05
    );
    group.current.rotation.z = Math.sin(t * 0.6) * 0.05;
  });

  return (
    <group ref={group} scale={2.5} position={[0, 0, 0]}>
      <primitive object={clonedScene} dispose={null} />
    </group>
  );
}

export default function MechanicalShark() {
  return (
    <Canvas
      className="block h-full min-h-[260px] w-full touch-none"
      camera={{ position: [0, 1.2, 6], fov: 45, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <ambientLight intensity={1} />
      <directionalLight position={[4, 6, 8]} intensity={1.4} />
      <directionalLight position={[-4, -2, -6]} intensity={0.75} />

      <Suspense fallback={null}>
        <MechanicalSharkModel />
        <Environment preset="sunset" background={false} />
      </Suspense>
    </Canvas>
  );
}
