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
  ChevronRight,
  Shield,
  Activity
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-12 bg-black">
      <NavBar />
      
      <main className="w-full max-w-[1600px] mx-auto p-6 lg:p-12 flex flex-col gap-16">
        
        {/* HEADER */}
        <header className="flex flex-col md:flex-row items-end justify-between gap-12 px-2 animate-in fade-in slide-in-from-top-10 duration-1000">
           <div className="space-y-6">
              <span className="text-technical text-primary">SESSION_ACTIVE :: ID_X09</span>
              <h1 className="text-7xl lg:text-[10rem] text-impact text-white">COMMAND<br/>CENTER</h1>
           </div>
           <div className="flex items-center gap-6">
              <button onClick={logout} className="flex items-center gap-8 px-10 py-6 bento-card bg-destructive/5 border-destructive/20 text-destructive hover:bg-destructive hover:text-white transition-all group border-2">
                 <span className="text-technical tracking-[0.4em] uppercase">LOG OUT</span>
                 <LogOut className="w-6 h-6 transition-transform group-hover:translate-x-2" />
              </button>
           </div>
        </header>

        {/* 12-COLUMN BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* PROFILE MODULE */}
          <div className="lg:col-span-4 bento-card bg-secondary p-12 flex flex-col justify-between animate-in slide-in-from-left-12 duration-1000 group border-none glow-secondary">
             <div className="flex items-start justify-between relative z-10">
                <div className="w-32 h-32 bento-card border-white/20 p-2 bg-black shadow-2xl transition-transform group-hover:scale-110 duration-500">
                  <img src={data.avatar} alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="text-right">
                   <p className="text-technical text-black/60 mb-2">DIVISION</p>
                   <p className="text-5xl text-impact text-black leading-none">{data.rank}</p>
                </div>
             </div>
             <div className="mt-20 space-y-8 relative z-10">
                <h2 className="text-7xl text-impact text-white leading-tight tracking-tight">{data.username}</h2>
                <div className="flex items-center gap-8">
                   <span className="text-lg font-black text-black uppercase tracking-[0.3em] italic leading-none">LVL {data.level}</span>
                   <div className="h-4 flex-1 bg-black/20 relative overflow-hidden bento-card border-none">
                      <div className="absolute inset-0 bg-white shadow-[0_0_30px_white]" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                   </div>
                </div>
             </div>
          </div>

          {/* MAIN ARENA ENTRY */}
          <Link href="/play" className="lg:col-span-5 bento-card bg-primary p-12 flex flex-col justify-between group animate-in zoom-in-95 duration-1000 glow-primary border-none">
             <div className="space-y-8">
                <div className="inline-flex px-6 py-3 bg-black text-primary text-technical leading-none italic">STATUS_READY</div>
                <h2 className="text-9xl lg:text-[11rem] text-impact text-black leading-[0.8] italic">ENTER<br />ARENA</h2>
             </div>
             <div className="flex items-end justify-between mt-20">
                <p className="text-lg font-black text-black/60 max-w-[280px] uppercase italic tracking-tight leading-none">INITIATE NEURAL KNOWLEDGE CHALLENGE_01</p>
                <div className="w-24 h-24 rounded-none bg-black flex items-center justify-center text-primary group-hover:scale-110 transition-all duration-500 shadow-2xl">
                  <ArrowUpRight className="w-12 h-12" />
                </div>
             </div>
          </Link>

          {/* ASSET MODULES */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-10">
             <div className="bento-card p-12 flex flex-col justify-between hover:border-primary transition-all duration-500 animate-in slide-in-from-right-12 bg-white/[0.04] group border-2">
                <div className="flex items-center justify-between">
                   <Coins className="w-12 h-12 text-yellow-500 transition-transform group-hover:rotate-12 duration-500" />
                   <ChevronRight className="w-6 h-6 text-white/20" />
                </div>
                <div>
                   <p className="text-technical text-white/20 mb-4 italic">CREDITS_BALANCE</p>
                   <h3 className="text-6xl text-impact text-white">{data.coins.toLocaleString()}</h3>
                </div>
             </div>
             <div className="bento-card p-12 flex flex-col justify-between group bg-zinc-900 transition-all duration-500 animate-in slide-in-from-right-12 border-none hover:bg-zinc-800">
                <div className="flex items-center justify-between">
                   <Ticket className="w-12 h-12 text-secondary group-hover:text-white transition-transform group-hover:scale-110 duration-500" />
                   <ChevronRight className="w-6 h-6 text-white/10" />
                </div>
                <div>
                   <p className="text-technical text-white/20 mb-4 italic uppercase">ARENA_PASSES</p>
                   <h3 className="text-6xl text-impact text-white">{data.tickets}</h3>
                </div>
             </div>
          </div>
        </div>

        {/* SECOND ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Link href="/events" className="lg:col-span-8 bento-card relative min-h-[500px] group animate-in slide-in-from-bottom-12 duration-1000 border-white/5 border-2">
             <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
             <img src="https://picsum.photos/seed/event99/1600/600" alt="Event" className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-105" />
             <div className="relative z-20 p-16 h-full flex flex-col justify-between items-start">
                <div className="flex items-center gap-8">
                   <div className="px-8 py-3 bg-primary text-black text-technical animate-pulse leading-none">LIVE_GRAND_SLAM</div>
                   <div className="px-8 py-3 bg-black/60 text-white text-technical border border-white/20 backdrop-blur-md leading-none uppercase">CIRCUIT_NODES</div>
                </div>
                <div className="space-y-6">
                   <h3 className="text-8xl lg:text-9xl text-impact text-white leading-none">GLOBAL CIRCUIT</h3>
                   <p className="text-technical text-white/40 tracking-[0.5em] italic">WIN EXCLUSIVE REWARDS IN THE WORLD ARENA</p>
                </div>
             </div>
          </Link>

          <Link href="/leaderboards" className="lg:col-span-4 bento-card p-16 flex flex-col justify-between group bg-white transition-all duration-700 animate-in slide-in-from-bottom-12 border-none glow-secondary">
             <Trophy className="w-20 h-20 text-black group-hover:scale-110 transition-transform duration-500" />
             <div className="mt-32 space-y-6">
                <h4 className="text-7xl text-impact text-black">RANKINGS</h4>
                <p className="text-lg font-black text-black/40 uppercase tracking-widest leading-none italic">GLOBAL POSITION: #42</p>
             </div>
          </Link>
        </div>

      </main>
    </SceneContainer>
  );
}