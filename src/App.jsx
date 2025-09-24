import React, { useState, useEffect, useRef, Suspense, createContext, useContext } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Cloud,
  Stars,
  Text,
  useTexture,
  useGLTF,
} from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Mountain,
  Camera,
  Plane,
} from "lucide-react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Global Mouse Position Context
const MousePositionContext = createContext({ x: 0, y: 0 });

// Mouse Position Provider
const MousePositionProvider = ({ children }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleGlobalMouseMove = (event) => {
      // Normalize to -1 to 1 range
      const x = ((event.clientX / window.innerWidth) - 0.5) * 2;
      const y = ((event.clientY / window.innerHeight) - 0.5) * 2;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, []);

  return (
    <MousePositionContext.Provider value={mousePosition}>
      {children}
    </MousePositionContext.Provider>
  );
};

// Hook to use mouse position
const useMousePosition = () => {
  return useContext(MousePositionContext);
};

// 3D Components
// Hero CJ Parachute 3D Model Component
const FallingParachute = () => {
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

const SnowEffect = () => {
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

const FloatingClouds = () => {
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

// Simplified Scene with single CJ (hero only)
const Scene3D = () => {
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

// Hero Section Component with GSAP Animations and Mouse Effects
const HeroSection = () => {
  const containerRef = useRef();
  const titleRef = useRef();
  const titleGlowRef = useRef();
  const subtitleRef = useRef();
  const detailsRef = useRef();
  const scrollIndicatorRef = useRef();
  const sectionRef = useRef();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Mouse tracking for interactive effects
    const handleMouseMove = (event) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        setMousePosition({ x, y });

        // Enhanced interactive mouse trail with sparks
        if (Math.random() < 0.25) {
          const particle = document.createElement('div');
          particle.className = 'fixed w-1 h-1 rounded-full pointer-events-none z-30';
          
          // Dynamic color based on mouse position
          const hue = (mousePosition.x + 1) * 180 + (mousePosition.y + 1) * 90;
          particle.style.background = `hsl(${hue}, 80%, 70%)`;
          particle.style.boxShadow = `0 0 10px hsl(${hue}, 80%, 70%)`;
          
          particle.style.left = event.clientX + 'px';
          particle.style.top = event.clientY + 'px';
          particle.style.transform = 'translate(-50%, -50%)';
          document.body.appendChild(particle);

          gsap.to(particle, {
            duration: 1.2,
            scale: Math.random() * 2 + 1,
            opacity: 0,
            x: (Math.random() - 0.5) * 80,
            y: (Math.random() - 0.5) * 80,
            rotation: Math.random() * 360,
            ease: "power2.out",
            onComplete: () => {
              if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
              }
            }
          });
        }
      }
    };

    // Mouse parallax effects
    const handleMouseParallax = (event) => {
      if (titleRef.current && subtitleRef.current && detailsRef.current) {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (!rect) return;
        
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        
        // Text parallax is now handled by CSS transforms in the JSX
        
        // Enhanced parallax for details badges
        gsap.to(detailsRef.current.children, {
          duration: 0.3,
          x: x * 12,
          y: y * 8,
          rotationY: x * 2,
          scale: 1 + Math.abs(x * y) * 0.02,
          stagger: 0.05,
          ease: "power2.out"
        });
        
        // Container background parallax
        gsap.to(sectionRef.current, {
          duration: 0.8,
          backgroundPositionX: `${50 + x * 2}%`,
          backgroundPositionY: `${50 + y * 2}%`,
          ease: "power2.out"
        });
      }
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener('mousemove', handleMouseMove);
      section.addEventListener('mousemove', handleMouseParallax);
    }

    return () => {
      if (section) {
        section.removeEventListener('mousemove', handleMouseMove);
        section.removeEventListener('mousemove', handleMouseParallax);
      }
    };
  }, []);

  useEffect(() => {
    // GSAP Timeline for hero animations
    const tl = gsap.timeline({ delay: 0.5 });

    // Container animation
    gsap.set(containerRef.current, { opacity: 0, y: 50 });
    tl.to(containerRef.current, {
      duration: 1,
      opacity: 1,
      y: 0,
      ease: "power3.out"
    });

    // Title animation with typewriter effect
    gsap.set(titleRef.current, { scale: 0.8, opacity: 0 });
    gsap.set(titleGlowRef.current, { scale: 0.7, opacity: 0 });
    
    tl.to([titleRef.current, titleGlowRef.current], {
      duration: 1.2,
      scale: 1,
      opacity: 1,
      ease: "back.out(1.7)",
      stagger: 0.1
    }, "-=0.5")
    .to([titleRef.current.querySelector('h1'), titleGlowRef.current.querySelector('h1')], {
      duration: 2,
      text: "NEPAL 2025",
      ease: "none"
    }, "-=1")
    .call(() => {
      // Fallback: ensure text is set even if TextPlugin fails
      const titleElement = titleRef.current?.querySelector('h1');
      const glowElement = titleGlowRef.current?.querySelector('h1');
      if (titleElement && !titleElement.textContent.trim()) {
        titleElement.textContent = "NEPAL 2025";
      }
      if (glowElement && !glowElement.textContent.trim()) {
        glowElement.textContent = "NEPAL 2025";
      }
    }, null, "+=0.5");

    // Subtitle animation
    gsap.set(subtitleRef.current, { opacity: 0, y: 30 });
    tl.to(subtitleRef.current, {
      duration: 1,
      opacity: 1,
      y: 0,
      ease: "power2.out"
    }, "-=0.8");

    // Details animation with stagger
    gsap.set(detailsRef.current.children, { opacity: 0, y: 20, scale: 0.9 });
    tl.to(detailsRef.current.children, {
      duration: 0.8,
      opacity: 1,
      y: 0,
      scale: 1,
      stagger: 0.2,
      ease: "power2.out"
    }, "-=0.5");

    // Scroll indicator bounce animation
    gsap.set(scrollIndicatorRef.current, { opacity: 0 });
    tl.to(scrollIndicatorRef.current, {
      duration: 0.5,
      opacity: 1,
      ease: "power2.out"
    }, "-=0.3");

    // Continuous bounce animation for scroll indicator
    gsap.to(scrollIndicatorRef.current, {
      duration: 2,
      y: 10,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    });

    // Note: Text glow and floating effects are now handled by CSS animations
    // This allows for better performance and more complex holographic effects

    // Badge glow animation
    gsap.to(detailsRef.current.children, {
      duration: 4,
      boxShadow: "0 4px 30px rgba(59, 130, 246, 0.4), 0 0 50px rgba(147, 51, 234, 0.3)",
      ease: "sine.inOut",
      stagger: 0.5,
      yoyo: true,
      repeat: -1
    });

    // Subtle ambient particles for hero section only
    const createHeroAmbientParticles = () => {
      const particle = document.createElement('div');
      particle.className = 'fixed w-1 h-1 bg-white/20 rounded-full pointer-events-none z-5';
      particle.style.left = Math.random() * window.innerWidth + 'px';
      particle.style.top = Math.random() * window.innerHeight + 'px';
      sectionRef.current?.appendChild(particle);

      gsap.to(particle, {
        duration: Math.random() * 8 + 6,
        y: -20,
        x: (Math.random() - 0.5) * 50,
        scale: Math.random() * 0.5 + 0.3,
        opacity: 0,
        ease: "none",
        onComplete: () => {
          if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
          }
        }
      });
    };

    // Create subtle ambient particles periodically
    const ambientInterval = setInterval(createHeroAmbientParticles, 2000);

    // Cleanup animations on unmount
    return () => {
      clearInterval(ambientInterval);
      tl.kill();
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative h-screen flex items-center justify-center overflow-hidden cursor-none"
      style={{ perspective: '1000px' }}
    >
      {/* Interactive cursor follower */}
      <div
        className="fixed w-8 h-8 bg-blue-400/40 rounded-full pointer-events-none z-50 backdrop-blur-sm border-2 border-blue-300/70 transition-all duration-200 ease-out cursor-interactive"
        style={{
          left: `calc(50% + ${mousePosition.x * 60}px)`,
          top: `calc(50% + ${mousePosition.y * 60}px)`,
          transform: 'translate(-50%, -50%)',
          boxShadow: `0 0 ${30 + Math.abs(mousePosition.x) * 40}px rgba(59, 130, 246, ${0.5 + Math.abs(mousePosition.x) * 0.3}),
                      0 0 ${60 + Math.abs(mousePosition.y) * 60}px rgba(147, 51, 234, ${0.4 + Math.abs(mousePosition.y) * 0.3})`,
          background: `radial-gradient(circle, rgba(59, 130, 246, ${0.6 + Math.abs(mousePosition.x) * 0.4}) 0%, rgba(147, 51, 234, ${0.4 + Math.abs(mousePosition.y) * 0.4}) 70%, transparent 100%)`
        }}
      />
      
      {/* Secondary cursor ring */}
      <div
        className="fixed w-16 h-16 border border-white/20 rounded-full pointer-events-none z-49 transition-all duration-500 ease-out"
        style={{
          left: `calc(50% + ${mousePosition.x * 40}px)`,
          top: `calc(50% + ${mousePosition.y * 40}px)`,
          transform: 'translate(-50%, -50%)',
          opacity: 0.3 + Math.abs(mousePosition.x * mousePosition.y) * 0.4,
          scale: 1 + Math.abs(mousePosition.x * mousePosition.y) * 0.5
        }}
      />
      
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 z-[9]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1611426663648-9856c9ee00a2?q=80&w=2670&auto=format&fit=crop')`,
          transform: `scale(1.05) translate3d(${mousePosition.x * 8}px, ${mousePosition.y * 8}px, 0)`,
          filter: `brightness(${1 + Math.abs(mousePosition.x) * 0.1}) contrast(${1 + Math.abs(mousePosition.y) * 0.1})`
        }}
      />

      <div
        ref={containerRef}
        className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Nepal Mountain-Inspired Title Section */}
        <div className="relative mb-12" style={{ minHeight: '160px' }}>
          {/* Mountain mist effect background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="mountain-mist"></div>
            <div className="mountain-mist delay-1"></div>
          </div>

          {/* Glow shadow layer */}
          <div
            ref={titleGlowRef}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{
              transform: `translateX(${mousePosition.x * 35}px) translateY(${mousePosition.y * 25}px) rotateX(${mousePosition.y * 8}deg) rotateY(${mousePosition.x * 8}deg) translateZ(${mousePosition.x * 10}px)`,
              filter: `blur(${2 + Math.abs(mousePosition.x) * 3}px)`
            }}
          >
            <h1 className="nepal-text-glow text-7xl md:text-9xl font-black select-none">
              {/* Text will be filled by GSAP TextPlugin */}
            </h1>
          </div>
          
          {/* Main Nepal text with enhanced parallax */}
          <div
            ref={titleRef}
            className="relative flex items-center justify-center z-10"
            style={{
              transform: `translateX(${mousePosition.x * 30}px) translateY(${mousePosition.y * 20}px) rotateX(${mousePosition.y * 6}deg) rotateY(${mousePosition.x * 6}deg) translateZ(${mousePosition.x * 15}px)`,
              textShadow: `${mousePosition.x * 5}px ${mousePosition.y * 5}px ${20 + Math.abs(mousePosition.x) * 30}px rgba(255, 255, 255, 0.3)`
            }}
          >
            <h1 className="nepal-title-text text-7xl md:text-9xl font-black select-none">
              {/* Text starts empty, will be animated by GSAP */}
            </h1>
          </div>
        </div>

        {/* Nepal Adventure Subtitle */}
        <div 
          ref={subtitleRef}
          className="relative mb-12"
          style={{
            transform: `translateX(${mousePosition.x * 25}px) translateY(${mousePosition.y * 15}px) rotateX(${mousePosition.y * 4}deg) rotateZ(${mousePosition.x * 2}deg)`,
          }}
        >
          {/* Subtitle glow background with shake */}
          <div 
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{
              transform: `translateX(${mousePosition.x * 8}px) translateY(${mousePosition.y * 5}px)`,
              filter: `blur(${1 + Math.abs(mousePosition.x) * 2}px)`
            }}
          >
            <p className="nepal-subtitle-glow text-2xl md:text-4xl font-light select-none text-center">
              Three Friends, One Epic Adventure
            </p>
          </div>
          
          {/* Main subtitle with enhanced shake */}
          <p 
            className="nepal-subtitle text-2xl md:text-4xl font-light select-none text-center relative z-10"
            style={{
              textShadow: `${mousePosition.x * 3}px ${mousePosition.y * 3}px ${15 + Math.abs(mousePosition.x) * 20}px rgba(255, 255, 255, 0.4)`
            }}
          >
            Three Friends, One Epic Adventure
          </p>
        </div>

        <div
          ref={detailsRef}
          className="flex justify-center items-center gap-8 text-lg select-none"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div 
            className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 transition-all duration-300"
            style={{
              transform: `translateZ(${10 + mousePosition.x * 5}px)`,
              boxShadow: `0 4px 20px rgba(59, 130, 246, ${0.2 + Math.abs(mousePosition.x) * 0.1})`
            }}
          >
            <Users className="w-6 h-6" />
            <span>3 Adventurers</span>
          </div>
          <div 
            className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 transition-all duration-300"
            style={{
              transform: `translateZ(${10 + mousePosition.y * 5}px)`,
              boxShadow: `0 4px 20px rgba(147, 51, 234, ${0.2 + Math.abs(mousePosition.y) * 0.1})`
            }}
          >
            <Calendar className="w-6 h-6" />
            <span>Nov 28 - Dec 12</span>
          </div>
          <div 
            className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 transition-all duration-300"
            style={{
              transform: `translateZ(${10 + (mousePosition.x + mousePosition.y) * 3}px)`,
              boxShadow: `0 4px 20px rgba(16, 185, 129, ${0.2 + Math.abs(mousePosition.x + mousePosition.y) * 0.05})`
            }}
          >
            <Mountain className="w-6 h-6" />
            <span>Mardi Himal Trek</span>
          </div>
        </div>
      </div>

      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 select-none"
        style={{
          transform: `translate(-50%, 0) translateZ(${5 + mousePosition.y * 3}px)`
        }}
      >
        <div 
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center backdrop-blur-sm transition-all duration-300"
          style={{
            boxShadow: `0 0 20px rgba(255, 255, 255, ${0.3 + Math.abs(mousePosition.y) * 0.2})`
          }}
        >
          <div 
            className="w-1 h-3 bg-white rounded-full mt-2 transition-all duration-300"
            style={{
              boxShadow: `0 0 10px rgba(255, 255, 255, ${0.5 + Math.abs(mousePosition.y) * 0.3})`
            }}
          ></div>
        </div>
      </div>

    </section>
  );
};

// Image Gallery Component with GSAP Animations
const ImageGallery = () => {
  const galleryRef = useRef();
  const titleRef = useRef();
  const descriptionRef = useRef();
  const imagesRef = useRef();

  const images = [
    {
      src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&h=600&fit=crop",
      title: "Himalayan Peaks",
    },
    {
      src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      title: "Mountain Trails",
    },
    {
      src: "https://images.unsplash.com/photo-1553193092-2a3f1f6e2078?w=800&h=600&fit=crop",
      title: "Prayer Flags",
    },
    {
      src: "https://images.unsplash.com/photo-1754666525519-6d6406ad9afc?w=800&h=600&fit=crop",
      title: "Ancient Temples",
    },
    {
      src: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800&h=600&fit=crop",
      title: "Local Culture",
    },
    {
      src: "https://images.unsplash.com/photo-1755015347451-c8c982cd169d?w=800&h=600&fit=crop",
      title: "Scenic Views",
    },
  ];

  useEffect(() => {
    // GSAP ScrollTrigger animations for Image Gallery
    gsap.registerPlugin(ScrollTrigger);

    // Main container slide up animation
    gsap.fromTo(galleryRef.current, {
      opacity: 0,
      y: 100
    }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: galleryRef.current,
        start: "top 80%",
        once: true
      }
    });

    // Title dramatic entry
    gsap.fromTo(titleRef.current, {
      opacity: 0,
      scale: 0.5,
      rotationX: -90
    }, {
      opacity: 1,
      scale: 1,
      rotationX: 0,
      duration: 1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 85%",
        once: true
      }
    });

    // Description typewriter effect
    gsap.fromTo(descriptionRef.current, {
      opacity: 0,
      x: -100
    }, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: descriptionRef.current,
        start: "top 85%",
        once: true
      }
    });

    // Images sophisticated stagger animation
    gsap.fromTo(imagesRef.current.children, {
      opacity: 0,
      y: 80,
      scale: 0.6,
      rotationY: 45,
      filter: "blur(10px)"
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      rotationY: 0,
      filter: "blur(0px)",
      duration: 1,
      stagger: {
        amount: 0.8,
        from: "random"
      },
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: imagesRef.current,
        start: "top 75%",
        once: true
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const handleImageHover = (index) => {
    const imageCard = imagesRef.current.children[index];
    gsap.to(imageCard, {
      scale: 1.05,
      y: -10,
      rotationY: 5,
      duration: 0.4,
      ease: "power2.out"
    });
    
    // Add shadow effect
    gsap.to(imageCard, {
      filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5))",
      duration: 0.4
    });
  };

  const handleImageLeave = (index) => {
    const imageCard = imagesRef.current.children[index];
    gsap.to(imageCard, {
      scale: 1,
      y: 0,
      rotationY: 0,
      filter: "drop-shadow(0 0px 0px rgba(0,0,0,0))",
      duration: 0.4,
      ease: "power2.out"
    });
  };

  return (
    <div
      ref={galleryRef}
      className="max-w-7xl mx-auto p-8 relative z-10"
    >
      <div
        className="flex flex-col items-center justify-center text-center pt-16 pb-5 gap-[15px] mb-16"
        style={{
          paddingBottom: "2rem",
        }}
      >
        <h3
          ref={titleRef}
          className="text-5xl font-bold text-white mb-6"
        >
          Nepal Awaits Us
        </h3>
        <p
          ref={descriptionRef}
          className="text-xl text-blue-200 max-w-2xl mx-auto"
        >
          From the majestic Himalayas to ancient temples, discover the beauty
          we're about to explore together
        </p>
      </div>

      <div 
        ref={imagesRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {images.map((image, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-2xl shadow-2xl bg-black/20 backdrop-blur-sm border border-white/10 cursor-pointer"
            onMouseEnter={() => handleImageHover(index)}
            onMouseLeave={() => handleImageLeave(index)}
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="text-center">
                <Camera className="text-white w-8 h-8 mx-auto mb-2" />
                <p className="text-white font-semibold">{image.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Quote Section Component with GSAP Animations
const QuoteSection = () => {
  const containerRef = useRef();
  const cardRef = useRef();
  const quoteRef = useRef();
  const authorRef = useRef();

  useEffect(() => {
    // GSAP ScrollTrigger animations for Quote Section
    gsap.registerPlugin(ScrollTrigger);

    // Container entrance animation
    gsap.fromTo(containerRef.current, {
      opacity: 0,
      scale: 0.8,
      y: 50
    }, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        once: true
      }
    });

    // Card floating animation
    gsap.fromTo(cardRef.current, {
      rotationX: -15,
      y: 20
    }, {
      rotationX: 0,
      y: 0,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: cardRef.current,
        start: "top 80%",
        once: true
      }
    });

    // Quote typewriter effect
    gsap.fromTo(quoteRef.current, {
      opacity: 0,
      scale: 0.9,
      y: 30
    }, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: quoteRef.current,
        start: "top 85%",
        once: true
      }
    });

    // Typewriter text effect
    gsap.to(quoteRef.current, {
      duration: 2,
      text: '"The mountains are calling and I must go."',
      ease: "none",
      scrollTrigger: {
        trigger: quoteRef.current,
        start: "top 80%",
        once: true
      }
    });

    // Author signature animation
    gsap.fromTo(authorRef.current, {
      opacity: 0,
      x: 50
    }, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: "power2.out",
      delay: 2.5,
      scrollTrigger: {
        trigger: authorRef.current,
        start: "top 85%",
        once: true
      }
    });

    // Continuous glow effect for card
    gsap.to(cardRef.current, {
      boxShadow: "0 0 40px rgba(59, 130, 246, 0.3), 0 0 80px rgba(147, 51, 234, 0.2)",
      duration: 3,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="max-w-4xl mx-auto text-center p-12 relative z-10"
    >
      <div 
        ref={cardRef}
        className="bg-black/20 backdrop-blur-md p-12 rounded-3xl border border-white/10 shadow-2xl"
      >
        <blockquote
          ref={quoteRef}
          className="text-3xl md:text-4xl font-light text-white mb-8 leading-relaxed"
        >
          {/* Text will be animated by GSAP */}
        </blockquote>
        <cite
          ref={authorRef}
          className="text-xl text-blue-300 font-medium"
        >
          — John Muir
        </cite>
      </div>
    </div>
  );
};

// Timeline Component with GSAP Animations and Modern Effects
const Timeline = () => {
  const containerRef = useRef();
  const titleRef = useRef();
  const timelineLineRef = useRef();
  const timelineItemsRef = useRef();

  const timelineData = [
    {
      date: "NOV 28",
      location: "KTM",
      description: "Arrival in Kathmandu - Gateway to the Himalayas",
      icon: "✈️",
      color: "from-blue-500 to-purple-600",
    },
    {
      date: "NOV 29",
      location: "POK",
      description: "Journey to Pokhara - City of Lakes",
      icon: "🚌",
      color: "from-purple-600 to-pink-600",
    },
    {
      date: "NOV 30",
      location: "POK",
      description: "Explore Pokhara Valley & Phewa Lake",
      icon: "🏔️",
      color: "from-pink-600 to-red-500",
    },
    {
      date: "DEC 1-5",
      location: "MARDI",
      description: "Epic Mardi Himal Trek Adventure",
      icon: "🥾",
      color: "from-red-500 to-orange-500",
    },
    {
      date: "DEC 6-7",
      location: "POK",
      description: "Rest & Lakeside Relaxation",
      icon: "🧘",
      color: "from-orange-500 to-yellow-500",
    },
    {
      date: "DEC 8",
      location: "CHITWAN",
      description: "Wildlife Safari & Jungle Adventures",
      icon: "🐘",
      color: "from-yellow-500 to-green-500",
    },
    {
      date: "DEC 9-12",
      location: "KTM",
      description: "Cultural Exploration & Departure",
      icon: "🏛️",
      color: "from-green-500 to-blue-500",
    },
  ];

  useEffect(() => {
    // GSAP ScrollTrigger animations for Timeline
    gsap.registerPlugin(ScrollTrigger);

    // Container entrance
    gsap.fromTo(containerRef.current, {
      opacity: 0,
      y: 100
    }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        once: true
      }
    });

    // Title animation with 3D effect
    gsap.fromTo(titleRef.current, {
      opacity: 0,
      rotationX: -90,
      transformOrigin: "center bottom"
    }, {
      opacity: 1,
      rotationX: 0,
      duration: 1.2,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 85%",
        once: true
      }
    });

    // Timeline line progressive drawing
    gsap.fromTo(timelineLineRef.current, {
      scaleY: 0,
      transformOrigin: "top center"
    }, {
      scaleY: 1,
      duration: 2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: timelineLineRef.current,
        start: "top 80%",
        once: true
      }
    });

    // Timeline items alternating animation
    const timelineItems = timelineItemsRef.current.children;
    Array.from(timelineItems).forEach((item, index) => {
      const card = item.querySelector('.timeline-card');
      const dot = item.querySelector('.timeline-dot');
      const isLeft = index % 2 === 0;

      // Card entrance from sides
      gsap.fromTo(card, {
        opacity: 0,
        x: isLeft ? -150 : 150,
        rotationY: isLeft ? -45 : 45,
        scale: 0.8
      }, {
        opacity: 1,
        x: 0,
        rotationY: 0,
        scale: 1,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: item,
          start: "top 85%",
          once: true
        }
      });

      // Timeline dot pop
      gsap.fromTo(dot, {
        scale: 0,
        rotation: 180
      }, {
        scale: 1,
        rotation: 0,
        duration: 0.6,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: item,
          start: "top 80%",
          once: true
        }
      });

      // Hover interactions
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          scale: 1.05,
          rotationY: isLeft ? 3 : -3,
          duration: 0.3,
          ease: "power2.out"
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          scale: 1,
          rotationY: 0,
          duration: 0.3,
          ease: "power2.out"
        });
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="max-w-6xl mx-auto p-8 relative z-10"
      style={{
        background: 'linear-gradient(135deg, rgba(0,0,0,0.1) 0%, rgba(59, 130, 246, 0.05) 50%, rgba(0,0,0,0.1) 100%)',
        borderRadius: '20px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.1)'
      }}
    >
      <div className="text-center mb-20">
        <h3
          ref={titleRef}
          className="text-5xl md:text-6xl font-bold text-white mb-4"
          style={{
            textShadow: '0 0 30px rgba(135, 206, 250, 0.8)',
            background: 'linear-gradient(135deg, #ffffff 0%, #87ceeb 50%, #3b82f6 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent'
          }}
        >
          Our Epic Journey
        </h3>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
      </div>

      <div className="relative">
        {/* Modern Timeline line with glow */}
        <div 
          ref={timelineLineRef}
          className="absolute left-1/2 transform -translate-x-px h-full w-2 rounded-full"
          style={{
            background: 'linear-gradient(180deg, #3b82f6 0%, #8b5cf6 25%, #ec4899 50%, #f59e0b 75%, #10b981 100%)',
            boxShadow: '0 0 20px rgba(59, 130, 246, 0.6), 0 0 40px rgba(139, 92, 246, 0.4)'
          }}
        ></div>

        <div ref={timelineItemsRef}>
          {timelineData.map((item, index) => (
            <div
              key={index}
              className={`relative flex items-center mb-20 ${
                index % 2 === 0 ? "flex-row" : "flex-row-reverse"
              }`}
            >
              <div
                className={`w-5/12 ${
                  index % 2 === 0 ? "text-right pr-12" : "text-left pl-12"
                }`}
              >
                <div
                  className={`timeline-card bg-gradient-to-r ${item.color} p-1 rounded-2xl shadow-2xl cursor-pointer overflow-hidden relative`}
                  style={{
                    boxShadow: '0 10px 40px rgba(0,0,0,0.3), 0 0 60px rgba(59, 130, 246, 0.2)'
                  }}
                >
                  {/* Animated background overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="bg-black/80 backdrop-blur-md p-8 rounded-xl relative text-center">
                    <div className="text-5xl mb-4 filter drop-shadow-lg">{item.icon}</div>
                    <h4 className="text-2xl font-bold text-white mb-3" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                      {item.date}
                    </h4>
                    <h5 className="text-xl font-semibold text-blue-300 mb-4" style={{ textShadow: '0 0 20px rgba(135, 206, 250, 0.6)' }}>
                      {item.location}
                    </h5>
                    <p className="text-gray-200 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modern Timeline point */}
              <div
                className="timeline-dot absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full shadow-xl z-10"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  border: '3px solid rgba(255,255,255,0.8)',
                  boxShadow: '0 0 30px rgba(59, 130, 246, 0.8), inset 0 2px 4px rgba(255,255,255,0.3)'
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Modern Countdown Component with Enhanced Styling
const CountdownTimer = () => {
  const containerRef = useRef();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2025-11-28T10:00:00+05:45").getTime(); // Nepal time

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="max-w-4xl mx-auto p-8 relative z-10"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="bg-gradient-to-r from-purple-600/30 to-blue-600/30 backdrop-blur-md p-12 rounded-3xl border border-white/20 shadow-2xl">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex justify-center mb-6">
            <Plane className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Countdown to Adventure
          </h3>
          <p className="text-xl text-blue-200 mb-12">
            Flight Departure: November 28th, 2025 - 10:00 AM (Nepal Time)
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Object.entries(timeLeft).map(([unit, value], index) => (
              <motion.div
                key={unit}
                className="bg-black/30 backdrop-blur-sm p-8 rounded-2xl border border-white/20 shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="text-5xl md:text-6xl font-bold text-white mb-3"
                  key={value} // This will trigger re-animation on value change
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {String(value).padStart(2, "0")}
                </motion.div>
                <div className="text-blue-300 uppercase text-sm font-bold tracking-wider">
                  {unit}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <p className="text-lg text-gray-300 mb-4">
              The adventure of a lifetime begins soon!
            </p>
            <div className="flex justify-center space-x-2">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-3 h-3 bg-blue-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

// 3D Background Wrapper
const ThreeDBackground = ({ children }) => {
  const { scrollY } = useScroll();

  return (
    <div className="relative min-h-[400vh] bg-gradient-to-b from-slate-900 via-blue-900 to-indigo-900">
      {/* Fixed 3D Canvas */}
      <div className="fixed inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 10], fov: 60 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
        </Canvas>
      </div>

      {/* Scrollable content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

// Aether-Inspired Section Component with Mouse-Responsive Background
const AetherSection = ({ children, className = "", background = "bg-black" }) => {
  const mousePosition = useMousePosition();
  const sectionRef = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const dynamicBackgroundStyle = background.includes("gradient") ? {} : {
    backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1611426663648-9856c9ee00a2?q=80&w=2670&auto=format&fit=crop')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
  };

  return (
    <section 
      ref={sectionRef}
      className={`relative min-h-screen flex items-center justify-center ${background} ${className}`}
      style={dynamicBackgroundStyle}
    >
      <div 
        className={`relative z-10 text-center text-white px-8 max-w-7xl mx-auto transition-all duration-1000 ${
          isVisible ? 'aether-fade-in-up opacity-100' : 'opacity-0 translate-y-20'
        }`}
        style={{}}
      >
        {children}
      </div>
    </section>
  );
};

// Enhanced Fullscreen Hero Component
const AdventureHero = () => {
  const mousePosition = useMousePosition();
  const titleRef = useRef();
  const titleGlowRef = useRef();
  const subtitleRef = useRef();
  const detailsRef = useRef();
  const sectionRef = useRef();

  useEffect(() => {

    // GSAP Animations - Simplified without TextPlugin
    const tl = gsap.timeline({ delay: 0.5 });

    // Title animation with scale and fade
    gsap.set([titleRef.current, titleGlowRef.current], { scale: 0.8, opacity: 0 });
    
    tl.to([titleRef.current, titleGlowRef.current], {
      duration: 1.5,
      scale: 1,
      opacity: 1,
      ease: "back.out(1.7)",
      stagger: 0.1
    });

    // Subtitle animation
    gsap.set(subtitleRef.current, { opacity: 0, y: 30 });
    tl.to(subtitleRef.current, {
      duration: 1,
      opacity: 1,
      y: 0,
      ease: "power2.out"
    }, "-=0.8");

    // Details animation
    gsap.set(detailsRef.current.children, { opacity: 0, y: 20, scale: 0.9 });
    tl.to(detailsRef.current.children, {
      duration: 0.8,
      opacity: 1,
      y: 0,
      scale: 1,
      stagger: 0.2,
      ease: "power2.out"
    }, "-=0.5");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative h-screen flex items-center justify-center hero-section"
      style={{ perspective: '1000px', overflow: 'visible' }}
    >
      {/* Nepal Mountain Background with natural fade */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: `
            linear-gradient(to bottom, 
              rgba(0,0,0,0.3) 0%, 
              rgba(0,0,0,0.4) 40%, 
              rgba(0,0,0,0.6) 70%, 
              rgba(0,0,0,0.85) 85%, 
              rgba(0,0,0,0.95) 95%, 
              rgb(0,0,0) 100%
            ), 
            url('https://images.unsplash.com/photo-1611426663648-9856c9ee00a2?q=80&w=2670&auto=format&fit=crop')
          `,
          backgroundAttachment: 'fixed'
        }}
      />


{/* 3D Canvas moved to global level */}

      {/* Enhanced Nepal 2025 Title */}
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto" style={{ transformStyle: 'preserve-3d' }}>
        {/* Title Section - Made smaller */}
        <div className="relative mb-10" style={{ minHeight: '120px' }}>
          {/* Mountain mist effect background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="mountain-mist"></div>
            <div className="mountain-mist delay-1"></div>
          </div>

          {/* Glow shadow layer */}
          <div
            ref={titleGlowRef}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{
              transform: `translateX(${mousePosition.x * 35}px) translateY(${mousePosition.y * 25}px) rotateX(${mousePosition.y * 8}deg) rotateY(${mousePosition.x * 8}deg) translateZ(${mousePosition.x * 10}px)`,
              filter: `blur(${2 + Math.abs(mousePosition.x) * 3}px)`
            }}
          >
            <h1 
              className="nepal-text-glow text-5xl md:text-7xl font-black select-none"
              style={{
                filter: `hue-rotate(${mousePosition.x * 180 + 180}deg) brightness(0.8)`,
                textShadow: `
                  0 0 15px hsl(${180 + mousePosition.x * 180}, 80%, 50%),
                  0 0 30px hsl(${180 + mousePosition.x * 180}, 80%, 50%),
                  0 0 50px hsl(${180 + mousePosition.x * 180}, 80%, 50%)
                `,
                color: `hsl(${180 + mousePosition.x * 180}, 70%, 50%, 0.6)`
              }}
            >
              NEPAL 2025
            </h1>
          </div>
          
          {/* Main Nepal text with enhanced parallax - Made smaller */}
          <div
            ref={titleRef}
            className="relative flex items-center justify-center z-10"
            style={{
              transform: `translateX(${mousePosition.x * 30}px) translateY(${mousePosition.y * 20}px) rotateX(${mousePosition.y * 6}deg) rotateY(${mousePosition.x * 6}deg) translateZ(${mousePosition.x * 15}px)`,
              textShadow: `${mousePosition.x * 5}px ${mousePosition.y * 5}px ${20 + Math.abs(mousePosition.x) * 30}px rgba(255, 255, 255, 0.3)`
            }}
          >
            <h1 
              className="nepal-title-text text-5xl md:text-7xl font-black select-none enhanced-nepal-glow neon-interactive-text"
              style={{
                filter: `hue-rotate(${mousePosition.x * 180 + 180}deg) brightness(${1.2 + Math.abs(mousePosition.y) * 0.5})`,
                textShadow: `
                  0 0 10px hsl(${180 + mousePosition.x * 180}, 80%, 60%),
                  0 0 20px hsl(${180 + mousePosition.x * 180}, 80%, 60%),
                  0 0 30px hsl(${180 + mousePosition.x * 180}, 80%, 60%),
                  0 0 40px hsl(${180 + mousePosition.x * 180}, 80%, 60%),
                  0 0 70px hsl(${180 + mousePosition.x * 180}, 80%, 60%),
                  0 0 100px hsl(${180 + mousePosition.x * 180}, 80%, 60%)
                `,
                color: `hsl(${180 + mousePosition.x * 180}, 90%, 70%)`
              }}
            >
              NEPAL 2025
            </h1>
          </div>
        </div>

        {/* Nepal Adventure Subtitle */}
        <div 
          ref={subtitleRef}
          className="relative mb-12 transform transition-all duration-300 hover:scale-110"
          style={{
            transform: `translateX(${mousePosition.x * 25}px) translateY(${mousePosition.y * 15}px) rotateX(${mousePosition.y * 4}deg) rotateZ(${mousePosition.x * 2}deg)`,
          }}
        >
          <p 
            className="nepal-subtitle text-xl md:text-2xl font-light select-none text-center relative z-10 animate-pulse"
            style={{
              textShadow: `${mousePosition.x * 3}px ${mousePosition.y * 3}px ${15 + Math.abs(mousePosition.x) * 20}px rgba(255, 255, 255, 0.4)`
            }}
          >
            <span className="text-cyan-200">Three Friends,</span> <span className="text-blue-200">One Epic</span> <span className="text-purple-200 font-bold">Adventure</span>
          </p>
        </div>

        {/* Adventure Details */}
        <div
          ref={detailsRef}
          className="flex justify-center items-center gap-8 text-lg select-none mb-12"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 transition-all duration-300">
            <Users className="w-5 h-5" />
            <span>3 Adventurers</span>
          </div>
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 transition-all duration-300">
            <Calendar className="w-5 h-5" />
            <span>Nov 28 - Dec 12</span>
          </div>
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 transition-all duration-300">
            <Mountain className="w-5 h-5" />
            <span>Mardi Himal Trek</span>
          </div>
        </div>

{/* Scroll Indicator removed */}
      </div>

    </section>
  );
};

const MountainViews = () => {
  return (
    <AetherSection background="bg-gradient-to-b from-black via-black to-slate-900">
      <div className="space-y-12" style={{ paddingTop: '150px' }}> {/* Add padding to account for overlay */}
        <div className="transform transition-all duration-1000 hover:scale-105">
          <h1 className="aether-heading text-6xl md:text-8xl font-light leading-tight animate-pulse">
            Unrivalled<br />
            <span className="text-blue-300 animate-bounce">mountain views</span>
          </h1>
        </div>
        <div className="transform transition-all duration-700 hover:translate-y-2">
          <p className="aether-subtext text-2xl md:text-3xl font-light text-gray-300 max-w-3xl mx-auto leading-relaxed animate-pulse">
            Experience every peak as if it<br />
            were <span className="text-cyan-200 font-semibold">touched by heaven.</span>
          </p>
        </div>
      </div>
    </AetherSection>
  );
};

const CraftedAdventure = () => {
  return (
    <AetherSection background="bg-gradient-to-b from-slate-900 via-gray-800 to-black">
      <div className="space-y-12">
        <div className="transform transition-all duration-1000 hover:scale-110 hover:rotate-1">
          <h1 className="aether-heading text-6xl md:text-8xl font-light leading-tight">
            Crafted for<br />
            <span className="text-emerald-300 animate-pulse">pure adventure.</span>
          </h1>
        </div>
        <div className="transform transition-all duration-500 hover:-translate-y-3">
          <p className="aether-subtext text-2xl md:text-3xl font-light text-gray-300 max-w-3xl mx-auto leading-relaxed">
            <span className="text-emerald-100">Meticulous planning</span> meets<br />
            <span className="text-emerald-200 font-bold">unforgettable experiences</span>
          </p>
        </div>
      </div>
    </AetherSection>
  );
};

const IntuitiveJourney = () => {
  return (
    <AetherSection background="bg-gradient-to-b from-slate-900 to-black">
      <div className="space-y-12">
        <div className="transform transition-all duration-700 hover:scale-105 hover:-rotate-2">
          <h1 className="aether-heading text-6xl md:text-8xl font-light leading-tight">
            Intuitive<br />
            <span className="text-purple-300 animate-bounce">Journey</span>
          </h1>
        </div>
        <div className="transform transition-all duration-500 hover:translate-x-4">
          <p className="aether-subtext text-2xl md:text-3xl font-light text-gray-300 max-w-3xl mx-auto leading-relaxed">
            <span className="text-purple-100">Expert guidance</span> and seamless<br />
            <span className="text-purple-200 font-semibold">planning for all terrains</span>
          </p>
        </div>
        <div className="pt-8 transform transition-all duration-1000 hover:scale-110">
          <Timeline />
        </div>
      </div>
    </AetherSection>
  );
};

const EndlessEnergy = () => {
  return (
    <AetherSection background="bg-gradient-to-b from-slate-900 to-black">
      <div className="space-y-12">
        <div className="transform transition-all duration-1000 hover:scale-110 hover:rotate-3">
          <h1 className="aether-heading text-6xl md:text-8xl font-light leading-tight animate-pulse">
            Endless<br />
            <span className="text-orange-300 animate-bounce">Energy Core</span>
          </h1>
        </div>
        <div className="transform transition-all duration-700 hover:-translate-y-4">
          <p className="aether-subtext text-2xl md:text-3xl font-light text-gray-300 max-w-3xl mx-auto leading-relaxed">
            <span className="text-orange-100 font-bold">Your adventure, limitless.</span><br />
            <span className="text-orange-200">No boundaries, no constraints.</span>
          </p>
        </div>
        <div className="pt-8 transform transition-all duration-500 hover:scale-125">
          <CountdownTimer />
        </div>
      </div>
    </AetherSection>
  );
};

const AdventureGallery = () => {
  return (
    <AetherSection background="bg-gradient-to-b from-black to-black">
      <div className="space-y-16">
        <h1 className="aether-heading text-6xl md:text-8xl font-light leading-tight">
          Memories<br />
          <span className="text-cyan-300">without borders</span>
        </h1>
        <ImageGallery />
      </div>
    </AetherSection>
  );
};

{/* Navigation removed */}

// Main App Component - Clean Style
export default function NepalTourLanding() {
  return (
    <MousePositionProvider>
      <div className="relative min-h-screen bg-black" style={{ overflow: 'visible' }}>
        {/* Global 3D Canvas - CJ, Clouds, Particles throughout entire page */}
        <div className="fixed inset-0 z-5 pointer-events-none" style={{ overflow: 'visible' }}>
          <Canvas
            camera={{ position: [0, 0, 10], fov: 75 }}
            gl={{ antialias: true, alpha: true }}
            style={{ overflow: 'visible' }}
          >
            <Suspense fallback={null}>
              <Scene3D />
            </Suspense>
          </Canvas>
        </div>

        {/* Aether-Inspired Sections */}
        <AdventureHero />
        <MountainViews />
        <CraftedAdventure />
        <AdventureGallery />
        <IntuitiveJourney />
        <EndlessEnergy />
        
        {/* Quote Section */}
        <AetherSection background="bg-gradient-to-b from-slate-900 to-black">
          <QuoteSection />
        </AetherSection>
      </div>
    </MousePositionProvider>
  );
}