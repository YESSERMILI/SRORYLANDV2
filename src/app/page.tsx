
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const { isLoaded, data } = useGameData();

  useEffect(() => {
    if (!isLoaded) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Small delay before redirect
          setTimeout(() => {
            if (data.isNewUser) {
              router.push("/onboarding");
            } else {
              router.push("/home");
            }
          }, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="relative mb-12 group">
          {/* Logo with Glitch Effect */}
          <div className="text-8xl font-black font-headline tracking-tighter text-white animate-glitch relative z-10">
            IQ
          </div>
          <div className="text-8xl font-black font-headline tracking-tighter text-secondary absolute inset-0 opacity-50 blur-[2px] -translate-x-1 -translate-y-1">
            IQ
          </div>
          <div className="text-8xl font-black font-headline tracking-tighter text-primary absolute inset-0 opacity-50 blur-[2px] translate-x-1 translate-y-1">
            IQ
          </div>
          
          <div className="text-xl font-bold font-headline tracking-[0.4em] text-center mt-4 text-primary animate-pulse uppercase">
            Arena
          </div>
        </div>

        {/* Loader Component */}
        <div className="w-full max-w-[240px] mt-12">
          <div className="relative h-2 w-full bg-white/10 rounded-full overflow-hidden border border-white/5">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary via-secondary to-primary transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between mt-3 px-1">
            <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-primary/70">Connecting...</span>
            <span className="text-[10px] font-headline font-bold text-white/50">{progress}%</span>
          </div>
        </div>
      </div>

      <div className="p-8 pb-12 text-center">
        <p className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">Powered by Advanced AI Intelligence</p>
      </div>
    </SceneContainer>
  );
}
