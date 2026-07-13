
"use client";

import { useState } from "react";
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
  Monitor
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function StoryWatchPage() {
  const router = useRouter();
  const params = useParams();
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
  
  const id = params.id as string;
  const imageData = PlaceHolderImages.find(img => img.id === "hero-jasmine");

  return (
    <div className="h-[100dvh] w-full bg-black flex flex-col relative select-none overflow-hidden group">
      
      {/* VIDEO STAGE */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        {imageData && (
          <Image 
            src={imageData.imageUrl} 
            alt="video-frame" 
            fill 
            className={cn(
              "object-cover transition-opacity duration-1000",
              isPlaying ? "opacity-100" : "opacity-40"
            )}
          />
        )}
        {/* CINEMATIC SCANLINES */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none" />
      </div>

      {/* OVERLAY CONTROLS */}
      <div 
        className={cn(
          "absolute inset-0 z-10 flex flex-col transition-opacity duration-500 bg-gradient-to-t from-black via-transparent to-black/60",
          showControls ? "opacity-100" : "opacity-0"
        )}
        onClick={() => setShowControls(!showControls)}
      >
        
        {/* WATCH HEADER */}
        <header className="p-8 flex items-center justify-between">
          <button 
            onClick={(e) => { e.stopPropagation(); router.back(); }}
            className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="text-center">
            <span className="text-[10px] font-brand font-bold text-primary uppercase tracking-[0.4em] italic">Royal Cinema</span>
            <h1 className="text-lg font-brand italic text-white tracking-tight">The Jasmine Queen</h1>
          </div>
          <button className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
            <Monitor className="w-5 h-5" />
          </button>
        </header>

        {/* CENTRAL PLAY HUB */}
        <main className="flex-1 flex items-center justify-center gap-12">
          <button className="w-16 h-16 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center text-white/40 active:scale-90 transition-all">
            <Rewind className="w-8 h-8 fill-current" />
          </button>
          
          <button 
            onClick={(e) => { e.stopPropagation(); setIsPlaying(!isPlaying); }}
            className="w-28 h-28 rounded-full bg-primary text-white flex items-center justify-center shadow-[0_0_50px_rgba(var(--primary),0.4)] active:scale-95 transition-all"
          >
            {isPlaying ? (
              <Pause className="w-12 h-12 fill-current" />
            ) : (
              <Play className="w-12 h-12 fill-current ml-2" />
            )}
          </button>

          <button className="w-16 h-16 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center text-white/40 active:scale-90 transition-all">
            <FastForward className="w-8 h-8 fill-current" />
          </button>
        </main>

        {/* WATCH FOOTER */}
        <footer className="p-8 space-y-6">
          <div className="w-full space-y-3">
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
               <div className="h-full bg-primary w-2/3 shadow-[0_0_15px_rgba(var(--primary),0.6)]" />
            </div>
            <div className="flex justify-between text-[10px] font-brand font-bold text-white/40 uppercase tracking-widest italic">
              <span>08:45</span>
              <span>15:00</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button className="text-white/60 hover:text-white transition-colors">
                <Volume2 className="w-6 h-6" />
              </button>
              <button className="text-white/60 hover:text-white transition-colors">
                <Settings className="w-6 h-6" />
              </button>
            </div>
            <div className="flex items-center gap-6">
              <button className="text-white/60 hover:text-white transition-colors">
                <Info className="w-6 h-6" />
              </button>
              <button className="text-white/60 hover:text-white transition-colors">
                <Maximize className="w-6 h-6" />
              </button>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
