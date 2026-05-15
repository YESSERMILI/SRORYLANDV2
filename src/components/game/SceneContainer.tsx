"use client";

import { ReactNode, useEffect, useState } from "react";

interface Particle {
  width: string;
  height: string;
  left: string;
  top: string;
  delay: string;
  duration: string;
  color: string;
}

export function SceneContainer({ children }: { children: ReactNode }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles = [...Array(6)].map((_, i) => ({
      width: `${Math.random() * 200 + 100}px`,
      height: `${Math.random() * 200 + 100}px`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${i * 2}s`,
      duration: `${Math.random() * 10 + 20}s`,
      color: i % 2 === 0 ? 'rgba(0, 242, 255, 0.03)' : 'rgba(139, 92, 246, 0.02)'
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background selection:bg-primary/30 selection:text-white">
      {/* Precision Grid */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', 
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)'
        }} 
      />
      
      {/* Floating Tactical Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p, i) => (
          <div 
            key={i}
            className="absolute rounded-full blur-[120px] animate-float opacity-30"
            style={{
              width: p.width,
              height: p.height,
              left: p.left,
              top: p.top,
              backgroundColor: p.color,
              animationDelay: p.delay,
              animationDuration: p.duration
            }}
          />
        ))}
      </div>

      {/* Visual Overlays */}
      <div className="scanline" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none z-0" />

      {/* Command Surface */}
      <div className="relative z-10 flex flex-col flex-1 min-h-screen">
        {children}
      </div>
    </div>
  );
}
