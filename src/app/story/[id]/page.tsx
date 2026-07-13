
"use client";

import { useSearchParams, useRouter, useParams } from "next/navigation";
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
import { useMemo } from "react";
import { cn } from "@/lib/utils";

export default function StoryDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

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
    <div className="min-h-screen bg-background flex flex-col items-center select-none pb-20">
      
      {/* IMMERSIVE HEADER */}
      <div className="w-full h-[50vh] relative overflow-hidden group">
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
        <div className="absolute top-12 left-6 right-6 flex items-center justify-between z-10">
          <button 
            onClick={() => router.back()}
            className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white active:scale-90 transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex gap-3">
            <button className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white active:scale-90 transition-all">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white active:scale-90 transition-all">
              <Bookmark className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <main className="w-full max-w-2xl px-8 -mt-20 relative z-20 space-y-12 pb-12">
        
        {/* TITLE SECTION */}
        <div className="space-y-4">
          <div className="flex gap-2">
            {story.moods.map((mood, i) => (
              <span key={i} className="px-3 py-1 bg-primary/10 text-primary text-[9px] font-brand font-bold uppercase tracking-widest italic rounded-full">
                {mood}
              </span>
            ))}
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl md:text-5xl font-brand italic text-foreground tracking-tighter leading-none">
              {story.title}
            </h1>
            <div className="flex items-center gap-2 text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic">
              <User className="w-3.5 h-3.5" /> {story.author}
            </div>
          </div>
        </div>

        {/* RESUME / ABOUT */}
        <section className="space-y-4">
          <h2 className="text-sm font-brand font-bold text-primary uppercase tracking-[0.3em] italic">About this story</h2>
          <p className="text-lg md:text-xl font-body text-foreground/70 leading-relaxed italic">
            {story.resume}
          </p>
        </section>

        {/* STATS ROW */}
        <div className="flex items-center gap-8 py-6 border-y border-primary/5">
          <div className="flex flex-col gap-1">
            <span className="text-[8px] font-brand font-bold text-foreground/30 uppercase tracking-widest italic">Reading Time</span>
            <div className="flex items-center gap-2 text-foreground font-brand italic">
              <Clock className="w-4 h-4 text-primary" /> 12 Minutes
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[8px] font-brand font-bold text-foreground/30 uppercase tracking-widest italic">Language</span>
            <div className="flex items-center gap-2 text-foreground font-brand italic">
              <Sparkles className="w-4 h-4 text-secondary" /> English
            </div>
          </div>
        </div>

        {/* ACTION GRID - READ, LISTEN, WATCH */}
        <section className="grid grid-cols-1 gap-4">
          <button 
            className="w-full h-20 bg-primary text-white rounded-[1.8rem] flex items-center justify-between px-8 group active:scale-[0.98] transition-all shadow-xl shadow-primary/20"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="text-xl font-brand italic font-bold tracking-tight">Read Now</span>
            </div>
            <Play className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="grid grid-cols-2 gap-4">
            <button className="h-20 bg-secondary text-white rounded-[1.8rem] flex items-center justify-center gap-3 active:scale-[0.98] transition-all shadow-lg shadow-secondary/20">
              <Headphones className="w-5 h-5" />
              <span className="font-brand italic font-bold text-lg">Listen</span>
            </button>
            <button className="h-20 bg-foreground text-white rounded-[1.8rem] flex items-center justify-center gap-3 active:scale-[0.98] transition-all shadow-lg shadow-foreground/10">
              <Play className="w-5 h-5" />
              <span className="font-brand italic font-bold text-lg">Watch</span>
            </button>
          </div>
        </section>

      </main>
    </div>
  );
}
