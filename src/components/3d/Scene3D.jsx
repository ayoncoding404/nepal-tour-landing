import React from "react";
import { Stars } from "@react-three/drei";
import { FallingParachute } from "./FallingParachute";
import { SnowEffect } from "./SnowEffect";
import { FloatingClouds } from "./FloatingClouds";

// Simplified Scene with single CJ (hero only)
export const Scene3D = () => {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
      <pointLight position={[-10, -10, -5]} color="#4a90e2" intensity={0.8} />
      <spotLight position={[0, 20, 0]} color="#ffffff" intensity={0.5} />

      <Stars
        radius={200}
        depth={50}
        count={5000}
        factor={2}
        saturation={0}
        fade
      />
      <FloatingClouds />
      <FallingParachute />
      <SnowEffect />
    </>
  );
};
