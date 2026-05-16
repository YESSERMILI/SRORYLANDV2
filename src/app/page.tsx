
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Cpu, Zap, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("INIT_SEQUENCE");
  const { isLoaded, data } = useGameData();

  const statuses = [
    "LOCAL_BUFFER_SYNC",
    "NODE_CALIBRATION",
    "ARENA_CORE_LOAD",
    "PERMISSIONS_CHECK",
    "SYSTEM_READY",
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
        
        return prev + 0.8;
      });
    }, 15);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center bg-black overflow-hidden">
      {/* Technical Scanning Line */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden opacity-10">
        <div className="w-full h-[2px] bg-primary shadow-[0_0_15px_var(--primary)] animate-[scan_4s_linear_infinite]" />
      </div>

      <div className="flex flex-col items-center gap-12 text-center relative z-10">
        <div className="relative group">
          <div className="absolute -inset-10 bg-primary/10 blur-[80px] rounded-full animate-pulse" />
          <div className="w-24 h-24 modular-border flex items-center justify-center bg-black relative z-10">
            <Cpu className="w-10 h-10 text-primary animate-pulse" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl lg:text-6xl font-black tracking-tighter text-white uppercase italic leading-none glow-text-primary">
            QUIZ <span className="text-primary">MIND</span>
          </h1>
          <div className="flex items-center justify-center gap-3">
            <Activity className="w-3 h-3 text-white/20" />
            <p className="text-[7px] font-black uppercase tracking-[0.6em] text-white/30 italic">High_Performance_Core</p>
          </div>
        </div>

        <div className="w-72 space-y-6">
          <div className="flex justify-between items-end px-1">
            <div className="flex flex-col items-start gap-1">
               <span className="text-[6px] font-black text-primary/40 uppercase tracking-[0.2em]">Process_Log</span>
               <span className="text-[9px] font-black text-primary uppercase tracking-widest italic">{status}</span>
            </div>
            <span className="text-[10px] font-black text-white/40 italic">{Math.floor(progress)}%</span>
          </div>
          <div className="h-2 w-full bg-white/5 modular-border border-white/5 overflow-hidden p-0.5">
            <div 
              className="h-full bg-primary transition-all duration-150 relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-shimmer" />
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes scan {
          0% { transform: translateY(-100vh); }
          100% { transform: translateY(100vh); }
        }
      `}</style>
    </SceneContainer>
  );
}
