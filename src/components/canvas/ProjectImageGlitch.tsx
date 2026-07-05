"use client";

import { Canvas } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import { useState } from "react";
import { useSpring, animated } from "@react-spring/three";

const AnimatedMaterial = animated(MeshDistortMaterial);

function GlitchSphere({ isHovered }: { isHovered: boolean }) {
  const { distort, scale } = useSpring({
    distort: isHovered ? 0.6 : 0.2,
    scale: isHovered ? 1.2 : 1.0,
    config: { mass: 1, tension: 200, friction: 20 },
  });

  return (
    <animated.mesh scale={scale as any}>
      <sphereGeometry args={[1, 64, 64]} />
      <AnimatedMaterial
        color={isHovered ? "#60a5fa" : "#3f3f46"}
        envMapIntensity={0.5}
        clearcoat={1}
        clearcoatRoughness={0.1}
        metalness={0.8}
        roughness={0.2}
        distort={distort as any}
        speed={isHovered ? 5 : 1}
      />
    </animated.mesh>
  );
}

export default function ProjectImageGlitch({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-30 z-0">
      <Canvas camera={{ position: [0, 0, 3] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={2} />
        <GlitchSphere isHovered={isHovered} />
      </Canvas>
    </div>
  );
}
