"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Cpu, Activity, Shield, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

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
    "ESTABLISHING_STABLE_LINK",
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
        
        return prev + 1.5;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center bg-black overflow-hidden">
      {/* Scanning Line Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden opacity-10 terminal-scanline" />

      <div className="flex flex-col items-center gap-16 text-center relative z-10">
        <div className="relative">
          <div className="absolute -inset-24 bg-primary/10 blur-[120px] rounded-full animate-pulse" />
          <div className="w-28 h-28 modular-border flex items-center justify-center bg-slate-900 relative z-10 border-white/20">
            <Cpu className="w-12 h-12 text-secondary animate-pulse" />
          </div>
        </div>
        
        <div className="space-y-6">
          <h1 className="text-5xl lg:text-8xl font-black tracking-tighter text-white uppercase italic leading-none glow-text-secondary">
            QUIZ <span className="text-secondary">MIND</span>
          </h1>
          <div className="flex items-center justify-center gap-4">
            <Terminal className="w-3.5 h-3.5 text-secondary/60" />
            <p className="text-[9px] font-black uppercase tracking-[0.8em] text-white/40 italic">Secure_Terminal_v2.0</p>
          </div>
        </div>

        <div className="w-72 space-y-8">
          <div className="flex justify-between items-end px-1">
            <div className="flex flex-col items-start gap-1">
               <span className="text-[7px] font-black text-secondary/40 uppercase tracking-[0.2em]">BOOT_LOG</span>
               <span className="text-xs font-black text-white uppercase tracking-widest italic">{status}</span>
            </div>
            <span className="text-xs font-black text-secondary italic">{Math.floor(progress)}%</span>
          </div>
          <div className="h-3 w-full bg-white/5 modular-border border-white/10 overflow-hidden p-0.5">
            <div 
              className="h-full bg-secondary transition-all duration-150 relative shadow-[0_0_15px_rgba(6,182,212,0.5)]"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white/30 animate-shimmer" />
            </div>
          </div>
          <div className="flex justify-between px-1">
             <span className="text-[6px] font-bold text-white/20 uppercase">SECURE_UPLINK::STABLE</span>
             <span className="text-[6px] font-bold text-white/20 uppercase">NODE_ID::0XF82A</span>
          </div>
        </div>
      </div>
    </SceneContainer>
  );
}