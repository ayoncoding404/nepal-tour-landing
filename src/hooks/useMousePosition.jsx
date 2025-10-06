import React, { useState, useEffect, createContext, useContext } from "react";

// Global Mouse Position Context
const MousePositionContext = createContext({ x: 0, y: 0 });

// Mouse Position Provider
export const MousePositionProvider = ({ children }) => {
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
export const useMousePosition = () => {
  return useContext(MousePositionContext);
};
