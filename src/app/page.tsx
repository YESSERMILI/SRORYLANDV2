"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Cpu, Zap } from "lucide-react";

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
        return prev + 4;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-12 text-center animate-in zoom-in duration-1000 max-w-sm w-full px-10 relative">
        <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="w-24 h-24 bento-card bg-primary flex items-center justify-center animate-float glow-primary border-none z-10">
          <Zap className="w-12 h-12 text-black" />
        </div>
        
        <div className="space-y-4 z-10">
          <h1 className="text-6xl text-impact text-white leading-none italic">QUIZ MIND</h1>
          <p className="text-technical text-primary animate-pulse tracking-[0.5em]">LOADING...</p>
        </div>

        <div className="w-full space-y-6 z-10">
          <div className="flex justify-between items-end px-1">
            <span className="text-technical text-white/40">SYSTEM_SYNC</span>
            <span className="text-3xl font-black text-primary italic leading-none">{Math.floor(progress)}%</span>
          </div>
          <div className="h-3 w-full bg-white/5 relative overflow-hidden bento-card border-white/10">
            <div 
              className="h-full bg-primary transition-all duration-300 glow-primary shadow-[0_0_20px_rgba(163,255,0,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-technical text-white/20 italic tracking-widest">ESTABLISHING CONNECTION</p>
        </div>
      </div>
    </SceneContainer>
  );
}