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
  Activity,
  LayoutDashboard,
  Flame,
  Star
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-12 flex flex-col gap-12 w-full">
        
        {/* SOLARIS HEADER */}
        <header className="flex items-center justify-between border-b-4 border-primary/20 pb-10">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-primary flex items-center justify-center shadow-[4px_4px_0px_rgba(255,255,255,0.1)]">
              <LayoutDashboard className="w-8 h-8 text-black" />
            </div>
            <div className="flex flex-col">
              <span className="text-technical text-primary">System_V02_Solaris</span>
              <h1 className="text-5xl font-black uppercase tracking-tighter text-white leading-none">COMMAND</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-10">
            <div className="hidden lg:flex flex-col items-end">
              <span className="text-technical">Global_Rank</span>
              <span className="text-3xl font-black italic text-primary leading-none">#1,452</span>
            </div>
            <button 
              onClick={logout} 
              className="p-4 bg-white/5 border-2 border-white/10 text-white hover:bg-secondary hover:text-white transition-all active:scale-95"
            >
              <LogOut className="w-6 h-6" />
            </button>
          </div>
        </header>

        {/* SOLARIS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* USER NODE */}
          <div className="lg:col-span-4 solaris-card p-10 flex flex-col justify-between group">
            <div className="space-y-10">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 border-4 border-primary p-1 bg-slate-900 relative">
                  <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                  <div className="absolute -bottom-4 -right-4 bg-primary text-black text-sm font-black px-3 py-1 italic">LVL {data.level}</div>
                </div>
                <div>
                  <h2 className="text-3xl font-black uppercase text-white leading-none mb-2">{data.username}</h2>
                  <div className="flex items-center gap-2 text-primary font-mono text-[10px] tracking-widest">
                    <Star className="w-3 h-3 fill-primary" />
                    {data.rank} PROTOCOL
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-technical">
                  <span>Progress</span>
                  <span className="text-primary">{data.xp % 1000} / 1000</span>
                </div>
                <div className="h-3 w-full bg-slate-900 border-2 border-white/5 p-0.5">
                  <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-10 border-t-2 border-white/5 mt-10">
              <div className="space-y-1">
                <p className="text-technical">Battles</p>
                <p className="text-2xl font-black text-white">{data.stats.battles}</p>
              </div>
              <div className="space-y-1">
                <p className="text-technical">Accuracy</p>
                <p className="text-2xl font-black text-primary">{data.stats.accuracy}%</p>
              </div>
            </div>
          </div>

          {/* MAIN ACTION */}
          <Link href="/play" className="lg:col-span-5 bg-primary p-12 shadow-[12px_12px_0px_rgba(255,255,255,0.05)] hover:shadow-[16px_16px_0px_rgba(245,158,11,0.2)] hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all flex flex-col justify-between group">
            <div className="space-y-8">
              <div className="w-20 h-20 bg-black flex items-center justify-center">
                <Zap className="w-12 h-12 text-primary fill-primary" />
              </div>
              <div className="space-y-2">
                <span className="text-technical text-black/60">Mission_Start_Link</span>
                <h3 className="text-8xl font-black uppercase leading-[0.8] text-black tracking-tighter">ARENA<br/>ACCESS</h3>
              </div>
              <p className="text-sm text-black/60 font-bold uppercase leading-tight max-w-[240px]">
                Initialize cognitive link. Extract rewards from the global knowledge network.
              </p>
            </div>
            
            <div className="flex items-center justify-between mt-12">
              <div className="bg-black/20 px-6 py-2 text-[10px] font-black text-black italic">
                14.2K_NODES_ACTIVE
              </div>
              <ArrowUpRight className="w-10 h-10 text-black group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
            </div>
          </Link>

          {/* ASSETS */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-6">
            <Link href="/rewards" className="solaris-card p-10 flex flex-col justify-center gap-4 group border-primary/20">
              <Coins className="w-8 h-8 text-primary" />
              <div>
                <p className="text-technical">Credits</p>
                <p className="text-4xl font-black text-white group-hover:text-primary transition-colors">{data.coins.toLocaleString()}</p>
              </div>
            </Link>
            
            <Link href="/rewards" className="solaris-card p-10 flex flex-col justify-center gap-4 group border-secondary/20">
              <Ticket className="w-8 h-8 text-secondary" />
              <div>
                <p className="text-technical">Passes</p>
                <p className="text-4xl font-black text-white group-hover:text-secondary transition-colors">{data.tickets}</p>
              </div>
            </Link>
          </div>
        </div>

        {/* FOOTER GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <Link href="/events" className="lg:col-span-8 solaris-card relative min-h-[340px] overflow-hidden group">
            <img src="https://picsum.photos/seed/mars/1200/500" className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-30 group-hover:scale-105 transition-all duration-1000 grayscale" alt="Event" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent p-12 flex flex-col justify-between z-10">
              <div className="space-y-6">
                <div className="inline-flex px-4 py-1 bg-primary text-black text-[10px] font-black uppercase italic">LIVE_CIRCUIT</div>
                <div className="space-y-2">
                  <h3 className="text-7xl font-black uppercase text-white leading-none tracking-tighter">GLOBAL_CORE</h3>
                  <p className="text-technical text-primary">SECTOR_42 CHAMPIONSHIP ACTIVE</p>
                </div>
              </div>
              
              <div className="flex items-center gap-10">
                <div className="flex flex-col">
                  <span className="text-technical">Prize_Pool</span>
                  <p className="text-3xl font-black text-white">100K CREDITS</p>
                </div>
                <div className="w-14 h-14 bg-white/5 border-2 border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                  <ArrowUpRight className="w-8 h-8" />
                </div>
              </div>
            </div>
          </Link>

          <Link href="/leaderboards" className="lg:col-span-4 solaris-card p-12 flex flex-col justify-between group">
            <div className="w-16 h-16 bg-slate-900 border-2 border-white/10 flex items-center justify-center group-hover:border-primary transition-all">
              <Trophy className="w-8 h-8 text-white group-hover:text-primary" />
            </div>
            <div className="space-y-4">
              <span className="text-technical text-primary">Rankings</span>
              <h4 className="text-5xl font-black uppercase text-white leading-none">NETWORK</h4>
              <p className="text-technical">Your Standing: #1,452</p>
            </div>
          </Link>
        </div>

      </main>
    </SceneContainer>
  );
}
