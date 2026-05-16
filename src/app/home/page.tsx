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
  ChevronRight,
  Cpu,
  Star,
  Activity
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
           <div className="space-y-2">
              <span className="text-technical text-primary tracking-[0.5em]">SYSTEM_ACTIVE</span>
              <h1 className="text-5xl lg:text-6xl text-impact text-white italic">COMMAND CENTER</h1>
           </div>
           <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-3 px-6 py-3 bento-card border-white/10 bg-white/5">
                 <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                 <span className="text-[10px] font-black text-white/40 uppercase tracking-widest italic">SERVER_SYNC</span>
              </div>
              <button onClick={logout} className="flex items-center gap-4 px-6 py-3 bento-card bg-destructive/10 border-destructive/20 text-destructive hover:bg-destructive hover:text-white transition-all group">
                 <span className="text-[10px] font-black uppercase tracking-widest italic">LOG OUT</span>
                 <LogOut className="w-4 h-4" />
              </button>
           </div>
        </header>

        {/* MAIN BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* PROFILE NODE */}
          <div className="lg:col-span-4 bento-card bg-secondary/10 border-secondary/20 p-10 flex flex-col justify-between animate-in slide-in-from-left duration-700 group overflow-hidden">
             <div className="flex items-start justify-between relative z-10">
                <div className="w-24 h-24 bento-card border-white/20 p-1.5 bg-black/60 shadow-2xl transition-transform group-hover:scale-105">
                  <img src={data.avatar} alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="text-right">
                   <p className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-1 italic">RANK_LEVEL</p>
                   <p className="text-2xl font-black text-secondary italic uppercase leading-none">{data.rank}</p>
                </div>
             </div>
             <div className="mt-12 space-y-4 relative z-10">
                <h2 className="text-5xl text-impact text-white leading-none italic">{data.username}</h2>
                <div className="flex items-center gap-4">
                   <span className="text-[12px] font-black text-secondary uppercase tracking-[0.3em] italic leading-none">LVL {data.level}</span>
                   <div className="h-2 flex-1 bg-white/5 relative overflow-hidden bento-card border-none">
                      <div className="absolute inset-0 bg-secondary transition-all duration-1000 shadow-[0_0_20px_rgba(168,85,247,0.6)]" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                   </div>
                </div>
             </div>
             <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-secondary/10 blur-[100px] pointer-events-none" />
          </div>

          {/* ARENA ACTION */}
          <Link href="/play" className="lg:col-span-5 bento-card bg-primary p-12 flex flex-col justify-between group animate-in zoom-in duration-1000 glow-primary border-none">
             <div className="space-y-4">
                <div className="inline-flex px-4 py-1.5 bg-black text-primary text-[10px] font-black uppercase tracking-widest italic leading-none">MISSION_READY</div>
                <h2 className="text-7xl lg:text-8xl text-impact text-black leading-none italic">ENTER<br />ARENA</h2>
             </div>
             <div className="flex items-end justify-between mt-12">
                <p className="text-[12px] font-black text-black/60 max-w-[180px] uppercase italic tracking-tight leading-tight">CHALLENGE YOUR SPEED AND LOGIC IN THE ARENA.</p>
                <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center text-primary group-hover:scale-110 transition-all shadow-2xl">
                  <ArrowUpRight className="w-8 h-8" />
                </div>
             </div>
          </Link>

          {/* ASSET LOGS */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-6">
             <div className="bento-card p-8 flex flex-col justify-between hover:border-primary transition-all animate-in slide-in-from-right duration-700 bg-white/[0.03] group">
                <div className="flex items-center justify-between">
                   <Coins className="w-8 h-8 text-yellow-500 transition-transform group-hover:scale-110" />
                   <ChevronRight className="w-4 h-4 text-white/10" />
                </div>
                <div>
                   <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-1 italic">CREDITS</p>
                   <h3 className="text-4xl text-impact text-white leading-none">{data.coins.toLocaleString()}</h3>
                </div>
             </div>
             <div className="bento-card p-8 flex flex-col justify-between group hover:bg-secondary hover:text-white transition-all animate-in slide-in-from-right duration-1000 bg-white/[0.03] hover:glow-secondary">
                <div className="flex items-center justify-between">
                   <Ticket className="w-8 h-8 text-secondary group-hover:text-white transition-transform group-hover:scale-110" />
                   <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-white/40" />
                </div>
                <div>
                   <p className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-1 group-hover:text-white/40 italic">PASSES</p>
                   <h3 className="text-4xl text-impact text-white group-hover:text-black leading-none">{data.tickets}</h3>
                </div>
             </div>
          </div>
        </div>

        {/* SECOND ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* TOURNAMENT SPOTLIGHT */}
          <Link href="/events" className="lg:col-span-8 bento-card relative min-h-[350px] group animate-in slide-in-from-bottom-12 duration-1000 overflow-hidden border-white/10">
             <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
             <img src="https://picsum.photos/seed/event7/1200/400" alt="Event" className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-105" />
             <div className="relative z-20 p-12 h-full flex flex-col justify-between items-start">
                <div className="flex items-center gap-4">
                   <div className="px-4 py-1.5 bg-primary text-black text-[10px] font-black uppercase tracking-widest animate-pulse italic leading-none">LIVE NOW</div>
                   <div className="px-4 py-1.5 bg-black/60 text-white text-[10px] font-black uppercase tracking-widest border border-white/10 backdrop-blur-md italic leading-none">GRAND SLAM</div>
                </div>
                <div className="space-y-4">
                   <h3 className="text-6xl lg:text-7xl text-impact text-white leading-none italic">GLOBAL CIRCUIT</h3>
                   <p className="text-technical text-white/40 italic tracking-[0.3em]">WIN 10K CREDITS IN THE ELITE TOURNAMENT</p>
                </div>
             </div>
          </Link>

          {/* LEADERBOARD NODE */}
          <Link href="/leaderboards" className="lg:col-span-4 bento-card p-10 flex flex-col justify-between group hover:bg-secondary transition-all duration-500 animate-in slide-in-from-bottom-12 duration-700 bg-white/[0.03] hover:glow-secondary">
             <Trophy className="w-12 h-12 text-secondary group-hover:text-white transition-transform group-hover:scale-110" />
             <div className="mt-20 space-y-4">
                <h4 className="text-5xl text-impact text-white group-hover:text-white italic leading-none">RANKINGS</h4>
                <p className="text-[12px] font-black text-white/30 uppercase tracking-widest group-hover:text-white/60 italic leading-none">#42 WORLDWIDE POSITION</p>
             </div>
          </Link>
        </div>

        {/* THIRD ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-20">
          {/* SUBSCRIPTION PRO */}
          <Link href="/subscription" className="lg:col-span-8 bento-card bg-secondary p-12 flex flex-col md:flex-row items-center justify-between gap-10 group animate-in slide-in-from-bottom-16 duration-700 glow-secondary border-none">
             <div className="space-y-6 text-center md:text-left">
                <div className="inline-flex px-4 py-1.5 bg-black text-secondary text-[10px] font-black uppercase tracking-widest italic leading-none">PRO_PLAN_ACTIVE</div>
                <h2 className="text-6xl text-impact text-white leading-none italic">UPGRADE PLAN</h2>
                <p className="text-technical text-white/40 italic tracking-[0.2em]">UNLIMITED ENERGY AND 5X EXPERIENCE GAIN.</p>
             </div>
             <div className="h-16 px-10 bg-white text-black flex items-center justify-center font-black italic uppercase text-xs tracking-[0.2em] hover:bg-primary transition-all shadow-2xl">
                VIEW OPTIONS <ArrowUpRight className="ml-4 w-6 h-6" />
             </div>
          </Link>

          {/* DAILY MISSIONS */}
          <div className="lg:col-span-4 bento-card p-10 flex flex-col gap-10 animate-in slide-in-from-bottom-16 duration-1000 bg-white/5 border-white/5">
             <div className="flex items-center justify-between">
                <span className="text-technical text-white/20 italic tracking-[0.3em]">DAILY MISSIONS</span>
                <Target className="w-5 h-5 text-primary" />
             </div>
             <div className="space-y-4">
                {[1, 2].map((i) => (
                   <div key={i} className="p-6 bento-card border-white/5 bg-white/[0.02] flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-all">
                      <div className="flex items-center gap-4">
                         <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_15px_rgba(163,255,0,0.9)]" />
                         <span className="text-[11px] font-black uppercase italic tracking-widest text-white/50">LEVEL_0{i}_READY</span>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-white/10 group-hover:text-white transition-all" />
                   </div>
                ))}
             </div>
          </div>
        </div>

      </main>
    </SceneContainer>
  );
}
