"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, 
  Ticket, 
  Zap, 
  Cpu,
  LogOut,
  ArrowUpRight,
  Play,
  Trophy,
  Star,
  Activity,
  User,
  ShieldCheck,
  Crown
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { GameButton } from "@/components/game/GameButton";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="lg:pl-32 pb-32 lg:pb-12 bg-black">
      <NavBar />
      
      <main className="w-full max-w-[1400px] mx-auto p-4 lg:p-12 flex flex-col gap-8">
        
        {/* HERO BENTO GRID - LEVEL 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* PROFILE & LOGOUT */}
          <div className="lg:col-span-3 bento-card bg-primary p-8 flex flex-col justify-between animate-in slide-in-from-left duration-700">
             <div className="flex justify-between items-start">
                <div className="w-20 h-20 rounded-2xl overflow-hidden border-4 border-white/20">
                  <img src={data.avatar} alt="User" className="w-full h-full object-cover" />
                </div>
                <button onClick={logout} className="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all group">
                  <LogOut className="w-5 h-5 group-hover:rotate-12" />
                </button>
             </div>
             <div className="mt-8">
                <h1 className="text-3xl text-impact">{data.username}</h1>
                <p className="text-[10px] font-black opacity-60 uppercase tracking-widest mt-1">LVL {data.level} :: {data.rank}</p>
             </div>
             <div className="mt-8 space-y-3">
                <div className="flex justify-between text-[10px] font-black uppercase">
                  <span>EXP PROGRESS</span>
                  <span>{data.xp % 1000}/1000</span>
                </div>
                <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                </div>
             </div>
          </div>

          {/* MAIN ACTION: ENTER ARENA */}
          <Link href="/play" className="lg:col-span-6 bento-card bg-secondary p-12 lg:p-16 flex flex-col justify-between group animate-in zoom-in-95 duration-1000 glow-secondary">
             <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black italic">ARENA_READY</span>
                <h2 className="text-6xl lg:text-8xl text-impact text-black leading-none">
                  UNLOCK<br />POSSIBILITY
                </h2>
             </div>
             <div className="flex items-end justify-between mt-12">
                <p className="text-xs font-bold text-black/60 max-w-[200px] uppercase italic">TEST YOUR SPEED AND LOGIC IN THE ACADEMIC ARENA.</p>
                <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                  <ArrowUpRight className="w-8 h-8" />
                </div>
             </div>
          </Link>

          {/* QUICK STATS */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-6 animate-in slide-in-from-right duration-700">
             <div className="bento-card bg-zinc-900 p-8 border border-white/5 flex flex-col justify-between">
                <Coins className="w-8 h-8 text-yellow-400" />
                <div>
                   <p className="text-[9px] font-black text-white/40 uppercase tracking-widest">CREDITS</p>
                   <h3 className="text-4xl text-impact">{data.coins.toLocaleString()}</h3>
                </div>
             </div>
             <div className="bento-card bg-white p-8 flex flex-col justify-between group cursor-pointer hover:bg-secondary transition-colors">
                <Ticket className="w-8 h-8 text-black" />
                <div>
                   <p className="text-[9px] font-black text-black/40 uppercase tracking-widest">PASSES</p>
                   <h3 className="text-4xl text-impact text-black">{data.tickets}</h3>
                </div>
             </div>
          </div>
        </div>

        {/* LEVEL 2: DIVERSE MODULES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in slide-in-from-bottom-8 duration-700">
          
          {/* RANKED MATCHES */}
          <Link href="/play?mode=ranked" className="lg:col-span-4 bento-card bg-zinc-900 border border-white/5 p-8 flex flex-col justify-between group hover:bg-primary transition-all duration-500">
             <Trophy className="w-12 h-12 text-primary group-hover:text-white mb-12" />
             <div className="space-y-2">
                <h4 className="text-3xl text-impact">RANKED_PROTO</h4>
                <p className="text-[10px] font-bold text-white/40 uppercase group-hover:text-white/80">COMPETITIVE LOGIC LADDER</p>
             </div>
          </Link>

          {/* LIVE EVENTS BANNER */}
          <Link href="/events" className="lg:col-span-8 bento-card relative overflow-hidden group">
             <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent z-10" />
             <img src="https://picsum.photos/seed/event7/1200/400" alt="Event" className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-1000" />
             <div className="relative z-20 p-12 h-full flex flex-col justify-between items-start">
                <div className="px-3 py-1 rounded bg-secondary text-black text-[9px] font-black uppercase tracking-widest">LIVE_NOW</div>
                <div className="space-y-2">
                   <h3 className="text-5xl text-impact text-white glow-text-primary">GLOBAL GRAND SLAM</h3>
                   <p className="text-xs font-bold text-white/60 uppercase">JOIN THE ELITE CIRCUIT FOR 10K CREDITS</p>
                </div>
             </div>
          </Link>
        </div>

        {/* LEVEL 3: PRO & MISSIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in slide-in-from-bottom-12 duration-700">
          
          {/* PRO BANNER */}
          <Link href="/subscription" className="lg:col-span-8 bento-card bg-secondary p-12 flex flex-col md:flex-row items-center justify-between gap-8 group">
             <div className="space-y-4 text-center md:text-left">
                <div className="inline-flex px-4 py-1.5 bg-black text-secondary text-[9px] font-black uppercase tracking-widest">ELITE_STATUS</div>
                <h2 className="text-6xl text-impact text-black leading-none">PRO PLAN</h2>
                <p className="text-xs font-bold text-black/60 uppercase italic">GET UNLIMITED ENERGY AND 5X XP GAIN TODAY.</p>
             </div>
             <div className="h-16 px-10 bg-black text-white rounded-full flex items-center justify-center font-black italic uppercase text-xs tracking-[0.2em] group-hover:bg-white group-hover:text-black transition-all">
                GET ACCESS <ArrowUpRight className="ml-4 w-5 h-5" />
             </div>
          </Link>

          {/* DAILY NODES */}
          <div className="lg:col-span-4 bento-card bg-zinc-900 border border-white/5 p-8 flex flex-col gap-6">
             <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-white/30 uppercase tracking-widest italic">DAILY_NODES</span>
                <Cpu className="w-5 h-5 text-secondary" />
             </div>
             <div className="space-y-3">
                {[1, 2].map((i) => (
                   <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-colors">
                      <span className="text-[10px] font-black uppercase italic">NODE_0{i}</span>
                      <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                   </div>
                ))}
             </div>
          </div>
        </div>

      </main>
    </NavBar>
    </SceneContainer>
  );
}