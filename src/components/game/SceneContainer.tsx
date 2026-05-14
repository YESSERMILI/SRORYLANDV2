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
    const newParticles = [...Array(10)].map((_, i) => ({
      width: `${Math.random() * 250 + 150}px`,
      height: `${Math.random() * 250 + 150}px`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${i * 1.5}s`,
      duration: `${Math.random() * 15 + 15}s`,
      color: i % 2 === 0 ? 'rgba(139, 92, 246, 0.08)' : 'rgba(6, 182, 212, 0.04)'
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background selection:bg-primary/30 selection:text-white">
      {/* Background High Fidelity Grid */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)', 
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black, transparent 90%)'
        }} 
      />
      
      {/* Floating Ambient Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p, i) => (
          <div 
            key={i}
            className="absolute rounded-full blur-[100px] animate-float opacity-50"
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

      {/* Global Visual Effects */}
      <div className="scanline" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none z-0" />

      {/* Main App Content */}
      <div className="relative z-10 flex flex-col flex-1 min-h-screen">
        {children}
      </div>
    </div>
  );
}