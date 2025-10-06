import React, { useRef, useEffect, useState } from "react";
import { Calendar, Users, Mountain } from "lucide-react";
import { gsap } from "gsap";
import { useMousePosition } from "../../hooks/useMousePosition";

export const HeroSection = () => {
  const titleRef = useRef();
  const titleGlowRef = useRef();
  const subtitleRef = useRef();
  const detailsRef = useRef();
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
  }, [mousePosition]);

  useEffect(() => {
    // GSAP Timeline for hero animations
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

  const globalMousePosition = useMousePosition();

  return (
    <section 
      ref={sectionRef}
      className="relative h-screen flex items-center justify-center hero-section z-20"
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

      {/* Enhanced Nepal 2025 Title */}
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto" style={{ transformStyle: 'preserve-3d' }}>
        {/* Title Section */}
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
              transform: `translateX(${globalMousePosition.x * 35}px) translateY(${globalMousePosition.y * 25}px) rotateX(${globalMousePosition.y * 8}deg) rotateY(${globalMousePosition.x * 8}deg) translateZ(${globalMousePosition.x * 10}px)`,
              filter: `blur(${2 + Math.abs(globalMousePosition.x) * 3}px)`
            }}
          >
            <h1 
              className="nepal-text-glow text-5xl md:text-7xl font-black select-none"
              style={{
                filter: `hue-rotate(${globalMousePosition.x * 180 + 180}deg) brightness(0.8)`,
                textShadow: `
                  0 0 15px hsl(${180 + globalMousePosition.x * 180}, 80%, 50%),
                  0 0 30px hsl(${180 + globalMousePosition.x * 180}, 80%, 50%),
                  0 0 50px hsl(${180 + globalMousePosition.x * 180}, 80%, 50%)
                `,
                color: `hsl(${180 + globalMousePosition.x * 180}, 70%, 50%, 0.6)`
              }}
            >
              NEPAL 2025
            </h1>
          </div>
          
          {/* Main Nepal text with enhanced parallax */}
          <div
            ref={titleRef}
            className="relative flex items-center justify-center z-10"
            style={{
              transform: `translateX(${globalMousePosition.x * 30}px) translateY(${globalMousePosition.y * 20}px) rotateX(${globalMousePosition.y * 6}deg) rotateY(${globalMousePosition.x * 6}deg) translateZ(${globalMousePosition.x * 15}px)`,
              textShadow: `${globalMousePosition.x * 5}px ${globalMousePosition.y * 5}px ${20 + Math.abs(globalMousePosition.x) * 30}px rgba(255, 255, 255, 0.3)`
            }}
          >
            <h1 
              className="nepal-title-text text-5xl md:text-7xl font-black select-none enhanced-nepal-glow neon-interactive-text"
              style={{
                filter: `hue-rotate(${globalMousePosition.x * 180 + 180}deg) brightness(${1.2 + Math.abs(globalMousePosition.y) * 0.5})`,
                textShadow: `
                  0 0 10px hsl(${180 + globalMousePosition.x * 180}, 80%, 60%),
                  0 0 20px hsl(${180 + globalMousePosition.x * 180}, 80%, 60%),
                  0 0 30px hsl(${180 + globalMousePosition.x * 180}, 80%, 60%),
                  0 0 40px hsl(${180 + globalMousePosition.x * 180}, 80%, 60%),
                  0 0 70px hsl(${180 + globalMousePosition.x * 180}, 80%, 60%),
                  0 0 100px hsl(${180 + globalMousePosition.x * 180}, 80%, 60%)
                `,
                color: `hsl(${180 + globalMousePosition.x * 180}, 90%, 70%)`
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
            transform: `translateX(${globalMousePosition.x * 25}px) translateY(${globalMousePosition.y * 15}px) rotateX(${globalMousePosition.y * 4}deg) rotateZ(${globalMousePosition.x * 2}deg)`,
          }}
        >
          <p 
            className="nepal-subtitle text-xl md:text-2xl font-light select-none text-center relative z-10 animate-pulse"
            style={{
              textShadow: `${globalMousePosition.x * 3}px ${globalMousePosition.y * 3}px ${15 + Math.abs(globalMousePosition.x) * 20}px rgba(255, 255, 255, 0.4)`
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
      </div>
    </section>
  );
};
