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
  Activity,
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
        
        {/* HEADER */}
        <header className="flex flex-col md:flex-row items-end justify-between gap-6 px-2 animate-in fade-in duration-700">
           <div className="space-y-2">
              <span className="text-technical text-primary tracking-[0.5em]">SYSTEM_ACTIVE</span>
              <h1 className="text-5xl lg:text-7xl text-impact text-white italic">DASHBOARD</h1>
           </div>
           <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-3 px-6 py-3 bento-card border-white/10 bg-white/5">
                 <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                 <span className="text-technical text-white/40 tracking-widest italic">SYNCED</span>
              </div>
              <button onClick={logout} className="flex items-center gap-4 px-6 py-3 bento-card bg-destructive/10 border-destructive/20 text-destructive hover:bg-destructive hover:text-white transition-all group">
                 <span className="text-technical tracking-widest italic uppercase">LOG OUT</span>
                 <LogOut className="w-4 h-4" />
              </button>
           </div>
        </header>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* PROFILE CARD */}
          <div className="lg:col-span-4 bento-card bg-secondary/10 border-secondary/20 p-10 flex flex-col justify-between animate-in slide-in-from-left duration-700 group overflow-hidden">
             <div className="flex items-start justify-between relative z-10">
                <div className="w-24 h-24 bento-card border-white/20 p-1 bg-black/60 shadow-2xl transition-transform group-hover:scale-105">
                  <img src={data.avatar} alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="text-right">
                   <p className="text-technical text-white/40 mb-1">RANK</p>
                   <p className="text-2xl text-impact text-secondary italic uppercase leading-none">{data.rank}</p>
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

          {/* PLAY CARD */}
          <Link href="/play" className="lg:col-span-5 bento-card bg-primary p-12 flex flex-col justify-between group animate-in zoom-in duration-700 glow-primary border-none">
             <div className="space-y-4">
                <div className="inline-flex px-4 py-1.5 bg-black text-primary text-technical italic leading-none">MISSION_READY</div>
                <h2 className="text-7xl lg:text-8xl text-impact text-black leading-none italic">ENTER<br />ARENA</h2>
             </div>
             <div className="flex items-end justify-between mt-12">
                <p className="text-[12px] font-black text-black/60 max-w-[180px] uppercase italic tracking-tight leading-tight">CHALLENGE YOUR SPEED AND LOGIC NOW.</p>
                <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center text-primary group-hover:scale-110 transition-all shadow-2xl">
                  <ArrowUpRight className="w-8 h-8" />
                </div>
             </div>
          </Link>

          {/* ASSETS */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-6">
             <div className="bento-card p-8 flex flex-col justify-between hover:border-primary transition-all animate-in slide-in-from-right duration-700 bg-white/[0.03] group">
                <div className="flex items-center justify-between">
                   <Coins className="w-8 h-8 text-yellow-500 transition-transform group-hover:scale-110" />
                   <ChevronRight className="w-4 h-4 text-white/10" />
                </div>
                <div>
                   <p className="text-technical text-white/20 mb-1">CREDITS</p>
                   <h3 className="text-4xl text-impact text-white leading-none">{data.coins.toLocaleString()}</h3>
                </div>
             </div>
             <div className="bento-card p-8 flex flex-col justify-between group hover:bg-secondary transition-all animate-in slide-in-from-right duration-1000 bg-white/[0.03] hover:glow-secondary border-none">
                <div className="flex items-center justify-between">
                   <Ticket className="w-8 h-8 text-secondary group-hover:text-black transition-transform group-hover:scale-110" />
                   <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-black/40" />
                </div>
                <div>
                   <p className="text-technical text-white/20 mb-1 group-hover:text-black/40">PASSES</p>
                   <h3 className="text-4xl text-impact text-white group-hover:text-black leading-none">{data.tickets}</h3>
                </div>
             </div>
          </div>
        </div>

        {/* SECOND ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Link href="/events" className="lg:col-span-8 bento-card relative min-h-[350px] group animate-in slide-in-from-bottom-12 duration-1000 overflow-hidden border-white/10">
             <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
             <img src="https://picsum.photos/seed/event7/1200/400" alt="Event" className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-105" />
             <div className="relative z-20 p-12 h-full flex flex-col justify-between items-start">
                <div className="flex items-center gap-4">
                   <div className="px-4 py-1.5 bg-primary text-black text-technical animate-pulse italic leading-none">LIVE NOW</div>
                   <div className="px-4 py-1.5 bg-black/60 text-white text-technical border border-white/10 backdrop-blur-md italic leading-none">GRAND SLAM</div>
                </div>
                <div className="space-y-2">
                   <h3 className="text-6xl lg:text-7xl text-impact text-white leading-none italic">GLOBAL CIRCUIT</h3>
                   <p className="text-technical text-white/40 tracking-[0.3em]">WIN 10K CREDITS IN THE ELITE EVENT</p>
                </div>
             </div>
          </Link>

          <Link href="/leaderboards" className="lg:col-span-4 bento-card p-10 flex flex-col justify-between group hover:bg-secondary transition-all duration-500 animate-in slide-in-from-bottom-12 duration-700 bg-white/[0.03] hover:glow-secondary border-none">
             <Trophy className="w-12 h-12 text-secondary group-hover:text-black transition-transform group-hover:scale-110" />
             <div className="mt-20 space-y-2">
                <h4 className="text-5xl text-impact text-white group-hover:text-black italic leading-none">RANKINGS</h4>
                <p className="text-[12px] font-black text-white/30 uppercase tracking-widest group-hover:text-black/60 italic leading-none">#42 WORLDWIDE POSITION</p>
             </div>
          </Link>
        </div>

      </main>
    </SceneContainer>
  );
}