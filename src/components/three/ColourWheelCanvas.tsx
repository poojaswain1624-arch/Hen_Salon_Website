"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const SEASONS = [
  { name: "Spring", color: "#F3C49B", start: 0 },
  { name: "Summer", color: "#CFA9BE", start: Math.PI / 2 },
  { name: "Autumn", color: "#C77B58", start: Math.PI },
  { name: "Winter", color: "#7B2D52", start: (Math.PI * 3) / 2 },
];

function WheelMesh() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.z += delta * 0.25;
    groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.6) * 0.14;
  });

  return (
    <group ref={groupRef}>
      {SEASONS.map((s) => (
        <mesh key={s.name} rotation={[0, 0, s.start]}>
          <ringGeometry args={[0.75, 1.85, 36, 1, 0.08, Math.PI / 2 - 0.16]} />
          <meshStandardMaterial
            color={s.color}
            roughness={0.35}
            metalness={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      <mesh>
        <ringGeometry args={[0.52, 0.68, 48]} />
        <meshStandardMaterial
          color="#E3C08D"
          roughness={0.25}
          metalness={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export default function ColourWheelCanvas() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 4.6], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={1.3} color="#F7ECE4" />
      <directionalLight position={[3, 4, 4]} intensity={1.4} color="#E3C08D" />
      <WheelMesh />
    </Canvas>
  );
}
