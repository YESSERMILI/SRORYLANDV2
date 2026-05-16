"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, 
  Ticket, 
  Zap, 
  Cpu,
  LogOut,
  ArrowUpRight,
  Trophy,
  Activity,
  Crown,
  Target
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-12 bg-black">
      <NavBar />
      
      <main className="w-full max-w-[1400px] mx-auto p-4 lg:p-12 flex flex-col gap-8">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 px-4">
           <div className="space-y-2 animate-in slide-in-from-left duration-700">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary italic">COMMAND CENTER ACTIVE</span>
              <h1 className="text-4xl lg:text-5xl text-impact text-white">DASHBOARD</h1>
           </div>
           <button onClick={logout} className="flex items-center gap-3 px-6 py-3 rounded-full bg-zinc-900 border border-white/10 hover:bg-destructive hover:text-white transition-all group animate-in slide-in-from-right duration-700">
              <span className="text-[10px] font-black uppercase tracking-widest">LOG OUT</span>
              <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>

        {/* HERO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* PROFILE MODULE */}
          <div className="lg:col-span-3 bento-card bg-primary p-10 flex flex-col justify-between animate-in slide-in-from-bottom-8 duration-700 glow-primary">
             <div className="w-24 h-24 rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl relative">
               <img src={data.avatar} alt="User" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
             </div>
             <div className="mt-12 space-y-2">
                <h2 className="text-4xl text-impact text-white">{data.username}</h2>
                <div className="flex items-center gap-2">
                   <div className="px-3 py-1 bg-black/20 rounded-full border border-white/10">
                      <p className="text-[9px] font-black text-white uppercase tracking-widest">LEVEL {data.level} :: {data.rank}</p>
                   </div>
                </div>
             </div>
             <div className="mt-10 space-y-3">
                <div className="flex justify-between text-[9px] font-black uppercase tracking-tighter text-white/40">
                  <span>PROGRESS</span>
                  <span className="text-white">{data.xp % 1000}/1000 XP</span>
                </div>
                <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden p-0.5">
                  <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                </div>
             </div>
          </div>

          {/* MAIN ARENA ACTION */}
          <Link href="/play" className="lg:col-span-6 bento-card bg-secondary p-12 lg:p-16 flex flex-col justify-between group animate-in zoom-in-95 duration-1000 glow-secondary">
             <div className="space-y-4">
                <div className="inline-flex px-4 py-2 bg-black text-secondary rounded-full">
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] italic">READY TO PLAY</span>
                </div>
                <h2 className="text-7xl lg:text-8xl text-impact text-black leading-none">
                  START<br />GAME
                </h2>
             </div>
             <div className="flex items-end justify-between mt-12">
                <p className="text-xs font-bold text-black/60 max-w-[200px] uppercase italic">TEST YOUR KNOWLEDGE AND WIN REWARDS IN THE ARENA.</p>
                <div className="w-20 h-20 rounded-full bg-black flex items-center justify-center text-secondary group-hover:scale-110 group-hover:rotate-12 transition-all shadow-2xl">
                  <ArrowUpRight className="w-10 h-10" />
                </div>
             </div>
          </Link>

          {/* ASSET NODES */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-6">
             <div className="bento-card bg-zinc-900 p-10 flex flex-col justify-between group cursor-pointer hover:border-secondary transition-all animate-in slide-in-from-right duration-700">
                <div className="flex justify-between items-start">
                   <Coins className="w-10 h-10 text-yellow-400" />
                   <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white transition-colors" />
                   </div>
                </div>
                <div>
                   <p className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-1">CREDITS</p>
                   <h3 className="text-4xl text-impact text-white">{data.coins.toLocaleString()}</h3>
                </div>
             </div>
             <div className="bento-card bg-white p-10 flex flex-col justify-between group cursor-pointer hover:bg-secondary transition-all animate-in slide-in-from-right duration-1000">
                <div className="flex justify-between items-start">
                   <Ticket className="w-10 h-10 text-black" />
                   <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4 text-black/20 group-hover:text-black transition-colors" />
                   </div>
                </div>
                <div>
                   <p className="text-[9px] font-black text-black/40 uppercase tracking-widest mb-1">PASSES</p>
                   <h3 className="text-4xl text-impact text-black">{data.tickets}</h3>
                </div>
             </div>
          </div>
        </div>

        {/* SECONDARY ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* RANKED MODULE */}
          <Link href="/play?mode=ranked" className="lg:col-span-4 bento-card bg-zinc-900 p-10 flex flex-col justify-between group hover:bg-primary transition-all duration-500 animate-in slide-in-from-bottom-8 duration-700">
             <div className="flex justify-between items-start mb-20">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/20">
                   <Trophy className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <div className="px-4 py-2 bg-primary text-white rounded-full opacity-0 group-hover:opacity-100 transition-all">
                   <span className="text-[9px] font-black uppercase tracking-widest">ENTER RANKED</span>
                </div>
             </div>
             <div className="space-y-2">
                <h4 className="text-4xl text-impact text-white">COMPETITIVE</h4>
                <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest group-hover:text-white/80">CLIMB THE GLOBAL LEADERBOARD</p>
             </div>
          </Link>

          {/* LIVE EVENTS BANNER */}
          <Link href="/events" className="lg:col-span-8 bento-card relative overflow-hidden group animate-in slide-in-from-bottom-8 duration-1000">
             <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent z-10" />
             <img src="https://picsum.photos/seed/event7/1200/400" alt="Event" className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-1000" />
             <div className="relative z-20 p-12 h-full flex flex-col justify-between items-start">
                <div className="flex items-center gap-3">
                   <div className="px-4 py-2 bg-secondary text-black text-[9px] font-black uppercase tracking-widest rounded-full animate-pulse">LIVE NOW</div>
                   <div className="px-4 py-2 bg-black/40 text-white text-[9px] font-black uppercase tracking-widest rounded-full border border-white/10">TOURNAMENT ACTIVE</div>
                </div>
                <div className="space-y-2">
                   <h3 className="text-5xl lg:text-6xl text-impact text-white glow-text-primary leading-none">GLOBAL GRAND SLAM</h3>
                   <p className="text-xs font-bold text-white/60 uppercase tracking-widest italic">WIN 10,000 CREDITS IN THE ELITE CIRCUIT</p>
                </div>
             </div>
          </Link>
        </div>

        {/* TERTIARY ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-20">
          {/* SUBSCRIPTION PRO */}
          <Link href="/subscription" className="lg:col-span-8 bento-card bg-secondary p-12 flex flex-col md:flex-row items-center justify-between gap-12 group animate-in slide-in-from-bottom-12 duration-700">
             <div className="space-y-6 text-center md:text-left">
                <div className="inline-flex px-4 py-2 bg-black text-secondary text-[9px] font-black uppercase tracking-widest rounded-full">PRO ACCESS</div>
                <h2 className="text-6xl text-impact text-black leading-none">GET PRO</h2>
                <p className="text-xs font-bold text-black/60 uppercase italic tracking-widest">UNLIMITED ENERGY AND 5X XP GAIN BOOST.</p>
             </div>
             <div className="h-20 px-12 bg-black text-white rounded-full flex items-center justify-center font-black italic uppercase text-xs tracking-widest group-hover:bg-white group-hover:text-black transition-all shadow-2xl">
                UPGRADE NOW <ArrowUpRight className="ml-4 w-6 h-6" />
             </div>
          </Link>

          {/* DAILY TASKS */}
          <div className="lg:col-span-4 bento-card bg-zinc-900 p-10 flex flex-col gap-8 animate-in slide-in-from-bottom-12 duration-1000">
             <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] italic">DAILY MISSIONS</span>
                <Target className="w-5 h-5 text-secondary" />
             </div>
             <div className="space-y-4">
                {[1, 2].map((i) => (
                   <div key={i} className="p-6 rounded-[2rem] bg-white/5 border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-all">
                      <div className="flex items-center gap-4">
                         <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(163,255,0,0.8)]" />
                         <span className="text-[10px] font-black uppercase italic tracking-widest text-white/60">GOAL 0{i} ACTIVE</span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                   </div>
                ))}
             </div>
          </div>
        </div>

      </main>
    </SceneContainer>
  );
}