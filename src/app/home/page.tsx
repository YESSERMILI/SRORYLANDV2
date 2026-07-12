
"use client";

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

  // Reference images from the central store
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-jasmine");
  const teenCatImage = PlaceHolderImages.find(img => img.id === "cat-teens");
  const mysteryCatImage = PlaceHolderImages.find(img => img.id === "cat-mystery");
  const magicCatImage = PlaceHolderImages.find(img => img.id === "cat-magic");
  const animalCatImage = PlaceHolderImages.find(img => img.id === "cat-animals");
  const forestImage = PlaceHolderImages.find(img => img.id === "story-forest");
  const castleImage = PlaceHolderImages.find(img => img.id === "story-castle");

  const teenShelf = [
    { id: 1, title: "Atlas Giants", author: "Mystery", img: PlaceHolderImages.find(i => i.id === "story-atlas"), tag: "Trending" },
    { id: 2, title: "City of Silence", author: "Sci-Fi", img: PlaceHolderImages.find(i => i.id === "story-city"), tag: "New" },
    { id: 3, title: "Hidden Oasis", author: "Adventure", img: PlaceHolderImages.find(i => i.id === "story-oasis"), tag: "Classic" },
  ];

  const adventureShelf = [
    { id: 4, title: "Emerald Path", author: "Nature", img: forestImage, tag: "Popular" },
    { id: 5, title: "Sky Citadel", author: "Fantasy", img: castleImage, tag: "Top Pick" },
    { id: 6, title: "Silver Jasmine", author: "Royal", img: heroImage, tag: "Editor's Choice" },
  ];

  const MOODS = [
    { name: "Feeling Brave?", icon: Zap, color: "bg-primary/10 text-primary" },
    { name: "Need a Laugh?", icon: Coffee, color: "bg-secondary/10 text-secondary" },
    { name: "Magical Mood", icon: Sparkles, color: "bg-accent/10 text-accent-foreground" },
    { name: "Quiet Time", icon: Clock, color: "bg-foreground/5 text-foreground/60" },
  ];

  const GENRES = [
    { name: "Mystery", img: mysteryCatImage, icon: Search },
    { name: "Magic", img: magicCatImage, icon: Sparkles },
    { name: "Animals", img: animalCatImage, icon: Compass },
    { name: "Sci-Fi", img: teenCatImage, icon: Map },
    { name: "Adventure", img: forestImage, icon: Sword },
    { name: "Fantasy", img: castleImage, icon: Shield },
  ];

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
      <div className="w-full max-w-4xl px-6 mb-10 relative group">
        <div className="absolute left-10 top-1/2 -translate-y-1/2 text-primary/30">
          <Search className="w-5 h-5" />
        </div>
        <input 
          type="text" 
          placeholder="Search the archives..."
          className="w-full h-16 bg-white border-2 border-primary/5 rounded-[1.8rem] pl-16 pr-6 font-brand text-lg focus:border-primary/20 outline-none transition-all placeholder:text-foreground/20 shadow-sm"
        />
      </div>

      <main className="w-full max-w-4xl flex-1 overflow-y-auto no-scrollbar pb-32">
        
        {/* GENRES GRID */}
        <section className="px-6 mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic">Discover Genres</h2>
            <button className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest italic hover:underline">View All Genres</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GENRES.map((cat, i) => (
              <button key={i} className="h-28 rounded-3xl bg-white border border-primary/5 flex flex-col p-4 justify-between hover:border-primary/20 transition-all group relative overflow-hidden shadow-sm">
                <div className="flex justify-between items-start w-full relative z-10">
                   <div className="w-10 h-10 rounded-xl relative overflow-hidden border border-primary/5 shadow-inner">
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
                  <cat.icon className="w-3.5 h-3.5 text-primary/40 group-hover:text-primary transition-colors" />
                </div>
                <span className="text-lg font-brand italic text-foreground group-hover:text-primary transition-colors text-left tracking-tight z-10">{cat.name}</span>
                <div className="absolute -right-4 -bottom-4 opacity-[0.02] group-hover:opacity-[0.06] transition-opacity">
                   <cat.icon className="w-20 h-20 rotate-12" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* LIBRARIAN'S CHOICE HERO */}
        <section className="px-6 mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-secondary" /> Librarian's Choice
            </h2>
          </div>
          <div className="w-full aspect-[16/10] rounded-[3rem] bg-primary/5 border border-primary/10 relative overflow-hidden group cursor-pointer shadow-2xl transition-all hover:scale-[1.01]">
            {heroImage && (
              <Image 
                src={heroImage.imageUrl} 
                alt={heroImage.description} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                data-ai-hint={heroImage.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end items-start text-left">
              <span className="px-4 py-1.5 bg-primary text-white rounded-full text-[9px] font-brand font-bold uppercase tracking-widest mb-4 italic shadow-xl">Featured Today</span>
              <h3 className="text-3xl md:text-5xl font-brand italic text-white tracking-tighter leading-none mb-4 max-w-xl">
                The Jasmine Queen
              </h3>
              <p className="text-white/80 text-sm md:text-base font-medium line-clamp-2 max-w-lg leading-relaxed mb-8">
                A royal secret hidden deep within the silver jasmine fields of the forgotten kingdom.
              </p>
              
              <div className="flex items-center gap-4">
                <button className="h-14 px-10 bg-white text-primary rounded-2xl font-brand text-base flex items-center gap-3 active:scale-95 transition-all shadow-xl font-bold italic group-hover:bg-primary group-hover:text-white">
                  Read Now <ChevronRight className="w-5 h-5" />
                </button>
                <button className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center active:scale-90 transition-all hover:bg-white hover:text-primary">
                  <Bookmark className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* MOOD SELECTION */}
        <section className="px-6 mb-16">
          <h2 className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic mb-6">Explore by Mood</h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-6 px-6">
            {MOODS.map((mood, i) => (
              <button key={i} className={cn(
                "h-14 px-6 rounded-2xl font-brand text-sm whitespace-nowrap transition-all active:scale-95 border border-transparent hover:border-primary/10 shadow-sm flex items-center gap-3",
                mood.color
              )}>
                <mood.icon className="w-4 h-4" />
                {mood.name}
              </button>
            ))}
          </div>
        </section>

        {/* TEEN SHELF */}
        <section className="px-6 mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-1">
              <h2 className="text-2xl font-brand italic text-foreground tracking-tighter leading-none">Teen Originals</h2>
              <p className="text-[9px] font-brand font-bold text-foreground/30 uppercase tracking-[0.2em] italic">Curated for older readers</p>
            </div>
            <button className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest italic hover:underline">View All</button>
          </div>
          
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-6 -mx-6 px-6 snap-x">
            {teenShelf.map((story) => (
              <div key={story.id} className="min-w-[200px] group cursor-pointer snap-start">
                <div className="aspect-[2/3] rounded-[2.2rem] bg-primary/5 border border-primary/5 relative overflow-hidden mb-5 transition-all group-hover:-translate-y-2 group-hover:shadow-2xl shadow-lg">
                  {story.img && (
                    <Image 
                      src={story.img.imageUrl} 
                      alt={story.title} 
                      fill 
                      className="object-cover" 
                      data-ai-hint={story.img.imageHint}
                    />
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="px-2 py-1 bg-white/90 backdrop-blur-md rounded-md text-[8px] font-brand font-bold uppercase text-primary italic shadow-sm">
                      {story.tag}
                    </span>
                  </div>
                </div>
                <div className="px-1">
                  <h4 className="font-brand italic text-foreground tracking-tight leading-none text-xl mb-2">{story.title}</h4>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-foreground/20" />
                    <p className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-widest italic">{story.author}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ADVENTURE & ACTION SHELF */}
        <section className="px-6 mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-1">
              <h2 className="text-2xl font-brand italic text-foreground tracking-tighter leading-none">Adventure & Action</h2>
              <p className="text-[9px] font-brand font-bold text-foreground/30 uppercase tracking-[0.2em] italic">Thrillers and epic journeys</p>
            </div>
            <button className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest italic hover:underline">View All</button>
          </div>
          
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-6 -mx-6 px-6 snap-x">
            {adventureShelf.map((story) => (
              <div key={story.id} className="min-w-[200px] group cursor-pointer snap-start">
                <div className="aspect-[2/3] rounded-[2.2rem] bg-primary/5 border border-primary/5 relative overflow-hidden mb-5 transition-all group-hover:-translate-y-2 group-hover:shadow-2xl shadow-lg">
                  {story.img && (
                    <Image 
                      src={story.img.imageUrl} 
                      alt={story.title} 
                      fill 
                      className="object-cover" 
                      data-ai-hint={story.img.imageHint}
                    />
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="px-2 py-1 bg-white/90 backdrop-blur-md rounded-md text-[8px] font-brand font-bold uppercase text-primary italic shadow-sm">
                      {story.tag}
                    </span>
                  </div>
                </div>
                <div className="px-1">
                  <h4 className="font-brand italic text-foreground tracking-tight leading-none text-xl mb-2">{story.title}</h4>
                  <div className="flex items-center gap-2">
                    <Map className="w-3.5 h-3.5 text-foreground/20" />
                    <p className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-widest italic">{story.author}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* TACTICAL NAVIGATION DOCK */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-2xl border border-primary/10 h-20 px-10 rounded-[2.5rem] flex items-center gap-14 z-50 shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
         <button className="text-primary transition-all active:scale-90 relative">
           <BookOpen className="w-6 h-6" />
           <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
         </button>
         <button className="text-foreground/20 hover:text-primary transition-all active:scale-90"><Search className="w-6 h-6" /></button>
         <button className="text-foreground/20 hover:text-primary transition-all active:scale-90"><Bookmark className="w-6 h-6" /></button>
         <button className="text-foreground/20 hover:text-primary transition-all active:scale-90"><Clock className="w-6 h-6" /></button>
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
