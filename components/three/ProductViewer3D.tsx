"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Lightformer,
  ContactShadows,
  Center,
  useGLTF,
  Stage,
} from "@react-three/drei";
import type { CategorySlug } from "@/lib/brand";
import { Fork, Spoon, Knife, Pot, Plate } from "./Utensils";

function GLBModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}

/** A representative chrome model per category when no GLB exists yet. */
function CategoryModel({ category }: { category: CategorySlug }) {
  switch (category) {
    case "cookware":
      return <Pot scale={1.1} />;
    case "tableware":
      return <Plate rotation={[-0.25, 0, 0]} scale={1.2} />;
    case "tools":
      return (
        <group rotation={[0, 0, 0.2]} scale={0.95}>
          <Spoon rotation={[Math.PI / 2, 0, 0]} />
        </group>
      );
    case "cutlery":
    default:
      // A clean trio laid flat, tightly spaced, reading as a flatware set.
      return (
        <group rotation={[Math.PI / 2, 0, 0]} scale={0.62}>
          <Fork position={[-0.85, 0, 0]} />
          <Knife position={[0.15, 0, 0]} />
          <Spoon position={[1.05, 0, 0]} />
        </group>
      );
  }
}

export default function ProductViewer3D({
  glbUrl,
  category,
}: {
  glbUrl: string | null;
  category: CategorySlug;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0.5, 5.5], fov: 40 }}
    >
      <color attach="background" args={["#0d0d0f"]} />
      <ambientLight intensity={0.4} />
      <Suspense fallback={null}>
        {glbUrl ? (
          <Stage intensity={0.5} environment="city" adjustCamera={1.1}>
            <GLBModel url={glbUrl} />
          </Stage>
        ) : (
          <>
            <Center>
              <CategoryModel category={category} />
            </Center>
            <Environment resolution={256}>
              <Lightformer intensity={2.2} position={[0, 4, -3]} scale={[10, 5, 1]} color="#fafaf7" />
              <Lightformer intensity={1.3} position={[-5, 1, 2]} scale={[3, 8, 1]} rotation-y={Math.PI / 2} color="#cfd6e0" />
              <Lightformer intensity={1} position={[5, -1, 2]} scale={[3, 8, 1]} rotation-y={-Math.PI / 2} color="#c9a86a" />
            </Environment>
            <ContactShadows position={[0, -1.6, 0]} opacity={0.45} scale={12} blur={2.4} far={5} color="#000" />
          </>
        )}
      </Suspense>
      <OrbitControls
        enablePan={false}
        minDistance={3.5}
        maxDistance={8}
        autoRotate
        autoRotateSpeed={0.7}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI - Math.PI / 5}
      />
    </Canvas>
  );
}
