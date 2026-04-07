'use client';

import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";
import { Group, Vector3, MathUtils } from "three";

const MODEL_PATH = "/models/koi_fish/scene.gltf";

type SwimProps = {
  speed?: number;
  verticalOffset?: number;
  phase?: number;
  scale?: number;
  xRange?: number;
};

useGLTF.preload(MODEL_PATH);

export default function GuppyFishSwim({
  speed = 1.2,
  verticalOffset = 0.3,
  phase = 0,
  scale = 0.8,
  xRange = 12,
}: SwimProps) {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF(MODEL_PATH);
  const fish = useMemo(() => scene.clone(), [scene]);

  // Play tail/flipper animations
  const { actions } = useAnimations(animations, group);
  useEffect(() => {
    Object.values(actions).forEach(action => action?.play());
  }, [actions]);

  // movement state
  const direction = useRef(1); // 1 = right, -1 = left
  const position = useRef(new Vector3(-xRange / 2, verticalOffset, 0));
  const rotationY = useRef(0); // current rotation

  useFrame(({ clock }, delta) => {
    if (!group.current) return;

    // horizontal movement
    position.current.x += speed * delta * direction.current;

    // flip direction at edges
    if (position.current.x > xRange / 2) direction.current = -1;
    if (position.current.x < -xRange / 2) direction.current = 1;

    // vertical bob
    const t = clock.getElapsedTime() + phase;
    position.current.y = verticalOffset + Math.sin(t * 2) * 0.1;

    // target rotation based on direction
    const targetRotationY = direction.current === 1 ? 0 : Math.PI;

    // smoothly interpolate rotation for natural turning
    rotationY.current = MathUtils.lerp(rotationY.current, targetRotationY, 0.05);

    group.current.position.copy(position.current);
    group.current.rotation.set(0, rotationY.current, 0);
  });

  return (
    <group ref={group} scale={scale}>
      <primitive object={fish} dispose={null} />
    </group>
  );
}
