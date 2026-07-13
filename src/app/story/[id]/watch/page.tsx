
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ChevronLeft, 
  Play, 
  Pause, 
  Maximize, 
  Settings, 
  Volume2, 
  Info,
  Rewind,
  FastForward,
  Monitor,
  Subtitles,
  Cast
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function StoryWatchPage() {
  const router = useRouter();
  const params = useParams();
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [progress, setProgress] = useState(35);
  
  const id = params.id as string;
  const imageData = PlaceHolderImages.find(img => img.id === "hero-jasmine") || PlaceHolderImages[0];

  // Auto-hide controls after delay if playing
  useEffect(() => {
    if (isPlaying && showControls) {
      const timer = setTimeout(() => setShowControls(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, showControls]);

  return (
    <div className="h-[100dvh] w-full bg-black flex flex-col relative select-none overflow-hidden group">
      
      {/* CINEMATIC VIDEO STAGE */}
      <div 
        className="absolute inset-0 z-0 flex items-center justify-center cursor-pointer"
        onClick={() => setShowControls(!showControls)}
      >
        <div className="relative w-full h-full overflow-hidden">
          <Image 
            src={imageData.imageUrl} 
            alt="Cinematic Scene" 
            fill 
            className={cn(
              "object-cover transition-all duration-1000",
              isPlaying ? "scale-105 brightness-110" : "scale-100 brightness-50 grayscale-[0.2]"
            )}
            data-ai-hint="cinematic scene"
          />
          
          {/* VIGNETTE OVERLAY */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
          
          {/* CINEMATIC SCANLINES & GRAIN */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20" />
          
          {/* FAKE SUBTITLES */}
          {isPlaying && (
            <div className="absolute bottom-32 left-0 right-0 flex justify-center px-8 text-center pointer-events-none animate-in fade-in duration-1000">
              <p className="bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-lg text-white text-sm md:text-base font-brand italic tracking-tight border border-white/10">
                "The secret of the silver jasmine... is finally revealed."
              </p>
            </div>
          )}
        </div>
      </div>

      {/* INTERACTIVE HUD OVERLAY */}
      <div 
        className={cn(
          "absolute inset-0 z-10 flex flex-col transition-all duration-500",
          showControls ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none"
        )}
      >
        {/* TOP BAR */}
        <header className="p-6 md:p-8 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between">
          <button 
            onClick={(e) => { e.stopPropagation(); router.back(); }}
            className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white active:scale-90 transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div className="text-center">
            <span className="text-[10px] font-brand font-bold text-primary uppercase tracking-[0.4em] italic mb-1 block">Royal Cinema</span>
            <h1 className="text-sm font-brand italic text-white tracking-tight">The Jasmine Queen</h1>
          </div>

          <div className="flex gap-2">
            <button className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white active:scale-90 transition-all">
              <Cast className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* CENTER CONTROLS */}
        <main className="flex-1 flex items-center justify-center gap-10 md:gap-16">
          <button className="w-14 h-14 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center text-white/60 hover:text-white transition-all active:scale-90 border border-white/10">
            <Rewind className="w-7 h-7 fill-current" />
          </button>
          
          <button 
            onClick={(e) => { e.stopPropagation(); setIsPlaying(!isPlaying); }}
            className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center shadow-[0_0_50px_rgba(var(--primary),0.5)] active:scale-95 transition-all hover:scale-105"
          >
            {isPlaying ? (
              <Pause className="w-12 h-12 fill-current" />
            ) : (
              <Play className="w-12 h-12 fill-current ml-2" />
            )}
          </button>

          <button className="w-14 h-14 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center text-white/60 hover:text-white transition-all active:scale-90 border border-white/10">
            <FastForward className="w-7 h-7 fill-current" />
          </button>
        </main>

        {/* BOTTOM DASHBOARD */}
        <footer className="p-6 md:p-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent space-y-6">
          {/* SEEK BAR */}
          <div className="w-full space-y-3 group/seek">
            <div className="relative h-1.5 w-full bg-white/10 rounded-full overflow-hidden cursor-pointer">
              <div 
                className="absolute left-0 top-0 h-full bg-primary shadow-[0_0_20px_rgba(var(--primary),0.8)] transition-all" 
                style={{ width: `${progress}%` }}
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover/seek:opacity-100 transition-opacity"
                style={{ left: `calc(${progress}% - 8px)` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-brand font-bold text-white/40 uppercase tracking-widest italic">
              <span>05:14</span>
              <span>15:00</span>
            </div>
          </div>

          {/* ACTION STRIP */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button className="text-white/60 hover:text-white transition-colors">
                <Volume2 className="w-6 h-6" />
              </button>
              <button className="text-white/60 hover:text-white transition-colors hidden md:block">
                <Subtitles className="w-5 h-5" />
              </button>
              <button className="text-white/60 hover:text-white transition-colors">
                <Settings className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex items-center gap-6">
              <button className="text-white/60 hover:text-white transition-colors">
                <Info className="w-6 h-6" />
              </button>
              <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all">
                <Maximize className="w-5 h-5" />
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
