"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { GameButton } from "@/components/game/GameButton";
import { Flame, Coins, Ticket, Play, ChevronRight, Zap, Target } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const BANNERS = PlaceHolderImages.filter(img => img.id.includes('event-banner'));

export default function HomePage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-36">
        {/* Profile Header */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-14 h-14 rounded-2xl border-2 border-primary overflow-hidden relative z-10 shadow-lg">
                <Image src={data.avatar} alt="Avatar" width={56} height={56} className="object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary rounded-lg flex items-center justify-center text-[10px] font-black text-white border-2 border-background z-20">
                {data.level}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">{data.rank}</p>
              <h2 className="text-base font-black font-headline truncate max-w-[140px] italic">{data.username}</h2>
            </div>
          </div>

          <div className="flex gap-2">
            <div className="glass-card px-3 py-2 rounded-2xl flex items-center gap-2 border-yellow-400/20">
              <Coins className="w-4 h-4 text-yellow-400 fill-yellow-400/20" />
              <span className="text-xs font-black font-headline">{data.coins}</span>
            </div>
            <div className="glass-card px-3 py-2 rounded-2xl flex items-center gap-2 border-secondary/20">
              <Ticket className="w-4 h-4 text-secondary fill-secondary/20" />
              <span className="text-xs font-black font-headline">{data.tickets}</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="px-6 flex flex-col items-center">
          <div className="w-full aspect-[4/3] relative flex flex-col items-center justify-center">
            {/* Play Button - Enhanced Visuals */}
            <Link href="/play" className="group">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-[60px] animate-pulse group-hover:bg-primary/40 rounded-full" />
                <div className="absolute inset-0 bg-secondary/10 blur-[40px] delay-1000 animate-pulse rounded-full" />
                <div className="w-48 h-48 glass rounded-[3rem] border-primary/40 flex flex-col items-center justify-center gap-3 shadow-[0_0_60px_rgba(139,92,246,0.3)] animate-float relative z-10 transition-all group-hover:scale-105 group-active:scale-95">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                    <Play className="w-8 h-8 text-white fill-white ml-1" />
                  </div>
                  <span className="font-headline font-black uppercase tracking-[0.2em] text-xs">Battle Now</span>
                </div>
              </div>
            </Link>

            {/* Vitals Sidebar Elements */}
            <div className="absolute top-4 right-2 flex flex-col items-center gap-1 animate-in fade-in slide-in-from-top-4 delay-300 duration-1000">
               <div className="relative">
                  <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full" />
                  <Flame className="w-12 h-12 text-orange-500 fill-orange-500/20 animate-pulse relative z-10" />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-black pt-1 z-20">{data.streak}</span>
               </div>
               <span className="text-[8px] font-black uppercase tracking-widest text-white/40">Streak</span>
            </div>

            <div className="absolute top-4 left-2 flex flex-col items-center gap-1 animate-in fade-in slide-in-from-top-4 delay-500 duration-1000">
               <div className="relative">
                  <div className="absolute inset-0 bg-secondary/20 blur-xl rounded-full" />
                  <Zap className="w-12 h-12 text-secondary fill-secondary/20 relative z-10" />
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black pt-1 z-20">{data.energy}/10</span>
               </div>
               <span className="text-[8px] font-black uppercase tracking-widest text-white/40">Energy</span>
            </div>
          </div>

          {/* XP Progression - High Fidelity */}
          <div className="w-full mt-2 space-y-3 px-2">
            <div className="flex justify-between items-end">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40">Tier Progress</span>
              <span className="text-xs font-black text-primary italic">{data.xp} / {data.level * 1000} XP</span>
            </div>
            <div className="p-1.5 glass rounded-2xl border-white/5">
              <SegmentedProgress value={(data.xp / (data.level * 1000)) * 100} segments={12} className="h-4" />
            </div>
          </div>
        </div>

        {/* Live Events - Redesigned Cards */}
        <div className="mt-10 px-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black font-headline uppercase tracking-[0.2em] text-white/60">Live Arena Events</h3>
            <span className="text-[10px] font-black text-primary uppercase flex items-center gap-1 cursor-pointer hover:neon-text-primary transition-all">
              Explorer <ChevronRight className="w-3 h-3" />
            </span>
          </div>

          <div className="relative h-44 w-full rounded-[2rem] overflow-hidden glass border-white/10 group cursor-pointer shadow-2xl">
            <Image 
              src={BANNERS[0].imageUrl} 
              alt="Event" 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 flex flex-col justify-end">
              <div className="bg-primary px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest mb-3 self-start shadow-lg">Featured Duel</div>
              <h4 className="font-headline font-black uppercase text-xl tracking-tighter italic leading-none">Ramadan Arena Cup</h4>
              <div className="flex items-center gap-3 mt-2">
                <p className="text-[10px] text-white/70 font-bold uppercase tracking-widest">Grand Prize: iPhone 15 PM</p>
                <div className="w-1 h-1 rounded-full bg-white/30" />
                <p className="text-[10px] text-secondary font-black uppercase tracking-widest">2h Remaining</p>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Mission - Redesigned */}
        <div className="mt-10 px-6">
           <div className="glass-card rounded-[2rem] p-5 border-l-4 border-l-secondary flex items-center justify-between group cursor-pointer hover:bg-white/[0.05] transition-all">
              <div className="space-y-3">
                 <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-secondary" />
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary">Active Mission</h4>
                 </div>
                 <p className="text-lg font-black font-headline italic uppercase tracking-tight">Win 3 Ranked Duels</p>
                 <div className="w-40 h-2 bg-black/40 rounded-full overflow-hidden p-0.5">
                    <div className="h-full bg-secondary w-1/3 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                 </div>
              </div>
              <div className="flex flex-col items-center gap-1">
                 <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/20 group-hover:scale-110 transition-transform">
                    <Coins className="w-6 h-6 text-secondary" />
                 </div>
                 <span className="text-[10px] font-black text-white/40 tracking-widest">+100</span>
              </div>
           </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}