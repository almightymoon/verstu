"use client";

import { Suspense, useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import { Group, Mesh, MeshStandardMaterial, Object3D, Vector3 } from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MODEL_PATH = "/models/bmw_g80_m4_competition/scene.gltf";
useGLTF.preload(MODEL_PATH);

function BMWModel({
  bmwRef,
  sectionRef,
}: {
  bmwRef: React.RefObject<HTMLDivElement | null>;
  sectionRef: React.RefObject<HTMLElement | null>;
}) {
  const group = useRef<Group>(null);
  const partsRef = useRef<Object3D[]>([]);
  const doorsRef = useRef<Object3D[]>([]);
  const hoodRef = useRef<Object3D | null>(null);
  const headlightMaterialsRef = useRef<MeshStandardMaterial[]>([]);
  const explosionPartsRef = useRef<Array<{ obj: Object3D; initialPos: { x: number; y: number; z: number }; initialRot: { x: number; y: number; z: number } }>>([]);
  const { scene } = useGLTF(MODEL_PATH);
  
  const clonedScene = useMemo(() => {
    const cloned = scene.clone();
    
    // Change all materials to black
    cloned.traverse((child) => {
      if (child instanceof Mesh && child.material) {
        const material = child.material as MeshStandardMaterial;
        if (material.isMeshStandardMaterial) {
          material.color.setHex(0x000000); // Black color
          material.metalness = 0.8;
          material.roughness = 0.2;
          
          // Initialize emissive properties for all materials (will be used for headlights)
          material.emissive.setHex(0x000000);
          material.emissiveIntensity = 0;
        }
      }
    });
    
    return cloned;
  }, [scene]);

  useEffect(() => {
    const triggerEl = sectionRef.current ?? bmwRef.current;
    if (!triggerEl) return;

    let cancelled = false;
    let loopRaf = 0;
    let bootRaf = 0;
    const ctxRef: { current: gsap.Context | null } = { current: null };

    const build = () => {
      if (cancelled) return;
      const groupObj = group.current;
      if (!groupObj || !document.contains(triggerEl)) {
        loopRaf = requestAnimationFrame(build);
        return;
      }

    ctxRef.current?.revert();

    ctxRef.current = gsap.context(() => {
    // Find doors - this BMW model may not have separate door objects
    // Try to find groups that might represent doors or body panels
    const doors: Object3D[] = [];
    const allObjects: Object3D[] = [];
    
    groupObj.traverse((child) => {
      allObjects.push(child);
      const name = child.name.toLowerCase();
      
      // Look for doors with various naming patterns
      if ((name.includes('door') || name.includes('tuer') || name.includes('portiere')) && 
          !name.includes('handle') && !name.includes('mirror') && !name.includes('glass') &&
          !name.includes('trim') && !name.includes('panel')) {
        doors.push(child);
      }
    });
    
    // If no doors found, try finding groups that might be doors by structure
    // Look for groups with "G_" prefix that might be door groups
    if (doors.length === 0) {
      allObjects.forEach((obj) => {
        if (obj instanceof Group && obj.name.startsWith('G_')) {
          // Check if this group has meshes that might be doors
          const hasMeshes = obj.children.some(c => c instanceof Mesh || 
            (c instanceof Group && c.children.some(gc => gc instanceof Mesh)));
          if (hasMeshes && obj.children.length > 0) {
            doors.push(obj);
          }
        }
      });
    }
    
    // If still no doors, try to find body panels that could represent doors
    // Look for groups positioned on the sides of the car
    if (doors.length === 0) {
      const sideGroups: Object3D[] = [];
      allObjects.forEach((obj) => {
        if (obj instanceof Group && obj.children.length > 0) {
          // Check position - doors are typically on the sides
          const absX = Math.abs(obj.position.x);
          if (absX > 0.3 && absX < 2.0 && obj.position.y > -0.5 && obj.position.y < 1.5) {
            sideGroups.push(obj);
          }
        }
      });
      // Take first 4 side groups as potential doors
      doors.push(...sideGroups.slice(0, 4));
    }
    
    // Limit to 4 potential doors
    doorsRef.current = doors.slice(0, 4);
    
    // Debug: Log found doors
    console.log('Found doors:', doorsRef.current.map(d => d.name));
    if (doorsRef.current.length === 0) {
      console.log('No doors found. Model may not have separate door objects.');
      console.log('Sample object names:', allObjects.slice(0, 30).map(o => o.name));
    }

    // Find all headlight meshes - include both housing and bulbs for full glow effect
    const headlightMeshes: Mesh[] = [];
    groupObj.traverse((child) => {
      if (child instanceof Mesh) {
        const name = child.name;
        // Include ALL front headlight parts (housing, bulbs, etc.)
        const isHeadlight = 
          (name.includes('ext_light') || 
           name.includes('vehiclelights') || 
           name.includes('light_diff__spec')) && // Include all headlight parts
          (name.includes('FR') || name.includes('FL')) && // Front Right or Front Left
          !name.includes('RR') && 
          !name.includes('RL') && 
          !name.includes('Brake');
        
        if (isHeadlight) {
          headlightMeshes.push(child);
        }
      }
    });
    
    // Get materials from all headlight meshes
    headlightMeshes.forEach((mesh) => {
      if (mesh.material instanceof MeshStandardMaterial) {
        // Only add if not already added
        if (!headlightMaterialsRef.current.includes(mesh.material)) {
          headlightMaterialsRef.current.push(mesh.material);
        }
      } else if (Array.isArray(mesh.material)) {
        mesh.material.forEach((mat) => {
          if (mat instanceof MeshStandardMaterial && !headlightMaterialsRef.current.includes(mat)) {
            headlightMaterialsRef.current.push(mat);
          }
        });
      }
    });
    
    // Debug: Log found headlights
    console.log('Found headlight meshes:', headlightMeshes.map(m => m.name));
    console.log('Found headlight materials:', headlightMaterialsRef.current.length);

    // Collect ALL parts for explosion effect - get every mesh and group
    const allExplosionParts: Object3D[] = [];
    const initialPositions = new Map<Object3D, { x: number; y: number; z: number }>();
    const initialRotations = new Map<Object3D, { x: number; y: number; z: number }>();
    
    groupObj.traverse((child) => {
      // Collect all meshes and groups (skip lights, cameras, etc.)
      if ((child instanceof Mesh || child instanceof Group) && child !== groupObj) {
        // Store initial positions and rotations
        const worldPos = new Vector3();
        child.getWorldPosition(worldPos);
        
        initialPositions.set(child, {
          x: child.position.x,
          y: child.position.y,
          z: child.position.z
        });
        
        initialRotations.set(child, {
          x: child.rotation.x,
          y: child.rotation.y,
          z: child.rotation.z
        });
        
        allExplosionParts.push(child);
      }
    });
    
    // Store explosion parts with their initial states
    explosionPartsRef.current = allExplosionParts.map(obj => ({
      obj,
      initialPos: initialPositions.get(obj)!,
      initialRot: initialRotations.get(obj)!
    }));
    
    console.log(`✅ Collected ${explosionPartsRef.current.length} parts for explosion effect`);
    
    // Keep old partsRef for backward compatibility (limited to 6)
    const parts: Object3D[] = [];
    groupObj.traverse((child) => {
      if (child instanceof Group && child.children.length > 0 && !doors.includes(child)) {
        parts.push(child);
      } else if (child instanceof Mesh && child.parent === groupObj) {
        parts.push(child);
      }
    });
    
    if (parts.length === 0) {
      parts.push(groupObj);
    }
    
    partsRef.current = parts.slice(0, 6);

    // Ensure all headlight materials start off
    headlightMaterialsRef.current.forEach((material) => {
      material.emissive.setHex(0x000000);
      material.emissiveIntensity = 0;
    });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: triggerEl,
        start: "top top",
        end: "+=200%",
        scrub: 1.1,
        pin: true,
        pinSpacing: true,
        anticipatePin: 0,
        invalidateOnRefresh: true,
        fastScrollEnd: true,
      },
    });

    // Calculate timeline phases:
    // Phase 1 (0-0.3): Doors open, hood opens, headlights on
    // Phase 2 (0.3-0.4): Model moves to center
    // Phase 3 (0.4-0.8): Explosion (parts fly out) - when model is centered (SLOWER)
    // Phase 4 (0.8-1.0): Reassembly (parts come back together) - MUST complete before next section

    // Open doors on scroll
    // Find body groups that could represent doors
    const bodyGroups: Object3D[] = [];
    groupObj.traverse((child) => {
      if (child instanceof Group && child.name.startsWith('G_')) {
        bodyGroups.push(child);
      }
    });
    
    // Use body groups as doors - try different ranges to find the right ones
    // Start with groups that are likely side panels/doors (middle range)
    let doorGroups: Object3D[] = [];
    
    // Try to find groups positioned on the sides (likely doors)
    const sideGroups = bodyGroups.filter((group) => {
      const absX = Math.abs(group.position.x);
      return absX > 0.2 && absX < 1.5; // Groups positioned on sides
    });
    
    if (sideGroups.length >= 2) {
      // Use side-positioned groups first (most likely to be doors)
      doorGroups = sideGroups.slice(0, 4);
    } else if (bodyGroups.length >= 8) {
      doorGroups = bodyGroups.slice(4, 8); // Groups 5-8
    } else if (bodyGroups.length >= 6) {
      doorGroups = bodyGroups.slice(2, 6); // Groups 3-6
    } else if (bodyGroups.length >= 4) {
      doorGroups = bodyGroups.slice(1, 4); // Groups 2-4
    } else {
      doorGroups = bodyGroups.slice(0, Math.min(4, bodyGroups.length));
    }
    
    // Store door groups for later use
    const doorGroupsToAnimate = doorGroups;
    
    // Set initial rotation for door groups
    doorGroupsToAnimate.forEach((doorGroup) => {
      // Ensure rotation starts at 0
      doorGroup.rotation.y = 0;
      doorGroup.rotation.x = 0;
      doorGroup.rotation.z = 0;
    });
    
    // Animate door opening - rotate body groups
    if (doorGroupsToAnimate.length > 0) {
      doorGroupsToAnimate.forEach((doorGroup, index) => {
        const isLeft = index % 2 === 0;
        const openAngle = isLeft ? -Math.PI / 2.2 : Math.PI / 2.2; // ~82 degrees
        
        // Create a proxy object for this door that GSAP can animate
        const proxy = { rotationY: 0 };
        
        // Animate the proxy and update the actual rotation
        timeline.to(proxy, {
          rotationY: openAngle,
          ease: "power1.inOut",
          onUpdate: () => {
            // Directly update the rotation
            doorGroup.rotation.y = proxy.rotationY;
          }
        }, index * 0.05);
      });
      
      console.log('✅ Animating door groups:', doorGroupsToAnimate.map(d => d.name));
      console.log('Total body groups found:', bodyGroups.length);
      console.log('Door groups count:', doorGroupsToAnimate.length);
      console.log('Door positions:', doorGroupsToAnimate.map(d => `(${d.position.x.toFixed(2)}, ${d.position.y.toFixed(2)}, ${d.position.z.toFixed(2)})`));
    } else {
      console.warn('⚠️ No door groups found to animate');
      console.log('Total body groups found:', bodyGroups.length);
      console.log('All body group names:', bodyGroups.map(g => g.name));
      console.log('All body group positions:', bodyGroups.map(g => `(${g.position.x.toFixed(2)}, ${g.position.y.toFixed(2)}, ${g.position.z.toFixed(2)})`));
    }

    // Find hood/bonnet - look for groups that might be the hood
    const hoodGroups: Object3D[] = [];
    groupObj.traverse((child) => {
      const name = child.name.toLowerCase();
      // Look for hood/bonnet by name or position (typically at front-top of car)
      if (child instanceof Group && (
        name.includes('hood') || 
        name.includes('bonnet') || 
        name.includes('capot') ||
        (Math.abs(child.position.x) < 0.3 && child.position.y > 0.5 && child.position.z > 0.5)
      )) {
        hoodGroups.push(child);
      }
    });
    
    // If no hood found by name, try to find it by position (front-top groups)
    if (hoodGroups.length === 0) {
      const frontTopGroups = bodyGroups.filter((group) => {
        return Math.abs(group.position.x) < 0.5 && 
               group.position.y > 0.3 && 
               group.position.z > 0.3;
      });
      if (frontTopGroups.length > 0) {
        // Take the group with highest Y position (most likely hood)
        hoodGroups.push(frontTopGroups.sort((a, b) => b.position.y - a.position.y)[0]);
      }
    }
    
    // Set hood reference
    hoodRef.current = hoodGroups.length > 0 ? hoodGroups[0] : null;
    
    // Set initial rotation for hood (closed)
    if (hoodRef.current) {
      hoodRef.current.rotation.x = 0;
      hoodRef.current.rotation.y = 0;
      hoodRef.current.rotation.z = 0;
      console.log('✅ Found hood:', hoodRef.current.name, 'at position:', `(${hoodRef.current.position.x.toFixed(2)}, ${hoodRef.current.position.y.toFixed(2)}, ${hoodRef.current.position.z.toFixed(2)})`);
    } else {
      console.warn('⚠️ No hood found. Trying alternative detection...');
      // Try first few body groups as fallback
      if (bodyGroups.length > 0) {
        hoodRef.current = bodyGroups[0];
        console.log('Using first body group as hood:', hoodRef.current.name);
      }
    }

    // Animate hood opening on scroll
    if (hoodRef.current) {
      const hoodProxy = { rotationX: 0 };
      
      // Open hood by rotating around X axis (tilting up)
      timeline.to(hoodProxy, {
        rotationX: -Math.PI / 3, // ~60 degrees up
        ease: "power1.inOut",
        onUpdate: () => {
          hoodRef.current!.rotation.x = hoodProxy.rotationX;
        }
      }, doorGroupsToAnimate.length > 0 ? doorGroupsToAnimate.length * 0.05 + 0.1 : 0.1);
    }

    // Turn on headlights on scroll - make entire headlight assembly glow yellow
    if (headlightMaterialsRef.current.length > 0) {
      headlightMaterialsRef.current.forEach((material, index) => {
        const startTime = doorGroupsToAnimate.length > 0 ? doorGroupsToAnimate.length * 0.05 + 0.1 : index * 0.02;
        
        // Animate headlight glow - yellow color, entire headlight glows
        timeline.to(
          {},
          {
            duration: 0.2,
            ease: "power1.inOut",
            onUpdate: function() {
              const progress = this.progress();
              // Very bright yellow glow for entire headlight
              material.emissive.setHex(0xffff00); // Brighter yellow glow color
              material.emissiveIntensity = progress * 500; // Much higher intensity for very bright glow
              // Set base color to bright yellow as well for maximum effect
              material.color.setHex(0xffff00); // Bright yellow color
            }
          },
          startTime
        );
      });
    }

    // EXPLOSION AND REASSEMBLY EFFECT
    // Phase 1: Explosion (parts fly out) - starts when model is centered on screen
    // Delay explosion to happen later in the scroll, when model is in middle
    const explosionStartTime = 0.4; // Start explosion at 40% of scroll (when model is centered)
    const explosionEndTime = explosionStartTime + 0.4; // Explosion phase duration (slower - 40% of timeline)
    const reassemblyStartTime = explosionEndTime; // Reassembly starts right after explosion
    // Reassembly duration: 0.2 (20% of timeline) - ensures completion before next section
    
    const centerPoint = { x: 0, y: 0, z: 0 }; // Center of explosion
    
    explosionPartsRef.current.forEach((partData, index) => {
      const part = partData.obj;
      const initialPos = partData.initialPos;
      const initialRot = partData.initialRot;
      
      // Calculate direction from center to part (radial explosion)
      const dx = initialPos.x - centerPoint.x;
      const dy = initialPos.y - centerPoint.y;
      const dz = initialPos.z - centerPoint.z;
      
      // Normalize direction and add randomness
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const normalizedDx = distance > 0 ? dx / distance : (Math.random() - 0.5);
      const normalizedDy = distance > 0 ? dy / distance : (Math.random() - 0.5);
      const normalizedDz = distance > 0 ? dz / distance : (Math.random() - 0.5);
      
      // Add some randomness to make it more chaotic
      const randomFactor = 0.3 + Math.random() * 0.7; // 0.3 to 1.0
      const explosionDistance = 3 + Math.random() * 4; // 3 to 7 units
      
      // Calculate exploded position (radial outward + randomness)
      const explodedX = initialPos.x + normalizedDx * explosionDistance * randomFactor;
      const explodedY = initialPos.y + normalizedDy * explosionDistance * randomFactor + (Math.random() - 0.5) * 2;
      const explodedZ = initialPos.z + normalizedDz * explosionDistance * randomFactor;
      
      // Random rotations for dynamic effect
      const explodedRotX = initialRot.x + (Math.random() - 0.5) * Math.PI * 2;
      const explodedRotY = initialRot.y + (Math.random() - 0.5) * Math.PI * 2;
      const explodedRotZ = initialRot.z + (Math.random() - 0.5) * Math.PI * 2;
      
      // Stagger the explosion based on distance from center (closer parts explode first)
      const staggerDelay = (distance / 5) * 0.03; // Increased stagger for slower effect
      const explosionOffset = explosionStartTime + staggerDelay + (index % 50) * 0.001; // More spread out
      
      // Create proxy for position and rotation
      const posProxy = { x: initialPos.x, y: initialPos.y, z: initialPos.z };
      const rotProxy = { x: initialRot.x, y: initialRot.y, z: initialRot.z };
      
      // PHASE 1: EXPLOSION - Animate parts flying out (slower)
      timeline.to(posProxy, {
        x: explodedX,
        y: explodedY,
        z: explodedZ,
        ease: "power1.out", // Changed from power2.out for slower, smoother motion
        duration: 0.4, // Increased duration for slower explosion
        onUpdate: () => {
          part.position.set(posProxy.x, posProxy.y, posProxy.z);
        }
      }, explosionOffset);
      
      timeline.to(rotProxy, {
        x: explodedRotX,
        y: explodedRotY,
        z: explodedRotZ,
        ease: "power1.out", // Changed from power2.out for slower, smoother motion
        duration: 0.4, // Increased duration for slower explosion
        onUpdate: () => {
          part.rotation.set(rotProxy.x, rotProxy.y, rotProxy.z);
        }
      }, explosionOffset);
      
      // PHASE 2: REASSEMBLY - Animate parts coming back together
      // Use separate proxies for reassembly to ensure they start from exploded state
      const reassemblyStagger = (index % 30) * 0.001; // Smaller stagger for faster reassembly
      const reassemblyOffset = reassemblyStartTime + reassemblyStagger;
      
      // Create separate proxies that start from exploded position
      const reassemblyPosProxy = { x: explodedX, y: explodedY, z: explodedZ };
      const reassemblyRotProxy = { x: explodedRotX, y: explodedRotY, z: explodedRotZ };
      
      timeline.to(reassemblyPosProxy, {
        x: initialPos.x,
        y: initialPos.y,
        z: initialPos.z,
        ease: "power1.in", // Changed for smoother reassembly
        duration: 0.2, // Faster reassembly
        onUpdate: () => {
          part.position.set(reassemblyPosProxy.x, reassemblyPosProxy.y, reassemblyPosProxy.z);
        }
      }, reassemblyOffset);
      
      timeline.to(reassemblyRotProxy, {
        x: initialRot.x,
        y: initialRot.y,
        z: initialRot.z,
        ease: "power1.in", // Changed for smoother reassembly
        duration: 0.2, // Faster reassembly
        onUpdate: () => {
          part.rotation.set(reassemblyRotProxy.x, reassemblyRotProxy.y, reassemblyRotProxy.z);
        }
      }, reassemblyOffset);
    });
    
    console.log(`💥 Explosion and reassembly effect configured for ${explosionPartsRef.current.length} parts`);

    }, triggerEl);

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    };

    bootRaf = requestAnimationFrame(() => {
      requestAnimationFrame(build);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(bootRaf);
      cancelAnimationFrame(loopRaf);
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
  }, [bmwRef, sectionRef]);

  /** Scroll-driven animation owns rotation via GSAP on children; keep a tiny idle sway that doesn’t fight scrub. */
  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    g.rotation.y = Math.sin(t * 0.35) * 0.06;
  });

  return (
    <group ref={group} scale={0.7} position={[0, -0.5, 0]}>
      <primitive object={clonedScene} dispose={null} />
    </group>
  );
}

export default function BMWDeconstruction({
  bmwRef,
  sectionRef,
}: {
  bmwRef: React.RefObject<HTMLDivElement | null>;
  sectionRef: React.RefObject<HTMLElement | null>;
}) {
  return (
    <Canvas
      className="block h-full min-h-[50vh] w-full touch-none"
      camera={{ position: [0, 1, 8], fov: 50, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <ambientLight intensity={1} />
      <directionalLight position={[5, 8, 10]} intensity={1.5} />
      <directionalLight position={[-5, -3, -8]} intensity={0.5} />
      <pointLight position={[0, 5, 5]} intensity={0.8} />

      <Suspense fallback={null}>
        <BMWModel bmwRef={bmwRef} sectionRef={sectionRef} />
        <Environment preset="sunset" background={false} />
      </Suspense>
    </Canvas>
  );
}

