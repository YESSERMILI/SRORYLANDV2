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
  Settings
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      <main className="max-w-6xl mx-auto p-4 md:p-8 lg:p-12 flex flex-col gap-8 w-full animate-in fade-in duration-700">
        
        {/* HEADER */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-technical text-primary">Status: Online</p>
              <h1 className="text-2xl md:text-3xl font-black italic tracking-tighter text-white uppercase leading-none">Command Center</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={logout} 
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-destructive/10 hover:text-destructive transition-all"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* DASHBOARD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* USER INFO */}
          <div className="md:col-span-5 lg:col-span-4 hud-glass p-6 md:p-8 rounded-3xl flex flex-col justify-between group hud-border">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl border-2 border-primary/30 p-1 relative bg-black/40 overflow-hidden">
                  <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover rounded-xl" />
                  <div className="absolute -bottom-1 -right-1 bg-primary text-black text-[9px] font-black px-2 py-0.5 rounded italic">LVL {data.level}</div>
                </div>
                <div className="space-y-1">
                  <h2 className="text-2xl font-black italic text-white tracking-tight">{data.username}</h2>
                  <div className="flex items-center gap-2 text-primary font-mono text-[8px] uppercase">
                    <Activity className="w-3 h-3" />
                    {data.rank} Rank
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-technical text-[8px]">
                  <span>Progress to Level {data.level + 1}</span>
                  <span>{data.xp % 1000} / 1000 XP</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5 mt-6">
              <div className="space-y-0.5">
                <p className="text-technical">Matches</p>
                <p className="text-xl font-black italic text-white leading-none">{data.stats.battles}</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-technical">Win Rate</p>
                <p className="text-xl font-black italic text-secondary leading-none">{data.stats.winRate}%</p>
              </div>
            </div>
          </div>

          {/* PLAY BUTTON */}
          <Link href="/play" className="md:col-span-7 lg:col-span-5 relative hud-glass p-8 md:p-10 rounded-3xl flex flex-col justify-between overflow-hidden group bg-primary/5 hud-border">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
            
            <div className="space-y-6 relative z-10">
              <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center shadow-xl">
                <Zap className="w-7 h-7 text-black fill-black" />
              </div>
              <div className="space-y-1">
                <span className="text-technical text-primary">Enter the Arena</span>
                <h3 className="text-5xl md:text-6xl font-black italic uppercase leading-none tracking-tighter text-white">PLAY<br/>NOW</h3>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-8 relative z-10">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 border border-white/10 text-[8px] font-mono text-white/40">
                <Globe className="w-3 h-3 text-primary animate-spin-slow" />
                14.2K PLAYERS ONLINE
              </div>
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </Link>

          {/* CURRENCY */}
          <div className="md:col-span-12 lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="hud-glass p-6 rounded-2xl flex flex-col justify-center gap-2 border-secondary/10 bg-secondary/5">
              <div className="flex items-center justify-between">
                <Coins className="w-5 h-5 text-secondary" />
                <span className="text-technical">Credits</span>
              </div>
              <p className="text-3xl font-black italic text-white tracking-tighter">{data.coins.toLocaleString()}</p>
            </div>
            
            <div className="hud-glass p-6 rounded-2xl flex flex-col justify-center gap-2 border-primary/10 bg-primary/5">
              <div className="flex items-center justify-between">
                <Ticket className="w-5 h-5 text-primary" />
                <span className="text-technical">Passes</span>
              </div>
              <p className="text-3xl font-black italic text-white tracking-tighter">{data.tickets}</p>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
          <Link href="/events" className="hud-glass relative h-48 rounded-3xl overflow-hidden group hud-border">
            <img src="https://picsum.photos/seed/cyber/1200/500" className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-all duration-1000 grayscale" alt="Events" />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent p-8 flex flex-col justify-between z-10">
              <div className="space-y-2">
                <div className="inline-flex px-2 py-0.5 rounded bg-secondary/20 border border-secondary/40 text-secondary text-[8px] font-black uppercase italic animate-pulse">Live Tournament</div>
                <h3 className="text-3xl font-black italic uppercase text-white tracking-tighter">GLOBAL SLAM</h3>
              </div>
              <div className="flex items-center gap-3">
                 <span className="text-technical">Win Big Prizes</span>
                 <ArrowUpRight className="w-4 h-4 text-primary" />
              </div>
            </div>
          </Link>

          <Link href="/leaderboards" className="hud-glass p-8 rounded-3xl flex items-center justify-between group hud-border">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary transition-all">
                <Trophy className="w-6 h-6 text-white group-hover:text-black" />
              </div>
              <div>
                <p className="text-technical text-primary/60">Rankings</p>
                <h4 className="text-2xl font-black italic uppercase text-white tracking-tighter">Hall of Fame</h4>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-white/40 block mb-1">MY POSITION</span>
              <span className="text-2xl font-black italic text-primary">TOP 4%</span>
            </div>
          </Link>
        </div>

      </main>
    </SceneContainer>
  );
}