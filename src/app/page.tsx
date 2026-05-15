"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Zap } from "lucide-react";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Loading platform...");
  const { isLoaded, data } = useGameData();

  const statuses = [
    "Preparing quiz...",
    "Syncing scores...",
    "Ready to start!",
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
        
        return prev + 2.5;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center dark">
      <div className="flex flex-col items-center gap-12 text-center">
        <div className="relative">
          <div className="absolute -inset-16 bg-primary/10 blur-[100px] rounded-full animate-pulse" />
          <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center shadow-[0_0_50px_rgba(251,191,36,0.3)] relative z-10">
            <Zap className="w-10 h-10 text-black" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-5xl font-bold tracking-tight text-white uppercase italic">
            IQ <span className="text-primary">Master</span>
          </h1>
          <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/20">The Ultimate Knowledge Arena</p>
        </div>

        <div className="w-64 space-y-4">
          <div className="flex justify-between items-end px-1">
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{status}</span>
            <span className="text-xs font-bold text-white/40">{Math.floor(progress)}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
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