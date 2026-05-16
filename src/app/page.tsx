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
          }, 800);
          return 100;
        }
        return prev + 1.5;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex flex-col items-center justify-center min-h-[100dvh]">
      <div className="w-full max-w-lg px-8 flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-1000">
        
        {/* LOGO NODE */}
        <div className="relative mb-16">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2.5rem] bg-gradient-to-br from-primary to-secondary flex items-center justify-center animate-pulse shadow-[0_0_50px_rgba(6,182,212,0.4)] relative z-10">
            <Shield className="w-12 h-12 md:w-16 md:h-16 text-black fill-black" />
          </div>
          <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse -z-10" />
        </div>
        
        <div className="space-y-4 text-center">
          <h1 className="text-6xl md:text-8xl text-impact text-white tracking-tighter leading-none">
            STEALTH<span className="text-primary">ARENA</span>
          </h1>
          <div className="flex items-center justify-center gap-3">
            <Cpu className="w-4 h-4 text-primary animate-spin" />
            <p className="text-technical tracking-[0.4em]">INITIATING_SESSION</p>
          </div>
        </div>

        {/* LOADING PROGRESS */}
        <div className="w-full mt-20 space-y-6">
          <div className="flex justify-between items-end px-1">
            <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">Version_1.4.0</span>
            <span className="text-4xl font-black italic text-primary">{Math.floor(progress)}%</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden relative">
            <div 
              className="h-full bg-primary transition-all duration-150 shadow-[0_0_20px_rgba(6,182,212,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-12 opacity-10">
           <p className="text-[8px] font-mono text-center uppercase tracking-[0.6em]">SECURE_NEURAL_LINK_ESTABLISHED</p>
        </div>
      </div>
    </SceneContainer>
  );
}
