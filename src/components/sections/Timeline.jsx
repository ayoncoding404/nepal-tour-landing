import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export const Timeline = () => {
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
      className="max-w-6xl mx-auto p-8 relative z-20"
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
