"use client";

import { useState } from "react";
import Link from "next/link";
import { Book, Stars, Compass, Globe, Sparkles, ChevronRight, Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: 'folktales', name: 'Tunisian Tales', icon: Globe, color: 'bg-orange-100 text-orange-600' },
  { id: 'magic', name: 'Magic & Fantasy', icon: Sparkles, color: 'bg-purple-100 text-purple-600' },
  { id: 'adventure', name: 'Adventure', icon: Compass, color: 'bg-blue-100 text-blue-600' },
  { id: 'short', name: 'Quick Reads', icon: Book, color: 'bg-green-100 text-green-600' },
];

const FEATURED_STORIES = [
  {
    id: '1',
    title: 'The Golden Jasmine of Tunis',
    author: 'Traditional Folktale',
    age: '8-12',
    image: 'https://picsum.photos/seed/jasmine/600/400',
    category: 'Tunisian Tales'
  },
  {
    id: '2',
    title: 'Shadow of the Atlas',
    author: 'Samir Ben Ali',
    age: '12+',
    image: 'https://picsum.photos/seed/mountain/600/400',
    category: 'Adventure'
  }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* MAGICAL HERO SECTION */}
      <header className="px-6 py-12 md:py-24 text-center space-y-8 animate-in fade-in zoom-in duration-1000">
        <div className="w-24 h-24 bg-white rounded-[2rem] shadow-2xl flex items-center justify-center mx-auto mb-8 animate-bounce duration-[3000ms]">
          <Stars className="w-12 h-12 text-primary" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none">
            STORY<span className="text-primary">LAND</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed px-4">
            A world of magic and Tunisian wonders for every young explorer.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center px-8">
          <Link href="/library" className="btn-magical bg-primary text-white hover:bg-primary/90 flex items-center justify-center gap-3">
            Start Reading <ChevronRight className="w-5 h-5" />
          </Link>
          <button className="btn-magical bg-white text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-3">
            Parent Guide
          </button>
        </div>
      </header>

      {/* CATEGORY GRID */}
      <section className="max-w-7xl mx-auto w-full px-6 py-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {CATEGORIES.map((cat) => (
          <button key={cat.id} className="magic-card p-8 flex flex-col items-center gap-4 group">
            <div className={cn("w-16 h-16 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform", cat.color)}>
              <cat.icon className="w-8 h-8" />
            </div>
            <span className="font-bold text-slate-700">{cat.name}</span>
          </button>
        ))}
      </section>

      {/* FEATURED STORIES */}
      <section className="max-w-7xl mx-auto w-full px-6 py-12 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-black text-slate-900">Featured Stories</h2>
          <Link href="/library" className="text-primary font-bold flex items-center gap-2">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FEATURED_STORIES.map((story) => (
            <Link key={story.id} href={`/read/${story.id}`} className="magic-card overflow-hidden group">
              <div className="aspect-[16/9] relative overflow-hidden">
                <img 
                  src={story.image} 
                  alt={story.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-900">
                  {story.category}
                </div>
                <div className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:bg-primary group-hover:text-white transition-colors">
                  <Bookmark className="w-5 h-5" />
                </div>
              </div>
              <div className="p-8 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-primary/60">
                   <Compass className="w-3.5 h-3.5" />
                   <span>AGES {story.age}</span>
                </div>
                <h3 className="text-3xl font-black text-slate-900 group-hover:text-primary transition-colors">{story.title}</h3>
                <p className="text-slate-500 font-medium">By {story.author}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* TUNISIAN SOUL BANNER */}
      <section className="max-w-7xl mx-auto w-full px-6 py-24">
        <div className="bg-primary/5 rounded-[3rem] p-12 md:p-24 flex flex-col md:flex-row items-center gap-12 border border-primary/10">
           <div className="flex-1 space-y-6">
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">Tunisian Tales & <br/>Folklore Library</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Discover the stories of our ancestors, passed down through generations. From the jasmine-scented streets of Sidi Bou Said to the golden dunes of the Sahara.
              </p>
              <button className="px-10 py-5 bg-primary text-white rounded-full font-black text-lg hover:shadow-xl transition-all">
                Explore the Heritage
              </button>
           </div>
           <div className="flex-1 w-full aspect-square relative rounded-[2rem] overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/seed/tunis/800/800" alt="Tunis" className="w-full h-full object-cover" />
           </div>
        </div>
      </section>

      <footer className="py-12 border-t border-slate-200 text-center">
        <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">© 2024 STORYLAND TUNISIA • All rights reserved</p>
      </footer>
    </div>
  );
}