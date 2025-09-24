import React, { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Cloud } from "@react-three/drei";

// Natural Cloud component with organic movement
const DynamicCloud = ({ positions, speed, opacity, color, scale, transitionDuration = 8000 }) => {
  const cloudRef = useRef();
  const [currentPositionIndex, setCurrentPositionIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPositionIndex((prev) => (prev + 1) % positions.length);
    }, transitionDuration);

    return () => clearInterval(interval);
  }, [positions.length, transitionDuration]);

  useFrame(() => {
    if (cloudRef.current) {
      const now = Date.now();
      const targetPos = positions[currentPositionIndex];
      
      // Natural floating movement
      const naturalX = targetPos[0] + Math.sin(now * speed * 0.0005) * 2;
      const naturalY = targetPos[1] + Math.cos(now * speed * 0.0003) * 1.5;
      const naturalZ = targetPos[2] + Math.sin(now * speed * 0.0004) * 1;
      
      // Smooth transition to natural positions
      cloudRef.current.position.x += (naturalX - cloudRef.current.position.x) * 0.008;
      cloudRef.current.position.y += (naturalY - cloudRef.current.position.y) * 0.008;
      cloudRef.current.position.z += (naturalZ - cloudRef.current.position.z) * 0.005;
      
      // Natural rotation and gentle scale breathing
      cloudRef.current.rotation.y = now * speed * 0.0001;
      cloudRef.current.rotation.z = Math.sin(now * speed * 0.0002) * 0.03;
      cloudRef.current.scale.setScalar(scale * (1 + Math.sin(now * speed * 0.001) * 0.05));
    }
  });

  return (
    <Cloud
      ref={cloudRef}
      position={positions[0]}
      speed={speed}
      opacity={opacity}
      color={color}
      scale={scale}
    />
  );
};

export const FloatingClouds = () => {
  return (
    <>
      {/* Simplified cloud system - fewer clouds, better performance */}
      
      {/* Top Left */}
      <DynamicCloud
        positions={[[-20, 10, -20], [-15, 15, -25], [-25, 5, -15]]}
        speed={0.08}
        opacity={0.15}
        color="#87ceeb"
        scale={1.8}
        transitionDuration={20000}
      />
      
      {/* Top Right */}
      <DynamicCloud
        positions={[[20, 10, -20], [15, 15, -25], [25, 5, -15]]}
        speed={0.1}
        opacity={0.18}
        color="#b0e0e6"
        scale={1.6}
        transitionDuration={18000}
      />
      
      {/* Center Background */}
      <DynamicCloud
        positions={[[0, 5, -30], [-8, 8, -35], [8, 3, -32]]}
        speed={0.06}
        opacity={0.12}
        color="#add8e6"
        scale={2.5}
        transitionDuration={25000}
      />
      
      {/* Lower Left */}
      <DynamicCloud
        positions={[[-12, -10, -18], [-8, -15, -22], [-15, -5, -16]]}
        speed={0.12}
        opacity={0.2}
        color="#e0f6ff"
        scale={1.4}
        transitionDuration={15000}
      />
      
      {/* Lower Right */}
      <DynamicCloud
        positions={[[12, -10, -18], [8, -15, -22], [15, -5, -16]]}
        speed={0.14}
        opacity={0.22}
        color="#cceeee"
        scale={1.3}
        transitionDuration={12000}
      />
    </>
  );
};
