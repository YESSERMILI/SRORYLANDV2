
"use client";

import { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ChevronLeft, 
  Search, 
  Sparkles, 
  Compass, 
  Map, 
  Shield, 
  Zap,
  LayoutGrid
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { NavBar } from "@/components/game/NavBar";

export default function CategoryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const CATEGORY_INFO = useMemo(() => {
    const categories: Record<string, { name: string; icon: any; desc: string }> = {
      mystery: { name: "Mystery", icon: Search, desc: "Secrets waiting to be uncovered in the deep archives. Every shadow holds a story." },
      magic: { name: "Magic", icon: Sparkles, desc: "Tales of wonder, enchantment, and the impossible. Let the sparks guide your path." },
      animals: { name: "Animals", icon: Compass, desc: "Discover the hidden lives of forest friends and mythical beasts in their natural habitat." },
      scifi: { name: "Sci-Fi", icon: Map, desc: "Futures that shimmer with neon and chrome possibilities. Explore the edge of tomorrow." },
      teens: { name: "Teens", icon: Shield, desc: "Stories of growing up, rebellion, and finding your own path in a complex world." },
      fantasy: { name: "Fantasy", icon: Zap, desc: "Kingdoms in the sky and legends that never die. Your adventure begins here." },
    };
    return categories[slug] || categories.mystery;
  }, [slug]);

  const STORIES = useMemo(() => [
    { id: "1", title: "Atlas Giants", author: "Mystery", img: "story-atlas", tag: "Trending", category: "mystery" },
    { id: "2", title: "City of Silence", author: "Sci-Fi", img: "story-city", tag: "New", category: "scifi" },
    { id: "3", title: "Hidden Oasis", author: "Adventure", img: "story-oasis", tag: "Classic", category: "mystery" },
    { id: "4", title: "Emerald Path", author: "Nature", img: "story-emerald", tag: "Popular", category: "magic" },
    { id: "5", title: "Sky Citadel", author: "Fantasy", img: "story-castle", tag: "Top Pick", category: "fantasy" },
    { id: "6", title: "Silver Key", author: "Mystery", img: "cat-mystery", tag: "New", category: "mystery" },
    { id: "7", title: "Fox Forest", author: "Animals", img: "cat-animals", tag: "Popular", category: "animals" },
    { id: "8", title: "Star Nebula", author: "Sci-Fi", img: "cat-scifi", tag: "Trending", category: "scifi" },
    { id: "9", title: "Ancient Runes", author: "Magic", img: "cat-magic", tag: "New", category: "magic" },
    { id: "10", title: "Teen Rebel", author: "Teens", img: "cat-teens", tag: "Hot", category: "teens" },
    { id: "11", title: "Ghost Ship", author: "Mystery", img: "cat-mystery", tag: "Creepy", category: "mystery" },
    { id: "12", title: "Dragon Peak", author: "Fantasy", img: "story-castle", tag: "Epic", category: "fantasy" },
  ], []);

  const filteredStories = useMemo(() => {
    return STORIES.filter(s => s.category === slug);
  }, [slug, STORIES]);

  const Icon = CATEGORY_INFO.icon;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center select-none overflow-x-hidden pb-32">
      
      {/* CATEGORY HERO - REDESIGNED */}
      <header className="w-full bg-primary/5 border-b border-primary/10 pt-16 pb-12 px-8 relative overflow-hidden shrink-0">
        <div className="absolute top-6 left-6 z-30">
          <button 
            onClick={() => router.back()}
            className="w-11 h-11 rounded-2xl bg-white/80 backdrop-blur-xl border border-primary/10 flex items-center justify-center text-primary active:scale-90 transition-all shadow-sm"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-6 relative z-10">
          {/* Central Icon Centerpiece */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
            <div className="w-24 h-24 rounded-[2.5rem] bg-white border-2 border-primary/10 flex items-center justify-center text-primary shadow-2xl relative z-10">
              <Icon className="w-12 h-12" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-5xl md:text-7xl font-brand italic text-foreground tracking-tighter leading-none">
              {CATEGORY_INFO.name}
            </h1>
            <div className="flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-primary/20" />
              <p className="text-[10px] font-brand font-bold text-primary uppercase tracking-[0.4em] italic">
                ARCHIVE NODE_0x{slug.toUpperCase()}
              </p>
              <span className="w-8 h-px bg-primary/20" />
            </div>
          </div>

          <p className="max-w-md text-sm md:text-lg font-body text-foreground/50 leading-relaxed italic px-4">
            {CATEGORY_INFO.desc}
          </p>
        </div>

        {/* BG DECOR - SOFTER & LARGER */}
        <div className="absolute -right-16 -bottom-16 opacity-[0.03] pointer-events-none">
          <Icon className="w-80 h-80 rotate-12" />
        </div>
        <div className="absolute -left-16 -top-16 opacity-[0.03] pointer-events-none">
          <Icon className="w-64 h-64 -rotate-12" />
        </div>
      </header>

      <main className="w-full max-w-4xl px-6 py-12 flex-1">
        {/* Tactical Feed Bar */}
        <div className="flex items-center justify-between mb-10 px-2">
          <div className="flex items-center gap-3">
            <LayoutGrid className="w-4 h-4 text-primary" />
            <h2 className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.3em] italic">
              {filteredStories.length} DATA ENTRIES LOADED
            </h2>
          </div>
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        </div>

        {/* Improved Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
          {filteredStories.map((story) => {
            const imageData = PlaceHolderImages.find(i => i.id === story.img);
            return (
              <Link 
                key={story.id} 
                href={`/story/${story.id}`} 
                className="group cursor-pointer flex flex-col"
              >
                <div className="aspect-[2/3] rounded-[2.5rem] bg-primary/5 border border-primary/5 relative overflow-hidden mb-5 transition-all duration-500 group-hover:-translate-y-3 group-hover:shadow-[0_20px_40px_rgba(var(--primary),0.1)] shadow-md">
                  {imageData && (
                    <Image 
                      src={imageData.imageUrl} 
                      alt={story.title} 
                      fill 
                      className="object-cover transition-transform duration-1000 group-hover:scale-110" 
                      data-ai-hint={imageData.imageHint}
                    />
                  )}
                  {story.tag && (
                    <div className="absolute top-5 left-5">
                      <span className="px-3 py-1 bg-white/95 backdrop-blur-md rounded-xl text-[8px] font-brand font-bold uppercase text-primary italic shadow-sm border border-primary/5">
                        {story.tag}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="px-1 text-center space-y-1.5">
                  <h4 className="font-brand italic text-foreground tracking-tight leading-tight text-xl group-hover:text-primary transition-colors">
                    {story.title}
                  </h4>
                  <p className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-widest italic">
                    {story.author}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Empty State Redesign */}
        {filteredStories.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center text-primary/20">
              <Sparkles className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <p className="font-brand italic text-2xl text-foreground/30">The archives are quiet here...</p>
              <p className="text-[10px] font-brand font-bold text-primary/20 uppercase tracking-widest">No story nodes detected</p>
            </div>
          </div>
        )}
      </main>

      <NavBar />
    </div>
  );
}
