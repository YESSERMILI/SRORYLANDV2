"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { Flame, Coins, Bell, Play, ChevronRight, Zap, Target, Trophy, Ticket, Sparkles } from "lucide-react";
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
        {/* Hub Header HUD */}
        <div className="p-4 lg:p-8 flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-1000 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4 lg:gap-6">
            <Link href="/profile" className="relative group">
              <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-14 h-14 lg:w-20 lg:h-20 rounded-[2rem] border-2 border-primary/50 overflow-hidden relative z-10 shadow-2xl p-1 bg-black/40">
                <Image src={data.avatar} alt="Avatar" width={80} height={80} className="object-cover rounded-[1.75rem]" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-secondary rounded-xl flex items-center justify-center text-[11px] font-black text-black border-2 border-background z-20 shadow-xl">
                {data.level}
              </div>
            </Link>
            <div className="hidden sm:flex flex-col">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]">{data.rank} RANK</p>
              <h2 className="text-xl lg:text-3xl font-black font-headline italic leading-tight tracking-tighter uppercase">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-4">
            <div className="hidden md:flex items-center gap-3">
              <div className="hud-panel flex items-center gap-2 border-orange-500/20 px-4 py-2">
                <Flame className="w-4 h-4 text-orange-500 fill-orange-500/20" />
                <span className="text-xs font-black font-headline">{data.streak}D</span>
              </div>
              <div className="hud-panel flex items-center gap-2 border-secondary/20 px-4 py-2">
                <Zap className="w-4 h-4 text-secondary fill-secondary/20" />
                <span className="text-xs font-black font-headline">{data.energy}/10</span>
              </div>
            </div>
            
            <div className="hud-panel flex items-center gap-2 border-yellow-400/20 px-4 py-2 shadow-yellow-400/5">
              <Coins className="w-4 h-4 text-yellow-400 fill-yellow-400/20" />
              <span className="text-xs lg:text-sm font-black font-headline">{data.coins.toLocaleString()}</span>
            </div>

            <div className="hud-panel flex items-center gap-2 border-primary/20 px-4 py-2 shadow-primary/5">
              <Ticket className="w-4 h-4 text-primary fill-primary/20" />
              <span className="text-xs lg:text-sm font-black font-headline">{data.tickets}</span>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4 overflow-y-auto no-scrollbar pb-10">
          {/* Main Action Zone */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* The Arena Deployment Card */}
            <div className="relative group overflow-hidden rounded-[3.5rem] p-10 lg:p-16 flex flex-col items-center justify-center min-h-[450px] shadow-2xl transition-all hover:scale-[1.01] active:scale-[0.99] duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-black to-secondary/10" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(167,139,250,0.15),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 border border-white/5 rounded-[3.5rem]" />
              
              <Link href="/play" className="relative z-10 flex flex-col items-center gap-10 group/btn">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/40 blur-[100px] animate-pulse rounded-full" />
                  <div className="w-44 h-44 lg:w-64 lg:h-64 glass rounded-[4rem] border-primary/40 flex flex-col items-center justify-center gap-4 shadow-[0_0_100px_rgba(167,139,250,0.3)] animate-float overflow-hidden transition-all group-hover/btn:scale-110">
                    <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 group-hover/btn:bg-primary/40 transition-colors shadow-inner">
                      <Play className="w-10 h-10 lg:w-14 lg:h-14 text-white fill-white ml-2" />
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="font-headline font-black uppercase tracking-[0.5em] text-[10px] text-white/50">Enter The</span>
                      <span className="font-headline font-black uppercase tracking-tight text-3xl lg:text-5xl text-primary italic leading-none drop-shadow-[0_0_20px_rgba(167,139,250,0.8)]">Arena</span>
                    </div>
                  </div>
                </div>
              </Link>

              <div className="w-full mt-12 space-y-4 max-w-xl">
                <div className="flex justify-between items-end">
                   <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50">Tier Progression</span>
                   </div>
                  <span className="text-[10px] font-black text-primary italic tracking-tight">{data.xp} / {data.level * 1000} IQ</span>
                </div>
                <div className="p-1.5 glass rounded-full border-white/5 bg-black/40">
                  <SegmentedProgress value={(data.xp / (data.level * 1000)) * 100} segments={25} className="h-4" />
                </div>
              </div>
            </div>

            {/* Daily Streak & Missions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="glass-card rounded-[2.5rem] p-8 space-y-4 border-l-[6px] border-l-orange-500">
                  <div className="flex items-center justify-between">
                     <Flame className="w-8 h-8 text-orange-500" />
                     <span className="text-[10px] font-black uppercase tracking-widest text-orange-500/60">Streak Multiplier</span>
                  </div>
                  <h4 className="text-4xl font-black font-headline italic uppercase tracking-tighter">{data.streak} Days</h4>
                  <p className="text-xs text-white/40 font-bold leading-relaxed uppercase tracking-wider">Maintain your streak to earn bonus Coins and exclusive tickets!</p>
               </div>
               <div className="glass-card rounded-[2.5rem] p-8 space-y-6 border-l-[6px] border-l-secondary">
                  <div className="flex items-center justify-between">
                     <Target className="w-8 h-8 text-secondary" />
                     <span className="text-[10px] font-black uppercase tracking-widest text-secondary/60">Active Mission</span>
                  </div>
                  <h4 className="text-2xl font-black font-headline italic uppercase leading-tight tracking-tight">Win 3 Ranked Duels</h4>
                  <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-white/40">
                     <span>Progress</span>
                     <span>1 / 3</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Side Panel: Global Intelligence */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <section className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.4em] text-white/30 italic">Live Events</h3>
                <span className="text-[9px] font-black text-secondary flex items-center gap-1 cursor-pointer hover:neon-text-secondary transition-all">ALL <ChevronRight className="w-3 h-3" /></span>
              </div>
              <div className="relative aspect-video rounded-[2.5rem] overflow-hidden glass border-white/5 group cursor-pointer shadow-2xl">
                <Image src={BANNERS[0].imageUrl} alt="Event" fill className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 flex flex-col justify-end">
                   <div className="px-3 py-1 bg-primary/90 rounded-full text-[8px] font-black uppercase tracking-widest self-start mb-2 border border-white/10 shadow-lg">Global Cup</div>
                   <h4 className="text-2xl font-black font-headline italic uppercase tracking-tighter leading-none">Ramadan Arena '24</h4>
                   <p className="text-[9px] text-white/50 font-bold uppercase tracking-widest mt-2 flex items-center gap-2">
                      <Zap className="w-3 h-3 text-secondary" /> 500,000 IQ Prize Pool
                   </p>
                </div>
              </div>
            </section>

            <section className="space-y-4">
               <div className="flex items-center justify-between px-2">
                <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.4em] text-white/30 italic">Sector Ranking</h3>
                <Link href="/leaderboards" className="text-[9px] font-black text-primary flex items-center gap-1 hover:neon-text-primary transition-all">LEADERBOARD <ChevronRight className="w-3 h-3" /></Link>
              </div>
              <div className="glass rounded-[2.5rem] p-6 space-y-4 border-white/5 shadow-2xl">
                 {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/[0.03] transition-colors group">
                       <div className="flex items-center gap-3">
                          <span className="text-[10px] font-black text-white/20 w-4">#{i+1}</span>
                          <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/10 overflow-hidden relative">
                             <Image src={`https://picsum.photos/seed/${i+100}/40/40`} alt="Ranker" width={40} height={40} className="object-cover" />
                             <div className="absolute inset-0 bg-primary/5" />
                          </div>
                          <div className="flex flex-col">
                             <span className="text-xs font-black italic uppercase tracking-tighter">Cipher_{i+1}</span>
                             <span className="text-[8px] font-black text-white/30 uppercase tracking-widest">Master Tier</span>
                          </div>
                       </div>
                       <div className="flex items-center gap-2">
                          <Trophy className="w-3 h-3 text-yellow-500 opacity-40 group-hover:opacity-100 transition-opacity" />
                          <span className="text-xs font-black italic tracking-tighter">{(18500 - i * 900).toLocaleString()}</span>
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