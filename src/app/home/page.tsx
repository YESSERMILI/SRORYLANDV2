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
  Flame
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      <main className="max-w-6xl mx-auto p-4 md:p-8 lg:p-12 flex flex-col gap-8 w-full animate-in fade-in duration-700">
        
        {/* TOP STATUS BAR */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-technical">STATUS: ONLINE</p>
              <h1 className="text-2xl md:text-3xl text-impact text-white">COMMAND_CENTER</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button onClick={logout} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-destructive/10 hover:text-destructive transition-all">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* MAIN DASHBOARD */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* USER PROFILE NODE */}
          <div className="md:col-span-5 lg:col-span-4 hud-glass p-8 rounded-[2.5rem] flex flex-col justify-between hud-border">
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-[2rem] border-2 border-primary/30 p-1 relative bg-black/40 overflow-hidden shadow-2xl">
                  <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover rounded-[1.7rem]" />
                  <div className="absolute -bottom-1 -right-1 bg-primary text-black text-[10px] font-black px-2 py-0.5 rounded italic">LVL {data.level}</div>
                </div>
                <div className="space-y-1">
                  <h2 className="text-2xl text-impact text-white leading-tight">{data.username}</h2>
                  <div className="flex items-center gap-2 text-primary font-mono text-[9px] uppercase tracking-wider">
                    <Flame className="w-3.5 h-3.5" />
                    {data.streak} DAY STREAK
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-technical text-[9px]">
                  <span>XP_PROGRESS</span>
                  <span className="text-white/60">{data.xp % 1000} / 1000</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-1000 shadow-[0_0_15px_rgba(6,182,212,0.6)]" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/5 mt-8">
              <div className="space-y-1">
                <p className="text-technical">MATCHES</p>
                <p className="text-2xl text-impact text-white">{data.stats.battles}</p>
              </div>
              <div className="space-y-1">
                <p className="text-technical">WIN_RATE</p>
                <p className="text-2xl text-impact text-secondary">{data.stats.winRate}%</p>
              </div>
            </div>
          </div>

          {/* INSTANT ARENA ACTION */}
          <Link href="/play" className="md:col-span-7 lg:col-span-5 relative hud-glass p-10 rounded-[2.5rem] flex flex-col justify-between overflow-hidden group bg-primary/5 hud-border hover:scale-[1.01] transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
            
            <div className="space-y-6 relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.4)] group-hover:scale-110 transition-transform">
                <Zap className="w-7 h-7 text-black fill-black" />
              </div>
              <div className="space-y-1">
                <span className="text-technical">MISSION_READY</span>
                <h3 className="text-6xl md:text-8xl text-impact text-white">PLAY<br/>NOW</h3>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-12 relative z-10">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 border border-white/10 text-[9px] font-mono text-white/40">
                <Globe className="w-3.5 h-3.5 text-primary animate-pulse" />
                14.2K PLAYERS_SYNCED
              </div>
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-primary group-hover:text-black group-hover:border-primary transition-all">
                <ArrowUpRight className="w-6 h-6" />
              </div>
            </div>
          </Link>

          {/* ASSET BALANCES */}
          <div className="md:col-span-12 lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="hud-glass p-8 rounded-3xl flex flex-col justify-center gap-2 border-secondary/10 bg-secondary/5 group hover:border-secondary/40 transition-all">
              <div className="flex items-center justify-between">
                <Coins className="w-6 h-6 text-secondary" />
                <span className="text-technical text-secondary/60">CREDITS</span>
              </div>
              <p className="text-3xl text-impact text-white">{data.coins.toLocaleString()}</p>
            </div>
            
            <div className="hud-glass p-8 rounded-3xl flex flex-col justify-center gap-2 border-primary/10 bg-primary/5 group hover:border-primary/40 transition-all">
              <div className="flex items-center justify-between">
                <Ticket className="w-6 h-6 text-primary" />
                <span className="text-technical text-primary/60">PASSES</span>
              </div>
              <p className="text-3xl text-impact text-white">{data.tickets}</p>
            </div>
          </div>
        </div>

        {/* RECENT HIGHLIGHTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
          <Link href="/events" className="hud-glass relative h-52 rounded-[2.5rem] overflow-hidden group hud-border">
            <img src="https://picsum.photos/seed/cyber/1200/500" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-all duration-1000 grayscale group-hover:grayscale-0" alt="Events" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent p-10 flex flex-col justify-between z-10">
              <div className="space-y-2">
                <div className="inline-flex px-3 py-1 rounded bg-secondary/20 border border-secondary/40 text-secondary text-[10px] font-black uppercase italic">LIVE_CIRCUIT</div>
                <h3 className="text-4xl text-impact text-white">GLOBAL_SLAM</h3>
              </div>
              <div className="flex items-center gap-3">
                 <span className="text-technical">WIN_RARE_ASSETS</span>
                 <ArrowUpRight className="w-4 h-4 text-primary" />
              </div>
            </div>
          </Link>

          <Link href="/leaderboards" className="hud-glass p-10 rounded-[2.5rem] flex items-center justify-between group hud-border">
            <div className="space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                <Trophy className="w-7 h-7 text-white group-hover:text-black" />
              </div>
              <div>
                <p className="text-technical">GLOBAL_RANK</p>
                <h4 className="text-3xl text-impact text-white">TOP 4%</h4>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-white/40 block mb-1">DIVISION</span>
              <span className="text-4xl text-impact text-primary italic">{data.rank}</span>
            </div>
          </Link>
        </div>

      </main>
    </SceneContainer>
  );
}
