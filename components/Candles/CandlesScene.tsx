"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import Candle from "./Candle";

function CandlesContent() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={70} />
      {/* Bright ambient light to show details */}
      <ambientLight intensity={1.5} />
      {/* Main directional light from top-front */}
      <directionalLight position={[3, 8, 5]} intensity={2} castShadow={false} />
      {/* Fill light from opposite side */}
      <directionalLight position={[-3, 5, -3]} intensity={0.8} castShadow={false} />
      {/* Point lights near candles to illuminate them */}
      <pointLight position={[-2.5, 1, 1]} intensity={1.5} distance={5} />
      <pointLight position={[2.5, 1, 1]} intensity={1.5} distance={5} />
      {/* Warm light for flame glow */}
      <pointLight position={[-2.5, 0.5, 0]} intensity={2} color="#ffaa00" distance={3} />
      <pointLight position={[2.5, 0.5, 0]} intensity={2} color="#ffaa00" distance={3} />
      
      {/* Left Candle */}
      <Candle 
        position={[-2.5, -1.5, 0]} 
        rotation={[0, Math.PI / 6, 0]}
        scale={2}
      />
      
      {/* Right Candle */}
      <Candle 
        position={[2.5, -1.5, 0]} 
        rotation={[0, -Math.PI / 6, 0]}
        scale={2}
      />
      
      <OrbitControls enabled={false} />
    </>
  );
}

export default function CandlesScene() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      <Canvas
        style={{ width: '100%', height: '100%' }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <CandlesContent />
        </Suspense>
      </Canvas>
    </div>
  );
}

