import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export const QuoteSection = () => {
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
      className="max-w-4xl mx-auto text-center p-12 relative z-20"
    >
      <div 
        ref={cardRef}
        className="bg-black/20 backdrop-blur-md p-12 rounded-3xl border border-white/10 shadow-2xl"
      >
        <blockquote
          ref={quoteRef}
          className="text-3xl md:text-4xl font-light text-white mb-8 leading-relaxed"
        >
          "The mountains are calling and I must go."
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
