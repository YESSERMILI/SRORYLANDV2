
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Cpu, Activity, Shield } from "lucide-react";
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
    <SceneContainer className="flex items-center justify-center bg-black overflow-hidden">
      {/* Scanning Line Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden opacity-10">
        <div className="w-full h-[1px] bg-primary shadow-[0_0_15px_var(--primary)] animate-[scan_3s_linear_infinite]" />
      </div>

      <div className="flex flex-col items-center gap-12 text-center relative z-10">
        <div className="relative">
          <div className="absolute -inset-16 bg-primary/5 blur-[100px] rounded-full animate-pulse" />
          <div className="w-24 h-24 modular-border flex items-center justify-center bg-black relative z-10 border-primary/20">
            <Cpu className="w-10 h-10 text-primary animate-pulse" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl lg:text-7xl font-black tracking-tighter text-white uppercase italic leading-none glow-text-primary">
            QUIZ <span className="text-primary">MIND</span>
          </h1>
          <div className="flex items-center justify-center gap-4">
            <Shield className="w-3 h-3 text-primary/40" />
            <p className="text-[7px] font-black uppercase tracking-[0.6em] text-white/30 italic">High_Performance_Terminal</p>
          </div>
        </div>

        <div className="w-64 space-y-6">
          <div className="flex justify-between items-end px-1">
            <div className="flex flex-col items-start gap-1">
               <span className="text-[6px] font-black text-primary/40 uppercase tracking-[0.2em]">BOOT_LOG</span>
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
