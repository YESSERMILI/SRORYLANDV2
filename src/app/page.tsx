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
        return prev + 3;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-16 text-center animate-in zoom-in-95 duration-1000">
        
        {/* LOGO NODE */}
        <div className="relative group">
          <div className="absolute -inset-16 bg-primary/20 blur-[80px] rounded-full animate-pulse group-hover:bg-primary/40 transition-all" />
          <div className="w-32 h-32 rounded-[2.5rem] bg-primary flex items-center justify-center relative z-10 animate-float">
            <Cpu className="w-16 h-16 text-white" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-7xl lg:text-9xl text-impact text-white glow-text-primary">
            QUIZ MIND
          </h1>
          <p className="text-[12px] font-black text-secondary uppercase tracking-[0.6em] italic animate-pulse">SYSTEM_INITIALIZING</p>
        </div>

        {/* LOADING TRACKER */}
        <div className="w-80 space-y-6">
          <div className="flex justify-between items-end px-2">
            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">LOADING...</span>
            <span className="text-xl font-black text-white italic">{Math.floor(progress)}%</span>
          </div>
          <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden p-[2px] border border-white/10">
            <div 
              className="h-full bg-secondary transition-all duration-300 rounded-full glow-secondary shadow-[0_0_20px_rgba(163,255,0,0.5)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em]">SYNCING NODAL DATA PACKETS...</p>
        </div>
      </div>
    </SceneContainer>
  );
}