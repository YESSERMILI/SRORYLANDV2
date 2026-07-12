
"use client";

import { useGameData } from "@/hooks/use-game-data";
import { 
  BookOpen, 
  Sparkles, 
  Search, 
  Heart, 
  Clock, 
  Star,
  ChevronRight,
  Bookmark,
  Flame,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const FEATURED_STORIES = [
  { 
    id: 1, 
    title: "The Jasmine Queen", 
    author: "Tunisian Folk", 
    category: "Fantasy", 
    rating: 4.8,
    image: "https://picsum.photos/seed/jasmine/600/800"
  },
  { 
    id: 2, 
    title: "Atlas Giants", 
    author: "Ancient Tale", 
    category: "Mythology", 
    rating: 4.9,
    image: "https://picsum.photos/seed/mountain/600/800"
  },
  { 
    id: 3, 
    title: "The Hidden Oasis", 
    author: "Desert Mystery", 
    category: "Adventure", 
    rating: 4.7,
    image: "https://picsum.photos/seed/oasis/600/800"
  }
];

export default function HomePage() {
  const { data } = useGameData();

  return (
    <div className="min-h-[100dvh] bg-background flex flex-col items-center p-6 md:p-10 select-none animate-in fade-in duration-1000 overflow-hidden">
      
      {/* HEADER: MAGICAL IDENTITY */}
      <header className="w-full max-w-4xl flex items-center justify-between mb-8">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-primary/10 rounded-md text-[8px] font-brand font-bold text-primary uppercase tracking-widest italic border border-primary/10">
              {data.rank || "Scholar"}
            </span>
            <div className="flex items-center gap-1 text-secondary">
              <Flame className="w-3 h-3 fill-secondary" />
              <span className="text-[10px] font-brand font-bold">5 Day Streak</span>
            </div>
          </div>
          <h1 className="text-3xl font-brand italic text-foreground tracking-tighter leading-none">
            Welcome, {data.username}
          </h1>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
          <BookOpen className="w-6 h-6" />
        </div>
      </header>

      {/* SEARCH: INTEGRATED THEME */}
      <div className="w-full max-w-4xl mb-10 relative group">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-white flex items-center justify-center text-primary/40 group-focus-within:text-primary transition-colors border border-primary/5">
          <Search className="w-4 h-4" />
        </div>
        <input 
          type="text" 
          placeholder="Find a story..."
          className="w-full h-14 bg-primary/5 border-2 border-primary/10 rounded-2xl pl-16 pr-8 font-brand text-lg focus:border-primary outline-none transition-all placeholder:text-foreground/20"
        />
      </div>

      <main className="w-full max-w-4xl space-y-12 overflow-y-auto no-scrollbar pb-32 flex-1">
        
        {/* DISCOVER SECTION: THE SHELF */}
        <section className="space-y-5">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-secondary" /> Featured Shelf
            </h2>
            <button className="text-[9px] font-brand font-bold text-primary uppercase tracking-widest italic hover:underline">View Library</button>
          </div>
          
          <div className="flex gap-5 overflow-x-auto no-scrollbar pb-6 snap-x -mx-2 px-2">
            {FEATURED_STORIES.map((story) => (
              <div 
                key={story.id}
                className="min-w-[240px] h-[340px] bg-primary/5 border-2 border-primary/10 rounded-[2rem] flex flex-col snap-start group hover:border-primary transition-all relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                <Image 
                  src={story.image} 
                  alt={story.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700" 
                  data-ai-hint="book cover"
                />
                
                <div className="mt-auto p-6 relative z-20 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 bg-secondary text-white rounded text-[7px] font-brand font-bold uppercase tracking-widest">
                      {story.category}
                    </span>
                    <div className="flex items-center gap-1 text-white">
                      <Star className="w-3 h-3 fill-white" />
                      <span className="text-[10px] font-brand font-bold">{story.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-brand italic text-white leading-tight tracking-tight">
                    {story.title}
                  </h3>
                  <button className="text-[8px] font-brand font-bold text-white/60 uppercase tracking-widest flex items-center gap-1 group-hover:text-white transition-colors">
                    Start Reading <ChevronRight className="w-2.5 h-2.5" />
                  </button>
                </div>

                <button className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center active:scale-90 transition-all z-20 opacity-0 group-hover:opacity-100">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* JOURNEY LOG */}
        <section className="space-y-5">
           <div className="flex items-center gap-2 px-1">
            <h2 className="text-sm font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic">Your Journey</h2>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
             <div className="p-8 rounded-[2.2rem] bg-primary text-white flex items-center justify-between relative overflow-hidden group shadow-xl shadow-primary/10">
                <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
                
                <div className="flex items-center gap-6 relative z-10">
                   <div className="w-16 h-16 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center">
                      <Zap className="w-8 h-8 fill-white" />
                   </div>
                   <div>
                      <h4 className="text-xl font-brand italic leading-none mb-1">Knowledge Rank</h4>
                      <p className="text-[9px] font-brand font-bold opacity-60 uppercase tracking-[0.2em]">Next Rank: Master Scribe</p>
                   </div>
                </div>
                
                <div className="text-right relative z-10">
                   <p className="text-3xl font-brand italic tracking-tighter">LVL {data.level || 1}</p>
                   <div className="w-32 h-2 bg-white/20 rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-white rounded-full" style={{ width: '45%' }} />
                   </div>
                </div>
             </div>
          </div>
        </section>

      </main>

      {/* NAVIGATION DOCK: TACTILE AND FLOATING */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-2xl border-2 border-primary/10 h-20 px-10 rounded-[2.5rem] flex items-center gap-10 z-50 shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
         <button className="text-primary transition-transform active:scale-90"><BookOpen className="w-6 h-6" /></button>
         <button className="text-foreground/20 hover:text-primary transition-all active:scale-90"><Search className="w-6 h-6" /></button>
         
         <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 -translate-y-4 border-4 border-background transition-transform active:scale-95 cursor-pointer">
            <Sparkles className="w-6 h-6" />
         </div>
         
         <button className="text-foreground/20 hover:text-primary transition-all active:scale-90"><Heart className="w-6 h-6" /></button>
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
