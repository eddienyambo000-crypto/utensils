"use client";

import { useMemo } from "react";
import * as THREE from "three";

/**
 * Utensils modelled from primitives + lathe/extrude geometry so the hero reads
 * as real cutlery without needing GLB assets. All share a polished-steel
 * material so they look like one cohesive set under studio light.
 */

export function steelMaterial(tint = "#f3f4f6") {
  return (
    <meshStandardMaterial
      color={tint}
      metalness={1}
      roughness={0.18}
      envMapIntensity={1.4}
    />
  );
}

/* ---- Spoon: handle + lathed bowl ---- */
export function Spoon(props: React.ComponentProps<"group">) {
  const bowl = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      // shallow elliptical bowl profile
      pts.push(new THREE.Vector2(Math.sin(t * Math.PI * 0.5) * 0.42, -t * 0.14));
    }
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  return (
    <group {...props}>
      {/* bowl */}
      <mesh geometry={bowl} position={[0, 0, 1.05]} rotation={[Math.PI, 0, 0]} scale={[1, 1, 1.55]} castShadow>
        {steelMaterial()}
      </mesh>
      {/* neck + handle */}
      <mesh position={[0, 0, -0.15]} castShadow>
        <capsuleGeometry args={[0.085, 1.9, 8, 24]} />
        {steelMaterial()}
      </mesh>
      {/* handle end flare */}
      <mesh position={[0, 0, -1.15]} castShadow>
        <sphereGeometry args={[0.13, 24, 24]} />
        {steelMaterial()}
      </mesh>
    </group>
  );
}

/* ---- Fork: handle + head + four tines ---- */
export function Fork(props: React.ComponentProps<"group">) {
  return (
    <group {...props}>
      {/* handle */}
      <mesh position={[0, 0, -0.15]} castShadow>
        <capsuleGeometry args={[0.085, 1.9, 8, 24]} />
        {steelMaterial()}
      </mesh>
      <mesh position={[0, 0, -1.15]} castShadow>
        <sphereGeometry args={[0.13, 24, 24]} />
        {steelMaterial()}
      </mesh>
      {/* head plate */}
      <mesh position={[0, 0, 0.92]} castShadow>
        <boxGeometry args={[0.42, 0.07, 0.5]} />
        {steelMaterial()}
      </mesh>
      {/* tines */}
      {[-0.15, -0.05, 0.05, 0.15].map((x, i) => (
        <mesh key={i} position={[x, 0, 1.42]} castShadow>
          <capsuleGeometry args={[0.028, 0.62, 6, 12]} />
          {steelMaterial()}
        </mesh>
      ))}
    </group>
  );
}

/* ---- Pot: open cylinder body + rim + two handles ---- */
export function Pot(props: React.ComponentProps<"group">) {
  return (
    <group {...props}>
      <mesh castShadow>
        <cylinderGeometry args={[1.05, 0.95, 1.2, 64, 1, true]} />
        <meshStandardMaterial color="#f1f2f4" metalness={1} roughness={0.2} side={THREE.DoubleSide} envMapIntensity={1.4} />
      </mesh>
      {/* base */}
      <mesh position={[0, -0.6, 0]} castShadow>
        <cylinderGeometry args={[0.95, 0.95, 0.06, 64]} />
        {steelMaterial()}
      </mesh>
      {/* rim */}
      <mesh position={[0, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.05, 0.05, 16, 64]} />
        {steelMaterial()}
      </mesh>
      {/* handles */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 1.18, 0.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.22, 0.045, 12, 32, Math.PI]} />
          {steelMaterial()}
        </mesh>
      ))}
    </group>
  );
}

/* ---- Plate: lathed shallow disc ---- */
export function Plate(props: React.ComponentProps<"group">) {
  const geo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    pts.push(new THREE.Vector2(0, 0));
    pts.push(new THREE.Vector2(0.55, 0.02));
    pts.push(new THREE.Vector2(0.95, 0.16));
    pts.push(new THREE.Vector2(1.15, 0.34));
    pts.push(new THREE.Vector2(1.2, 0.4));
    pts.push(new THREE.Vector2(1.12, 0.4));
    pts.push(new THREE.Vector2(0.9, 0.22));
    pts.push(new THREE.Vector2(0.5, 0.1));
    pts.push(new THREE.Vector2(0, 0.08));
    return new THREE.LatheGeometry(pts, 80);
  }, []);
  return (
    <group {...props}>
      <mesh geometry={geo} castShadow>
        <meshStandardMaterial color="#e9eef2" metalness={0.6} roughness={0.35} side={THREE.DoubleSide} envMapIntensity={1.2} />
      </mesh>
    </group>
  );
}

/* ---- Knife: handle + tapered blade ---- */
export function Knife(props: React.ComponentProps<"group">) {
  const blade = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.16);
    shape.lineTo(1.5, -0.05);
    shape.quadraticCurveTo(1.62, 0, 1.5, 0.02);
    shape.lineTo(0, 0.16);
    shape.lineTo(0, -0.16);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    geo.center();
    return geo;
  }, []);

  return (
    <group {...props}>
      {/* handle */}
      <mesh position={[0, 0, -0.55]} castShadow>
        <capsuleGeometry args={[0.1, 1.5, 8, 24]} />
        {steelMaterial("#e9eaec")}
      </mesh>
      {/* blade */}
      <mesh geometry={blade} position={[0, 0, 1.0]} rotation={[Math.PI / 2, 0, Math.PI / 2]} castShadow>
        {steelMaterial()}
      </mesh>
    </group>
  );
}
