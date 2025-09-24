import React, { useRef, useEffect } from "react";
import { Camera } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export const ImageGallery = () => {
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
      className="max-w-7xl mx-auto p-8 relative z-20"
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
