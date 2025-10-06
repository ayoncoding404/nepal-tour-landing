import React, { useRef, useState, useEffect } from "react";
import { useMousePosition } from "../../hooks/useMousePosition";

export const AetherSection = ({ children, className = "", background = "bg-black" }) => {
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
        className={`relative z-20 text-center text-white px-8 max-w-7xl mx-auto transition-all duration-1000 ${
          isVisible ? 'aether-fade-in-up opacity-100' : 'opacity-0 translate-y-20'
        }`}
        style={{}}
      >
        {children}
      </div>
    </section>
  );
};
