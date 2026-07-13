
"use client";

import { useGameData } from "@/hooks/use-game-data";
import { 
  Sparkles, 
  Map, 
  Compass, 
  Search, 
  Shield, 
  Zap, 
  ChevronRight,
  User
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { NavBar } from "@/components/game/NavBar";

export default function CategoriesPage() {
  const { isLoaded } = useGameData();

  const GENRES = [
    { name: "Mystery", slug: "mystery", img: PlaceHolderImages.find(i => i.id === "cat-mystery"), icon: Search, color: "bg-primary/5" },
    { name: "Magic", slug: "magic", img: PlaceHolderImages.find(i => i.id === "cat-magic"), icon: Sparkles, color: "bg-secondary/5" },
    { name: "Animals", slug: "animals", img: PlaceHolderImages.find(i => i.id === "cat-animals"), icon: Compass, color: "bg-accent/5" },
    { name: "Sci-Fi", slug: "scifi", img: PlaceHolderImages.find(i => i.id === "cat-scifi"), icon: Map, color: "bg-primary/5" },
    { name: "Teens", slug: "teens", img: PlaceHolderImages.find(i => i.id === "cat-teens"), icon: Shield, color: "bg-secondary/5" },
    { name: "Fantasy", slug: "fantasy", img: PlaceHolderImages.find(i => i.id === "story-castle"), icon: Zap, color: "bg-accent/5" },
  ];

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center select-none overflow-x-hidden pb-32">
      
      <header className="w-full max-w-4xl px-6 pt-12 pb-6 flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-3xl font-brand italic text-foreground tracking-tighter leading-none mb-1">
            Library Genres
          </h1>
          <p className="text-[10px] font-brand font-bold text-primary uppercase tracking-[0.2em] italic">
            Filter by Concept
          </p>
        </div>
        <Link href="/profile" className="w-12 h-12 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary shadow-sm">
          <User className="w-6 h-6" />
        </Link>
      </header>

      <main className="w-full max-w-4xl px-6">
        <div className="grid grid-cols-2 gap-4">
          {GENRES.map((cat, i) => (
            <Link 
              key={i} 
              href={`/category/${cat.slug}`}
              className="aspect-square rounded-[2rem] bg-white border border-primary/5 p-6 flex flex-col justify-between hover:border-primary/20 transition-all group relative overflow-hidden shadow-sm text-left"
            >
              <div className="w-14 h-14 rounded-2xl relative overflow-hidden border border-primary/5 shadow-inner">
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
              
              <div className="flex items-center justify-between w-full">
                <div className="flex flex-col">
                  <span className="text-xl font-brand italic text-foreground group-hover:text-primary transition-colors tracking-tight">
                    {cat.name}
                  </span>
                  <p className="text-[8px] font-brand font-bold text-foreground/30 uppercase tracking-widest italic">
                    Archives
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-foreground/10 group-hover:text-primary transition-all group-hover:translate-x-1" />
              </div>

              <div className="absolute -right-4 -top-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                 <cat.icon className="w-24 h-24 rotate-12" />
              </div>
            </Link>
          ))}
        </div>
      </main>

      <NavBar />
    </div>
  );
}
