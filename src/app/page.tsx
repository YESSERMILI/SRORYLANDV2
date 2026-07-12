"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Zap, Cpu, Shield } from "lucide-react";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const { isLoaded, data } = useGameData();

  useEffect(() => {
    if (!isLoaded) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            if (data.isNewUser) {
              router.push("/onboarding");
            } else {
              router.push("/home");
            }
          }, 600);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center p-6">
      <div className="w-full max-w-lg flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-1000">
        
        {/* LOGO NODE */}
        <div className="relative mb-12">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2.5rem] bg-gradient-to-br from-primary to-secondary flex items-center justify-center animate-pulse shadow-[0_0_60px_rgba(6,182,212,0.3)] relative z-10">
            <Zap className="w-12 h-12 md:w-16 md:h-16 text-black fill-black" />
          </div>
          <div className="absolute inset-0 bg-primary/10 blur-3xl -z-10" />
        </div>
        
        <div className="space-y-3 text-center">
          <h1 className="text-6xl md:text-8xl text-impact text-white tracking-tighter leading-none">
            QUIZ<span className="text-primary">MIND</span>
          </h1>
          <div className="flex items-center justify-center gap-2">
            <Cpu className="w-4 h-4 text-primary/40 animate-spin" />
            <p className="text-technical tracking-[0.5em] text-primary/40">SYSTEM_INIT_PROMPT</p>
          </div>
        </div>

        {/* LOADING PROGRESS */}
        <div className="w-full mt-24 space-y-4 max-w-xs">
          <div className="flex justify-between items-end px-1">
            <span className="text-technical opacity-30 tracking-[0.2em]">VER_1.4.0</span>
            <span className="text-2xl font-black italic text-primary">{Math.floor(progress)}%</span>
          </div>
          <div className="h-0.5 w-full bg-white/5 rounded-full overflow-hidden relative">
            <div 
              className="h-full bg-primary transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,1)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-16 opacity-10">
           <p className="text-[8px] font-mono text-center uppercase tracking-[0.8em]">SECURE_NEURAL_LINK_ACTIVE</p>
        </div>
      </div>
    </SceneContainer>
  );
}
