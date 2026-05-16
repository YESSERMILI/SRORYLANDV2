"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { useGameData } from "@/hooks/use-game-data";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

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
    }, 30);

    return () => clearInterval(interval);
  }, [isLoaded, data, router]);

  return (
    <SceneContainer className="flex items-center justify-center p-6 min-h-screen">
      <div className="flex flex-col items-center gap-12 text-center animate-in fade-in zoom-in-95 duration-1000 max-w-lg w-full">
        
        {/* LOGO NODE */}
        <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center animate-float shadow-[0_0_50px_rgba(230,255,0,0.3)]">
          <Zap className="w-12 h-12 text-black fill-black" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-7xl md:text-8xl text-impact text-white tracking-tighter">QUIZ<span className="text-primary">MIND</span></h1>
          <p className="text-technical text-primary/60 animate-pulse tracking-[0.8em]">Establishing_Secure_Link</p>
        </div>

        {/* LOADING BAR */}
        <div className="w-full space-y-6 mt-8">
          <div className="flex justify-between items-end px-2">
            <span className="text-technical text-white/20">Protocol_v4.2</span>
            <span className="text-4xl font-black italic text-primary">{Math.floor(progress)}%</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
            <div 
              className="h-full bg-primary transition-all duration-100 shadow-[0_0_20px_rgba(230,255,0,0.5)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </SceneContainer>
  );
}