
"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ChevronLeft, 
  Bookmark, 
  BookOpen, 
  Play, 
  Headphones, 
  Clock, 
  Sparkles,
  User,
  Share2
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function StoryDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [isOpening, setIsOpening] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpening(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Mock data retrieval based on ID
  const story = useMemo(() => {
    const stories = [
      { id: "1", title: "Atlas Giants", author: "Mystery Archives", img: "story-atlas", resume: "Deep within the shifting sands of the Atlas Mountains lies a secret that has been buried for millennia. Follow the journey of a young explorer who discovers that the mountains themselves might be more alive than anyone ever imagined.", moods: ["Brave", "Adventure"] },
      { id: "2", title: "City of Silence", author: "Neo-City Chronicles", img: "story-city", resume: "In a world where every sound is tracked, one girl discovers a place where silence is the ultimate power. A futuristic journey through a cyberpunk metropolis where the quietest voices make the loudest impact.", moods: ["Quiet", "Mystery"] },
      { id: "3", title: "Hidden Oasis", author: "Desert Legends", img: "story-oasis", resume: "A legendary paradise rumored to hold the key to eternal youth. But the oasis doesn't just grant wishes—it tests the hearts of those who find it. Will you survive the trial of the emerald waters?", moods: ["Brave", "Adventure"] },
      { id: "4", title: "Emerald Path", author: "Deep Nature Series", img: "story-emerald", resume: "The forest breathes, and the path only reveals itself to those who know how to listen. Join Leo as he navigates the glowing flora of the Emerald Path to find the source of the ancient light.", moods: ["Quiet", "Magical"] },
      { id: "5", title: "Sky Citadel", author: "Fantasy Realm", img: "story-castle", resume: "A fortress floating above the clouds, home to the last of the Skyweavers. When the citadel begins to fall, a brave trainee must master the art of wind-shaping to save their home from the abyss.", moods: ["Brave", "Magical"] },
      { id: "jasmine-hero", title: "The Jasmine Queen", author: "Royal Archives", img: "hero-jasmine", resume: "A royal secret hidden deep within the silver jasmine fields of the old kingdom. The Queen has vanished, leaving only a trail of glowing petals and a mystery that could change the fate of the throne forever.", moods: ["Magical", "Mystery"] },
    ];
    return stories.find(s => s.id === id) || stories[0];
  }, [id]);

  const imageData = PlaceHolderImages.find(img => img.id === story.img);

  return (
    <div className="h-[100dvh] w-full bg-background flex flex-col items-center select-none overflow-hidden relative">
      
      {/* BOOK OPENING LOADER */}
      {isOpening && (
        <div className="absolute inset-0 z-[100] bg-background flex items-center justify-center perspective-[2000px]">
           <div className="w-64 h-80 bg-primary rounded-r-3xl shadow-[20px_0_50px_rgba(0,0,0,0.3)] relative origin-left animate-book-open flex flex-col items-center justify-center p-8 text-center border-l-8 border-black/10">
              <BookOpen className="w-16 h-16 text-white/20 mb-4" />
              <h3 className="text-xl font-brand italic text-white/80 leading-tight">
                {story.title}
              </h3>
              <div className="absolute inset-y-0 left-2 w-0.5 bg-white/5" />
              <div className="absolute inset-y-0 left-4 w-0.5 bg-white/5" />
           </div>
        </div>
      )}

      {/* IMMERSIVE HERO HEADER */}
      <div className="w-full h-[40dvh] relative overflow-hidden group shrink-0">
        {imageData && (
          <Image 
            src={imageData.imageUrl} 
            alt={story.title} 
            fill 
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        {/* NAV CONTROLS */}
        <div className="absolute top-10 left-6 right-6 flex items-center justify-between z-10">
          <button 
            onClick={() => router.back()}
            className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white active:scale-90 transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex gap-3">
            <button className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white active:scale-90 transition-all">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white active:scale-90 transition-all">
              <Bookmark className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* CONTENT AREA */}
      <main className="w-full max-w-2xl px-8 -mt-10 relative z-20 flex flex-col justify-between flex-1 pb-8 overflow-hidden">
        
        <div className="space-y-6 overflow-hidden flex flex-col">
          {/* TITLE & TAGS */}
          <div className="space-y-3">
            <div className="flex gap-2">
              {story.moods.map((mood, i) => (
                <span key={i} className="px-2.5 py-1 bg-primary/10 text-primary text-[8px] font-brand font-bold uppercase tracking-widest italic rounded-full">
                  {mood}
                </span>
              ))}
            </div>
            <div className="space-y-1">
              <h1 className="text-3xl md:text-5xl font-brand italic text-foreground tracking-tighter leading-tight">
                {story.title}
              </h1>
              <div className="flex items-center gap-2 text-[9px] font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic">
                <User className="w-3 h-3" /> {story.author}
              </div>
            </div>
          </div>

          {/* RESUME / ABOUT */}
          <section className="space-y-3 flex-1 overflow-y-auto no-scrollbar">
            <h2 className="text-[10px] font-brand font-bold text-primary uppercase tracking-[0.3em] italic">About this story</h2>
            <p className="text-base md:text-lg font-body text-foreground/70 leading-relaxed italic">
              {story.resume}
            </p>
          </section>

          {/* STATS ROW */}
          <div className="flex items-center gap-6 py-4 border-y border-primary/5 shrink-0">
            <div className="flex flex-col gap-0.5">
              <span className="text-[7px] font-brand font-bold text-foreground/30 uppercase tracking-widest italic">Reading Time</span>
              <div className="flex items-center gap-1.5 text-foreground font-brand text-xs italic">
                <Clock className="w-3 h-3 text-primary" /> 12 Min
              </div>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[7px] font-brand font-bold text-foreground/30 uppercase tracking-widest italic">Language</span>
              <div className="flex items-center gap-1.5 text-foreground font-brand text-xs italic">
                <Sparkles className="w-3 h-3 text-secondary" /> English
              </div>
            </div>
          </div>
        </div>

        {/* ACTION GRID */}
        <section className="grid grid-cols-1 gap-3 pt-4 shrink-0">
          <button 
            className="w-full h-16 bg-primary text-white rounded-[1.5rem] flex items-center justify-between px-6 group active:scale-[0.98] transition-all shadow-lg shadow-primary/20"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-lg font-brand italic font-bold tracking-tight">Read Now</span>
            </div>
            <Play className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button className="h-16 bg-secondary text-white rounded-[1.5rem] flex items-center justify-center gap-3 active:scale-[0.98] transition-all shadow-md shadow-secondary/20">
              <Headphones className="w-4 h-4" />
              <span className="font-brand italic font-bold text-base">Listen</span>
            </button>
            <button className="h-16 bg-foreground text-white rounded-[1.5rem] flex items-center justify-center gap-3 active:scale-[0.98] transition-all shadow-md shadow-foreground/10">
              <Play className="w-4 h-4" />
              <span className="font-brand italic font-bold text-base">Watch</span>
            </button>
          </div>
        </section>

      </main>

      <style jsx global>{`
        @keyframes book-open {
          0% { 
            transform: rotateY(0deg); 
            opacity: 1; 
          }
          70% {
            opacity: 1;
          }
          100% { 
            transform: rotateY(-110deg); 
            opacity: 0; 
          }
        }
        .animate-book-open {
          animation: book-open 1.2s cubic-bezier(0.645, 0.045, 0.355, 1) forwards;
        }
      `}</style>
    </div>
  );
}
