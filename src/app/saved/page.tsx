
"use client";

import { useGameData } from "@/hooks/use-game-data";
import { 
  Bookmark, 
  Clock, 
  ChevronRight,
  User,
  Heart
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { NavBar } from "@/components/game/NavBar";

export default function SavedStoriesPage() {
  const { isLoaded } = useGameData();

  const SAVED_STORIES = [
    { id: 1, title: "The Jasmine Queen", author: "Librarian's Pick", img: PlaceHolderImages.find(i => i.id === "hero-jasmine"), progress: 80 },
    { id: 2, title: "Emerald Path", author: "Nature", img: PlaceHolderImages.find(i => i.id === "story-emerald"), progress: 20 },
    { id: 3, title: "Sky Citadel", author: "Fantasy", img: PlaceHolderImages.find(i => i.id === "story-castle"), progress: 100 },
  ];

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center select-none overflow-x-hidden pb-32">
      
      <header className="w-full max-w-4xl px-6 pt-12 pb-6 flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-3xl font-brand italic text-foreground tracking-tighter leading-none mb-1">
            Your Vault
          </h1>
          <p className="text-[10px] font-brand font-bold text-primary uppercase tracking-[0.2em] italic">
            Saved Wonders
          </p>
        </div>
        <Link href="/profile" className="w-12 h-12 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary shadow-sm">
          <User className="w-6 h-6" />
        </Link>
      </header>

      <main className="w-full max-w-4xl px-6 flex flex-col gap-4">
        {SAVED_STORIES.length > 0 ? (
          SAVED_STORIES.map((story) => (
            <div 
              key={story.id} 
              className="w-full h-32 bg-white rounded-[1.8rem] border border-primary/5 flex items-center p-3 gap-5 group hover:border-primary/20 transition-all shadow-sm"
            >
              <div className="w-24 h-full relative rounded-2xl overflow-hidden shrink-0 shadow-md">
                {story.img && (
                  <Image 
                    src={story.img.imageUrl} 
                    alt={story.title} 
                    fill 
                    className="object-cover" 
                    data-ai-hint={story.img.imageHint}
                  />
                )}
                {story.progress === 100 && (
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center backdrop-blur-[2px]">
                    <Heart className="w-8 h-8 text-white fill-white" />
                  </div>
                )}
              </div>
              
              <div className="flex-1 flex flex-col justify-center gap-1.5">
                <h3 className="text-lg font-brand italic text-foreground leading-none tracking-tight">
                  {story.title}
                </h3>
                <p className="text-[9px] font-brand font-bold text-foreground/40 uppercase tracking-widest italic">
                  {story.author}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-1 bg-primary/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all duration-1000" 
                      style={{ width: `${story.progress}%` }}
                    />
                  </div>
                  <span className="text-[8px] font-brand font-bold text-primary italic">
                    {story.progress}%
                  </span>
                </div>
              </div>
              
              <button className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary/40 group-hover:bg-primary group-hover:text-white transition-all mr-2">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-30">
            <Bookmark className="w-16 h-16" />
            <p className="font-brand italic">No wonders saved yet.</p>
          </div>
        )}
      </main>

      <NavBar />
    </div>
  );
}
