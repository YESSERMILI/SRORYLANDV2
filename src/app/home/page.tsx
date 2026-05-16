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
  Activity,
  Star,
  Target
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="lg:pl-28 pb-32 lg:pb-12 bg-background">
      <NavBar />
      
      <main className="w-full max-w-7xl mx-auto p-6 lg:p-12 flex flex-col gap-12">
        
        {/* HEADER */}
        <header className="flex flex-col md:flex-row items-end justify-between gap-8 px-2 animate-in fade-in slide-in-from-top-4 duration-1000">
           <div className="space-y-4">
              <span className="text-technical text-primary">SYSTEM_ACTIVE</span>
              <h1 className="text-6xl lg:text-8xl text-impact text-white">DASHBOARD</h1>
           </div>
           <div className="flex items-center gap-4">
              <button onClick={logout} className="flex items-center gap-6 px-8 py-4 bento-card bg-destructive/10 border-destructive/30 text-destructive hover:bg-destructive hover:text-white transition-all group">
                 <span className="text-technical tracking-widest uppercase">LOG OUT</span>
                 <LogOut className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
           </div>
        </header>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* PROFILE CARD */}
          <div className="lg:col-span-4 bento-card bg-secondary/10 border-secondary/20 p-12 flex flex-col justify-between animate-in slide-in-from-left-8 duration-1000 group">
             <div className="flex items-start justify-between relative z-10">
                <div className="w-28 h-28 bento-card border-white/20 p-1.5 bg-black/60 shadow-2xl transition-transform group-hover:scale-105 duration-500">
                  <img src={data.avatar} alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="text-right">
                   <p className="text-technical text-white/40 mb-2">DIVISION</p>
                   <p className="text-3xl text-impact text-secondary">{data.rank}</p>
                </div>
             </div>
             <div className="mt-16 space-y-6 relative z-10">
                <h2 className="text-6xl text-impact text-white leading-none">{data.username}</h2>
                <div className="flex items-center gap-6">
                   <span className="text-sm font-black text-secondary uppercase tracking-[0.4em] italic leading-none">LVL {data.level}</span>
                   <div className="h-2.5 flex-1 bg-white/5 relative overflow-hidden bento-card border-none">
                      <div className="absolute inset-0 bg-secondary transition-all duration-1000 shadow-[0_0_30px_rgba(168,85,247,0.7)]" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                   </div>
                </div>
             </div>
             <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-secondary/15 blur-[120px] pointer-events-none group-hover:bg-secondary/25 transition-all duration-700" />
          </div>

          {/* PLAY CARD */}
          <Link href="/play" className="lg:col-span-5 bento-card bg-primary p-12 flex flex-col justify-between group animate-in zoom-in-95 duration-1000 glow-primary border-none">
             <div className="space-y-6">
                <div className="inline-flex px-5 py-2 bg-black text-primary text-technical leading-none">MISSION_READY</div>
                <h2 className="text-8xl lg:text-9xl text-impact text-black leading-none italic">ENTER<br />ARENA</h2>
             </div>
             <div className="flex items-end justify-between mt-16">
                <p className="text-sm font-black text-black/60 max-w-[220px] uppercase italic tracking-tight leading-tight">CHALLENGE YOUR SPEED AND LOGIC PROTOCOLS NOW.</p>
                <div className="w-20 h-20 rounded-full bg-black flex items-center justify-center text-primary group-hover:scale-110 transition-all duration-500 shadow-2xl">
                  <ArrowUpRight className="w-10 h-10" />
                </div>
             </div>
          </Link>

          {/* ASSETS */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-8">
             <div className="bento-card p-10 flex flex-col justify-between hover:border-primary transition-all duration-500 animate-in slide-in-from-right-8 bg-white/[0.04] group">
                <div className="flex items-center justify-between">
                   <Coins className="w-10 h-10 text-yellow-500 transition-transform group-hover:rotate-12 duration-500" />
                   <ChevronRight className="w-5 h-5 text-white/20" />
                </div>
                <div>
                   <p className="text-technical text-white/20 mb-2">CREDITS</p>
                   <h3 className="text-5xl text-impact text-white">{data.coins.toLocaleString()}</h3>
                </div>
             </div>
             <div className="bento-card p-10 flex flex-col justify-between group hover:bg-secondary transition-all duration-500 animate-in slide-in-from-right-8 bg-white/[0.04] hover:glow-secondary border-none">
                <div className="flex items-center justify-between">
                   <Ticket className="w-10 h-10 text-secondary group-hover:text-black transition-transform group-hover:scale-110 duration-500" />
                   <ChevronRight className="w-5 h-5 text-white/10 group-hover:text-black/40" />
                </div>
                <div>
                   <p className="text-technical text-white/20 mb-2 group-hover:text-black/40">ARENA PASSES</p>
                   <h3 className="text-5xl text-impact text-white group-hover:text-black">{data.tickets}</h3>
                </div>
             </div>
          </div>
        </div>

        {/* SECOND ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Link href="/events" className="lg:col-span-8 bento-card relative min-h-[400px] group animate-in slide-in-from-bottom-8 duration-1000 border-white/10">
             <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
             <img src="https://picsum.photos/seed/event99/1400/500" alt="Event" className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:opacity-70 transition-all duration-1000 group-hover:scale-105" />
             <div className="relative z-20 p-12 h-full flex flex-col justify-between items-start">
                <div className="flex items-center gap-6">
                   <div className="px-6 py-2 bg-primary text-black text-technical animate-pulse leading-none">LIVE_EVENT</div>
                   <div className="px-6 py-2 bg-black/60 text-white text-technical border border-white/10 backdrop-blur-md leading-none">GRAND_CIRCUIT</div>
                </div>
                <div className="space-y-4">
                   <h3 className="text-7xl lg:text-8xl text-impact text-white leading-none">TOURNAMENT_CENTRAL</h3>
                   <p className="text-technical text-white/40 tracking-[0.4em]">WIN EXCLUSIVE REWARDS IN THE ELITE CIRCUIT</p>
                </div>
             </div>
          </Link>

          <Link href="/leaderboards" className="lg:col-span-4 bento-card p-12 flex flex-col justify-between group hover:bg-white transition-all duration-700 animate-in slide-in-from-bottom-8 bg-white/[0.04] border-none">
             <Trophy className="w-16 h-16 text-secondary group-hover:text-black transition-transform group-hover:scale-110 duration-500" />
             <div className="mt-24 space-y-4">
                <h4 className="text-6xl text-impact text-white group-hover:text-black">RANKINGS</h4>
                <p className="text-sm font-black text-white/30 uppercase tracking-widest group-hover:text-black/60 leading-none">WORLDWIDE POSITION: #42</p>
             </div>
          </Link>
        </div>

      </main>
    </SceneContainer>
  );
}