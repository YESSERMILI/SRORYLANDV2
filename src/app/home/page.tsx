"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { GameButton } from "@/components/game/GameButton";
import { Flame, Coins, Ticket, Play, ChevronRight, Zap, Target, Bell } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const BANNERS = PlaceHolderImages.filter(img => img.id.includes('event-banner'));

export default function HomePage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-36 max-w-md mx-auto w-full">
        {/* Profile HUD */}
        <div className="p-6 flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative group">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-14 h-14 rounded-2xl border-2 border-primary/50 overflow-hidden relative z-10 shadow-lg p-0.5 bg-black/20">
                <Image src={data.avatar} alt="Avatar" width={56} height={56} className="object-cover rounded-xl" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary rounded-lg flex items-center justify-center text-[10px] font-black text-black border-2 border-background z-20 shadow-lg">
                {data.level}
              </div>
            </Link>
            <div className="flex flex-col">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary/80">{data.rank}</p>
              <h2 className="text-lg font-black font-headline truncate max-w-[140px] italic leading-tight">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="w-10 h-10 glass rounded-xl flex items-center justify-center text-muted-foreground hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            </button>
            <div className="glass-card px-3 py-2 rounded-2xl flex items-center gap-2 border-yellow-400/20">
              <Coins className="w-4 h-4 text-yellow-400 fill-yellow-400/20" />
              <span className="text-xs font-black font-headline">{data.coins}</span>
            </div>
          </div>
        </div>

        {/* Hero Combat Zone */}
        <div className="px-6 flex flex-col items-center mt-2">
          <div className="w-full aspect-[4/3] relative flex flex-col items-center justify-center">
            {/* Play Button - Ultra High End */}
            <Link href="/play" className="group">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 blur-[80px] animate-pulse rounded-full" />
                <div className="absolute inset-0 bg-secondary/15 blur-[50px] delay-700 animate-pulse rounded-full" />
                <div className="w-52 h-52 glass rounded-[3.5rem] border-primary/40 flex flex-col items-center justify-center gap-3 shadow-[0_0_80px_rgba(139,92,246,0.25)] animate-float relative z-10 transition-all group-hover:scale-105 active:scale-95 duration-500 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:bg-primary/30 transition-colors">
                    <Play className="w-10 h-10 text-white fill-white ml-1.5" />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="font-headline font-black uppercase tracking-[0.3em] text-[10px] text-white/90">Deploy</span>
                    <span className="font-headline font-black uppercase tracking-[0.1em] text-lg text-primary italic leading-none">The Arena</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Vitals Sidebar Elements */}
            <div className="absolute top-4 right-2 flex flex-col items-center gap-1 animate-in fade-in slide-in-from-right-4 delay-300 duration-1000">
               <div className="relative group cursor-help">
                  <div className="absolute inset-0 bg-orange-500/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Flame className="w-12 h-12 text-orange-500 fill-orange-500/20 animate-pulse-soft relative z-10" />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-black pt-1 z-20">{data.streak}</span>
               </div>
               <span className="text-[8px] font-black uppercase tracking-widest text-white/40">Streak</span>
            </div>

            <div className="absolute top-4 left-2 flex flex-col items-center gap-1 animate-in fade-in slide-in-from-left-4 delay-500 duration-1000">
               <div className="relative group cursor-help">
                  <div className="absolute inset-0 bg-secondary/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Zap className="w-12 h-12 text-secondary fill-secondary/20 relative z-10" />
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black pt-1 z-20">{data.energy}/10</span>
               </div>
               <span className="text-[8px] font-black uppercase tracking-widest text-white/40">Energy</span>
            </div>
          </div>

          {/* XP Progression Bar */}
          <div className="w-full space-y-3 px-2">
            <div className="flex justify-between items-end">
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/40">Tier Progress</span>
              <span className="text-[10px] font-black text-primary italic tracking-tight">{data.xp} / {data.level * 1000} XP</span>
            </div>
            <div className="p-1 glass rounded-2xl border-white/5 bg-black/20">
              <SegmentedProgress value={(data.xp / (data.level * 1000)) * 100} segments={15} className="h-4" />
            </div>
          </div>
        </div>

        {/* Dynamic Content Grid */}
        <div className="mt-8 px-6 space-y-8 flex-1">
          {/* Featured Event Card */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.3em] text-white/40">Live Arena</h3>
              <span className="text-[10px] font-black text-secondary uppercase flex items-center gap-1 cursor-pointer hover:neon-text-secondary transition-all">
                Browse Events <ChevronRight className="w-3 h-3" />
              </span>
            </div>

            <div className="relative h-48 w-full rounded-[2.5rem] overflow-hidden glass border-white/10 group cursor-pointer shadow-2xl">
              <Image 
                src={BANNERS[0].imageUrl} 
                alt="Event" 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 flex flex-col justify-end">
                <div className="bg-primary/90 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em] mb-3 self-start shadow-xl border border-white/10">Tournament</div>
                <h4 className="font-headline font-black uppercase text-2xl tracking-tighter italic leading-none">Ramadan Global Cup</h4>
                <div className="flex items-center gap-3 mt-3">
                  <p className="text-[10px] text-white/70 font-bold uppercase tracking-widest">Prize: iPhone 16 Pro</p>
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_8px_rgba(6,182,212,0.8)] animate-pulse" />
                  <p className="text-[10px] text-secondary font-black uppercase tracking-widest">Ending Soon</p>
                </div>
              </div>
            </div>
          </section>

          {/* Active Mission HUD */}
          <section className="space-y-4">
             <div className="flex items-center justify-between">
                <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.3em] text-white/40">Current Intel</h3>
             </div>
             <div className="glass-card rounded-[2.5rem] p-6 border-l-[6px] border-l-secondary flex items-center justify-between group cursor-pointer hover:bg-white/[0.05] transition-all duration-500">
                <div className="space-y-4 flex-1">
                   <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-secondary" />
                      <h4 className="text-[9px] font-black uppercase tracking-[0.25em] text-secondary">Active Mission</h4>
                   </div>
                   <p className="text-xl font-black font-headline italic uppercase tracking-tight leading-tight">Secure 3 Ranked Wins</p>
                   <div className="w-full h-2.5 bg-black/40 rounded-full overflow-hidden p-0.5 max-w-[180px]">
                      <div className="h-full bg-secondary w-1/3 rounded-full shadow-[0_0_12px_rgba(6,182,212,0.6)]" />
                   </div>
                </div>
                <div className="flex flex-col items-center gap-1.5 ml-4">
                   <div className="w-14 h-14 rounded-3xl bg-secondary/10 flex items-center justify-center border border-secondary/20 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                      <Coins className="w-7 h-7 text-secondary" />
                   </div>
                   <span className="text-[10px] font-black text-white/40 tracking-[0.2em]">+250</span>
                </div>
             </div>
          </section>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}