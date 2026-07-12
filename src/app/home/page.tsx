
"use client";

import { useGameData } from "@/hooks/use-game-data";
import { 
  BookOpen, 
  Search, 
  Bookmark,
  ChevronRight,
  Compass,
  Star,
  Clock
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function HomePage() {
  const { data } = useGameData();

  // Reference images from the central store
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-jasmine");
  const teenCatImage = PlaceHolderImages.find(img => img.id === "cat-teens");
  const mysteryCatImage = PlaceHolderImages.find(img => img.id === "cat-mystery");
  const magicCatImage = PlaceHolderImages.find(img => img.id === "cat-magic");
  const animalCatImage = PlaceHolderImages.find(img => img.id === "cat-animals");

  const teenShelfImages = [
    { id: 1, title: "Atlas Giants", author: "Historical Mystery", img: PlaceHolderImages.find(i => i.id === "story-atlas") },
    { id: 2, title: "City of Silence", author: "Sci-Fi Teen", img: PlaceHolderImages.find(i => i.id === "story-city") },
    { id: 3, title: "The Hidden Oasis", author: "Adventure", img: PlaceHolderImages.find(i => i.id === "story-oasis") },
  ];

  const CATEGORIES = [
    { name: "Teen Stories", image: teenCatImage },
    { name: "Mystery", image: mysteryCatImage },
    { name: "Magic Tales", image: magicCatImage },
    { name: "Animals", image: animalCatImage },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center select-none animate-in fade-in duration-700">
      
      {/* HEADER */}
      <header className="w-full max-w-4xl px-6 pt-10 pb-6 flex items-center justify-between">
        <div className="flex flex-col">
          <p className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest italic mb-1">Library of Wonders</p>
          <h1 className="text-3xl font-brand italic text-foreground tracking-tighter leading-none">
            Hello, {data.username}
          </h1>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary">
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
          placeholder="Search for an adventure..."
          className="w-full h-16 bg-primary/5 border-2 border-primary/10 rounded-2xl pl-16 pr-6 font-brand text-lg focus:border-primary outline-none transition-all placeholder:text-foreground/20"
        />
      </div>

      <main className="w-full max-w-4xl flex-1 overflow-y-auto no-scrollbar pb-32">
        
        {/* TODAY'S SELECTION */}
        <section className="px-6 mb-12">
          <h2 className="text-xs font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic mb-5 flex items-center gap-2">
            <Star className="w-3.5 h-3.5 text-secondary" /> Today's Selection
          </h2>
          <div className="w-full aspect-[16/10] rounded-[2.5rem] bg-primary/5 border-2 border-primary/10 relative overflow-hidden group cursor-pointer hover:border-primary transition-all">
            {heroImage && (
              <Image 
                src={heroImage.imageUrl} 
                alt={heroImage.description} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
                data-ai-hint={heroImage.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end gap-1">
              <span className="px-3 py-1 bg-secondary text-white rounded-lg text-[10px] font-brand font-bold uppercase tracking-widest w-fit mb-2">Featured Story</span>
              <h3 className="text-4xl font-brand italic text-white tracking-tighter leading-none">The Jasmine Queen</h3>
              <p className="text-white/60 text-sm font-medium line-clamp-2 max-w-md">A magical journey through golden fields, discovering the secret of the silver jasmine.</p>
              <div className="flex items-center gap-4 mt-4">
                <button className="h-12 px-6 bg-white text-primary rounded-xl font-brand text-sm flex items-center gap-2 active:scale-95 transition-all">
                  Read Now <ChevronRight className="w-4 h-4" />
                </button>
                <button className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center active:scale-90 transition-all">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="px-6 mb-12">
          <h2 className="text-xs font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic mb-5">Explore Categories</h2>
          <div className="grid grid-cols-2 gap-4">
            {CATEGORIES.map((cat, i) => (
              <button key={i} className="h-24 rounded-2xl bg-primary/5 border border-primary/10 flex items-center p-4 gap-4 hover:border-primary transition-all group overflow-hidden relative">
                <div className="w-14 h-14 rounded-xl relative overflow-hidden shrink-0 border border-primary/5 bg-white">
                  {cat.image && (
                    <Image 
                      src={cat.image.imageUrl} 
                      alt={cat.name} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform" 
                      data-ai-hint={cat.image.imageHint}
                    />
                  )}
                </div>
                <span className="text-sm font-brand font-bold text-foreground group-hover:text-primary transition-colors text-left">{cat.name}</span>
                <div className="absolute -right-2 -bottom-2 opacity-5 group-hover:opacity-10 transition-opacity">
                   <Compass className="w-16 h-16 rotate-12" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* TEEN SECTION */}
        <section className="px-6 mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xs font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic">For Teenagers</h2>
            <button className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest italic hover:underline">View All</button>
          </div>
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-6 -mx-6 px-6 snap-x">
            {teenShelfImages.map((story) => (
              <div key={story.id} className="min-w-[180px] group cursor-pointer snap-start">
                <div className="aspect-[2/3] rounded-[2rem] bg-primary/5 border border-primary/10 relative overflow-hidden mb-3 group-hover:border-primary transition-all group-hover:-translate-y-1">
                  {story.img && (
                    <Image 
                      src={story.img.imageUrl} 
                      alt={story.title} 
                      fill 
                      className="object-cover" 
                      data-ai-hint={story.img.imageHint}
                    />
                  )}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center">
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <h4 className="font-brand italic text-foreground tracking-tight leading-none text-lg mb-1">{story.title}</h4>
                <p className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-widest">{story.author}</p>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* DOCK */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-2xl border-2 border-primary/10 h-20 px-10 rounded-[2.5rem] flex items-center gap-12 z-50 shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
         <button className="text-primary transition-all active:scale-90"><BookOpen className="w-6 h-6" /></button>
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
