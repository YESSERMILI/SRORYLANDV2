"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Zap } from "lucide-react";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Checking system...");
  const { isLoaded, data } = useGameData();

  const statuses = [
    "Preparing your arena...",
    "Loading questions...",
    "Ready to play.",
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
          }, 800);
          return 100;
        }
        
        const statusIndex = Math.floor((prev / 100) * statuses.length);
        if (statuses[statusIndex]) setStatus(statuses[statusIndex]);
        
        return prev + 1.2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-12 text-center">
        <div className="relative">
          <div className="absolute -inset-20 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
          <div className="w-24 h-24 bg-primary rounded-[2.5rem] flex items-center justify-center shadow-2xl glow-indigo relative z-10">
            <Zap className="w-12 h-12 text-white" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-5xl font-black tracking-tighter text-white uppercase italic leading-none drop-shadow-2xl">
            QUIZ <span className="text-primary">MIND</span>
          </h1>
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 italic">High Performance Quiz Engine</p>
        </div>

        <div className="w-64 space-y-6">
          <div className="flex justify-between items-end px-2">
            <span className="text-[10px] font-black text-primary uppercase tracking-widest italic">{status}</span>
            <span className="text-xs font-black text-white/40">{Math.floor(progress)}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden shadow-inner border border-white/5">
            <div 
              className="h-full bg-primary transition-all duration-150 glow-indigo"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </SceneContainer>
  );
}