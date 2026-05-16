"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Zap } from "lucide-react";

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
    <SceneContainer className="flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-16 text-center animate-in zoom-in-95 duration-1000 max-w-md w-full relative">
        <div className="absolute inset-0 bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="w-28 h-28 bento-card bg-primary flex items-center justify-center animate-float glow-primary border-none z-10">
          <Zap className="w-14 h-14 text-black" />
        </div>
        
        <div className="space-y-4 z-10">
          <h1 className="text-7xl lg:text-9xl text-impact text-white leading-none">QUIZ MIND</h1>
          <p className="text-technical text-primary animate-pulse italic">ESTABLISHING_LINK</p>
        </div>

        <div className="w-full space-y-8 z-10">
          <div className="flex justify-between items-end px-2">
            <span className="text-technical text-white/40 italic">SYSTEM_READY</span>
            <span className="text-4xl font-impact text-primary italic leading-none">{Math.floor(progress)}%</span>
          </div>
          <div className="h-4 w-full bg-white/5 relative overflow-hidden bento-card border-white/5">
            <div 
              className="h-full bg-primary transition-all duration-300 shadow-[0_0_30px_rgba(163,255,0,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-technical text-white/10 tracking-[0.8em]">QUANTUM_ENGINE_v4.0</p>
        </div>
      </div>
    </SceneContainer>
  );
}