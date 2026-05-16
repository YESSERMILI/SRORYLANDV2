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
      <div className="flex flex-col items-center gap-16 text-center animate-in zoom-in duration-1000 max-w-sm w-full px-10">
        
        <div className="w-32 h-32 bento-card bg-primary flex items-center justify-center animate-float glow-primary border-none">
          <Cpu className="w-16 h-16 text-black" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-7xl text-impact text-white leading-none">QUIZ MIND</h1>
          <p className="text-technical text-primary animate-pulse">LOADING SYSTEM...</p>
        </div>

        <div className="w-full space-y-8">
          <div className="flex justify-between items-end px-1">
            <span className="text-technical text-white/40">DATA_SYNC</span>
            <span className="text-4xl font-black text-primary italic leading-none">{Math.floor(progress)}%</span>
          </div>
          <div className="h-4 w-full bg-white/5 relative overflow-hidden bento-card border-white/10">
            <div 
              className="h-full bg-primary transition-all duration-300 glow-primary shadow-[0_0_30px_rgba(163,255,0,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-technical text-white/20 italic">READY TO ENTER THE ARENA</p>
        </div>
      </div>
    </SceneContainer>
  );
}
