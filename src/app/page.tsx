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
        return prev + 2.5;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-16 text-center animate-in zoom-in-95 duration-1000 max-w-xl w-full px-8">
        
        {/* LOGO NODE */}
        <div className="relative group">
          <div className="absolute -inset-24 bg-primary/20 blur-[100px] rounded-full animate-pulse" />
          <div className="w-32 h-32 rounded-[2.5rem] bg-primary flex items-center justify-center relative z-10 animate-float shadow-[0_0_50px_rgba(107,33,255,0.5)]">
            <Cpu className="w-16 h-16 text-white" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-6xl lg:text-8xl text-impact text-white glow-text-primary">
            QUIZ MIND
          </h1>
          <p className="text-[11px] font-black text-secondary uppercase tracking-[0.6em] italic animate-pulse">SYSTEM_LOADING</p>
        </div>

        {/* LOADING TRACKER */}
        <div className="w-full space-y-8 mt-4">
          <div className="flex justify-between items-end px-2">
            <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.4em]">SYNCING...</span>
            <span className="text-2xl font-black text-white italic">{Math.floor(progress)}%</span>
          </div>
          <div className="h-5 w-full bg-white/5 rounded-full overflow-hidden p-[3px] border border-white/10 shadow-inner">
            <div 
              className="h-full bg-secondary transition-all duration-300 rounded-full shadow-[0_0_25px_rgba(163,255,0,0.6)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.4em] italic">PLEASE WAIT A MOMENT</p>
        </div>
      </div>
    </SceneContainer>
  );
}
