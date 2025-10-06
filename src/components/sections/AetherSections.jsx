import React from "react";
import { AetherSection } from "./AetherSection";
import { Timeline } from "./Timeline";
import { CountdownTimer } from "./CountdownTimer";
import { ImageGallery } from "./ImageGallery";

export const MountainViews = () => {
  return (
    <AetherSection background="bg-gradient-to-b from-black via-black to-slate-900">
      <div className="space-y-12" style={{ paddingTop: '150px' }}>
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

export const CraftedAdventure = () => {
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

export const IntuitiveJourney = () => {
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

export const EndlessEnergy = () => {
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

export const AdventureGallery = () => {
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
