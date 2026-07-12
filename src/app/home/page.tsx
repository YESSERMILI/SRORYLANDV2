
"use client";

import { useGameData } from "@/hooks/use-game-data";
import { 
  BookOpen, 
  Search, 
  Heart, 
  Clock, 
  Bookmark,
  ChevronRight,
  Sparkles,
  Compass,
  Star
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const CATEGORIES = [
  { name: "Teen Stories", color: "bg-blue-500/10 text-blue-600", image: "https://picsum.photos/seed/teens/200/200" },
  { name: "Mystery", color: "bg-purple-500/10 text-purple-600", image: "https://picsum.photos/seed/mystery/200/200" },
  { name: "Magic Tales", color: "bg-amber-500/10 text-amber-600", image: "https://picsum.photos/seed/magic/200/200" },
  { name: "Animals", color: "bg-emerald-500/10 text-emerald-600", image: "https://picsum.photos/seed/animals/200/200" },
];

const TODAY_SELECTION = {
  title: "The Jasmine Queen",
  author: "Traditional Tale",
  desc: "A magical journey through the golden fields of the Mediterranean, where a young girl discovers the secret of the silver jasmine.",
  image: "https://picsum.photos/seed/jasmine-hero/1200/800"
};

const TEEN_STORIES = [
  { id: 1, title: "Atlas Giants", author: "Historical Mystery", image: "https://picsum.photos/seed/atlas/400/600" },
  { id: 2, title: "City of Silence", author: "Sci-Fi Teen", image: "https://picsum.photos/seed/city/400/600" },
  { id: 3, title: "The Hidden Oasis", author: "Adventure", image: "https://picsum.photos/seed/oasis-teen/400/600" },
];

export default function HomePage() {
  const { data } = useGameData();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center select-none animate-in fade-in duration-700">
      
      {/* SIMPLE HEADER */}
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

      {/* SEARCH PORTAL */}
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
        
        {/* TODAY'S SELECTION - HERO */}
        <section className="px-6 mb-12">
          <h2 className="text-xs font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic mb-5 flex items-center gap-2">
            <Star className="w-3.5 h-3.5 text-secondary" /> Today&apos;s Selection
          </h2>
          <div className="w-full aspect-[16/10] rounded-[2.5rem] bg-primary/5 border-2 border-primary/10 relative overflow-hidden group cursor-pointer hover:border-primary transition-all">
            <Image 
              src={TODAY_SELECTION.image} 
              alt="Daily Story" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-1000"
              data-ai-hint="jasmine story"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end gap-2">
              <span className="px-3 py-1 bg-secondary text-white rounded-lg text-[10px] font-brand font-bold uppercase tracking-widest w-fit mb-2">Featured Story</span>
              <h3 className="text-4xl font-brand italic text-white tracking-tighter leading-none">{TODAY_SELECTION.title}</h3>
              <p className="text-white/60 text-sm font-medium line-clamp-2 max-w-md">{TODAY_SELECTION.desc}</p>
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

        {/* CATEGORIES SECTION */}
        <section className="px-6 mb-12">
          <h2 className="text-xs font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic mb-5">Explore Categories</h2>
          <div className="grid grid-cols-2 gap-4">
            {CATEGORIES.map((cat, i) => (
              <button key={i} className="h-24 rounded-2xl bg-primary/5 border border-primary/10 flex items-center p-4 gap-4 hover:border-primary transition-all group overflow-hidden relative">
                <div className="w-14 h-14 rounded-xl relative overflow-hidden shrink-0 border border-primary/5">
                  <Image src={cat.image} alt={cat.name} fill className="object-cover group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-sm font-brand font-bold text-foreground group-hover:text-primary transition-colors text-left">{cat.name}</span>
                <div className="absolute -right-2 -bottom-2 opacity-5 group-hover:opacity-10 transition-opacity">
                   <Compass className="w-16 h-16 rotate-12" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* TEEN SECTION - HORIZONTAL SHELF */}
        <section className="px-6 mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xs font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic">For Teenagers</h2>
            <button className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest italic hover:underline">View All</button>
          </div>
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-6 -mx-6 px-6 snap-x">
            {TEEN_STORIES.map((story) => (
              <div key={story.id} className="min-w-[180px] group cursor-pointer snap-start">
                <div className="aspect-[2/3] rounded-[2rem] bg-primary/5 border border-primary/10 relative overflow-hidden mb-3 group-hover:border-primary transition-all group-hover:-translate-y-1">
                  <Image src={story.image} alt={story.title} fill className="object-cover" />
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

      {/* TACTILE DOCK */}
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
