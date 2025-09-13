import React, { useState, useEffect, useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Cloud,
  Stars,
  Text,
  useTexture,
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

// 3D Components
const AnimatedPlane = () => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.3) * 3;
      meshRef.current.position.y =
        Math.cos(state.clock.elapsedTime * 0.2) * 1.5;
      meshRef.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group ref={meshRef} position={[2, 3, -8]} scale={0.4}>
      {/* Main body */}
      <mesh>
        <cylinderGeometry args={[0.3, 0.5, 4, 8]} />
        <meshStandardMaterial color="#e8e8e8" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Wings */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.2, 6, 1]} />
        <meshStandardMaterial color="#d0d0d0" />
      </mesh>
      {/* Tail */}
      <mesh position={[0, 1, -1.5]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.15, 2, 0.8]} />
        <meshStandardMaterial color="#d0d0d0" />
      </mesh>
    </group>
  );
};

const SnowEffect = () => {
  const points = useRef();
  const particlesCount = 1500;

  const positions = new Float32Array(particlesCount * 3);
  const velocities = new Float32Array(particlesCount);

  for (let i = 0; i < particlesCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 60;
    positions[i * 3 + 1] = Math.random() * 60;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
    velocities[i] = Math.random() * 0.03 + 0.01;
  }

  useFrame(() => {
    if (points.current) {
      const positions = points.current.geometry.attributes.position.array;
      for (let i = 0; i < particlesCount; i++) {
        positions[i * 3 + 1] -= velocities[i];
        if (positions[i * 3 + 1] < -30) {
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
      <pointsMaterial color="white" size={0.15} transparent opacity={0.7} />
    </points>
  );
};

const FloatingClouds = () => {
  return (
    <>
      <Cloud
        position={[-8, 4, -15]}
        speed={0.2}
        opacity={0.4}
        color="#87ceeb"
        scale={2}
      />
      <Cloud
        position={[6, -3, -20]}
        speed={0.3}
        opacity={0.3}
        color="#b0e0e6"
        scale={1.5}
      />
      <Cloud
        position={[0, 6, -12]}
        speed={0.15}
        opacity={0.5}
        color="#87ceeb"
        scale={1.8}
      />
      <Cloud
        position={[-10, -2, -25]}
        speed={0.25}
        opacity={0.35}
        color="#add8e6"
        scale={2.2}
      />
      <Cloud
        position={[12, 2, -18]}
        speed={0.18}
        opacity={0.4}
        color="#e0f6ff"
        scale={1.6}
      />
    </>
  );
};

const Scene3D = () => {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
      <pointLight position={[-10, -10, -5]} color="#4a90e2" intensity={0.8} />
      <spotLight position={[0, 20, 0]} color="#ffffff" intensity={0.5} />

      <Stars
        radius={120}
        depth={80}
        count={8000}
        factor={6}
        saturation={0}
        fade
      />
      <FloatingClouds />
      <AnimatedPlane />
      <SnowEffect />
    </>
  );
};

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 z-[9]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&h=1080&fit=crop')`,
        }}
      />

      <motion.div
        className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <motion.h1
          className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
        >
          NEPAL 2025
        </motion.h1>

        <motion.p
          className="text-2xl md:text-3xl mb-8 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          Three Friends, One Epic Adventure
        </motion.p>

        <motion.div
          className="flex justify-center items-center gap-8 text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6" />
            <span>3 Adventurers</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6" />
            <span>Nov 28 - Dec 12</span>
          </div>
          <div className="flex items-center gap-2">
            <Mountain className="w-6 h-6" />
            <span>Mardi Himal Trek</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

// Image Gallery Component
const ImageGallery = () => {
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
      src: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=800&h=600&fit=crop",
      title: "Prayer Flags",
    },
    {
      src: "https://images.unsplash.com/photo-1549366021-9f761d040dd2?w=800&h=600&fit=crop",
      title: "Ancient Temples",
    },
    {
      src: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800&h=600&fit=crop",
      title: "Local Culture",
    },
    {
      src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop",
      title: "Scenic Views",
    },
  ];

  return (
    <motion.div
      className="max-w-7xl mx-auto p-8 relative z-10"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div
        className="flex flex-col items-center justify-center text-center pt-16 pb-5 gap-[15px] mb-16"
        style={{
          paddingBottom: "2rem", // extra right padding
        }}
      >
        <motion.h3
          className="text-5xl font-bold text-white mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Nepal Awaits Us
        </motion.h3>
        <motion.p
          className="text-xl text-blue-200 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          From the majestic Himalayas to ancient temples, discover the beauty
          we're about to explore together
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {images.map((image, index) => (
          <motion.div
            key={index}
            className="group relative overflow-hidden rounded-2xl shadow-2xl bg-black/20 backdrop-blur-sm border border-white/10"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -10 }}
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
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// Quote Section Component
const QuoteSection = () => {
  return (
    <motion.div
      className="max-w-4xl mx-auto text-center p-12 relative z-10"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="bg-black/20 backdrop-blur-md p-12 rounded-3xl border border-white/10 shadow-2xl">
        <motion.blockquote
          className="text-3xl md:text-4xl font-light text-white mb-8 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          "The mountains are calling and I must go."
        </motion.blockquote>
        <motion.cite
          className="text-xl text-blue-300 font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          — John Muir
        </motion.cite>
      </div>
    </motion.div>
  );
};

// Timeline Component
const Timeline = () => {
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

  return (
    <motion.div
      className="max-w-6xl mx-auto p-8 relative z-10"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <motion.h3
        className="text-5xl font-bold text-center mb-16 text-white"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Our Epic Journey
      </motion.h3>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-1/2 transform -translate-x-px h-full w-1 bg-gradient-to-b from-blue-400 via-purple-500 via-pink-500 via-red-500 via-orange-500 via-yellow-500 via-green-500 to-blue-400 rounded-full"></div>

        {timelineData.map((item, index) => (
          <motion.div
            key={index}
            className={`relative flex items-center mb-20 ${
              index % 2 === 0 ? "flex-row" : "flex-row-reverse"
            }`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
          >
            <div
              className={`w-5/12 ${
                index % 2 === 0 ? "text-right pr-12" : "text-left pl-12"
              }`}
            >
              <motion.div
                className={`bg-gradient-to-r ${item.color} p-1 rounded-2xl shadow-2xl`}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-black/70 backdrop-blur-md p-8 rounded-xl">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h4 className="text-2xl font-bold text-white mb-3">
                    {item.date}
                  </h4>
                  <h5 className="text-xl font-semibold text-blue-300 mb-4">
                    {item.location}
                  </h5>
                  <p className="text-gray-200 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Timeline point */}
            <motion.div
              className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white rounded-full border-4 border-blue-500 shadow-xl z-10"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
              whileHover={{ scale: 1.3 }}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// Countdown Component
const CountdownTimer = () => {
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
            <Plane clasz-insName="w-12 h-12 text-white" />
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

// Main App Component
export default function NepalTourLanding() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-black">
      {/* Hero Section */}
      <HeroSection />

      <div className="">
        {/* 3D Background Section with content */}
        <ThreeDBackground>
          {/* Content sections within 3D background */}
          <div
            className="pt-20 pb-20 flex items-center justify-center min-h-screen text-center"
            style={{
              paddingTop: "2rem", // extra right padding
            }}
          >
            <ImageGallery />
          </div>

          <div className="py-20">
            <QuoteSection />
          </div>

          <div className="py-20">
            <Timeline />
          </div>

          <div className="py-20 pb-40">
            <CountdownTimer />
          </div>
        </ThreeDBackground>
      </div>
    </div>
  );
}
