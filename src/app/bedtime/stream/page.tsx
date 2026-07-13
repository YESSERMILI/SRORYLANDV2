"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  X, 
  Moon, 
  Wind, 
  Waves, 
  CloudRain, 
  Sparkles, 
  Timer,
  Volume2,
  ChevronLeft,
  CloudMoon
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * @fileOverview The Sleep Stream System Hub.
 * Optimized for low-light environments and long-duration bedside use.
 * Themed to match the Royal Berry nocturnal archive.
 */

const AMBIENT_NODES = [
  { id: 'forest', name: 'Whispering Forest', icon: Wind, color: 'text-emerald-400' },
  { id: 'rain', name: 'Midnight Rain', icon: CloudRain, color: 'text-blue-400' },
  { id: 'ocean', name: 'Ocean Depths', icon: Waves, color: 'text-cyan-400' },
  { id: 'space', name: 'Cosmic Echoes', icon: Sparkles, color: 'text-purple-400' },
];

const TIMER_PRESETS = [15, 30, 45, 60];

export default function SleepStreamPage() {
  const router = useRouter();
  const [activeNode, setActiveNode] = useState(AMBIENT_NODES[0]);
  const [isDimmed, setIsDimmed] = useState(false);
  const [selectedTimer, setSelectedTimer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (selectedTimer && timeLeft !== null && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => (prev !== null ? prev - 1 : null));
      }, 60000); // Countdown every minute
    } else if (timeLeft === 0) {
      router.back(); // Automatically end stream when time is up
    }
    return () => clearInterval(interval);
  }, [selectedTimer, timeLeft, router]);

  const handleTimerSelect = (mins: number) => {
    setSelectedTimer(mins);
    setTimeLeft(mins);
  };

  return (
    <div className={cn(
      "min-h-screen bg-[hsl(340,60%,2%)] flex flex-col items-center justify-between transition-all duration-1000 overflow-hidden select-none",
      isDimmed ? "opacity-10 scale-95" : "opacity-100 scale-100"
    )}>
      
      {/* HEADER */}
      <header className="w-full p-8 flex items-center justify-between relative z-20">
        <button 
          onClick={() => router.back()}
          className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 active:scale-90 transition-all"
        >
          <X className="w-6 h-6" />
        </button>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-brand font-bold text-primary uppercase tracking-[0.4em] italic mb-1">Archive Node</span>
          <h1 className="text-xs font-brand italic text-white/40 tracking-tight">Active_Stream</h1>
        </div>
        <div className="w-12 h-12" />
      </header>

      {/* MAIN VISUALIZER STAGE */}
      <main className="flex-1 w-full flex flex-col items-center justify-center gap-16 relative z-10">
        
        <div className="relative">
          {/* Pulsing Moon Visualizer */}
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-white/5 border border-white/10 flex items-center justify-center relative shadow-[0_0_100px_rgba(255,255,255,0.02)] animate-pulse-slow">
            <div className="w-48 h-48 md:w-60 md:h-60 rounded-full bg-white/[0.02] border border-white/5 animate-pulse-delayed flex items-center justify-center">
              <activeNode.icon className={cn("w-20 h-20 md:w-28 md:h-28 transition-all duration-1000", activeNode.color)} />
            </div>
            
            {/* Orbital Particles */}
            <div className="absolute inset-0 animate-spin-ultra-slow">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full blur-[1px]" />
            </div>
          </div>
          
          {/* Atmospheric Glows */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.05)_0%,transparent_70%)] blur-3xl" />
        </div>

        <div className="text-center space-y-2">
          <h2 className={cn("text-3xl md:text-5xl font-brand italic tracking-tighter transition-all duration-700", activeNode.color)}>
            {activeNode.name}
          </h2>
          <div className="flex items-center justify-center gap-3">
            <span className="w-12 h-px bg-white/10" />
            <p className="text-[10px] font-brand font-bold text-white/20 uppercase tracking-[0.3em] italic">Deep Sleep Frequencies</p>
            <span className="w-12 h-px bg-white/10" />
          </div>
        </div>
      </main>

      {/* TACTICAL FOOTER CONTROLS */}
      <footer className="w-full max-w-2xl px-10 pb-12 flex flex-col gap-10 relative z-20">
        
        {/* TIMER SELECTOR */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-[10px] font-brand font-bold text-white/20 uppercase tracking-widest italic">
            <Timer className="w-3.5 h-3.5" />
            {timeLeft ? `${timeLeft}m Remaining` : 'Auto-Off Timer'}
          </div>
          <div className="flex gap-2">
            {TIMER_PRESETS.map((mins) => (
              <button 
                key={mins}
                onClick={() => handleTimerSelect(mins)}
                className={cn(
                  "px-4 py-2 rounded-xl text-[10px] font-brand font-bold transition-all border",
                  selectedTimer === mins 
                    ? "bg-primary text-white border-primary shadow-lg" 
                    : "bg-white/5 border-white/10 text-white/40 hover:bg-white/10"
                )}
              >
                {mins}m
              </button>
            ))}
          </div>
        </div>

        {/* NODE SELECTOR */}
        <div className="grid grid-cols-4 gap-4">
          {AMBIENT_NODES.map((node) => (
            <button 
              key={node.id}
              onClick={() => setActiveNode(node)}
              className={cn(
                "aspect-square rounded-3xl flex flex-col items-center justify-center gap-2 transition-all border-2",
                activeNode.id === node.id 
                  ? "bg-white/10 border-white/20 scale-105" 
                  : "bg-transparent border-transparent opacity-20 hover:opacity-40"
              )}
            >
              <node.icon className={cn("w-6 h-6", node.color)} />
              <span className="text-[7px] font-brand font-bold text-white uppercase tracking-widest">{node.id}</span>
            </button>
          ))}
        </div>

        {/* UTILITY ROW */}
        <div className="flex items-center justify-between px-2">
          <button 
            onClick={() => setIsDimmed(!isDimmed)}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/30 group-hover:text-white transition-all">
              <CloudMoon className="w-6 h-6" />
            </div>
            <span className="text-[8px] font-brand font-bold text-white/20 uppercase tracking-widest italic">Dim Screen</span>
          </button>
          
          <div className="h-10 w-px bg-white/5" />

          <div className="flex items-center gap-4 text-white/40">
            <Volume2 className="w-5 h-5" />
            <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[65%]" />
            </div>
          </div>
        </div>
      </footer>

      {/* FULL-SCREEN OVERLAY FOR DIMMING */}
      {isDimmed && (
        <button 
          onClick={() => setIsDimmed(false)}
          className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-[2px] cursor-pointer"
          aria-label="Wake screen"
        />
      )}

      <style jsx global>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.02); opacity: 1; }
        }
        @keyframes spin-ultra-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
        .animate-pulse-delayed {
          animation: pulse-slow 6s ease-in-out infinite;
          animation-delay: 1.5s;
        }
        .animate-spin-ultra-slow {
          animation: spin-ultra-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
