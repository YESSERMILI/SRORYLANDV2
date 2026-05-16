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
  Shield,
  Activity,
  Globe,
  LayoutGrid
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-12 flex flex-col gap-10 w-full animate-in fade-in duration-700">
        
        {/* HUD HEADER */}
        <header className="flex items-center justify-between py-6">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-technical text-primary">Command_Node_v4.2</p>
              <h1 className="text-4xl font-black italic tracking-tighter text-white uppercase leading-none">Command_Center</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex flex-col items-end">
              <span className="text-technical text-white/40">Global_Rank</span>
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

        {/* DATA GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* USER CARD */}
          <div className="lg:col-span-4 hud-glass p-8 rounded-[2.5rem] flex flex-col justify-between group hud-border">
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-[2rem] border-2 border-primary/30 p-1 relative overflow-hidden bg-black/40">
                  <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover rounded-[1.8rem]" />
                  <div className="absolute -bottom-2 -right-2 bg-primary text-black text-[10px] font-black px-3 py-1 rounded-lg italic">LVL {data.level}</div>
                </div>
                <div className="space-y-1">
                  <h2 className="text-3xl font-black italic text-white tracking-tight">{data.username}</h2>
                  <div className="flex items-center gap-2 text-primary font-mono text-[9px] tracking-[0.2em] uppercase">
                    <Activity className="w-3 h-3" />
                    {data.rank}_Protocol
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-technical text-[9px]">
                  <span>Neural_Progress</span>
                  <span>{data.xp % 1000} / 1000 XP</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-1000 shadow-[0_0_15px_rgba(230,255,0,0.5)]" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/5 mt-8">
              <div className="space-y-1">
                <p className="text-technical">Battles</p>
                <p className="text-2xl font-black italic text-white leading-none">{data.stats.battles}</p>
              </div>
              <div className="space-y-1">
                <p className="text-technical">Precision</p>
                <p className="text-2xl font-black italic text-secondary leading-none">{data.stats.accuracy}%</p>
              </div>
            </div>
          </div>

          {/* ARENA LINK */}
          <Link href="/play" className="lg:col-span-5 relative hud-glass p-10 rounded-[2.5rem] flex flex-col justify-between overflow-hidden group bg-primary/5 hud-border">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
            
            <div className="space-y-8 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-2xl">
                <Zap className="w-8 h-8 text-black fill-black" />
              </div>
              <div className="space-y-2">
                <span className="text-technical text-primary">Link_Arena_Protocol</span>
                <h3 className="text-6xl font-black italic uppercase leading-none tracking-tighter text-white">TACTICAL<br/>ARENA</h3>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-12 relative z-10">
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 border border-white/10 text-[9px] font-mono text-white/40">
                <Globe className="w-3 h-3 text-primary animate-spin-slow" />
                14.2K_NODES_ACTIVE
              </div>
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                <ArrowUpRight className="w-6 h-6" />
              </div>
            </div>
          </Link>

          {/* ASSETS */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-4">
            <div className="hud-glass p-8 rounded-[2rem] flex flex-col justify-center gap-3 border-secondary/10 hover:border-secondary/40 transition-all bg-secondary/5">
              <div className="flex items-center justify-between">
                <Coins className="w-6 h-6 text-secondary" />
                <span className="text-[9px] font-mono text-secondary/40">CREDITS</span>
              </div>
              <p className="text-4xl font-black italic text-white tracking-tighter">{data.coins.toLocaleString()}</p>
            </div>
            
            <div className="hud-glass p-8 rounded-[2rem] flex flex-col justify-center gap-3 border-primary/10 hover:border-primary/40 transition-all bg-primary/5">
              <div className="flex items-center justify-between">
                <Ticket className="w-6 h-6 text-primary" />
                <span className="text-[9px] font-mono text-primary/40">PASSES</span>
              </div>
              <p className="text-4xl font-black italic text-white tracking-tighter">{data.tickets}</p>
            </div>
          </div>
        </div>

        {/* SECONDARY NODES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-20">
          <Link href="/events" className="lg:col-span-8 hud-glass relative min-h-[300px] rounded-[2.5rem] overflow-hidden group hud-border">
            <img src="https://picsum.photos/seed/cyber/1200/500" className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-all duration-1000 grayscale" alt="Event" />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/60 to-transparent p-12 flex flex-col justify-between z-10">
              <div className="space-y-4">
                <div className="inline-flex px-3 py-1 rounded bg-secondary/20 border border-secondary/40 text-secondary text-[9px] font-black uppercase tracking-widest italic animate-pulse">Live_Circuit_Active</div>
                <h3 className="text-5xl font-black italic uppercase text-white leading-none tracking-tighter">GLOBAL_SECTOR</h3>
                <p className="text-technical text-primary/60 italic">Elite Championship Streaming Live</p>
              </div>
              
              <div className="flex items-center gap-12 pt-6 border-t border-white/5">
                <div>
                  <span className="text-technical">Current_Pool</span>
                  <p className="text-2xl font-black italic text-white uppercase">100K_CREDITS</p>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>
            </div>
          </Link>

          <Link href="/leaderboards" className="lg:col-span-4 hud-glass p-12 rounded-[2.5rem] flex flex-col justify-between group hud-border">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary transition-all">
              <Trophy className="w-6 h-6 text-white group-hover:text-black" />
            </div>
            <div className="space-y-4">
              <p className="text-technical text-primary/60">Global_Rankings</p>
              <h4 className="text-4xl font-black italic uppercase text-white leading-none tracking-tighter">Ranking<br/>Hub</h4>
              <div className="flex items-center justify-between text-[10px] font-mono border-t border-white/5 pt-6">
                <span className="text-white/40">MY_STANDING</span>
                <span className="text-primary font-black italic">TOP_4%</span>
              </div>
            </div>
          </Link>
        </div>

      </main>
    </SceneContainer>
  );
}