"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Zap } from "lucide-react";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Initializing System...");
  const { isLoaded, data } = useGameData();

  const statuses = [
    "Preparing your dashboard...",
    "Syncing achievements...",
    "System ready.",
  ];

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
          }, 500);
          return 100;
        }
        
        const statusIndex = Math.floor((prev / 100) * statuses.length);
        if (statuses[statusIndex]) setStatus(statuses[statusIndex]);
        
        return prev + 1.5;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-12 text-center">
        <div className="relative">
          <div className="absolute -inset-16 bg-primary/10 blur-[100px] rounded-full animate-pulse" />
          <div className="w-20 h-20 bg-primary rounded-[2rem] flex items-center justify-center shadow-2xl glow-md relative z-10">
            <Zap className="w-10 h-10 text-black" />
          </div>
        </div>
        
        <div className="space-y-3">
          <h1 className="text-4xl font-black tracking-tighter text-white uppercase italic leading-none drop-shadow-2xl">
            QUIZ <span className="text-primary">ARENA</span>
          </h1>
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 italic">Modern Knowledge Platform</p>
        </div>

        <div className="w-64 space-y-4">
          <div className="flex justify-between items-end px-1">
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] italic leading-none">{status}</span>
            <span className="text-xs font-black text-white/40 leading-none">{Math.floor(progress)}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden shadow-inner border border-white/5">
            <div 
              className="h-full bg-primary transition-all duration-100 shadow-[0_0_15px_rgba(16,185,129,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </SceneContainer>
  );
}