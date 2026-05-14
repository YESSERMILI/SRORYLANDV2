
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Terminal, Cpu, ShieldCheck, Globe, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [bootStatus, setBootStatus] = useState("INITIALIZING_CORE");
  const { isLoaded, data } = useGameData();

  const statuses = [
    "ENCRYPTING_CHANNEL",
    "SYNCING_NEURAL_LINK",
    "ESTABLISHING_GRID_PROTOCOLS",
    "VALIDATING_OPERATOR_STATUS",
    "DECRYPTING_VAULT_ACCESS",
    "READY_FOR_DEPLOYMENT"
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
        
        // Update boot status text based on progress
        const statusIndex = Math.floor((prev / 100) * statuses.length);
        if (statuses[statusIndex]) setBootStatus(statuses[statusIndex]);
        
        return prev + 1.5;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
        
        {/* Background Decorative Tech Elements */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <div className="w-[800px] h-[800px] border border-primary/20 rounded-full animate-spin [animation-duration:60s]" />
          <div className="absolute w-[600px] h-[600px] border border-secondary/10 rounded-full animate-reverse-spin [animation-duration:40s]" />
        </div>

        {/* Center Identity HUD */}
        <div className="relative flex flex-col items-center gap-12 z-10">
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/10 blur-2xl rounded-full animate-pulse" />
            <div className="text-6xl font-black font-headline tracking-tighter text-white animate-glitch relative z-10">
              IQ
            </div>
            <div className="text-[10px] font-technical tracking-[0.6em] text-center mt-2 text-primary/60 italic uppercase">
              Arena
            </div>
          </div>

          {/* Technical Readout HUD */}
          <div className="w-full max-w-[280px] space-y-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3 h-3 text-primary animate-pulse" />
                  <span className="text-[7px] font-technical text-primary/40 uppercase tracking-widest">{bootStatus}</span>
                </div>
                <span className="text-[7px] font-technical text-white/20 italic">{Math.floor(progress)}%</span>
              </div>
              
              {/* Segmented Progress Bar */}
              <div className="flex gap-1 h-1.5 w-full">
                {[...Array(12)].map((_, i) => {
                  const threshold = (i / 12) * 100;
                  const isActive = progress > threshold;
                  return (
                    <div 
                      key={i}
                      className={cn(
                        "h-full flex-1 transition-all duration-300 rounded-[1px]",
                        isActive 
                          ? "bg-primary shadow-[0_0_10px_rgba(167,139,250,0.5)]" 
                          : "bg-white/5"
                      )}
                    />
                  );
                })}
              </div>
            </div>

            {/* Sub-System Icons Status */}
            <div className="grid grid-cols-4 gap-4 px-2">
              {[
                { icon: Globe, label: 'NET', active: progress > 20 },
                { icon: Cpu, label: 'CORE', active: progress > 45 },
                { icon: ShieldCheck, label: 'SEC', active: progress > 70 },
                { icon: Zap, label: 'LINK', active: progress > 90 }
              ].map((sub, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5 opacity-60">
                   <div className={cn(
                     "w-8 h-8 rounded border flex items-center justify-center transition-all duration-500",
                     sub.active ? "border-primary/40 bg-primary/5 text-primary" : "border-white/5 text-white/10"
                   )}>
                      <sub.icon className={cn("w-3.5 h-3.5", sub.active && "animate-pulse")} />
                   </div>
                   <span className={cn(
                     "text-[6px] font-technical uppercase tracking-widest",
                     sub.active ? "text-primary/60" : "text-white/10"
                   )}>{sub.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Global Footer Credits */}
        <div className="absolute bottom-12 w-full text-center px-8">
           <div className="flex flex-col items-center gap-3">
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
              <div className="space-y-1">
                <p className="text-[8px] font-black tracking-[0.5em] text-white/20 uppercase italic">Operator_Link_Authorized</p>
                <p className="text-[7px] font-technical text-primary/30 uppercase tracking-[0.3em]">Powered by Advanced Neural Intelligence</p>
              </div>
           </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes reverse-spin {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-reverse-spin {
          animation: reverse-spin 1s linear infinite;
        }
      `}</style>
    </SceneContainer>
  );
}
