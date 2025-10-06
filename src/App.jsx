import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Import components
import { MousePositionProvider } from "./hooks/useMousePosition.jsx";
import { Scene3D } from "./components/3d/Scene3D";
import { HeroSection } from "./components/sections/HeroSection";
import { QuoteSection } from "./components/sections/QuoteSection";
import { AetherSection } from "./components/sections/AetherSection";
import {
  MountainViews,
  CraftedAdventure,
  IntuitiveJourney,
  EndlessEnergy,
  AdventureGallery
} from "./components/sections/AetherSections";

// Main App Component - Clean & Modular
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

        {/* Main Content Sections */}
        <HeroSection />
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
