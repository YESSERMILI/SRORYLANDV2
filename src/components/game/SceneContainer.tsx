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
    const newParticles = [...Array(8)].map((_, i) => ({
      width: `${Math.random() * 300 + 150}px`,
      height: `${Math.random() * 300 + 150}px`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${i * 1.2}s`,
      duration: `${Math.random() * 10 + 10}s`,
      color: i % 2 === 0 ? 'rgba(139, 92, 246, 0.1)' : 'rgba(6, 182, 212, 0.05)'
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-hidden bg-background">
      {/* Background Grid with Radial Mask */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)', 
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)'
        }} 
      />
      
      {/* Floating Ambient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => (
          <div 
            key={i}
            className="absolute rounded-full blur-[120px] animate-float"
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

      <div className="scanline" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col flex-1">
        {children}
      </div>
    </div>
  );
}