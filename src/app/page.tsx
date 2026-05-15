"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Sparkles, Stars, Moon, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Aligning Stars...");
  const { isLoaded, data } = useGameData();

  const statuses = [
    "Searching Galaxies...",
    "Igniting Supernova...",
    "Capturing Photons...",
    "Calibrating Aura...",
    "Dreaming Big...",
    "Welcome to the Cosmos"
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
          }, 1000);
          return 100;
        }
        
        const statusIndex = Math.floor((prev / 100) * statuses.length);
        if (statuses[statusIndex]) setStatus(statuses[statusIndex]);
        
        return prev + 1.2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
        
        <div className="relative flex flex-col items-center gap-16 z-10">
          <div className="relative">
            <div className="absolute -inset-10 bg-primary/20 blur-[100px] animate-pulse rounded-full" />
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-[2.5rem] bg-gradient-to-br from-primary to-secondary p-1 rotate-12 animate-float">
                <div className="w-full h-full bg-background rounded-[2.25rem] flex items-center justify-center">
                   <Sparkles className="w-12 h-12 text-primary" />
                </div>
              </div>
              <h1 className="text-7xl font-black tracking-tighter mt-8 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-shimmer">
                IQ
              </h1>
              <span className="text-xs font-bold uppercase tracking-[0.8em] text-white/30 ml-2">Cosmos</span>
            </div>
          </div>

          <div className="w-full max-w-[320px] space-y-8">
            <div className="flex flex-col items-center gap-4">
               <p className="text-[10px] font-bold text-primary/60 uppercase tracking-widest animate-pulse">{status}</p>
               <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden relative">
                  <div 
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-secondary transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
               </div>
            </div>

            <div className="flex justify-center gap-8 opacity-40">
               <Stars className={cn("w-5 h-5 transition-all duration-500", progress > 30 ? "text-primary scale-110" : "text-white/10")} />
               <Moon className={cn("w-5 h-5 transition-all duration-500", progress > 60 ? "text-secondary scale-110" : "text-white/10")} />
               <Zap className={cn("w-5 h-5 transition-all duration-500", progress > 90 ? "text-accent scale-110" : "text-white/10")} />
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 text-center">
           <p className="text-[9px] font-bold text-white/10 uppercase tracking-[0.4em]">Celestial Knowledge Network // 2.0</p>
        </div>
      </div>
    </SceneContainer>
  );
}