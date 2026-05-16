"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, 
  Ticket, 
  Zap, 
  LogOut,
  ArrowUpRight,
  Trophy,
  Target,
  Crown,
  LayoutGrid
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="lg:pl-28 pb-32 lg:pb-12 bg-background">
      <NavBar />
      
      <main className="w-full max-w-7xl mx-auto p-6 lg:p-12 flex flex-col gap-10">
        
        {/* TOP STATUS BAR */}
        <header className="flex flex-col md:flex-row items-end justify-between gap-6 px-2 animate-in fade-in duration-700">
           <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary italic">SYSTEM_ACTIVE</span>
              <h1 className="text-4xl text-impact text-white">COMMAND CENTER</h1>
           </div>
           <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-3 px-6 py-3 bento-card border-white/10 bg-black/40">
                 <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                 <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">GLOBAL_SYNC</span>
              </div>
              <button onClick={logout} className="flex items-center gap-3 px-6 py-3 bento-card bg-destructive/10 border-destructive/20 text-destructive hover:bg-destructive hover:text-white transition-all group">
                 <span className="text-[10px] font-black uppercase tracking-widest">LOG OUT</span>
                 <LogOut className="w-4 h-4" />
              </button>
           </div>
        </header>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* PROFILE NODE */}
          <div className="lg:col-span-4 bento-card bg-primary/10 border-primary/20 p-10 flex flex-col justify-between animate-in slide-in-from-left duration-700">
             <div className="flex items-start justify-between">
                <div className="w-24 h-24 modular-border border-white/20 p-1.5 bg-black/40">
                  <img src={data.avatar} alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="text-right">
                   <p className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-1">RANK_STATUS</p>
                   <p className="text-xl font-black text-primary italic uppercase">{data.rank}</p>
                </div>
             </div>
             <div className="mt-12 space-y-4">
                <h2 className="text-5xl text-impact text-white">{data.username}</h2>
                <div className="flex items-center gap-4">
                   <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">LEVEL {data.level}</span>
                   <div className="h-1 flex-1 bg-white/5 relative overflow-hidden">
                      <div className="absolute inset-0 bg-primary transition-all duration-1000" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                   </div>
                </div>
             </div>
          </div>

          {/* ARENA ACTION */}
          <Link href="/play" className="lg:col-span-5 bento-card bg-secondary p-12 lg:p-16 flex flex-col justify-between group animate-in zoom-in duration-1000">
             <div className="space-y-4">
                <div className="inline-flex px-4 py-1 bg-black text-secondary text-[9px] font-black uppercase tracking-widest italic">MISSION_READY</div>
                <h2 className="text-7xl lg:text-8xl text-impact text-black leading-none">START<br />GAME</h2>
             </div>
             <div className="flex items-end justify-between mt-12">
                <p className="text-[10px] font-black text-black/60 max-w-[150px] uppercase italic tracking-tight">TEST YOUR SPEED AND LOGIC IN THE ARENA.</p>
                <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center text-secondary group-hover:scale-110 transition-all shadow-2xl">
                  <ArrowUpRight className="w-8 h-8" />
                </div>
             </div>
          </Link>

          {/* ASSET LOGS */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-6">
             <div className="bento-card p-8 flex flex-col justify-between group hover:border-secondary transition-all animate-in slide-in-from-right duration-700 bg-black/40">
                <Coins className="w-8 h-8 text-yellow-500 mb-8" />
                <div>
                   <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1">CREDITS</p>
                   <h3 className="text-3xl text-impact text-white">{data.coins.toLocaleString()}</h3>
                </div>
             </div>
             <div className="bento-card p-8 flex flex-col justify-between group hover:bg-white hover:text-black transition-all animate-in slide-in-from-right duration-1000 bg-black/40">
                <Ticket className="w-8 h-8 text-primary mb-8 group-hover:text-black" />
                <div>
                   <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1 group-hover:text-black/40">PASSES</p>
                   <h3 className="text-3xl text-impact text-white group-hover:text-black">{data.tickets}</h3>
                </div>
             </div>
          </div>
        </div>

        {/* SECOND ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* TOURNAMENT SPOTLIGHT */}
          <Link href="/events" className="lg:col-span-8 bento-card relative min-h-[300px] group animate-in slide-in-from-bottom-8 duration-1000">
             <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
             <img src="https://picsum.photos/seed/event7/1200/400" alt="Event" className="absolute inset-0 w-full h-full object-cover grayscale opacity-20 group-hover:opacity-40 transition-all duration-1000" />
             <div className="relative z-20 p-12 h-full flex flex-col justify-between items-start">
                <div className="flex items-center gap-3">
                   <div className="px-4 py-1.5 bg-secondary text-black text-[9px] font-black uppercase tracking-widest animate-pulse">LIVE NOW</div>
                   <div className="px-4 py-1.5 bg-black/60 text-white text-[9px] font-black uppercase tracking-widest border border-white/10">GRAND SLAM</div>
                </div>
                <div className="space-y-2">
                   <h3 className="text-5xl text-impact text-white leading-none">GLOBAL CIRCUIT</h3>
                   <p className="text-[10px] font-black text-white/40 uppercase tracking-widest italic">WIN 10K CREDITS IN THE ELITE TOURNAMENT</p>
                </div>
             </div>
          </Link>

          {/* LEADERBOARD NODE */}
          <Link href="/leaderboards" className="lg:col-span-4 bento-card p-10 flex flex-col justify-between group hover:bg-primary transition-all duration-500 animate-in slide-in-from-bottom-8 duration-700 bg-black/40">
             <Trophy className="w-10 h-10 text-primary group-hover:text-white transition-colors" />
             <div className="mt-20 space-y-2">
                <h4 className="text-4xl text-impact text-white">GLOBAL RANK</h4>
                <p className="text-[10px] font-black text-white/30 uppercase tracking-widest group-hover:text-white/60">#42 IN MASTER DIVISION</p>
             </div>
          </Link>
        </div>

        {/* THIRD ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-20">
          {/* SUBSCRIPTION PRO */}
          <Link href="/subscription" className="lg:col-span-8 bento-card bg-primary p-12 flex flex-col md:flex-row items-center justify-between gap-12 group animate-in slide-in-from-bottom-12 duration-700">
             <div className="space-y-6 text-center md:text-left">
                <div className="inline-flex px-4 py-1 bg-black text-primary text-[9px] font-black uppercase tracking-widest">ELITE_ACCESS</div>
                <h2 className="text-6xl text-impact text-white leading-none">UPGRADE<br />TO PRO</h2>
                <p className="text-[10px] font-black text-white/40 uppercase italic tracking-widest">UNLIMITED ENERGY AND 5X EXPERIENCE GAIN.</p>
             </div>
             <div className="h-16 px-10 bg-white text-black flex items-center justify-center font-black italic uppercase text-xs tracking-widest hover:bg-secondary transition-all">
                GET STARTED <ArrowUpRight className="ml-4 w-5 h-5" />
             </div>
          </Link>

          {/* DAILY TERMINAL */}
          <div className="lg:col-span-4 bento-card p-10 flex flex-col gap-10 animate-in slide-in-from-bottom-12 duration-1000 bg-black/40">
             <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] italic">DAILY MISSIONS</span>
                <Target className="w-5 h-5 text-secondary" />
             </div>
             <div className="space-y-4">
                {[1, 2].map((i) => (
                   <div key={i} className="p-5 modular-border bg-white/[0.02] flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-all">
                      <div className="flex items-center gap-4">
                         <div className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(163,255,0,0.8)]" />
                         <span className="text-[9px] font-black uppercase italic tracking-widest text-white/50">MISSION_0{i}_ACTIVE</span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white transition-all" />
                   </div>
                ))}
             </div>
          </div>
        </div>

      </main>
    </SceneContainer>
  );
}