
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  BookOpen, 
  Sparkles, 
  Search, 
  Heart, 
  Clock, 
  Star,
  ChevronRight,
  Bookmark
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const FEATURED_STORIES = [
  { id: 1, title: "The Jasmine Queen", author: "Tunisian Folk", category: "Fantasy", rating: 4.8 },
  { id: 2, title: "Atlas Giants", author: "Ancient Tale", category: "Mythology", rating: 4.9 },
  { id: 3, title: "The Hidden Oasis", author: "Desert Mystery", category: "Adventure", rating: 4.7 }
];

export default function HomePage() {
  const { data } = useGameData();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center p-6 md:p-10 select-none animate-in fade-in duration-1000">
      
      {/* HEADER AREA */}
      <header className="w-full max-w-4xl flex items-center justify-between mb-12">
        <div className="flex flex-col">
          <p className="text-[10px] font-brand font-bold text-primary uppercase tracking-[0.3em] italic">
            Reader ID: {data.username}
          </p>
          <h1 className="text-3xl font-brand italic text-foreground tracking-tighter">
            Library of Wonders
          </h1>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-primary/5 border-2 border-primary/10 flex items-center justify-center text-primary">
          <BookOpen className="w-6 h-6" />
        </div>
      </header>

      {/* SEARCH BAR */}
      <div className="w-full max-w-4xl mb-12 relative group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
        <input 
          type="text" 
          placeholder="Search for magic..."
          className="w-full h-16 bg-primary/5 border-2 border-primary/10 rounded-[1.8rem] pl-16 pr-8 font-brand text-lg focus:border-primary outline-none transition-all placeholder:text-foreground/10"
        />
      </div>

      <main className="w-full max-w-4xl space-y-16 pb-24">
        
        {/* DISCOVER SECTION */}
        <section className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-brand italic text-foreground uppercase tracking-tighter flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-secondary" /> Discover
            </h2>
            <button className="text-[10px] font-brand font-bold text-primary uppercase tracking-widest italic">View All</button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 snap-x">
            {FEATURED_STORIES.map((story) => (
              <div 
                key={story.id}
                className="min-w-[280px] h-[380px] bg-primary/5 border-2 border-primary/10 rounded-[2.5rem] p-8 flex flex-col justify-between snap-start group hover:border-primary transition-all relative overflow-hidden"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-secondary/10 border border-secondary/20 rounded-full text-[8px] font-brand font-bold text-secondary uppercase tracking-widest">
                      {story.category}
                    </span>
                  </div>
                  <h3 className="text-4xl font-brand italic text-foreground leading-none tracking-tighter group-hover:text-primary transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-[10px] font-brand font-bold text-foreground/30 uppercase tracking-widest">{story.author}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-secondary">
                    <Star className="w-4 h-4 fill-secondary" />
                    <span className="text-sm font-brand font-bold">{story.rating}</span>
                  </div>
                  <button className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center active:scale-90 transition-all">
                    <Bookmark className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* READING LOG */}
        <section className="space-y-6">
           <div className="flex items-center gap-2 px-2">
            <Clock className="w-4 h-4 text-primary" />
            <h2 className="text-xl font-brand italic text-foreground uppercase tracking-tighter">Your Journey</h2>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
             <div className="p-6 rounded-[2rem] bg-primary/5 border-2 border-primary/10 flex items-center justify-between">
                <div className="flex items-center gap-6">
                   <div className="w-16 h-16 rounded-2xl bg-background border border-primary/10 flex items-center justify-center">
                      <BookOpen className="w-8 h-8 text-primary/40" />
                   </div>
                   <div>
                      <h4 className="text-lg font-brand italic text-foreground leading-tight">Current Level</h4>
                      <p className="text-[10px] font-brand font-bold text-primary uppercase tracking-[0.2em] italic">Young Scholar</p>
                   </div>
                </div>
                <div className="text-right">
                   <p className="text-2xl font-brand italic text-primary tracking-tighter">LVL {data.level}</p>
                   <div className="w-24 h-1.5 bg-primary/10 rounded-full mt-2">
                      <div className="h-full bg-primary rounded-full" style={{ width: '40%' }} />
                   </div>
                </div>
             </div>
          </div>
        </section>

      </main>

      {/* NAVIGATION BAR - CUSTOM STORYLAND VERSION */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-background/80 backdrop-blur-xl border-2 border-primary/10 h-20 px-8 rounded-[2rem] flex items-center gap-12 z-50 shadow-2xl">
         <button className="text-primary"><BookOpen className="w-6 h-6" /></button>
         <button className="text-foreground/20 hover:text-primary transition-colors"><Search className="w-6 h-6" /></button>
         <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg active:scale-90 transition-all">
            <Sparkles className="w-5 h-5" />
         </div>
         <button className="text-foreground/20 hover:text-primary transition-colors"><Heart className="w-6 h-6" /></button>
         <button className="text-foreground/20 hover:text-primary transition-colors"><Clock className="w-6 h-6" /></button>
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
