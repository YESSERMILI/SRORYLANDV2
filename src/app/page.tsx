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
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-12 text-center animate-in zoom-in-95 duration-1000">
        
        {/* Centered Hero Logo */}
        <div className="relative group">
          <div className="absolute -inset-10 bg-primary/20 blur-[60px] rounded-full animate-pulse group-hover:bg-primary/40 transition-all" />
          <div className="w-24 h-24 rounded-[2.5rem] bg-primary flex items-center justify-center relative z-10 animate-float">
            <Cpu className="w-10 h-10 text-white" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-6xl lg:text-8xl text-impact text-white glow-text-primary">
            QUIZ MIND
          </h1>
          <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.5em] italic">SYSTEM INITIALIZING</p>
        </div>

        <div className="w-64 space-y-4">
          <div className="flex justify-between items-end px-1">
            <span className="text-[10px] font-black text-secondary uppercase tracking-widest italic">LOADING...</span>
            <span className="text-sm font-black text-white italic">{Math.floor(progress)}%</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-[1px]">
            <div 
              className="h-full bg-secondary transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </SceneContainer>
  );
}