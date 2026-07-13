
"use client";

import { useGameData } from "@/hooks/use-game-data";
import { 
  Moon, 
  Sparkles, 
  CloudMoon, 
  Clock, 
  ChevronRight,
  User,
  Music,
  Zap
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { NavBar } from "@/components/game/NavBar";

export default function BedtimeStoriesPage() {
  const { isLoaded } = useGameData();

  const CALM_STORIES = [
    { id: 1, title: "Cloud Dancer", author: "Lullaby Series", img: PlaceHolderImages.find(i => i.id === "story-castle"), time: "8m" },
    { id: 2, title: "The Silent Forest", author: "Deep Nature", img: PlaceHolderImages.find(i => i.id === "story-emerald"), time: "12m" },
    { id: 3, title: "Ocean Whispers", author: "Soft Waves", img: PlaceHolderImages.find(i => i.id === "story-oasis"), time: "10m" },
  ];

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex flex-col items-center select-none overflow-x-hidden pb-32">
      
      {/* SOFT NIGHT HEADER */}
      <header className="w-full max-w-4xl px-6 pt-12 pb-8 flex items-center justify-between">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-3xl font-brand italic text-foreground tracking-tighter leading-none">
              Bedtime
            </h1>
            <CloudMoon className="w-6 h-6 text-primary/40 animate-pulse" />
          </div>
          <p className="text-[10px] font-brand font-bold text-primary uppercase tracking-[0.2em] italic">
            Calm Tales & Lullabies
          </p>
        </div>
        <Link href="/profile" className="w-12 h-12 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary shadow-sm">
          <User className="w-6 h-6" />
        </Link>
      </header>

      <main className="w-full max-w-4xl px-6 space-y-12">
        
        {/* SLEEP MODE HERO */}
        <section className="w-full aspect-square rounded-[3rem] bg-primary/5 border border-primary/10 relative overflow-hidden group shadow-xl">
          <Image 
            src="https://picsum.photos/seed/sleep/800/800" 
            alt="Sleep mode" 
            fill 
            className="object-cover opacity-80" 
            data-ai-hint="night sky"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-white/95" />
          <div className="absolute inset-0 p-10 flex flex-col items-center justify-end text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-2xl border border-primary/10">
              <Music className="w-10 h-10 text-primary animate-spin-slow" />
            </div>
            <div className="space-y-1">
              <h3 className="text-4xl font-brand italic text-foreground tracking-tighter">Night Echoes</h3>
              <p className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest italic">Ambient Storytelling</p>
            </div>
            <Link 
              href="/bedtime/stream"
              className="h-14 px-10 bg-primary text-white rounded-2xl font-brand italic font-bold shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 fill-current" /> Start Sleep Stream
            </Link>
          </div>
        </section>

        {/* CALM COLLECTION */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-brand italic text-foreground tracking-tighter leading-none flex items-center gap-2">
              <Moon className="w-4 h-4 text-primary" /> Curated for Sleep
            </h2>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {CALM_STORIES.map((story) => (
              <div 
                key={story.id} 
                className="w-full h-24 bg-white rounded-3xl border border-primary/5 p-2 flex items-center gap-4 group hover:border-primary/20 transition-all shadow-sm"
              >
                <div className="w-20 h-full relative rounded-2xl overflow-hidden shrink-0">
                  {story.img && (
                    <Image 
                      src={story.img.imageUrl} 
                      alt={story.title} 
                      fill 
                      className="object-cover" 
                      data-ai-hint={story.img.imageHint}
                    />
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <h4 className="font-brand italic text-foreground tracking-tight leading-none text-lg mb-1">{story.title}</h4>
                  <div className="flex items-center gap-3">
                    <span className="text-[8px] font-brand font-bold text-foreground/30 uppercase tracking-widest italic">{story.author}</span>
                    <div className="flex items-center gap-1 text-primary/40">
                      <Clock className="w-2.5 h-2.5" />
                      <span className="text-[8px] font-brand font-bold">{story.time}</span>
                    </div>
                  </div>
                </div>
                <button className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary/20 group-hover:bg-primary group-hover:text-white transition-all mr-2">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </section>

      </main>

      <NavBar />
      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
}
