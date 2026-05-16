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
  Activity
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-12 bg-black">
      <NavBar />
      
      <main className="w-full max-w-[1600px] mx-auto p-6 lg:p-12 flex flex-col gap-12">
        
        {/* DASHBOARD HEADER */}
        <header className="flex flex-col md:flex-row items-end justify-between gap-10 px-2 animate-in fade-in slide-in-from-top-10 duration-1000">
           <div className="space-y-4">
              <span className="text-technical text-primary tracking-[0.6em]">System Active :: Node_X99</span>
              <h1 className="text-7xl lg:text-[9rem] text-impact text-white leading-[0.85]">COMMAND<br/>CENTER</h1>
           </div>
           <button onClick={logout} className="flex items-center gap-6 px-10 py-5 bento-card bg-destructive/5 border-destructive/20 text-destructive hover:bg-destructive hover:text-white transition-all group border-4">
              <span className="text-technical tracking-[0.4em] uppercase">Log Out</span>
              <LogOut className="w-6 h-6 transition-transform group-hover:translate-x-2" />
           </button>
        </header>

        {/* 12-COLUMN BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* PROFILE MODULE */}
          <div className="lg:col-span-4 bento-card bg-secondary p-10 flex flex-col justify-between animate-in slide-in-from-left-12 duration-1000 group border-none glow-secondary">
             <div className="flex items-start justify-between relative z-10">
                <div className="w-28 h-28 bento-card border-white/20 p-1.5 bg-black shadow-2xl transition-transform group-hover:scale-110 duration-500">
                  <img src={data.avatar} alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="text-right">
                   <p className="text-technical text-black/60 mb-2 uppercase tracking-widest">Division</p>
                   <p className="text-4xl text-impact text-black leading-none">{data.rank}</p>
                </div>
             </div>
             <div className="mt-16 space-y-6 relative z-10">
                <h2 className="text-6xl text-impact text-white leading-none tracking-tight italic">{data.username}</h2>
                <div className="flex items-center gap-6">
                   <span className="text-lg font-black text-black uppercase tracking-[0.3em] italic leading-none">LVL {data.level}</span>
                   <div className="h-3 flex-1 bg-black/20 relative overflow-hidden bento-card border-none">
                      <div className="absolute inset-0 bg-white shadow-[0_0_20px_white]" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                   </div>
                </div>
             </div>
          </div>

          {/* MAIN ARENA ENTRY */}
          <Link href="/play" className="lg:col-span-5 bento-card bg-primary p-10 flex flex-col justify-between group animate-in zoom-in-95 duration-1000 glow-primary border-none">
             <div className="space-y-6">
                <div className="inline-flex px-5 py-2 bg-black text-primary text-technical leading-none italic uppercase tracking-[0.4em]">Status_Ready</div>
                <h2 className="text-8xl lg:text-[9rem] text-impact text-black leading-[0.8] italic">ENTER<br />ARENA</h2>
             </div>
             <div className="flex items-end justify-between mt-12">
                <p className="text-base font-black text-black/60 max-w-[240px] uppercase italic tracking-tight leading-tight">Initiate Neural Knowledge Challenge Protocol_01</p>
                <div className="w-20 h-20 rounded-none bg-black flex items-center justify-center text-primary group-hover:scale-110 transition-all duration-500 shadow-2xl">
                  <ArrowUpRight className="w-10 h-10" />
                </div>
             </div>
          </Link>

          {/* ASSET MODULES */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-8">
             <div className="bento-card p-10 flex flex-col justify-between hover:border-primary transition-all duration-500 animate-in slide-in-from-right-12 bg-white/[0.04] group border-4">
                <div className="flex items-center justify-between">
                   <Coins className="w-10 h-10 text-yellow-500 transition-transform group-hover:rotate-12 duration-500" />
                   <ChevronRight className="w-6 h-6 text-white/20" />
                </div>
                <div>
                   <p className="text-technical text-white/20 mb-3 italic uppercase tracking-[0.3em]">Credits Balance</p>
                   <h3 className="text-5xl text-impact text-white">999.9M</h3>
                </div>
             </div>
             <div className="bento-card p-10 flex flex-col justify-between group bg-zinc-900 transition-all duration-500 animate-in slide-in-from-right-12 border-none hover:bg-zinc-800">
                <div className="flex items-center justify-between">
                   <Ticket className="w-10 h-10 text-secondary group-hover:text-white transition-transform group-hover:scale-110 duration-500" />
                   <ChevronRight className="w-6 h-6 text-white/10" />
                </div>
                <div>
                   <p className="text-technical text-white/20 mb-3 italic uppercase tracking-[0.3em]">Arena Passes</p>
                   <h3 className="text-5xl text-impact text-white">{data.tickets}</h3>
                </div>
             </div>
          </div>
        </div>

        {/* SECOND ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Link href="/events" className="lg:col-span-8 bento-card relative min-h-[450px] group animate-in slide-in-from-bottom-12 duration-1000 border-white/5 border-4">
             <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
             <img src="https://picsum.photos/seed/event99/1600/600" alt="Event" className="absolute inset-0 w-full h-full object-cover grayscale opacity-20 group-hover:opacity-50 transition-all duration-1000 group-hover:scale-105" />
             <div className="relative z-20 p-12 h-full flex flex-col justify-between items-start">
                <div className="flex items-center gap-6">
                   <div className="px-6 py-2 bg-primary text-black text-technical animate-pulse leading-none uppercase tracking-[0.4em]">Live_Grand_Slam</div>
                   <div className="px-6 py-2 bg-black/60 text-white text-technical border border-white/20 backdrop-blur-md leading-none uppercase tracking-[0.4em]">Circuit Nodes</div>
                </div>
                <div className="space-y-4">
                   <h3 className="text-7xl lg:text-[8rem] text-impact text-white leading-none tracking-tighter">GLOBAL CIRCUIT</h3>
                   <p className="text-technical text-white/40 tracking-[0.4em] italic uppercase">Win Elite Rewards in the World Arena</p>
                </div>
             </div>
          </Link>

          <Link href="/leaderboards" className="lg:col-span-4 bento-card p-12 flex flex-col justify-between group bg-white transition-all duration-700 animate-in slide-in-from-bottom-12 border-none glow-secondary">
             <Trophy className="w-16 h-16 text-black group-hover:scale-110 transition-transform duration-500" />
             <div className="mt-24 space-y-4">
                <h4 className="text-6xl text-impact text-black italic">RANKINGS</h4>
                <p className="text-base font-black text-black/40 uppercase tracking-[0.3em] leading-none italic">Global Position: #42</p>
             </div>
          </Link>
        </div>

      </main>
    </SceneContainer>
  );
}