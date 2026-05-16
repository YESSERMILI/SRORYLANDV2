"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Cpu } from "lucide-react";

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
          }, 1000);
          return 100;
        }
        return prev + 2.5;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-16 text-center animate-in zoom-in duration-1000 max-w-md w-full px-12">
        
        {/* LOGO NODE */}
        <div className="w-28 h-28 bento-card bg-primary/10 border-primary/40 flex items-center justify-center animate-float glow-primary">
          <Cpu className="w-14 h-14 text-primary" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-7xl text-impact text-white leading-none">QUIZ MIND</h1>
          <p className="text-technical text-primary animate-pulse">SYSTEM_INITIALIZING...</p>
        </div>

        {/* LOADING TRACKER */}
        <div className="w-full space-y-8">
          <div className="flex justify-between items-end px-2">
            <span className="text-technical text-white/20">SYNCING_DATA</span>
            <span className="text-4xl font-black text-white italic">{Math.floor(progress)}%</span>
          </div>
          <div className="h-2 w-full bg-white/5 relative overflow-hidden modular-border border-white/10">
            <div 
              className="h-full bg-primary transition-all duration-300 glow-primary shadow-[0_0_20px_rgba(163,255,0,0.6)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-technical text-white/10">PLEASE WAIT WHILE WE CONNECT TO THE ARENA</p>
        </div>
      </div>
    </SceneContainer>
  );
}
