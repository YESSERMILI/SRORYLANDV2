"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Zap } from "lucide-react";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Loading...");
  const { isLoaded, data } = useGameData();

  const statuses = [
    "Preparing platform...",
    "Syncing scores...",
    "Almost ready!",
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
          }, 400);
          return 100;
        }
        
        const statusIndex = Math.floor((prev / 100) * statuses.length);
        if (statuses[statusIndex]) setStatus(statuses[statusIndex]);
        
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center bg-slate-950">
      <div className="flex flex-col items-center gap-10 text-center">
        <div className="relative">
          <div className="absolute -inset-10 bg-primary/10 blur-[80px] rounded-full animate-pulse" />
          <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/30 relative z-10">
            <Zap className="w-7 h-7 text-background" />
          </div>
        </div>
        
        <div className="space-y-1">
          <h1 className="text-3xl font-black tracking-tight text-white uppercase italic leading-none">
            QUIZ <span className="text-primary">ARENA</span>
          </h1>
          <p className="text-[8px] font-bold uppercase tracking-[0.4em] text-white/20">Knowledge Reimagined</p>
        </div>

        <div className="w-56 space-y-3">
          <div className="flex justify-between items-end px-1">
            <span className="text-[9px] font-bold text-primary uppercase tracking-widest leading-none">{status}</span>
            <span className="text-[10px] font-bold text-white/40 leading-none">{Math.floor(progress)}%</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </SceneContainer>
  );
}