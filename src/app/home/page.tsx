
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
  LayoutDashboard
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-12 flex flex-col gap-12 w-full">
        
        {/* TOP STATUS BAR - MATCHING REFERENCE IMAGE */}
        <header className="flex items-center justify-between border-b border-white/10 pb-10">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center shadow-2xl">
              <LayoutDashboard className="w-7 h-7 text-primary" />
            </div>
            <div className="flex flex-col">
              <p className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40 leading-none mb-1.5">System Protocol</p>
              <h1 className="text-3xl font-black italic uppercase tracking-tight text-white leading-none">Command_Center</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-10">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase opacity-40 leading-none mb-1.5">Global Rank</span>
              <span className="text-2xl font-black italic text-white leading-none">#1,452</span>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <button 
              onClick={logout} 
              className="p-2 text-zinc-500 hover:text-secondary transition-all hover:translate-x-1"
              aria-label="Logout Session"
            >
              <LogOut className="w-6 h-6" />
            </button>
          </div>
        </header>

        {/* MAIN HUD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* PROFILE CARD */}
          <div className="lg:col-span-4 hud-glass p-10 rounded-[2rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4">
              <Shield className="w-24 h-24 text-white/5 absolute -top-4 -right-4 rotate-12" />
            </div>
            
            <div className="flex items-center gap-8 mb-10">
              <div className="w-24 h-24 rounded-2xl border-2 border-primary/20 p-1 relative shadow-2xl bg-black">
                <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover rounded-xl opacity-80" />
                <div className="absolute -bottom-3 -right-3 bg-primary text-black text-[11px] font-black px-3 py-1 rounded shadow-xl italic">LVL {data.level}</div>
              </div>
              <div>
                <h2 className="text-4xl font-black italic uppercase text-white leading-none mb-3">{data.username}</h2>
                <div className="flex items-center gap-2 text-primary">
                  <Activity className="w-3 h-3" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em]">{data.rank} Rank</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-[10px] font-mono text-zinc-500 tracking-widest">
                <span>XP_PROGRESS</span>
                <span>{data.xp % 1000} / 1000</span>
              </div>
              <div className="h-2.5 w-full bg-zinc-900/50 rounded-full overflow-hidden border border-white/5">
                <div className="h-full bg-primary glow-primary transition-all duration-1000" style={{ width: `${(data.xp % 1000) / 10}%` }} />
              </div>
            </div>
          </div>

          {/* ARENA ACTION */}
          <Link href="/play" className="lg:col-span-5 hud-glass bg-primary/5 hover:bg-primary/[0.08] transition-all p-10 rounded-[2rem] border-primary/20 flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-8 shadow-2xl">
                <Zap className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-6xl font-black italic uppercase tracking-tighter leading-[0.85] mb-6">Tactical<br/>Arena</h3>
              <p className="text-[11px] text-zinc-500 font-mono leading-relaxed uppercase tracking-wider max-w-[280px]">Enter the knowledge challenge protocol. Earn XP and Credits in real-time neural combat.</p>
            </div>
            <div className="flex items-center justify-between mt-10">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2.5 px-4 py-1.5 rounded bg-zinc-950/50 border border-white/10 text-[10px] font-mono text-primary">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> LIVE: 14.2K
                </div>
              </div>
              <div className="w-12 h-12 rounded-full border border-primary/40 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                <ArrowUpRight className="w-6 h-6" />
              </div>
            </div>
          </Link>

          {/* ASSETS */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-6">
            <div className="hud-glass p-8 rounded-[1.5rem] flex items-center gap-8 border-yellow-500/10 hover:border-yellow-500/30 transition-colors">
              <div className="w-14 h-14 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center shadow-xl">
                <Coins className="w-7 h-7 text-yellow-500" />
              </div>
              <div>
                <p className="text-[10px] font-mono tracking-widest uppercase opacity-40 mb-1">Credits</p>
                <p className="text-2xl font-black text-white italic leading-none">{data.coins.toLocaleString()}</p>
              </div>
            </div>
            <div className="hud-glass p-8 rounded-[1.5rem] flex items-center gap-8 border-primary/10 hover:border-primary/30 transition-colors">
              <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-xl">
                <Ticket className="w-7 h-7 text-primary" />
              </div>
              <div>
                <p className="text-[10px] font-mono tracking-widest uppercase opacity-40 mb-1">Passes</p>
                <p className="text-2xl font-black text-white italic leading-none">{data.tickets}</p>
              </div>
            </div>
          </div>
        </div>

        {/* SECOND ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Link href="/events" className="lg:col-span-8 hud-glass relative h-[320px] rounded-[2.5rem] overflow-hidden group border-white/5">
            <img src="https://picsum.photos/seed/tech/1200/400" className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 group-hover:scale-105 transition-all duration-1000" alt="Event" />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 to-transparent p-12 flex flex-col justify-between">
              <div>
                <span className="inline-block px-4 py-1.5 bg-secondary/20 border border-secondary/40 text-secondary text-[10px] font-black rounded mb-6 tracking-widest italic">LIVE EVENT</span>
                <h3 className="text-6xl font-black italic uppercase text-white leading-none tracking-tighter">Global Circuit</h3>
                <p className="text-zinc-500 font-mono text-xs mt-4 uppercase tracking-[0.2em]">Sector_42 Championship</p>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-[10px] font-mono tracking-[0.3em] text-white uppercase">Prize Pool: 100K Credits</span>
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </Link>

          <Link href="/leaderboards" className="lg:col-span-4 hud-glass p-12 rounded-[2.5rem] flex flex-col justify-between group hover:border-primary/40 transition-all border-white/5">
            <Trophy className="w-16 h-16 text-zinc-700 group-hover:text-primary transition-colors" />
            <div>
              <h4 className="text-5xl font-black italic uppercase text-white mb-3 tracking-tight">Rankings</h4>
              <p className="text-[10px] font-mono tracking-[0.2em] text-primary uppercase">Current Standing: Sector #42</p>
            </div>
          </Link>
        </div>

      </main>
    </SceneContainer>
  );
}
