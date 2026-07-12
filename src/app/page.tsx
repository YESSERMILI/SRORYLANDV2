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

  useEffect(() => {
    const updateMaxPath = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        // Handle width is 64px, padding total is 16px (8px each side)
        setMaxPath(rect.width - 64 - 16);
      }
    };

    updateMaxPath();
    window.addEventListener('resize', updateMaxPath);
    return () => window.removeEventListener('resize', updateMaxPath);
  }, []);

  const handleStart = () => setIsDragging(true);
  
  const handleEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    
    // Snappy trigger: If slid past 60%, navigate immediately
    if (pixels > maxPath * 0.6) {
      setPixels(maxPath);
      router.push("/login");
    } else {
      setPixels(0);
    }
  };

  const handleMove = (clientX: number) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const minX = rect.left + 8;
    const currentX = clientX - minX - 32; // Center handle on pointer
    const clampedX = Math.max(0, Math.min(currentX, maxPath));
    setPixels(clampedX);
  };

  useEffect(() => {
    const onMove = (e: MouseEvent) => handleMove(e.clientX);
    const onTouchMove = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
      handleMove(e.touches[0].clientX);
    };
    const onEnd = () => handleEnd();

    if (isDragging) {
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onEnd);
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("touchend", onEnd);
    }
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onEnd);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onEnd);
    };
  }, [isDragging, maxPath, pixels]);

  return (
    <div className="h-[100dvh] w-full flex flex-col items-center justify-between p-8 text-center bg-background overflow-hidden select-none">
      
      <div className="h-4" />

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-sm mx-auto space-y-16">
        
        <div className="w-24 h-24 bg-primary/5 rounded-[2.5rem] flex items-center justify-center border-2 border-primary/10">
          <Sparkles className="w-12 h-12 text-primary" />
        </div>
        
        <div className="space-y-6 w-full">
          <h1 className="text-5xl md:text-6xl font-brand tracking-tighter leading-none uppercase italic whitespace-nowrap text-foreground">
            STORYLAND
          </h1>
          
          <div className="flex items-center justify-center gap-3 text-secondary font-brand uppercase tracking-[0.2em] text-[10px] italic">
            <span className="w-8 h-0.5 bg-secondary/20 rounded-full" />
            Library of Wonders
            <span className="w-8 h-0.5 bg-secondary/20 rounded-full" />
          </div>

          <p className="text-lg text-foreground/60 font-medium font-body leading-tight px-4">
            Magic stories for <span className="text-primary font-bold italic underline decoration-primary/20">curious kids</span>.
          </p>
        </div>

        <div className="w-full pt-4">
          <div 
            ref={containerRef}
            className="h-20 w-full bg-primary/5 rounded-[2rem] relative flex items-center p-2 border-2 border-primary/10 overflow-hidden"
          >
            <div 
              className="absolute inset-0 flex items-center justify-center pointer-events-none select-none transition-opacity duration-200"
              style={{ opacity: Math.max(0, 1 - (pixels / (maxPath / 0.5))) }}
            >
              <span className="text-primary font-brand uppercase text-xs tracking-[0.2em] italic">
                Begin Adventure
              </span>
            </div>

            <div 
              onMouseDown={handleStart}
              onTouchStart={handleStart}
              className={cn(
                "h-16 w-16 bg-primary rounded-[1.5rem] flex items-center justify-center cursor-pointer z-10 touch-none shadow-none",
                !isDragging && "transition-transform duration-200 ease-out"
              )}
              style={{ transform: `translateX(${pixels}px)` }}
            >
              <ChevronRight className={cn(
                "w-8 h-8 text-white",
                !isDragging && pixels === 0 && "animate-bounce-right"
              )} />
            </div>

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

      <footer className="w-full flex flex-col items-center gap-3 mb-6">
        <div className="flex items-center gap-2 text-foreground/20 font-brand uppercase text-[8px] tracking-[0.4em] italic">
          <BookOpen className="w-3 h-3" />
          A World of Stories
        </div>
        <p className="text-foreground/10 font-brand uppercase text-[7px] tracking-[0.5em]">
          © 2024 StoryLand Project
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
