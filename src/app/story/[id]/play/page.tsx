
"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ChevronLeft, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Repeat, 
  Shuffle,
  Music,
  Heart,
  Share2
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function StoryPlayPage() {
  const router = useRouter();
  const params = useParams();
  const [isPlaying, setIsPlaying] = useState(false);
  
  const id = params.id as string;
  const imageData = PlaceHolderImages.find(img => img.id === "hero-jasmine");

  return (
    <div className="h-[100dvh] w-full bg-background flex flex-col relative select-none overflow-hidden">
      
      {/* BLURRED BACKGROUND AMBIANCE */}
      <div className="absolute inset-0 z-0">
        {imageData && (
          <Image 
            src={imageData.imageUrl} 
            alt="bg" 
            fill 
            className="object-cover opacity-10 blur-[100px] scale-150"
          />
        )}
      </div>

      {/* HEADER */}
      <header className="relative z-10 p-6 flex items-center justify-between shrink-0">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 rounded-xl bg-white/80 backdrop-blur-xl border border-primary/10 flex items-center justify-center text-primary active:scale-90 transition-all shadow-sm"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="text-center">
          <span className="text-[8px] font-brand font-bold text-primary uppercase tracking-[0.3em] italic">Audio Stream</span>
          <h1 className="text-xs font-brand italic text-foreground tracking-tight">The Jasmine Queen</h1>
        </div>
        <button className="w-10 h-10 rounded-xl bg-white/80 backdrop-blur-xl border border-primary/10 flex items-center justify-center text-primary active:scale-90 transition-all">
          <Share2 className="w-4 h-4" />
        </button>
      </header>

      {/* MAIN PLAYER STAGE */}
      <main className="flex-1 relative z-10 flex flex-col items-center justify-evenly px-8 overflow-hidden">
        
        {/* MAGICAL SPINNING COVER */}
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
          <div className={cn(
            "w-full h-full rounded-full border-[6px] border-primary/5 p-3 bg-white/10 backdrop-blur-md shadow-2xl relative transition-all duration-[5000ms] ease-linear",
            isPlaying ? "rotate-[360deg] scale-105" : "rotate-0 scale-100"
          )} style={{ animationIterationCount: 'infinite' }}>
            <div className="w-full h-full rounded-full overflow-hidden relative border-4 border-white">
              {imageData && (
                <Image 
                  src={imageData.imageUrl} 
                  alt="cover" 
                  fill 
                  className="object-cover"
                />
              )}
            </div>
            {/* CENTRAL SPINDLE */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-2 border-primary shadow-inner" />
          </div>
          
          {/* FLOATING PARTICLES */}
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary/20 rounded-full blur-xl animate-pulse" />
          <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-primary/20 rounded-full blur-xl animate-pulse" />
        </div>

        {/* SONG INFO */}
        <div className="text-center space-y-1">
          <h2 className="text-3xl md:text-4xl font-brand italic text-foreground tracking-tighter">Chapter One</h2>
          <p className="text-[10px] md:text-xs font-brand font-bold text-primary uppercase tracking-widest italic opacity-40">The Vanishing Crown</p>
        </div>

        {/* PROGRESS CONTROLS */}
        <div className="w-full max-w-sm space-y-3">
          <div className="relative h-1 w-full bg-primary/5 rounded-full overflow-hidden">
            <div className="absolute left-0 top-0 h-full bg-primary w-1/3 shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
          </div>
          <div className="flex justify-between text-[8px] font-brand font-bold text-foreground/30 uppercase tracking-widest italic">
            <span>04:12</span>
            <span>12:00</span>
          </div>
        </div>

        {/* PLAYBACK HUB */}
        <div className="flex items-center gap-8 md:gap-12">
          <button className="text-foreground/20 hover:text-primary transition-colors">
            <Shuffle className="w-4 h-4" />
          </button>
          <button className="text-foreground/40 hover:text-primary transition-all active:scale-90">
            <SkipBack className="w-7 h-7 fill-current" />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-20 h-20 md:w-24 md:h-24 rounded-[2.2rem] bg-primary text-white flex items-center justify-center shadow-2xl shadow-primary/30 active:scale-95 transition-all group"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 md:w-10 md:h-10 fill-current" />
            ) : (
              <Play className="w-8 h-8 md:w-10 md:h-10 fill-current ml-1" />
            )}
          </button>
          <button className="text-foreground/40 hover:text-primary transition-all active:scale-90">
            <SkipForward className="w-7 h-7 fill-current" />
          </button>
          <button className="text-foreground/20 hover:text-primary transition-colors">
            <Repeat className="w-4 h-4" />
          </button>
        </div>
      </main>

      {/* FOOTER ACTIONS */}
      <footer className="relative z-10 px-10 pb-10 flex items-center justify-center gap-12 shrink-0">
         <button className="flex flex-col items-center gap-2 group">
           <Heart className="w-5 h-5 text-foreground/10 group-hover:text-primary transition-colors" />
           <span className="text-[7px] font-brand font-bold text-foreground/20 uppercase tracking-widest italic">Save to Vault</span>
         </button>
         <button className="flex flex-col items-center gap-2 group">
           <Music className="w-5 h-5 text-foreground/10 group-hover:text-primary transition-colors" />
           <span className="text-[7px] font-brand font-bold text-foreground/20 uppercase tracking-widest italic">Soundtrack</span>
         </button>
         <button className="flex flex-col items-center gap-2 group">
           <Volume2 className="w-5 h-5 text-foreground/10 group-hover:text-primary transition-colors" />
           <span className="text-[7px] font-brand font-bold text-foreground/20 uppercase tracking-widest italic">Volume</span>
         </button>
      </footer>
    </div>
  );
}
