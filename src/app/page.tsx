"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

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
    <SceneContainer className="flex items-center justify-center p-6 min-h-screen">
      <div className="flex flex-col items-center justify-center gap-12 text-center animate-in fade-in zoom-in-95 duration-1000 max-w-lg w-full relative z-50">
        
        {/* LOGO NODE */}
        <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2.5rem] bg-primary flex items-center justify-center animate-float animate-pulse-glow">
          <Zap className="w-12 h-12 md:w-16 md:h-16 text-black fill-black" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl text-impact text-white tracking-tighter">NEURAL<span className="text-primary">ARENA</span></h1>
          <p className="text-technical text-primary/60 animate-pulse tracking-[0.6em]">ESTABLISHING_SECURE_LINK</p>
        </div>

        {/* LOADING BAR */}
        <div className="w-full space-y-6 mt-8 px-4">
          <div className="flex justify-between items-end px-2">
            <span className="text-technical text-white/20">PROTOCOL_V4.2</span>
            <span className="text-4xl md:text-5xl font-black italic text-primary">{Math.floor(progress)}%</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 p-[1px]">
            <div 
              className="h-full bg-primary transition-all duration-100 shadow-[0_0_30px_rgba(230,255,0,0.6)] rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </SceneContainer>
  );
}
