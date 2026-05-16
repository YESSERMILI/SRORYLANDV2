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
  Terminal,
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
        
        {/* TOP STATUS BAR */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/5 pb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-technical tracking-widest uppercase">System Protocol</p>
              <h1 className="text-2xl font-black tracking-tight italic uppercase">Command_Center</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end">
              <span className="text-technical">Global Rank</span>
              <span className="text-xl font-bold text-white italic">#1,452</span>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <button onClick={logout} className="p-3 rounded-lg hover:bg-zinc-900 transition-colors text-zinc-500 hover:text-secondary">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* MAIN HUD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* PROFILE CARD */}
          <div className="lg:col-span-4 hud-glass p-8 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4">
              <Shield className="w-20 h-20 text-white/5 absolute -top-4 -right-4 rotate-12" />
            </div>
            
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 rounded-2xl border-2 border-primary/20 p-1 relative">
                <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover rounded-xl" />
                <div className="absolute -bottom-2 -right-2 bg-primary text-black text-[10px] font-bold px-2 py-0.5 rounded">LVL {data.level}</div>
              </div>
              <div>
                <h2 className="text-3xl font-black italic uppercase text-white leading-none mb-2">{data.username}</h2>
                <div className="flex items-center gap-2 text-primary">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em]">{data.rank} Rank</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                <span>XP PROGRESS</span>
                <span>{data.xp % 1000} / 1000</span>
              </div>
              <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                <div className="h-full bg-primary glow-primary transition-all duration-1000" style={{ width: `${(data.xp % 1000) / 10}%` }} />
              </div>
            </div>
          </div>

          {/* ARENA ACTION */}
          <Link href="/play" className="lg:col-span-5 hud-glass bg-primary/5 hover:bg-primary/[0.08] transition-all p-8 rounded-2xl border-primary/20 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-5xl font-black italic uppercase tracking-tighter leading-none mb-4">Tactical<br/>Arena</h3>
              <p className="text-xs text-zinc-400 font-mono leading-relaxed uppercase tracking-wide">Enter the knowledge challenge protocol. Earn XP and Credits in real-time neural combat.</p>
            </div>
            <div className="flex items-center justify-between mt-8">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1 rounded bg-zinc-950/50 border border-white/10 text-[10px] font-mono">
                  <Activity className="w-3 h-3 text-primary" /> LIVE: 14.2K
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary text-black flex items-center justify-center group-hover:translate-x-2 transition-transform">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </Link>

          {/* ASSETS */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-4">
            <div className="hud-glass p-6 rounded-2xl flex items-center gap-6">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                <Coins className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <p className="text-technical">Credits</p>
                <p className="text-xl font-bold text-white italic">{data.coins.toLocaleString()}</p>
              </div>
            </div>
            <div className="hud-glass p-6 rounded-2xl flex items-center gap-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Ticket className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-technical">Passes</p>
                <p className="text-xl font-bold text-white italic">{data.tickets}</p>
              </div>
            </div>
          </div>
        </div>

        {/* SECOND ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Link href="/events" className="lg:col-span-8 hud-glass relative h-[300px] rounded-2xl overflow-hidden group">
            <img src="https://picsum.photos/seed/tech/1200/400" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700" alt="Event" />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 to-transparent p-10 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 bg-secondary text-white text-[10px] font-mono rounded-full mb-4">LIVE EVENT</span>
                <h3 className="text-5xl font-black italic uppercase text-white leading-none">Global Circuit</h3>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-technical text-white">Prize Pool: 100K Credits</span>
                <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </Link>

          <Link href="/leaderboards" className="lg:col-span-4 hud-glass p-10 rounded-2xl flex flex-col justify-between group hover:border-primary/40 transition-all">
            <Trophy className="w-12 h-12 text-zinc-500 group-hover:text-primary transition-colors" />
            <div>
              <h4 className="text-4xl font-black italic uppercase text-white mb-2">Rankings</h4>
              <p className="text-technical text-primary">Your position: Sector #42</p>
            </div>
          </Link>
        </div>

      </main>
    </SceneContainer>
  );
}