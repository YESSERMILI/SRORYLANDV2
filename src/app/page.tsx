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
    }, 50);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-12 text-center animate-in zoom-in duration-1000 max-w-sm w-full px-8">
        
        {/* LOGO NODE */}
        <div className="w-20 h-20 bento-card bg-primary/10 border-primary/40 flex items-center justify-center animate-float glow-primary">
          <Cpu className="w-10 h-10 text-primary" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-5xl text-impact text-white">QUIZ MIND</h1>
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.6em] italic animate-pulse">SYSTEM_BOOT</p>
        </div>

        {/* LOADING TRACKER */}
        <div className="w-full space-y-6">
          <div className="flex justify-between items-end px-1">
            <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em]">SYNCING...</span>
            <span className="text-2xl font-black text-white italic">{Math.floor(progress)}%</span>
          </div>
          <div className="h-1 w-full bg-white/5 relative overflow-hidden">
            <div 
              className="h-full bg-secondary transition-all duration-300 glow-secondary"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[9px] font-black text-white/10 uppercase tracking-[0.4em] italic">PLEASE WAIT</p>
        </div>
      </div>
    </SceneContainer>
  );
}