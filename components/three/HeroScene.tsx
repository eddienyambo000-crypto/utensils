"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  Float,
  ContactShadows,
} from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { Fork, Spoon, Knife } from "./Utensils";

/* Gentle group rotation + mouse parallax for the whole arrangement. */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  useFrame((_, dt) => {
    if (!group.current) return;
    group.current.rotation.y += dt * 0.08;
    // ease toward pointer for parallax
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      pointer.y * 0.18,
      0.04,
    );
    group.current.position.x = THREE.MathUtils.lerp(
      group.current.position.x,
      pointer.x * 0.4,
      0.04,
    );
  });
  return <group ref={group}>{children}</group>;
}

function StudioLighting() {
  return (
    <Environment resolution={256}>
      {/* Soft key + rim panels for a brushed-steel reflection without HDRI */}
      <Lightformer
        intensity={2.4}
        position={[0, 5, -4]}
        scale={[12, 6, 1]}
        color="#fafaf7"
      />
      <Lightformer
        intensity={1.4}
        position={[-6, 1, 2]}
        scale={[4, 10, 1]}
        rotation-y={Math.PI / 2}
        color="#cfd6e0"
      />
      <Lightformer
        intensity={1.1}
        position={[6, -1, 2]}
        scale={[4, 10, 1]}
        rotation-y={-Math.PI / 2}
        color="#c9a86a"
      />
      <Lightformer
        intensity={0.7}
        position={[0, -6, 0]}
        scale={[12, 6, 1]}
        color="#7a7e88"
      />
    </Environment>
  );
}

function Arrangement() {
  return (
    <Rig>
      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.7}>
        <Fork position={[-1.7, 0.5, 0]} rotation={[0.2, 0.3, 0.25]} scale={0.92} />
      </Float>
      <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.8}>
        <Knife position={[0.1, -0.3, 0.4]} rotation={[-0.1, -0.2, -0.15]} scale={0.95} />
      </Float>
      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={0.6}>
        <Spoon position={[1.8, 0.4, -0.2]} rotation={[0.15, -0.4, 0.3]} scale={0.92} />
      </Float>
    </Rig>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.4, 7], fov: 38 }}
    >
      <color attach="background" args={["#0a0a0b"]} />
      <fog attach="fog" args={["#0a0a0b", 9, 17]} />
      <ambientLight intensity={0.35} />
      <spotLight
        position={[4, 8, 6]}
        angle={0.4}
        penumbra={0.8}
        intensity={120}
        color="#fffaf0"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <Suspense fallback={null}>
        <Arrangement />
        <StudioLighting />
        <ContactShadows
          position={[0, -2.2, 0]}
          opacity={0.5}
          scale={16}
          blur={2.6}
          far={6}
          color="#000000"
        />
        <EffectComposer enableNormalPass={false}>
          <Bloom
            mipmapBlur
            intensity={0.55}
            luminanceThreshold={0.7}
            luminanceSmoothing={0.3}
          />
          <Vignette eskil={false} offset={0.25} darkness={0.85} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
