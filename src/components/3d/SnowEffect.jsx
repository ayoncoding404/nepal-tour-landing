import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export const SnowEffect = () => {
  const points = useRef();
  const particlesCount = 5000;

  const positions = new Float32Array(particlesCount * 3);
  const velocities = new Float32Array(particlesCount);

  for (let i = 0; i < particlesCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 60;
    positions[i * 3 + 1] = Math.random() * 60 - 30; // Start lower, beneath hero
    positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
    velocities[i] = Math.random() * 0.05 + 0.02;
  }

  useFrame(() => {
    if (points.current) {
      const positions = points.current.geometry.attributes.position.array;
      for (let i = 0; i < particlesCount; i++) {
        positions[i * 3 + 1] -= velocities[i];
        if (positions[i * 3 + 1] < -60) {
          positions[i * 3 + 1] = 30;
        }
      }
      points.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="white" size={0.08} transparent opacity={0.3} />
    </points>
  );
};
