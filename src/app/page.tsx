
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Cpu, Terminal } from "lucide-react";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("INITIALIZING_CORE");
  const { isLoaded, data } = useGameData();

  const statuses = [
    "SYNCING_LOCAL_BUFFER",
    "CALIBRATING_NODE_LINK",
    "LOADING_ARENA_ASSETS",
    "VERIFYING_PERMISSIONS",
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
        
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center bg-black overflow-hidden">
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden opacity-5 terminal-scanline" />

      <div className="flex flex-col items-center gap-12 text-center relative z-10 max-w-sm w-full p-8">
        <div className="relative">
          <div className="absolute -inset-12 bg-secondary/10 blur-[60px] rounded-full animate-pulse" />
          <div className="w-20 h-20 modular-border flex items-center justify-center bg-slate-950 relative z-10 border-white/10">
            <Cpu className="w-8 h-8 text-secondary animate-pulse" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl lg:text-6xl font-black tracking-tighter text-white uppercase italic leading-none glow-text-secondary">
            QUIZ <span className="text-secondary">MIND</span>
          </h1>
          <div className="flex items-center justify-center gap-3">
            <Terminal className="w-3 h-3 text-secondary/40" />
            <p className="text-[8px] font-black uppercase tracking-[0.5em] text-white/30 italic">Secure_Uplink_v2.0</p>
          </div>
        </div>

        <div className="w-full space-y-6 pt-8">
          <div className="flex justify-between items-end px-1">
            <span className="text-[7px] font-black text-secondary/60 uppercase tracking-[0.2em] italic">{status}</span>
            <span className="text-xs font-black text-secondary italic">{Math.floor(progress)}%</span>
          </div>
          <div className="h-2 w-full bg-white/5 modular-border border-white/5 overflow-hidden p-[1px]">
            <div 
              className="h-full bg-secondary transition-all duration-300 relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-shimmer" />
            </div>
          </div>
          <div className="flex justify-between px-1">
             <span className="text-[6px] font-bold text-white/10 uppercase italic">STABLE_LINK</span>
             <span className="text-[6px] font-bold text-white/10 uppercase italic">NODE_0XF82A</span>
          </div>
        </div>
      </div>
    </SceneContainer>
  );
}
