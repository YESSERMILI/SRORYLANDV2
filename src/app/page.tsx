"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Activity, Zap, Shield, Target } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("INITIALIZING_CORE...");
  const { isLoaded, data } = useGameData();

  const statuses = [
    "LINKING_NEURAL_PATH...",
    "EXTRACTING_ENCRYPTION...",
    "FINALIZING_COMMAND...",
    "SYSTEM_READY_0X1"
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
        
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
        <div className="absolute inset-0 bg-black z-[-1]" />
        
        <div className="relative flex flex-col items-center gap-16 z-10">
          <div className="relative flex flex-col items-center">
            <div className="absolute -inset-24 bg-primary/10 blur-[120px] rounded-full" />
            
            <div className="w-20 h-20 bg-primary flex items-center justify-center shadow-[0_0_60px_rgba(16,185,129,0.4)] relative">
              <Activity className="w-10 h-10 text-black" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-white" />
              <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-white" />
            </div>
            
            <h1 className="text-8xl font-black tracking-tighter mt-12 text-white italic">
              IQ <span className="text-primary">CORE</span>
            </h1>
            <p className="text-[9px] font-black uppercase tracking-[0.8em] text-white/20 mt-4">KINETIC_INTELLIGENCE_NETWORK</p>
          </div>

          <div className="w-full max-w-[320px] space-y-8">
            <div className="flex flex-col items-center gap-5">
               <div className="flex justify-between w-full px-1">
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{status}</p>
                  <p className="text-[10px] font-black text-white/40">{Math.floor(progress)}%</p>
               </div>
               <div className="w-full h-1.5 bg-white/5 rounded-none overflow-hidden relative">
                  <div 
                    className="h-full bg-primary transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
               </div>
            </div>

            <div className="flex justify-center gap-10">
               <Shield className={cn("w-4 h-4 transition-all duration-300", progress > 25 ? "text-primary opacity-100" : "text-white/10")} />
               <Zap className={cn("w-4 h-4 transition-all duration-300", progress > 50 ? "text-primary opacity-100" : "text-white/10")} />
               <Target className={cn("w-4 h-4 transition-all duration-300", progress > 75 ? "text-primary opacity-100" : "text-white/10")} />
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 border-t border-white/5 pt-4 w-64 text-center">
           <p className="text-[8px] font-black text-white/10 uppercase tracking-[0.5em]">SYSTEM_VERSION_2.8.5 // SECTOR_G</p>
        </div>
      </div>
    </SceneContainer>
  );
}