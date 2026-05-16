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
  Activity
} from "lucide-react";
import Link from "next/link";
import { NeuralFeed } from "@/components/game/NeuralFeed";
import { cn } from "@/lib/utils";
import { GameButton } from "@/components/game/GameButton";

export default function HomePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="lg:pl-28 pb-32 lg:pb-8">
      <NavBar />
      
      <main className="w-full max-w-[1600px] mx-auto p-4 lg:p-10 flex flex-col gap-10">
        
        {/* HERO BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* PROFILE CARD */}
          <div className="lg:col-span-3 flex flex-col gap-10">
            <div className="bento-card bg-primary p-10 flex flex-col justify-between h-full animate-in slide-in-from-left duration-700">
               <div className="flex justify-between items-start">
                  <div className="w-20 h-20 rounded-[1.5rem] overflow-hidden border-4 border-white/20">
                    <img src={data.avatar} alt="User" className="w-full h-full object-cover" />
                  </div>
                  <button onClick={logout} className="p-4 rounded-[1.5rem] bg-black/10 hover:bg-black/20 text-white transition-all">
                    <LogOut className="w-6 h-6" />
                  </button>
               </div>
               <div className="mt-10 space-y-2">
                  <h1 className="text-4xl text-impact">{data.username}</h1>
                  <p className="text-[10px] font-bold opacity-60 uppercase tracking-[0.3em]">RANK: {data.rank}</p>
               </div>
               <div className="mt-auto pt-10 flex flex-col gap-4">
                  <div className="flex justify-between border-t border-white/10 pt-6">
                    <span className="text-[10px] font-black uppercase">LEVEL {data.level}</span>
                    <span className="text-[10px] font-black">XP: {data.xp}</span>
                  </div>
                  <div className="h-3 w-full bg-black/10 rounded-full overflow-hidden">
                    <div className="h-full bg-white" style={{ width: `${(data.xp % 1000) / 10}%` }} />
                  </div>
               </div>
            </div>
          </div>

          {/* MAIN CTA: ENTER ARENA */}
          <Link href="/play" className="lg:col-span-6 bento-card bg-secondary p-16 lg:p-24 flex flex-col justify-between group animate-in zoom-in-95 duration-1000 shadow-[0_0_80px_rgba(84,100,59,0.2)]">
             <div className="flex justify-between items-start">
               <span className="px-6 py-2.5 rounded-full bg-black text-[10px] font-black uppercase tracking-widest text-secondary italic">READY_TO_START</span>
               <Play className="w-16 h-16 text-black opacity-20 group-hover:opacity-100 group-hover:scale-110 transition-all" />
             </div>
             
             <div className="space-y-6">
                <h2 className="text-7xl lg:text-9xl text-impact text-black">
                  START<br />GAME
                </h2>
                <p className="text-base font-black text-black/60 max-w-sm uppercase italic">Test your speed and logic in the high-stakes knowledge arena.</p>
             </div>

             <div className="mt-16">
               <div className="inline-flex items-center gap-6 px-12 py-6 rounded-full bg-black text-white font-black text-sm uppercase italic tracking-widest group-hover:bg-white group-hover:text-black transition-all">
                 ENTER ARENA <ArrowUpRight className="w-6 h-6" />
               </div>
             </div>
          </Link>

          {/* CURRENCY & ASSETS */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-10 animate-in slide-in-from-right duration-700">
            <div className="bento-card bg-zinc-900 p-10 flex flex-col justify-between border border-white/5">
               <Coins className="w-12 h-12 text-yellow-400" />
               <div className="space-y-2">
                  <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">YOUR CREDITS</p>
                  <h3 className="text-5xl text-impact">{data.coins.toLocaleString()}</h3>
               </div>
            </div>
            <div className="bento-card bg-zinc-900 p-10 flex flex-col justify-between border border-white/5">
               <Ticket className="w-12 h-12 text-secondary" />
               <div className="space-y-2">
                  <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">ARENA PASSES</p>
                  <h3 className="text-5xl text-impact">{data.tickets}</h3>
               </div>
            </div>
          </div>
        </div>

        {/* MIDDLE SECTION: MATCH TYPES & FEED */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* MATCH MODES GRID */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-10 animate-in slide-in-from-bottom-8 duration-700">
             <Link href="/play?mode=ranked" className="bento-card bg-zinc-900 border border-white/5 p-12 flex flex-col justify-between group hover:border-primary transition-all">
                <Trophy className="w-16 h-16 text-primary mb-16" />
                <div className="space-y-4">
                   <h4 className="text-4xl text-impact">RANKED_PROTOCOL</h4>
                   <p className="text-sm text-white/40 font-black uppercase tracking-tight italic">Competitive logic matches for global rank.</p>
                </div>
                <div className="mt-16 flex justify-between items-end">
                   <span className="text-[11px] font-black text-primary italic">UNIT_COST: 2</span>
                   <ArrowUpRight className="w-8 h-8 text-white/10 group-hover:text-primary transition-all" />
                </div>
             </Link>
             <Link href="/events" className="bento-card bg-zinc-900 border border-white/5 p-12 flex flex-col justify-between group hover:border-secondary transition-all">
                <Star className="w-16 h-16 text-secondary mb-16" />
                <div className="space-y-4">
                   <h4 className="text-4xl text-impact">LIVE_CIRCUITS</h4>
                   <p className="text-sm text-white/40 font-black uppercase tracking-tight italic">Special events with high-value rewards.</p>
                </div>
                <div className="mt-16 flex justify-between items-end">
                   <span className="text-[11px] font-black text-secondary italic">ACTIVE NOW</span>
                   <ArrowUpRight className="w-8 h-8 text-white/10 group-hover:text-secondary transition-all" />
                </div>
             </Link>
          </div>

          {/* ACTIVITY FEED */}
          <div className="lg:col-span-3 bento-card bg-white p-10 animate-in slide-in-from-right duration-700 delay-200">
             <div className="flex items-center justify-between mb-10">
                <h3 className="text-[10px] font-black text-black uppercase tracking-widest">WORLD_FEED</h3>
                <Activity className="w-5 h-5 text-black/20" />
             </div>
             <NeuralFeed />
          </div>
        </div>

        {/* BOTTOM SECTION: PRO & MISSIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-20 lg:pb-0">
          
          {/* PRO BANNER */}
          <Link href="/subscription" className="lg:col-span-8 bento-card bg-secondary p-16 flex flex-col md:flex-row items-center justify-between gap-12 group animate-in slide-in-from-left duration-700">
             <div className="space-y-6 text-center md:text-left">
                <div className="inline-flex px-5 py-2 rounded-full bg-black text-secondary text-[10px] font-black uppercase tracking-widest italic">ELITE_STATUS</div>
                <h2 className="text-6xl lg:text-8xl text-impact text-black">PRO PLAN</h2>
                <p className="text-base font-black text-black/60 uppercase italic">Unlock unlimited energy and 5X XP today.</p>
             </div>
             <div className="flex-shrink-0">
                <div className="h-20 px-12 bg-black text-white rounded-full flex items-center justify-center font-black italic uppercase text-sm tracking-widest group-hover:bg-white group-hover:text-black transition-all">
                   GET PRO
                </div>
             </div>
          </Link>

          {/* DAILY MISSIONS */}
          <div className="lg:col-span-4 bento-card bg-zinc-900 border border-white/5 p-10 flex flex-col gap-8 animate-in slide-in-from-right duration-700">
             <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase text-white/30 tracking-widest">DAILY_GOALS</span>
                <Cpu className="w-5 h-5 text-primary" />
             </div>
             <div className="space-y-4">
                {[1, 2].map((i) => (
                   <div key={i} className="p-6 rounded-[1.5rem] bg-white/5 border border-white/5 flex items-center justify-between">
                      <span className="text-[11px] font-black uppercase italic">QUEST_NODE_0{i}</span>
                      <span className="text-[10px] font-bold text-secondary">READY</span>
                   </div>
                ))}
             </div>
          </div>
        </div>

      </main>
    </SceneContainer>
  );
}