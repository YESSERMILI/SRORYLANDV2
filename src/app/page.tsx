"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Zap, Cpu } from "lucide-react";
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
          }, 1000);
          return 100;
        }
        return prev + 1.2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center">
      <div className="relative w-full max-w-lg px-6 flex flex-col items-center justify-center min-h-[100dvh] animate-in fade-in zoom-in-95 duration-1000">
        
        {/* LOGO NODE */}
        <div className="relative mb-12">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2.5rem] bg-primary flex items-center justify-center animate-float shadow-[0_0_60px_rgba(230,255,0,0.3)] relative z-10">
            <Zap className="w-12 h-12 md:w-16 md:h-16 text-black fill-black" />
          </div>
          <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse -z-10" />
        </div>
        
        <div className="space-y-4 text-center">
          <h1 className="text-6xl md:text-8xl text-impact text-white tracking-tighter leading-none">
            NEURAL<span className="text-primary">ARENA</span>
          </h1>
          <div className="flex items-center justify-center gap-3">
            <Cpu className="w-4 h-4 text-primary animate-spin duration-[3000ms]" />
            <p className="text-technical text-primary/60 tracking-[0.5em] animate-pulse">ESTABLISHING_LINK</p>
          </div>
        </div>

        {/* LOADING PROGRESS */}
        <div className="w-full mt-16 space-y-6">
          <div className="flex justify-between items-end px-1">
            <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">Protocol_v4.2.0</span>
            <span className="text-4xl font-black italic text-primary">{Math.floor(progress)}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
            <div 
              className="h-full bg-primary transition-all duration-150 shadow-[0_0_20px_rgba(230,255,0,0.8)] rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* FOOTER DECOR */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center w-full">
           <p className="text-[9px] font-mono text-white/10 uppercase tracking-[0.8em]">SECURE_CONNECTION_CONFIRMED</p>
        </div>
      </div>
    </SceneContainer>
  );
}
