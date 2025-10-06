import React, { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

// Hero CJ Parachute 3D Model Component
export const FallingParachute = () => {
  const meshRef = useRef();
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Load GLB model
  const gltf = useGLTF('/cj.glb');
  
  // Debug loading state
  useEffect(() => {
    console.log('GLB Hook Result:', gltf);
    if (gltf && gltf.scene) {
      console.log('GLB Scene:', gltf.scene);
      console.log('GLB Scene Children:', gltf.scene.children);
      setIsLoaded(true);
    }
  }, [gltf]);

  useFrame((state) => {
    if (meshRef.current) {
      // Hero parachute animation
      meshRef.current.position.y -= 0.02;
      meshRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.3) * 6;
      meshRef.current.position.z = Math.cos(state.clock.elapsedTime * 0.2) * 3 - 5;
      
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.1;
      
      if (meshRef.current.position.y < -15) {
        meshRef.current.position.y = 10;
        meshRef.current.position.x = (Math.random() - 0.5) * 15;
        meshRef.current.position.z = (Math.random() - 0.5) * 15 - 5;
      }
    }
  });

  return (
    <group 
      ref={meshRef} 
      position={[0, 5, -5]} 
      scale={[150, 150, 150]}
      rotation={[0, 90, 0]}
    >
      {/* Natural GLB Model */}
      {gltf?.scene && (
        <primitive 
          object={gltf.scene.clone()} 
          dispose={null}
        />
      )}
      
      {/* Dedicated lighting setup for the parachute */}
      {/* Main spotlight following the parachute */}
      <spotLight
        position={[0, 8, 5]}
        target={meshRef.current}
        angle={0.9}
        penumbra={0.3}
        intensity={12}
        color="#ffffff"
        castShadow
      />
      
      {/* Side lighting for depth and definition */}
      <pointLight
        position={[-6, 5, 3]}
        intensity={8}
        color="#87ceeb" // Sky blue
        distance={25}
      />
      <pointLight
        position={[6, 5, 3]}
        intensity={8}
        color="#ffd700" // Golden
        distance={25}
      />
      
      {/* Bottom lighting to illuminate underside */}
      <pointLight
        position={[0, -3, 8]}
        intensity={6}
        color="#ffffff"
        distance={20}
      />
      
      {/* Directional lights for overall illumination */}
      <directionalLight
        position={[0, 0, -15]}
        intensity={5}
        color="#4a90e2"
      />
      <directionalLight
        position={[8, 8, 0]}
        intensity={4}
        color="#ffffff"
      />
      
      {/* Ambient light for overall scene brightness */}
      <ambientLight intensity={2} color="#ffffff" />
    </group>
  );
};
