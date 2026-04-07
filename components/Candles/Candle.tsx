"use client";

import { useGLTF } from "@react-three/drei";
import { useMemo, useEffect } from "react";
import { Mesh, MeshStandardMaterial, MeshPhysicalMaterial, TextureLoader } from "three";

interface CandleProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

export default function Candle({ position, rotation = [0, 0, 0], scale = 1 }: CandleProps) {
  // Load model with textures - useGLTF automatically handles texture loading
  const { scene } = useGLTF("/3D-models/scented_candle/scene.gltf");

  // Clone the scene
  const clonedScene = useMemo(() => {
    return scene.clone();
  }, [scene]);

  // Manually load and apply textures after mount
  useEffect(() => {
    const textureLoader = new TextureLoader();
    const basePath = "/3D-models/scented_candle/";
    
    // Map of material names to their texture files
    const materialTextures: Record<string, { diffuse?: string; emissive?: string }> = {
      "acn-aid-to-the-church-in-need-candle-597182": {
        diffuse: "textures/acn-aid-to-the-church-in-need-candle-597182_diffuse.png",
        emissive: "textures/acn-aid-to-the-church-in-need-candle-597182_emissive.png",
      },
      "BONFIRE_STICKER.002": {
        diffuse: "textures/BONFIRE_STICKER.002_diffuse.png",
      },
    };

    clonedScene.traverse((child) => {
      if (child instanceof Mesh && child.material) {
        const material = child.material as MeshStandardMaterial | MeshPhysicalMaterial;
        const materialName = material.name;
        
        if (material.isMeshStandardMaterial || material.isMeshPhysicalMaterial) {
          const textureInfo = materialTextures[materialName];
          
          if (textureInfo) {
            // Load diffuse texture
            if (textureInfo.diffuse && !material.map) {
              textureLoader.load(
                `${basePath}${textureInfo.diffuse}`,
                (texture) => {
                  texture.flipY = false;
                  material.map = texture;
                  material.needsUpdate = true;
                  console.log(`✅ Loaded diffuse texture for ${materialName}`);
                },
                undefined,
                (error) => console.error(`❌ Failed to load diffuse texture for ${materialName}:`, error)
              );
            }
            
            // Load emissive texture
            if (textureInfo.emissive && !material.emissiveMap) {
              textureLoader.load(
                `${basePath}${textureInfo.emissive}`,
                (texture) => {
                  texture.flipY = false;
                  material.emissiveMap = texture;
                  material.emissiveIntensity = 1;
                  material.emissive.setHex(0xffffff);
                  material.needsUpdate = true;
                  console.log(`✅ Loaded emissive texture for ${materialName}`);
                },
                undefined,
                (error) => console.error(`❌ Failed to load emissive texture for ${materialName}:`, error)
              );
            }
          }
          
          // Handle glass material
          if (materialName === "Glass_Shell") {
            material.transparent = true;
            material.opacity = 0.9;
            material.roughness = 0.1;
            material.metalness = 0;
            if (material.isMeshPhysicalMaterial) {
              material.clearcoat = 1;
              material.clearcoatRoughness = 0.1;
            }
            material.needsUpdate = true;
          }
        }
      }
    });
  }, [clonedScene]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <primitive object={clonedScene} dispose={null} />
    </group>
  );
}

useGLTF.preload("/3D-models/scented_candle/scene.gltf");
