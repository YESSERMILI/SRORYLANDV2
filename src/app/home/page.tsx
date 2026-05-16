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
  Star,
  Shield,
  Activity,
  Globe
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-12 flex flex-col gap-10 w-full">
        
        {/* STEALTH HEADER */}
        <header className="flex items-center justify-between py-6">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-technical text-primary">Zenith_Protocol_v4</p>
              <h1 className="text-4xl font-black tracking-tighter text-white uppercase leading-none">Command Center</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex flex-col items-end">
              <span className="text-technical">Global_Rank</span>
              <span className="text-2xl font-black italic text-primary">#1,452</span>
            </div>
            <button 
              onClick={logout} 
              className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-destructive/10 hover:text-destructive transition-all"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* PRISM BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* USER IDENTITY */}
          <div className="lg:col-span-4 prism-card p-8 flex flex-col justify-between group">
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-[2rem] border-2 border-primary/30 p-1 relative overflow-hidden bg-black/40">
                  <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover rounded-[1.8rem]" />
                  <div className="absolute -bottom-2 -right-2 bg-primary text-white text-[10px] font-black px-3 py-1 rounded-lg">LVL {data.level}</div>
                </div>
                <div>
                  <h2 className="text-2xl font-black text-white leading-tight">{data.username}</h2>
                  <div className="flex items-center gap-2 text-primary font-mono text-[9px] tracking-[0.2em] uppercase mt-1">
                    <Activity className="w-3 h-3" />
                    {data.rank} PROTOCOL
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-technical text-[9px]">
                  <span>Syncing_Neural_Path</span>
                  <span>{data.xp % 1000} / 1000 XP</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-1000 shadow-[0_0_15px_rgba(139,92,246,0.5)]" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/5 mt-8">
              <div className="space-y-1 text-center lg:text-left">
                <p className="text-technical">Battles</p>
                <p className="text-xl font-black text-white">{data.stats.battles}</p>
              </div>
              <div className="space-y-1 text-center lg:text-left">
                <p className="text-technical">Precision</p>
                <p className="text-xl font-black text-accent">{data.stats.accuracy}%</p>
              </div>
            </div>
          </div>

          {/* ARENA ACCESS */}
          <Link href="/play" className="lg:col-span-5 relative prism-card p-10 flex flex-col justify-between overflow-hidden group bg-primary/10 border-primary/20">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
            
            <div className="space-y-8 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-2xl">
                <Zap className="w-8 h-8 text-white fill-white" />
              </div>
              <div className="space-y-2">
                <span className="text-technical text-primary/60">Initialize_Arena_Session</span>
                <h3 className="text-6xl font-black uppercase leading-none tracking-tighter text-white">ARENA<br/>ACCESS</h3>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-12 relative z-10">
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 border border-white/10 text-[9px] font-mono text-white/40">
                <Globe className="w-3 h-3 text-primary animate-spin-slow" />
                14.2K_NODES_LIVE
              </div>
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ArrowUpRight className="w-6 h-6" />
              </div>
            </div>
          </Link>

          {/* ASSETS */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-4">
            <Link href="/rewards" className="prism-card p-8 flex flex-col justify-center gap-3 border-accent/10 hover:border-accent/40 bg-accent/[0.02]">
              <div className="flex items-center justify-between">
                <Coins className="w-6 h-6 text-accent" />
                <span className="text-[9px] font-mono text-accent/40">CREDITS</span>
              </div>
              <p className="text-4xl font-black text-white">{data.coins.toLocaleString()}</p>
            </Link>
            
            <Link href="/rewards" className="prism-card p-8 flex flex-col justify-center gap-3 border-secondary/10 hover:border-secondary/40 bg-secondary/[0.02]">
              <div className="flex items-center justify-between">
                <Ticket className="w-6 h-6 text-secondary" />
                <span className="text-[9px] font-mono text-secondary/40">PASSES</span>
              </div>
              <p className="text-4xl font-black text-white">{data.tickets}</p>
            </Link>
          </div>
        </div>

        {/* FEED GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-20">
          <Link href="/events" className="lg:col-span-8 prism-card relative min-h-[300px] overflow-hidden group">
            <img src="https://picsum.photos/seed/cyber/1200/500" className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 group-hover:scale-105 transition-all duration-1000 grayscale" alt="Event" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent p-10 flex flex-col justify-between z-10">
              <div className="space-y-4">
                <div className="inline-flex px-3 py-1 rounded-lg bg-secondary/20 border border-secondary/40 text-secondary text-[9px] font-black uppercase tracking-widest italic animate-stealth">Live_Circuit_Active</div>
                <h3 className="text-5xl font-black uppercase text-white leading-none tracking-tighter">GLOBAL_CORE</h3>
                <p className="text-technical text-primary">SECTOR_42 CHAMPIONSHIP STREAMING</p>
              </div>
              
              <div className="flex items-center gap-8">
                <div>
                  <span className="text-technical">Reward_Pool</span>
                  <p className="text-2xl font-black text-white uppercase italic">100K Credits</p>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>
            </div>
          </Link>

          <Link href="/leaderboards" className="lg:col-span-4 prism-card p-10 flex flex-col justify-between group">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary transition-all">
              <Trophy className="w-6 h-6 text-white group-hover:text-primary" />
            </div>
            <div className="space-y-4">
              <p className="text-technical text-primary">Network_Rankings</p>
              <h4 className="text-4xl font-black uppercase text-white leading-none tracking-tighter">Ranking<br/>Protocol</h4>
              <div className="flex items-center justify-between text-[10px] font-mono border-t border-white/5 pt-4">
                <span className="text-white/40 uppercase">Your Position</span>
                <span className="text-primary font-bold">#1,452</span>
              </div>
            </div>
          </Link>
        </div>

      </main>
    </SceneContainer>
  );
}