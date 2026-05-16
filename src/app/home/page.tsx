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
  Shield,
  LayoutDashboard,
  Target
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-12 flex flex-col gap-12 w-full">
        
        {/* REFINED HUD HEADER */}
        <header className="flex items-center justify-between border-b border-white/5 pb-10">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center shadow-2xl relative">
              <LayoutDashboard className="w-7 h-7 text-primary" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(0,242,255,0.5)]" />
            </div>
            <div className="flex flex-col">
              <span className="text-technical text-primary">System_Protocol_v4.2</span>
              <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white leading-none">Command_Center</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-10">
            <div className="flex flex-col items-end">
              <span className="text-technical">Global_Node_Rank</span>
              <span className="text-2xl font-black italic text-white leading-none">#1,452</span>
            </div>
            <div className="h-10 w-px bg-white/5" />
            <button 
              onClick={logout} 
              className="p-3 rounded-lg bg-zinc-900 border border-white/10 text-zinc-500 hover:text-secondary hover:border-secondary/20 transition-all active:scale-95"
              title="Terminate Link"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* MAIN HUD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* PROFILE CARD */}
          <div className="lg:col-span-4 hud-glass p-10 rounded-[2rem] hud-border flex flex-col justify-between group">
            <div>
              <div className="flex items-center gap-6 mb-10">
                <div className="w-24 h-24 rounded-2xl border-2 border-primary/20 p-1 bg-black relative shadow-2xl overflow-hidden">
                  <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover rounded-xl opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute -bottom-3 -right-3 bg-primary text-black text-[11px] font-black px-3 py-1 rounded italic shadow-2xl">LVL {data.level}</div>
                </div>
                <div>
                  <h2 className="text-3xl font-black italic uppercase text-white tracking-tighter leading-none mb-3">{data.username}</h2>
                  <div className="flex items-center gap-2 text-primary">
                    <Activity className="w-3 h-3" />
                    <span className="text-technical text-primary opacity-100">{data.rank} Rank</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-technical text-primary/60">
                  <span>Neural_Progress</span>
                  <span>{data.xp % 1000} / 1000</span>
                </div>
                <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden border border-white/5 p-0.5">
                  <div className="h-full bg-primary glow-primary rounded-full transition-all duration-1000" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-10 pt-8 border-t border-white/5">
              <div className="space-y-1">
                <p className="text-technical">Battles</p>
                <p className="text-xl font-black italic text-white">{data.stats.battles}</p>
              </div>
              <div className="space-y-1">
                <p className="text-technical">Accuracy</p>
                <p className="text-xl font-black italic text-primary">{data.stats.accuracy}%</p>
              </div>
            </div>
          </div>

          {/* ARENA ACTION - CENTERPIECE */}
          <Link href="/play" className="lg:col-span-5 hud-glass bg-primary/[0.03] hover:bg-primary/[0.08] transition-all p-12 rounded-[2.5rem] hud-border border-primary/20 flex flex-col justify-between group">
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-primary text-black flex items-center justify-center shadow-[0_0_30px_rgba(0,242,255,0.2)]">
                <Zap className="w-9 h-9 fill-black" />
              </div>
              <div className="space-y-2">
                <span className="text-technical text-primary">Mission_Entry_Module</span>
                <h3 className="text-7xl font-black italic uppercase tracking-tighter leading-[0.85] text-white">Tactical<br/>Arena</h3>
              </div>
              <p className="text-xs text-zinc-500 font-mono uppercase leading-relaxed tracking-wider max-w-[280px] border-l border-primary/20 pl-4">
                Initialize cognitive enhancement protocol. Earn Credits and XP in real-time neural combat.
              </p>
            </div>
            
            <div className="flex items-center justify-between mt-12">
              <div className="flex items-center gap-3 px-5 py-2 rounded-full bg-black/40 border border-white/10 text-[10px] font-mono text-primary italic">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> LIVE_NODES: 14,240
              </div>
              <div className="w-14 h-14 rounded-full border border-primary/40 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all shadow-xl">
                <ArrowUpRight className="w-7 h-7" />
              </div>
            </div>
          </Link>

          {/* ASSET NODES */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-6">
            <Link href="/rewards" className="hud-glass p-10 rounded-[2rem] hud-border border-yellow-500/10 hover:border-yellow-500/40 transition-all flex flex-col justify-center gap-6 group">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                <Coins className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <p className="text-technical">Credits_Sync</p>
                <p className="text-4xl font-black italic text-white tracking-tighter leading-none group-hover:text-yellow-500 transition-colors">{data.coins.toLocaleString()}</p>
              </div>
            </Link>
            
            <Link href="/rewards" className="hud-glass p-10 rounded-[2rem] hud-border border-primary/10 hover:border-primary/40 transition-all flex flex-col justify-center gap-6 group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Ticket className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-technical">Arena_Passes</p>
                <p className="text-4xl font-black italic text-white tracking-tighter leading-none group-hover:text-primary transition-colors">{data.tickets}</p>
              </div>
            </Link>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Link href="/events" className="lg:col-span-8 hud-glass relative min-h-[360px] rounded-[2.5rem] overflow-hidden group hud-border">
            <img src="https://picsum.photos/seed/tech/1200/500" className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 group-hover:scale-105 transition-all duration-1000 grayscale group-hover:grayscale-0" alt="Event" />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent p-12 flex flex-col justify-between z-10">
              <div className="space-y-6">
                <div className="inline-flex px-4 py-1.5 bg-secondary/10 border border-secondary/40 text-secondary text-[10px] font-black rounded italic tracking-widest uppercase">
                  ACTIVE_TOURNAMENT
                </div>
                <div className="space-y-2">
                  <h3 className="text-6xl font-black italic uppercase text-white leading-none tracking-tighter">Global_Circuit</h3>
                  <p className="text-technical text-primary opacity-100">SECTOR_42 CHAMPIONSHIP :: LIVE PROTOCOL</p>
                </div>
              </div>
              
              <div className="flex items-center gap-8">
                <div className="flex flex-col">
                  <span className="text-technical">Prize_Pool</span>
                  <p className="text-2xl font-black italic text-white">100,000 CREDITS</p>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>
            </div>
          </Link>

          <Link href="/leaderboards" className="lg:col-span-4 hud-glass p-12 rounded-[2.5rem] hud-border flex flex-col justify-between group hover:border-primary/40 transition-all">
            <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:border-primary/40 transition-all">
              <Trophy className="w-8 h-8 text-zinc-600 group-hover:text-primary transition-colors" />
            </div>
            <div className="space-y-3">
              <span className="text-technical text-primary">Network_Rankings</span>
              <h4 className="text-5xl font-black italic uppercase text-white leading-none tracking-tight">Global_Sync</h4>
              <p className="text-technical">Your Node Standing: #1,452</p>
            </div>
          </Link>
        </div>

      </main>
    </SceneContainer>
  );
}