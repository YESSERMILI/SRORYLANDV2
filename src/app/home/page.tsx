
"use client";

import { useState, useMemo } from "react";
import { useGameData } from "@/hooks/use-game-data";
import { 
  BookOpen, 
  Search, 
  Bookmark,
  ChevronRight,
  Compass,
  Star,
  Clock,
  Sparkles,
  Map,
  Zap,
  Coffee,
  Sword,
  Shield
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data } = useGameData();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  // Reference images from the central store
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-jasmine");
  const teenCatImage = PlaceHolderImages.find(img => img.id === "cat-teens");
  const mysteryCatImage = PlaceHolderImages.find(img => img.id === "cat-mystery");
  const magicCatImage = PlaceHolderImages.find(img => img.id === "cat-magic");
  const animalCatImage = PlaceHolderImages.find(img => img.id === "cat-animals");
  const forestImage = PlaceHolderImages.find(img => img.id === "story-forest");
  const castleImage = PlaceHolderImages.find(img => img.id === "story-castle");

  const ALL_STORIES = useMemo(() => [
    { id: 1, title: "Atlas Giants", author: "Mystery", img: PlaceHolderImages.find(i => i.id === "story-atlas"), tag: "Trending", moods: ["Brave", "Adventure"] },
    { id: 2, title: "City of Silence", author: "Sci-Fi", img: PlaceHolderImages.find(i => i.id === "story-city"), tag: "New", moods: ["Quiet", "Mystery"] },
    { id: 3, title: "Hidden Oasis", author: "Adventure", img: PlaceHolderImages.find(i => i.id === "story-oasis"), tag: "Classic", moods: ["Brave", "Adventure"] },
    { id: 4, title: "Emerald Path", author: "Nature", img: forestImage, tag: "Popular", moods: ["Quiet", "Magical"] },
    { id: 5, title: "Sky Citadel", author: "Fantasy", img: castleImage, tag: "Top Pick", moods: ["Brave", "Magical"] },
    { id: 6, title: "Silver Jasmine", author: "Royal", img: heroImage, tag: "Editor's Choice", moods: ["Magical", "Quiet"] },
  ], [forestImage, castleImage, heroImage]);

  const MOODS = [
    { name: "Brave", icon: Zap, color: "bg-primary/10 text-primary" },
    { name: "Laugh", icon: Coffee, color: "bg-secondary/10 text-secondary" },
    { name: "Magical", icon: Sparkles, color: "bg-accent/10 text-accent-foreground" },
    { name: "Quiet", icon: Clock, color: "bg-foreground/5 text-foreground/60" },
  ];

  const GENRES = [
    { name: "Mystery", img: mysteryCatImage, icon: Search },
    { name: "Magic", img: magicCatImage, icon: Sparkles },
    { name: "Animals", img: animalCatImage, icon: Compass },
    { name: "Sci-Fi", img: teenCatImage, icon: Map },
    { name: "Adventure", img: forestImage, icon: Sword },
    { name: "Fantasy", img: castleImage, icon: Shield },
  ];

  const filteredStories = useMemo(() => {
    if (!selectedMood) return [];
    return ALL_STORIES.filter(s => s.moods.includes(selectedMood));
  }, [selectedMood, ALL_STORIES]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center select-none animate-in fade-in duration-700 overflow-hidden">
      
      {/* HEADER */}
      <header className="w-full max-w-4xl px-6 pt-12 pb-6 flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-3xl font-brand italic text-foreground tracking-tighter leading-none mb-1">
            StoryLand
          </h1>
          <p className="text-[10px] font-brand font-bold text-primary uppercase tracking-[0.2em] italic">
            Library of Wonders
          </p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary shadow-sm">
          <BookOpen className="w-6 h-6" />
        </div>
      </header>

      {/* SEARCH BAR */}
      <div className="w-full max-w-4xl px-6 mb-8 relative group">
        <div className="absolute left-10 top-1/2 -translate-y-1/2 text-primary/30">
          <Search className="w-5 h-5" />
        </div>
        <input 
          type="text" 
          placeholder="Search the archives..."
          className="w-full h-14 bg-white border-2 border-primary/5 rounded-[1.5rem] pl-14 pr-6 font-brand text-base focus:border-primary/20 outline-none transition-all placeholder:text-foreground/20 shadow-sm"
        />
      </div>

      <main className="w-full max-w-4xl flex-1 overflow-y-auto no-scrollbar pb-32">
        
        {/* MOOD SELECTION */}
        <section className="px-6 mb-12">
          <h2 className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic mb-4">Explore by Mood</h2>
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {MOODS.map((mood, i) => (
              <button 
                key={i} 
                onClick={() => setSelectedMood(selectedMood === mood.name ? null : mood.name)}
                className={cn(
                  "h-12 px-5 rounded-xl font-brand text-xs whitespace-nowrap transition-all active:scale-95 border flex items-center gap-2",
                  selectedMood === mood.name 
                    ? "bg-primary text-white border-primary shadow-lg scale-105" 
                    : cn("bg-white border-primary/5 shadow-sm text-foreground/60 hover:border-primary/20", mood.color.split(' ')[0])
                )}
              >
                <mood.icon className={cn("w-3.5 h-3.5", selectedMood === mood.name ? "text-white" : mood.color.split(' ')[1])} />
                {selectedMood === mood.name ? `Feeling ${mood.name}` : mood.name}
              </button>
            ))}
          </div>
        </section>

        {/* DYNAMIC MOOD SHELF */}
        {selectedMood && filteredStories.length > 0 && (
          <section className="px-6 mb-12 animate-in slide-in-from-left-4 duration-500">
            <div className="flex items-center justify-between mb-6">
              <div className="space-y-0.5">
                <h2 className="text-xl font-brand italic text-foreground tracking-tighter leading-none flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" /> For your {selectedMood} Mood
                </h2>
                <p className="text-[8px] font-brand font-bold text-foreground/30 uppercase tracking-[0.2em] italic">Hand-picked by the Librarian</p>
              </div>
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {filteredStories.map((story) => (
                <div key={story.id} className="min-w-[160px] group cursor-pointer">
                  <div className="aspect-[2/3] rounded-[1.8rem] bg-primary/5 border border-primary/5 relative overflow-hidden mb-4 transition-all group-hover:-translate-y-1 group-hover:shadow-xl shadow-md">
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
                  <div className="px-1">
                    <h4 className="font-brand italic text-foreground tracking-tight leading-none text-base mb-1.5">{story.title}</h4>
                    <p className="text-[9px] font-brand font-bold text-foreground/40 uppercase tracking-widest italic">{story.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* GENRES GRID */}
        <section className="px-6 mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic">Discover Genres</h2>
            <button className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest italic hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {GENRES.map((cat, i) => (
              <button key={i} className="h-24 rounded-2xl bg-white border border-primary/5 flex flex-col p-3 justify-between hover:border-primary/20 transition-all group relative overflow-hidden shadow-sm text-left">
                <div className="w-8 h-8 rounded-lg relative overflow-hidden border border-primary/5 shadow-inner">
                  {cat.img && (
                    <Image 
                      src={cat.img.imageUrl} 
                      alt={cat.name} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-500" 
                      data-ai-hint={cat.img.imageHint}
                    />
                  )}
                </div>
                <span className="text-sm font-brand italic text-foreground group-hover:text-primary transition-colors tracking-tight z-10">{cat.name}</span>
                <div className="absolute -right-2 -bottom-2 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                   <cat.icon className="w-12 h-12 rotate-12" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* LIBRARIAN'S CHOICE HERO */}
        <section className="px-6 mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-secondary" /> Librarian's Choice
            </h2>
          </div>
          <div className="w-full aspect-[16/9] rounded-[2.5rem] bg-primary/5 border border-primary/10 relative overflow-hidden group cursor-pointer shadow-xl transition-all hover:scale-[1.01]">
            {heroImage && (
              <Image 
                src={heroImage.imageUrl} 
                alt={heroImage.description} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                data-ai-hint={heroImage.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end items-start text-left">
              <span className="px-3 py-1 bg-primary text-white rounded-full text-[8px] font-brand font-bold uppercase tracking-widest mb-3 italic shadow-lg">Featured Today</span>
              <h3 className="text-2xl md:text-4xl font-brand italic text-white tracking-tighter leading-tight mb-2 max-w-xl">
                The Jasmine Queen
              </h3>
              <p className="text-white/70 text-xs md:text-sm font-medium line-clamp-2 max-w-md leading-relaxed mb-6">
                A royal secret hidden deep within the silver jasmine fields of the forgotten kingdom.
              </p>
              
              <div className="flex items-center gap-3">
                <button className="h-12 px-8 bg-white text-primary rounded-xl font-brand text-sm flex items-center gap-2 active:scale-95 transition-all shadow-lg font-bold italic hover:bg-primary hover:text-white">
                  Read Now <ChevronRight className="w-4 h-4" />
                </button>
                <button className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center active:scale-90 transition-all hover:bg-white hover:text-primary">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* TEEN SHELF */}
        <section className="px-6 mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="space-y-0.5">
              <h2 className="text-xl font-brand italic text-foreground tracking-tighter leading-none">Teen Originals</h2>
              <p className="text-[8px] font-brand font-bold text-foreground/30 uppercase tracking-[0.2em] italic">Curated for older readers</p>
            </div>
            <button className="text-[9px] font-brand font-bold text-primary uppercase tracking-widest italic hover:underline">View All</button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {ALL_STORIES.slice(0, 3).map((story) => (
              <div key={story.id} className="min-w-[160px] group cursor-pointer">
                <div className="aspect-[2/3] rounded-[1.8rem] bg-primary/5 border border-primary/5 relative overflow-hidden mb-4 transition-all group-hover:-translate-y-1 group-hover:shadow-xl shadow-md">
                  {story.img && (
                    <Image 
                      src={story.img.imageUrl} 
                      alt={story.title} 
                      fill 
                      className="object-cover" 
                      data-ai-hint={story.img.imageHint}
                    />
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 bg-white/90 backdrop-blur-md rounded-md text-[7px] font-brand font-bold uppercase text-primary italic shadow-sm">
                      {story.tag}
                    </span>
                  </div>
                </div>
                <div className="px-1">
                  <h4 className="font-brand italic text-foreground tracking-tight leading-none text-base mb-1.5">{story.title}</h4>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-foreground/20" />
                    <p className="text-[9px] font-brand font-bold text-foreground/40 uppercase tracking-widest italic">{story.author}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ADVENTURE & ACTION SHELF */}
        <section className="px-6 mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="space-y-0.5">
              <h2 className="text-xl font-brand italic text-foreground tracking-tighter leading-none">Adventure & Action</h2>
              <p className="text-[8px] font-brand font-bold text-foreground/30 uppercase tracking-[0.2em] italic">Thrillers and epic journeys</p>
            </div>
            <button className="text-[9px] font-brand font-bold text-primary uppercase tracking-widest italic hover:underline">View All</button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {ALL_STORIES.slice(3).map((story) => (
              <div key={story.id} className="min-w-[160px] group cursor-pointer">
                <div className="aspect-[2/3] rounded-[1.8rem] bg-primary/5 border border-primary/5 relative overflow-hidden mb-4 transition-all group-hover:-translate-y-1 group-hover:shadow-xl shadow-md">
                  {story.img && (
                    <Image 
                      src={story.img.imageUrl} 
                      alt={story.title} 
                      fill 
                      className="object-cover" 
                      data-ai-hint={story.img.imageHint}
                    />
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 bg-white/90 backdrop-blur-md rounded-md text-[7px] font-brand font-bold uppercase text-primary italic shadow-sm">
                      {story.tag}
                    </span>
                  </div>
                </div>
                <div className="px-1">
                  <h4 className="font-brand italic text-foreground tracking-tight leading-none text-base mb-1.5">{story.title}</h4>
                  <div className="flex items-center gap-1.5">
                    <Map className="w-3 h-3 text-foreground/20" />
                    <p className="text-[9px] font-brand font-bold text-foreground/40 uppercase tracking-widest italic">{story.author}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* TACTICAL NAVIGATION DOCK */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-2xl border border-primary/10 h-16 px-8 rounded-[2rem] flex items-center gap-12 z-50 shadow-[0_15px_40px_rgba(0,0,0,0.12)]">
         <button className="text-primary transition-all active:scale-90 relative">
           <BookOpen className="w-5 h-5" />
           <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
         </button>
         <button className="text-foreground/20 hover:text-primary transition-all active:scale-90"><Search className="w-5 h-5" /></button>
         <button className="text-foreground/20 hover:text-primary transition-all active:scale-90"><Bookmark className="w-5 h-5" /></button>
         <button className="text-foreground/20 hover:text-primary transition-all active:scale-90"><Clock className="w-5 h-5" /></button>
      </nav>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
