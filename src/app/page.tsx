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
        return prev + 3;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center p-6 bg-black">
      <div className="flex flex-col items-center gap-16 text-center animate-in zoom-in-95 duration-1000 max-w-xl w-full relative z-10">
        
        <div className="w-24 h-24 bento-card bg-primary flex items-center justify-center animate-float glow-primary border-none">
          <Zap className="w-12 h-12 text-black fill-black" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-8xl lg:text-[10rem] text-impact text-white tracking-tighter">QUIZ MIND</h1>
          <p className="text-technical text-primary animate-pulse uppercase tracking-[0.8em]">Establishing Link</p>
        </div>

        <div className="w-full space-y-8 mt-10">
          <div className="flex justify-between items-end px-2">
            <span className="text-technical text-white/40 tracking-[0.4em]">Node Connection</span>
            <span className="text-5xl font-impact text-primary italic leading-none">{Math.floor(progress)}%</span>
          </div>
          <div className="h-4 w-full bg-white/5 relative overflow-hidden bento-card border-white/10">
            <div 
              className="h-full bg-primary transition-all duration-300 shadow-[0_0_30px_rgba(163,255,0,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </SceneContainer>
  );
}