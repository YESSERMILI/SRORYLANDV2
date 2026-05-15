"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Brain, Sparkles, Zap, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Initializing Nexus...");
  const { isLoaded, data } = useGameData();

  const statuses = [
    "Synchronizing Data...",
    "Aligning Intelligence...",
    "Preparing Experience...",
    "Welcome to IQ Nexus"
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
        
        return prev + 1.5;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        
        <div className="relative flex flex-col items-center gap-16 z-10">
          <div className="relative flex flex-col items-center">
            <div className="absolute -inset-16 bg-primary/10 blur-[100px] animate-pulse rounded-full" />
            
            <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center shadow-[0_0_50px_rgba(37,99,235,0.4)] animate-float">
              <Brain className="w-12 h-12 text-white" />
            </div>
            
            <h1 className="text-7xl font-black tracking-tighter mt-8 text-white">
              IQ <span className="text-primary">NEXUS</span>
            </h1>
            <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/40 mt-2">Professional Knowledge Network</p>
          </div>

          <div className="w-full max-w-[280px] space-y-6">
            <div className="flex flex-col items-center gap-4">
               <p className="text-[10px] font-black text-primary/80 uppercase tracking-widest">{status}</p>
               <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
               </div>
            </div>

            <div className="flex justify-center gap-8 opacity-20">
               <Shield className={cn("w-4 h-4 transition-all duration-500", progress > 30 && "text-primary opacity-100")} />
               <Zap className={cn("w-4 h-4 transition-all duration-500", progress > 60 && "text-primary opacity-100")} />
               <Sparkles className={cn("w-4 h-4 transition-all duration-500", progress > 90 && "text-primary opacity-100")} />
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 text-center">
           <p className="text-[9px] font-bold text-white/10 uppercase tracking-[0.4em]">Proprietary Intelligence System // 2.0</p>
        </div>
      </div>
    </SceneContainer>
  );
}