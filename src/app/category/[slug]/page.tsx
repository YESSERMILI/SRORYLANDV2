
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
      mystery: { name: "Mystery", icon: Search, desc: "Secrets waiting to be uncovered in the deep archives." },
      magic: { name: "Magic", icon: Sparkles, desc: "Tales of wonder, enchantment, and the impossible." },
      animals: { name: "Animals", icon: Compass, desc: "Discover the hidden lives of forest friends and mythical beasts." },
      scifi: { name: "Sci-Fi", icon: Map, desc: "Futures that shimmer with neon and chrome possibilities." },
      teens: { name: "Teens", icon: Shield, desc: "Stories of growing up, rebellion, and finding your own path." },
      fantasy: { name: "Fantasy", icon: Zap, desc: "Kingdoms in the sky and legends that never die." },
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
      
      {/* CATEGORY HERO */}
      <header className="w-full bg-primary/5 border-b border-primary/10 pt-16 pb-12 px-8 relative overflow-hidden shrink-0">
        <div className="absolute top-6 left-6 z-20">
          <button 
            onClick={() => router.back()}
            className="w-11 h-11 rounded-2xl bg-white/80 backdrop-blur-xl border border-primary/10 flex items-center justify-center text-primary active:scale-90 transition-all shadow-sm"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-4 relative z-10">
          <div className="w-20 h-20 rounded-[2.5rem] bg-white border-2 border-primary/10 flex items-center justify-center text-primary shadow-xl">
            <Icon className="w-10 h-10" />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl md:text-6xl font-brand italic text-foreground tracking-tighter leading-none">
              {CATEGORY_INFO.name}
            </h1>
            <p className="text-[10px] font-brand font-bold text-primary uppercase tracking-[0.3em] italic">
              Archival Category 0x{slug.toUpperCase()}
            </p>
          </div>
          <p className="max-w-md text-sm md:text-base font-body text-foreground/50 leading-relaxed italic">
            {CATEGORY_INFO.desc}
          </p>
        </div>

        {/* BG DECOR */}
        <div className="absolute -right-10 -bottom-10 opacity-[0.05] pointer-events-none">
          <Icon className="w-64 h-64 rotate-12" />
        </div>
      </header>

      <main className="w-full max-w-4xl px-6 py-12 flex-1">
        <div className="flex items-center gap-3 mb-8">
          <LayoutGrid className="w-5 h-5 text-primary" />
          <h2 className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.3em] italic">
            {filteredStories.length} Story Nodes Found
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {filteredStories.map((story) => {
            const imageData = PlaceHolderImages.find(i => i.id === story.img);
            return (
              <Link 
                key={story.id} 
                href={`/story/${story.id}`} 
                className="group cursor-pointer"
              >
                <div className="aspect-[2/3] rounded-[2rem] bg-primary/5 border border-primary/5 relative overflow-hidden mb-4 transition-all group-hover:-translate-y-2 group-hover:shadow-2xl shadow-md">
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
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[8px] font-brand font-bold uppercase text-primary italic shadow-sm border border-primary/5">
                        {story.tag}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="px-1 text-center space-y-1">
                  <h4 className="font-brand italic text-foreground tracking-tight leading-tight text-lg group-hover:text-primary transition-colors">{story.title}</h4>
                  <p className="text-[9px] font-brand font-bold text-foreground/40 uppercase tracking-widest italic">{story.author}</p>
                </div>
              </Link>
            );
          })}
        </div>

        {filteredStories.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center space-y-4 opacity-20">
            <Sparkles className="w-16 h-16" />
            <p className="font-brand italic text-xl">The archives are quiet here...</p>
          </div>
        )}
      </main>

      <NavBar />
    </div>
  );
}
