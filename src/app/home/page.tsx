
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { Flame, Coins, Bell, Play, ChevronRight, Zap, Target, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const BANNERS = PlaceHolderImages.filter(img => img.id.includes('event-banner'));

export default function HomePage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-32 lg:pb-0 lg:pl-24 w-full min-h-screen">
        {/* Top Navigation HUD */}
        <div className="p-4 lg:p-8 flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-700 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4 lg:gap-6">
            <Link href="/profile" className="relative group">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl border-2 border-primary/50 overflow-hidden relative z-10 shadow-lg p-0.5 bg-black/20">
                <Image src={data.avatar} alt="Avatar" width={64} height={64} className="object-cover rounded-xl" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary rounded-lg flex items-center justify-center text-[10px] font-black text-black border-2 border-background z-20 shadow-lg">
                {data.level}
              </div>
            </Link>
            <div className="hidden sm:flex flex-col">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary/80">{data.rank}</p>
              <h2 className="text-lg lg:text-xl font-black font-headline italic leading-tight">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:gap-6">
            <div className="hidden md:flex items-center gap-4">
              <div className="glass px-4 py-2 rounded-2xl flex items-center gap-2 border-orange-500/20">
                <Flame className="w-4 h-4 text-orange-500 fill-orange-500/20" />
                <span className="text-xs font-black font-headline">{data.streak}D</span>
              </div>
              <div className="glass px-4 py-2 rounded-2xl flex items-center gap-2 border-secondary/20">
                <Zap className="w-4 h-4 text-secondary fill-secondary/20" />
                <span className="text-xs font-black font-headline">{data.energy}/10</span>
              </div>
            </div>
            
            <div className="glass px-4 py-2 rounded-2xl flex items-center gap-2 border-yellow-400/20 shadow-lg">
              <Coins className="w-4 h-4 text-yellow-400 fill-yellow-400/20" />
              <span className="text-xs lg:text-sm font-black font-headline">{data.coins}</span>
            </div>
            
            <button className="w-10 h-10 lg:w-12 lg:h-12 glass rounded-xl flex items-center justify-center text-muted-foreground hover:text-white transition-colors relative group">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
              <div className="absolute inset-0 bg-primary/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </div>

        <div className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
          {/* Left Column: Play & Progress */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Hero Combat Zone */}
            <div className="glass rounded-[3rem] p-8 lg:p-12 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px] group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(139,92,246,0.15),transparent_70%)]" />
              
              <Link href="/play" className="relative z-10 flex flex-col items-center gap-8 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/30 blur-[80px] animate-pulse rounded-full" />
                  <div className="w-40 h-40 lg:w-56 lg:h-56 glass rounded-[3rem] border-primary/40 flex flex-col items-center justify-center gap-3 shadow-[0_0_80px_rgba(139,92,246,0.25)] animate-float transition-all group-hover:scale-105 active:scale-95 duration-500 overflow-hidden">
                    <div className="w-16 h-16 lg:w-24 lg:h-24 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:bg-primary/30 transition-colors">
                      <Play className="w-8 h-8 lg:w-12 lg:h-12 text-white fill-white ml-1.5" />
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="font-headline font-black uppercase tracking-[0.3em] text-[10px] text-white/90">Deploy</span>
                      <span className="font-headline font-black uppercase tracking-[0.1em] text-xl lg:text-2xl text-primary italic leading-none">The Arena</span>
                    </div>
                  </div>
                </div>
              </Link>

              <div className="w-full mt-12 space-y-3 max-w-lg">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Tier Progress</span>
                  <span className="text-[10px] font-black text-primary italic tracking-tight">{data.xp} / {data.level * 1000} XP</span>
                </div>
                <div className="p-1 glass rounded-2xl border-white/5 bg-black/20">
                  <SegmentedProgress value={(data.xp / (data.level * 1000)) * 100} segments={20} className="h-4" />
                </div>
              </div>
            </div>

            {/* Featured Event Card */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.3em] text-white/40">Live Arena Events</h3>
                <span className="text-[10px] font-black text-secondary uppercase flex items-center gap-1 cursor-pointer hover:neon-text-secondary transition-all">
                  Browse All <ChevronRight className="w-3 h-3" />
                </span>
              </div>

              <div className="relative h-48 lg:h-64 w-full rounded-[2.5rem] overflow-hidden glass border-white/10 group cursor-pointer shadow-2xl">
                <Image 
                  src={BANNERS[0].imageUrl} 
                  alt="Event" 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end">
                  <div className="bg-primary/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-4 self-start shadow-xl border border-white/10">Global Tournament</div>
                  <h4 className="font-headline font-black uppercase text-2xl lg:text-4xl tracking-tighter italic leading-none">Ramadan Global Cup</h4>
                  <div className="flex items-center gap-4 mt-4">
                    <p className="text-[10px] lg:text-xs text-white/70 font-bold uppercase tracking-widest">Prize Pool: 1,000,000 Credits</p>
                    <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(6,182,212,0.8)] animate-pulse" />
                    <p className="text-[10px] lg:text-xs text-secondary font-black uppercase tracking-widest">Ending in 48H</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Intel & Missions */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Active Mission HUD */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.3em] text-white/40">Current Intelligence</h3>
              </div>
              <div className="glass-card rounded-[2.5rem] p-8 border-l-[6px] border-l-secondary flex items-center justify-between group cursor-pointer hover:bg-white/[0.05] transition-all duration-500 shadow-xl">
                <div className="space-y-6 flex-1">
                  <div className="flex items-center gap-3">
                    <Target className="w-5 h-5 text-secondary" />
                    <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-secondary">Tactical Mission</h4>
                  </div>
                  <p className="text-2xl font-black font-headline italic uppercase tracking-tight leading-tight">Secure 3 Consecutive Arena Wins</p>
                  <div className="w-full h-3 bg-black/40 rounded-full overflow-hidden p-0.5 max-w-[240px]">
                    <div className="h-full bg-secondary w-1/3 rounded-full shadow-[0_0_12px_rgba(6,182,212,0.6)]" />
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2 ml-6">
                  <div className="w-16 h-16 rounded-3xl bg-secondary/10 flex items-center justify-center border border-secondary/20 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                    <Coins className="w-8 h-8 text-secondary" />
                  </div>
                  <span className="text-[10px] font-black text-white/40 tracking-[0.2em]">+2,500</span>
                </div>
              </div>
            </section>

            {/* Friends / Global Feed Card */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.3em] text-white/40">Arena Leaderboard</h3>
                <Link href="/leaderboards" className="text-[10px] font-black text-primary uppercase flex items-center gap-1 hover:neon-text-primary transition-all">
                  View Full <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="glass rounded-[2.5rem] p-6 space-y-4 border-white/5 shadow-2xl">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/[0.03] transition-colors group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-black text-white/20 w-4">#{i+1}</span>
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 overflow-hidden">
                        <Image src={`https://picsum.photos/seed/${i+40}/40/40`} alt="Avatar" width={40} height={40} className="object-cover" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-black italic uppercase tracking-tight">Valkyrie_{i+1}</span>
                        <span className="text-[8px] font-black text-white/30 uppercase">Master Rank</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Trophy className="w-3 h-3 text-yellow-400 opacity-40 group-hover:opacity-100 transition-opacity" />
                      <span className="text-sm font-black italic">{(15000 - i * 1200).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
