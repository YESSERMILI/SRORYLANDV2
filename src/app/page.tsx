
"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, ChevronRight, BookOpen } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  const router = useRouter();
  const [pixels, setPixels] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [maxPath, setMaxPath] = useState(0);

  // Initialize the max scrollable distance
  useEffect(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      // Container has p-2 (8px), handle is w-16 (64px).
      // Max travel = total width - handle width - total padding (16px)
      setMaxPath(rect.width - 64 - 16);
    }
  }, []);

  const handleStart = () => setIsDragging(true);
  
  const handleEnd = () => {
    setIsDragging(false);
    // Lower threshold (40% for faster trigger)
    const threshold = maxPath * 0.4;
    if (pixels > threshold) {
      setPixels(maxPath);
      // Fast navigation
      setTimeout(() => router.push("/library"), 100);
    } else {
      setPixels(0);
    }
  };

  const handleMove = (clientX: number) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const minX = rect.left + 8; // rect left + padding
    const currentX = clientX - minX - 32; // -32 to center the handle on touch
    const clampedX = Math.max(0, Math.min(currentX, maxPath));
    setPixels(clampedX);
  };

  useEffect(() => {
    const onMove = (e: MouseEvent) => handleMove(e.clientX);
    const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);
    const onEnd = () => handleEnd();

    if (isDragging) {
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onEnd);
      window.addEventListener("touchmove", onTouchMove);
      window.addEventListener("touchend", onEnd);
    }
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onEnd);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onEnd);
    };
  }, [isDragging, maxPath]);

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-between p-6 text-center bg-background relative overflow-hidden">
      
      {/* Top Spacer for mobile layout balance */}
      <div className="h-12 w-full" />

      {/* HERO SECTION */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md mx-auto space-y-12">
        
        {/* LOGO ICON - Flat, no animation */}
        <div className="w-24 h-24 bg-primary/5 rounded-[2.5rem] flex items-center justify-center border-2 border-primary/10">
          <Sparkles className="w-12 h-12 text-primary" />
        </div>
        
        {/* BRAND TEXT - Quicksand, centered, one line */}
        <div className="space-y-6 w-full px-2">
          <h1 className="text-4xl sm:text-5xl font-brand tracking-tight leading-none uppercase italic whitespace-nowrap text-foreground">
            STORY<span className="text-primary">LAND</span>
          </h1>
          
          <div className="flex items-center justify-center gap-3 text-secondary font-brand uppercase tracking-[0.2em] text-[10px] italic">
            <span className="w-8 h-0.5 bg-secondary/20 rounded-full" />
            Tunisian Tales & Wonders
            <span className="w-8 h-0.5 bg-secondary/20 rounded-full" />
          </div>

          <p className="text-lg text-foreground/60 font-medium font-body leading-tight px-4">
            Step into a world where every book is a portal to <span className="text-primary font-bold">Tunisian magic</span>.
          </p>
        </div>

        {/* SLIDE TO START ACTION */}
        <div className="w-full pt-8 px-4">
          <div 
            ref={containerRef}
            className="h-20 w-full bg-primary/5 rounded-[2rem] relative flex items-center p-2 border-2 border-primary/10 overflow-hidden"
          >
            {/* Background Text - centered in the track */}
            <div 
              className="absolute inset-0 flex items-center justify-center pointer-events-none select-none transition-opacity duration-200"
              style={{ opacity: Math.max(0, 1 - (pixels / (maxPath / 2))) }}
            >
              <span className="text-primary font-brand uppercase text-xs tracking-[0.2em]">
                Slide to Adventure
              </span>
            </div>

            {/* The Slide Handle */}
            <div 
              onMouseDown={handleStart}
              onTouchStart={handleStart}
              className={cn(
                "h-16 w-16 bg-primary rounded-[1.5rem] flex items-center justify-center cursor-pointer z-10",
                !isDragging && "transition-transform duration-200 ease-out"
              )}
              style={{ transform: `translateX(${pixels}px)` }}
            >
              <ChevronRight className={cn(
                "w-8 h-8 text-white",
                !isDragging && pixels === 0 && "animate-bounce-right"
              )} />
            </div>

            {/* Visual Fill Color behind the handle */}
            <div 
              className={cn(
                "absolute left-0 top-0 bottom-0 bg-primary/10",
                !isDragging && "transition-all duration-200"
              )}
              style={{ width: `calc(${pixels}px + 64px)` }}
            />
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="w-full py-6 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-foreground/30 font-brand uppercase text-[8px] tracking-[0.3em]">
          <BookOpen className="w-3 h-3" />
          EXPLORING SECTOR_TUNISIA
        </div>
        <p className="text-foreground/20 font-brand uppercase text-[7px] tracking-[0.4em]">
          © 2024 STORYLAND PROJECT • BEYOND THE SANDS
        </p>
      </footer>

      <style jsx global>{`
        @keyframes bounce-right {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(6px); }
        }
        .animate-bounce-right {
          animation: bounce-right 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
