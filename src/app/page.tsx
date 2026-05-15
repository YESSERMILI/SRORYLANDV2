"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Zap } from "lucide-react";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Initializing...");
  const { isLoaded, data } = useGameData();

  const statuses = [
    "Preparing platform...",
    "Syncing scores...",
    "Ready!",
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
        
        return prev + 3;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center">
      <div className="flex flex-col items-center gap-10 text-center">
        <div className="relative">
          <div className="absolute -inset-10 bg-primary/10 blur-[80px] rounded-full animate-pulse" />
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-2xl relative z-10">
            <Zap className="w-8 h-8 text-white fill-white" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">
            IQ <span className="text-primary">ARENA</span>
          </h1>
          <p className="text-[8px] font-bold uppercase tracking-[0.4em] text-white/20">Knowledge Unleashed</p>
        </div>

        <div className="w-56 space-y-3">
          <div className="flex justify-between items-end px-1">
            <span className="text-[9px] font-bold text-primary uppercase tracking-widest">{status}</span>
            <span className="text-[10px] font-bold text-white/40">{Math.floor(progress)}%</span>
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