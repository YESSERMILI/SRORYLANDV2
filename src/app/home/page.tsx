
"use client";

import { useState, useMemo } from "react";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Search, 
  Bookmark,
  ChevronRight,
  Sparkles,
  Zap,
  Coffee,
  Clock,
  User,
  Compass,
  Map,
  Shield,
  LayoutGrid,
  Headphones,
  Play,
  Info
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { NavBar } from "@/components/game/NavBar";

export default function HomePage() {
  const { data, isLoaded } = useGameData();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const heroImage = PlaceHolderImages.find(img => img.id === "hero-jasmine");
  const castleImage = PlaceHolderImages.find(img => img.id === "story-castle");

  const ALL_STORIES = useMemo(() => [
    { id: "1", title: "Atlas Giants", author: "Mystery", img: PlaceHolderImages.find(i => i.id === "story-atlas"), tag: "Trending", moods: ["Brave", "Adventure"] },
    { id: "2", title: "City of Silence", author: "Sci-Fi", img: PlaceHolderImages.find(i => i.id === "story-city"), tag: "New", moods: ["Quiet", "Mystery"] },
    { id: "3", title: "Hidden Oasis", author: "Adventure", img: PlaceHolderImages.find(i => i.id === "story-oasis"), tag: "Classic", moods: ["Brave", "Adventure"] },
    { id: "4", title: "Emerald Path", author: "Nature", img: PlaceHolderImages.find(i => i.id === "story-emerald"), tag: "Popular", moods: ["Quiet", "Magical"] },
    { id: "5", title: "Sky Citadel", author: "Fantasy", img: castleImage, tag: "Top Pick", moods: ["Brave", "Magical", "Laugh"] },
    { id: "6", title: "Silver Key", author: "Mystery", img: PlaceHolderImages.find(i => i.id === "cat-mystery"), tag: "New", moods: ["Mystery", "Magical"] },
    { id: "7", title: "Fox Forest", author: "Animals", img: PlaceHolderImages.find(i => i.id === "cat-animals"), tag: "Popular", moods: ["Quiet", "Magical"] },
    { id: "8", title: "Star Nebula", author: "Sci-Fi", img: PlaceHolderImages.find(i => i.id === "cat-scifi"), tag: "Trending", moods: ["Adventure", "Mystery"] },
  ], [castleImage]);

  const TOP_GENRES = [
    { name: "Mystery", img: PlaceHolderImages.find(i => i.id === "cat-mystery"), icon: Search },
    { name: "Magic", img: PlaceHolderImages.find(i => i.id === "cat-magic"), icon: Sparkles },
    { name: "Sci-Fi", img: PlaceHolderImages.find(i => i.id === "cat-scifi"), icon: Map },
    { name: "Animals", img: PlaceHolderImages.find(i => i.id === "cat-animals"), icon: Compass },
    { name: "Adventure", img: PlaceHolderImages.find(i => i.id === "story-oasis"), icon: Zap },
    { name: "Fantasy", img: PlaceHolderImages.find(i => i.id === "story-castle"), icon: Shield },
  ];

  const MOODS = [
    { name: "Brave", icon: Zap, color: "bg-primary/5 text-primary" },
    { name: "Laugh", icon: Coffee, color: "bg-secondary/5 text-secondary" },
    { name: "Magical", icon: Sparkles, color: "bg-accent/5 text-accent-foreground" },
    { name: "Quiet", icon: Clock, color: "bg-foreground/5 text-foreground/40" },
  ];

  const filteredStories = useMemo(() => {
    if (!selectedMood) return [];
    return ALL_STORIES.filter(s => s.moods.includes(selectedMood));
  }, [selectedMood, ALL_STORIES]);

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center select-none overflow-x-hidden pb-32">
      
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
        <Link href="/profile" className="w-12 h-12 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary shadow-sm hover:bg-primary hover:text-white transition-all">
          <User className="w-6 h-6" />
        </Link>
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

      <main className="w-full max-w-4xl flex-1 px-6 space-y-12">
        
        {/* MOOD SELECTION */}
        <section>
          <div className="mb-4">
            <h2 className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic">Explore by Mood</h2>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar py-2 -mx-6 px-6">
            {MOODS.map((mood, i) => (
              <button 
                key={i} 
                onClick={() => setSelectedMood(selectedMood === mood.name ? null : mood.name)}
                className={cn(
                  "h-12 px-6 rounded-xl font-brand text-xs whitespace-nowrap transition-all active:scale-95 border flex items-center gap-2",
                  selectedMood === mood.name 
                    ? "bg-primary text-white border-primary shadow-lg scale-105" 
                    : cn("bg-white border-primary/5 shadow-sm text-foreground/60 hover:border-primary/20", mood.color.split(' ')[0])
                )}
              >
                <mood.icon className={cn("w-3.5 h-3.5", selectedMood === mood.name ? "text-white" : mood.color.split(' ')[1])} />
                {mood.name}
              </button>
            ))}
          </div>
        </section>

        {/* DYNAMIC MOOD SHELF */}
        {selectedMood && filteredStories.length > 0 && (
          <section className="animate-in slide-in-from-left-4 duration-500">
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
                <Link key={story.id} href={`/story/${story.id}`} className="min-w-[160px] group cursor-pointer">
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
                    {story.tag && (
                      <div className="absolute top-3 left-3">
                        <span className="px-2 py-0.5 bg-white/90 backdrop-blur-md rounded-md text-[7px] font-brand font-bold uppercase text-primary italic shadow-sm">
                          {story.tag}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="px-1 text-center">
                    <h4 className="font-brand italic text-foreground tracking-tight leading-none text-base mb-1.5">{story.title}</h4>
                    <p className="text-[9px] font-brand font-bold text-foreground/40 uppercase tracking-widest italic">{story.author}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* TOP CATEGORIES SECTION */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[10px] font-brand font-bold text-foreground/40 uppercase tracking-[0.2em] italic flex items-center gap-2">
              <LayoutGrid className="w-3.5 h-3.5 text-primary" /> Top Categories
            </h2>
            <Link href="/categories" className="text-[9px] font-brand font-bold text-primary uppercase tracking-widest italic hover:underline">
              See all
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {TOP_GENRES.map((cat, i) => (
              <Link 
                href="/categories"
                key={i} 
                className="aspect-square rounded-3xl bg-white border border-primary/5 p-4 flex flex-col justify-between hover:border-primary/20 transition-all group relative overflow-hidden shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl relative overflow-hidden border border-primary/5 bg-primary/5 flex items-center justify-center">
                   <cat.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex flex-col mt-2">
                  <span className="text-xs font-brand italic text-foreground tracking-tight group-hover:text-primary transition-colors">
                    {cat.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* LIBRARIAN'S CHOICE HERO */}
        <section>
          <div className="flex items-center gap-3 mb-6 px-1">
             <Sparkles className="w-5 h-5 text-secondary" />
             <h2 className="text-sm font-brand font-bold text-foreground/40 uppercase tracking-[0.3em] italic">
               Librarian's Choice
             </h2>
          </div>
          
          <div className="w-full aspect-[3/2] rounded-[2.5rem] relative overflow-hidden group shadow-xl transition-all hover:scale-[1.002] cursor-pointer">
            {/* Background Link for Card Detail Navigation */}
            <Link href="/story/jasmine-hero" className="absolute inset-0 z-0" aria-label="View Story Details" />
            
            {heroImage && (
              <Image 
                src={heroImage.imageUrl} 
                alt={heroImage.description} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                data-ai-hint={heroImage.imageHint}
              />
            )}
            
            <div className="absolute inset-0 bg-black/40 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent pointer-events-none" />
            
            {/* Overlay Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-between py-8 px-6 text-center z-10 pointer-events-none">
              <div className="animate-in fade-in slide-in-from-top-4 duration-700 pointer-events-auto">
                <span className="px-4 py-1.5 bg-primary text-white rounded-full text-[9px] font-brand font-bold uppercase tracking-[0.2em] italic shadow-lg">
                  Featured Today
                </span>
              </div>
              
              <div className="space-y-2 max-w-md animate-in fade-in zoom-in-95 duration-1000 pointer-events-auto">
                <h3 className="text-2xl md:text-4xl font-brand italic text-white tracking-tighter leading-tight drop-shadow-lg">
                  The Jasmine Queen
                </h3>
                <p className="text-white/80 text-[10px] md:text-sm font-medium leading-relaxed drop-shadow">
                  A royal secret hidden deep within the silver jasmine fields of the old kingdom.
                </p>
              </div>
              
              <div className="flex items-center gap-2 w-full justify-center max-w-sm animate-in fade-in slide-in-from-bottom-4 duration-700 px-4 pointer-events-auto">
                <Link href="/story/jasmine-hero/read" className="h-12 md:h-14 flex-[2] bg-white text-primary rounded-2xl font-brand italic font-bold text-sm md:text-base flex items-center justify-center active:scale-95 transition-all shadow-xl whitespace-nowrap">
                  Read Now
                </Link>
                <div className="flex items-center gap-1">
                  <Link href="/story/jasmine-hero/play" className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center active:scale-90 transition-all hover:bg-secondary hover:text-white shadow-lg" title="Listen">
                    <Headphones className="w-4 h-4 md:w-5 md:h-5" />
                  </Link>
                  <Link href="/story/jasmine-hero/watch" className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center active:scale-90 transition-all hover:bg-foreground hover:text-white shadow-lg" title="Watch">
                    <Play className="w-4 h-4 md:w-5 md:h-5" />
                  </Link>
                  <Link href="/story/jasmine-hero" className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center active:scale-90 transition-all hover:bg-accent hover:text-accent-foreground shadow-lg" title="About">
                    <Info className="w-4 h-4 md:w-5 md:h-5" />
                  </Link>
                  <button className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center active:scale-90 transition-all hover:bg-primary hover:text-white shadow-lg" title="Bookmark">
                    <Bookmark className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TEEN ORIGINALS */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="space-y-0.5">
              <h2 className="text-xl font-brand italic text-foreground tracking-tighter leading-none flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" /> Teen Originals
              </h2>
              <p className="text-[8px] font-brand font-bold text-foreground/30 uppercase tracking-[0.2em] italic">Curated for older readers</p>
            </div>
            <Link href="/categories" className="text-[9px] font-brand font-bold text-primary uppercase tracking-widest italic hover:underline">
              See all
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-6 px-6">
            {ALL_STORIES.slice(0, 5).map((story) => (
              <Link key={story.id} href={`/story/${story.id}`} className="min-w-[160px] group cursor-pointer">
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
                  {story.tag && (
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-0.5 bg-white/90 backdrop-blur-md rounded-md text-[7px] font-brand font-bold uppercase text-primary italic shadow-sm">
                        {story.tag}
                      </span>
                    </div>
                  )}
                </div>
                <div className="px-1 text-center">
                  <h4 className="font-brand italic text-foreground tracking-tight leading-none text-base mb-1.5">{story.title}</h4>
                  <p className="text-[9px] font-brand font-bold text-foreground/40 uppercase tracking-widest italic">{story.author}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ADVENTURE & ACTION */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="space-y-0.5">
              <h2 className="text-xl font-brand italic text-foreground tracking-tighter leading-none flex items-center gap-2">
                <Compass className="w-5 h-5 text-secondary" /> Adventure & Action
              </h2>
              <p className="text-[8px] font-brand font-bold text-foreground/30 uppercase tracking-[0.2em] italic">For the brave explorers</p>
            </div>
            <Link href="/categories" className="text-[9px] font-brand font-bold text-primary uppercase tracking-widest italic hover:underline">
              See all
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-6 px-6">
            {ALL_STORIES.filter(s => s.moods.includes("Adventure")).map((story) => (
              <Link key={story.id} href={`/story/${story.id}`} className="min-w-[160px] group cursor-pointer">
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
                  {story.tag && (
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-0.5 bg-white/90 backdrop-blur-md rounded-md text-[7px] font-brand font-bold uppercase text-primary italic shadow-sm">
                        {story.tag}
                      </span>
                    </div>
                  )}
                </div>
                <div className="px-1 text-center">
                  <h4 className="font-brand italic text-foreground tracking-tight leading-none text-base mb-1.5">{story.title}</h4>
                  <p className="text-[9px] font-brand font-bold text-foreground/40 uppercase tracking-widest italic">{story.author}</p>
                </div>
              </Link>
            ))}
          </div>
          
          {/* SEE MORE BUTTON */}
          <div className="mt-8 flex justify-center">
            <Link 
              href="/categories"
              className="h-12 px-10 bg-primary/5 border border-primary/10 rounded-2xl flex items-center justify-center text-[10px] font-brand font-bold text-primary uppercase tracking-[0.3em] italic hover:bg-primary hover:text-white transition-all shadow-sm active:scale-95"
            >
              See more adventures
            </Link>
          </div>
        </section>

      </main>

      <NavBar />
    </div>
  );
}

