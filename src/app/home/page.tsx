"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, 
  Ticket, 
  ChevronRight, 
  Zap, 
  Activity, 
  Cpu,
  Target,
  ShieldCheck,
  CheckCircle2,
  Crown,
  ArrowRight,
  Terminal,
  MousePointer2,
  LogOut
} from "lucide-react";
import Link from "next/link";
import { NeuralFeed } from "@/components/game/NeuralFeed";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data, logout } = useGameData();

  const DAILY_QUESTS = [
    { id: 1, label: "WIN 3 RANKED DUELS", reward: "500C", completed: true },
    { id: 2, label: "SCORE 2500 IN ARENA", reward: "1T", completed: false },
    { id: 3, label: "FINISH WEEKEND SPRINT", reward: "250C", completed: false },
  ];

  return (
    <SceneContainer className="lg:pl-28 pb-32 lg:pb-0">
      <NavBar />
      
      <main className="w-full max-w-7xl mx-auto p-4 lg:p-10 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        
        {/* ROW 1: PROFILE & PRIMARY ACTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* PROFILE STRIP */}
            <div className="modular-border p-6 flex items-center justify-between bg-slate-900/40 animate-in slide-in-from-left duration-700">
              <div className="flex items-center gap-6 group">
                <Link href="/profile" className="w-16 h-16 modular-border p-1 bg-slate-950 overflow-hidden relative border-white/5 hover:border-secondary transition-all">
                  <img src={data.avatar} alt="Profile" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
                </Link>
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-black uppercase tracking-tighter text-white italic leading-none">{data.username}</h1>
                    <button onClick={logout} className="p-2 hover:text-destructive transition-colors opacity-40 hover:opacity-100">
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] italic">NODE::{data.level}</p>
                    <div className="w-1 h-1 rounded-full bg-secondary/40" />
                    <p className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] italic">{data.rank}_RANKED</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-10 border-l border-white/5 pl-10 hidden md:flex">
                <div className="flex flex-col items-end">
                  <span className="text-[8px] font-black text-white/30 uppercase tracking-widest italic mb-2">CREDITS</span>
                  <div className="flex items-center gap-2 text-2xl font-black text-white italic">
                     <Coins className="w-5 h-5 text-yellow-500" />
                     <span>{data.coins.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[8px] font-black text-white/30 uppercase tracking-widest italic mb-2">PASSES</span>
                  <div className="flex items-center gap-2 text-2xl font-black text-white italic">
                     <Ticket className="w-5 h-5 text-secondary" />
                     <span>{data.tickets}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* MATCH PROTOCOLS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in slide-in-from-bottom-8 duration-700 delay-200">
              <Link href="/play?mode=ranked" className="modular-border p-10 flex items-center justify-between group bg-slate-900/60 border-primary/20 hover:bg-primary/10 transition-all">
                <div className="flex items-center gap-8">
                  <div className="w-14 h-14 modular-border border-primary/40 flex items-center justify-center bg-primary/5">
                    <ShieldCheck className="w-7 h-7 text-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xl font-black text-white uppercase italic tracking-tight">RANKED PROTOCOL</h4>
                    <p className="text-[9px] font-bold text-primary uppercase tracking-[0.2em] mt-1.5 italic">COMPETITIVE_STAKES</p>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-white/10 group-hover:translate-x-1 transition-all" />
              </Link>
              <Link href="/play?mode=casual" className="modular-border p-10 flex items-center justify-between group bg-slate-900/60 border-white/5 hover:bg-white/5 transition-all">
                <div className="flex items-center gap-8">
                  <div className="w-14 h-14 modular-border border-white/10 flex items-center justify-center bg-white/5">
                    <Target className="w-7 h-7 text-white/40" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xl font-black text-white uppercase italic tracking-tight">TRAINING MATCH</h4>
                    <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em] mt-1.5 italic">PRACTICE_MODULE</p>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-white/10 group-hover:translate-x-1 transition-all" />
              </Link>
            </div>
          </div>

          {/* MAIN ACTION: ENTER ARENA (AS SEEN IN IMAGE) */}
          <Link href="/play" className="lg:col-span-4 modular-border bg-slate-950 p-12 flex flex-col justify-between group hover:border-secondary transition-all border-secondary/40 relative overflow-hidden min-h-[450px] animate-in zoom-in-95 duration-1000">
             <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:opacity-100 transition-opacity">
                <Cpu className="w-8 h-8 text-secondary" />
             </div>
             
             <div className="space-y-0 relative z-10 pt-16">
               <span className="text-[10px] font-black text-secondary uppercase tracking-[0.5em] italic">READY_PROTOCOL_V2</span>
               <h2 className="text-8xl lg:text-9xl font-black uppercase italic tracking-tighter leading-[0.8] text-white glow-text-secondary group-hover:scale-105 transition-transform origin-left mt-6">
                 ENTER<br />ARENA
               </h2>
               <div className="flex items-center gap-4 mt-12">
                 <div className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
                 <p className="text-[12px] font-black text-secondary uppercase tracking-[0.3em] italic">ACTIVE MULTIPLIER: {data.isPro ? "X5.0" : "X2.5"} XP</p>
               </div>
             </div>
             
             <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-8">
                <span className="text-[9px] font-black text-white/20 uppercase tracking-widest italic">PROTOCOL_V2.0</span>
                <MousePointer2 className="w-5 h-5 text-secondary group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
             </div>
          </Link>
        </div>

        {/* ROW 2: TOURNAMENT & MISSIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* TOURNAMENT SPOTLIGHT */}
            <Link href="/events" className="group relative min-h-[400px] modular-border overflow-hidden bg-slate-900 border-primary/20 animate-in slide-in-from-left duration-700 delay-300">
               <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-slate-950 to-slate-950 opacity-90" />
               <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/tournament/1200/600')] bg-cover bg-center grayscale opacity-10 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-1000" />
               
               <div className="absolute inset-0 p-12 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="px-5 py-2 bg-primary text-white text-[11px] font-black uppercase italic tracking-[0.2em] modular-border border-none">LIVE_CIRCUIT</div>
                    <div className="flex flex-col items-end">
                      <span className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-2 italic">ENDS_IN</span>
                      <span className="text-2xl font-black text-white italic">04:22:15</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-6xl lg:text-8xl font-black uppercase italic tracking-tighter leading-none text-white glow-text-primary">GRAND PRIX<br />CIRCUIT</h3>
                    <p className="text-sm text-white/50 uppercase font-medium tracking-tight max-w-lg italic">Accelerate knowledge performance. Guaranteed pool: 15,000 Credits.</p>
                    <div className="flex items-center gap-8 pt-8">
                       <div className="h-16 px-12 bg-white text-black font-black uppercase italic text-[12px] tracking-widest hover:bg-primary hover:text-white transition-all modular-border border-none flex items-center justify-center">JOIN_SESSION</div>
                       <div className="flex items-center gap-3">
                          <Ticket className="w-5 h-5 text-primary" />
                          <span className="text-2xl font-black italic">3</span>
                       </div>
                    </div>
                  </div>
               </div>
            </Link>

            {/* DAILY MISSIONS */}
            <div className="modular-border p-12 bg-slate-900/40 border-white/5 animate-in slide-in-from-bottom-8 duration-700 delay-400">
              <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-8">
                <div className="flex items-center gap-6">
                  <Terminal className="w-6 h-6 text-secondary" />
                  <h3 className="text-[12px] font-black uppercase tracking-[0.5em] text-white italic">DAILY_MISSION_LOG</h3>
                </div>
                <span className="text-[10px] font-black text-secondary/40 uppercase tracking-widest italic">RESETS_IN_14H</span>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {DAILY_QUESTS.map((quest) => (
                  <div key={quest.id} className={cn(
                    "p-6 flex items-center justify-between transition-all modular-border",
                    quest.completed ? "bg-emerald-500/5 border-emerald-500/20" : "bg-slate-950/40 border-white/5"
                  )}>
                    <div className="flex items-center gap-8">
                      <div className={cn(
                        "w-6 h-6 modular-border flex items-center justify-center",
                        quest.completed ? "bg-emerald-500 border-none" : "border-white/20"
                      )}>
                        {quest.completed && <CheckCircle2 className="w-4 h-4 text-black" />}
                      </div>
                      <span className={cn("text-sm font-black uppercase italic tracking-tight", quest.completed ? "text-white/20" : "text-white")}>
                        {quest.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-6">
                       <span className="text-[12px] font-black text-secondary italic tracking-widest">{quest.reward}</span>
                       {quest.completed && <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest italic">CLAIMED</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SIDEBAR MODULES */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            
            {/* ELITE MATRIX MODULE (AS SEEN IN IMAGE) */}
            <Link 
              href="/subscription"
              className={cn(
                "modular-border p-12 flex flex-col gap-10 relative overflow-hidden transition-all duration-700 group animate-in slide-in-from-right duration-700",
                data.isPro 
                  ? "border-secondary/40 bg-secondary/5" 
                  : "border-primary/40 bg-slate-900 hover:border-secondary shadow-[0_0_50px_rgba(var(--primary),0.05)]"
              )}
            >
              <div className="flex justify-between items-center">
                <Crown className={cn("w-7 h-7", data.isPro ? "text-secondary" : "text-primary/40")} />
                <span className="text-[9px] font-black text-white/20 uppercase tracking-widest italic">NODE_STATUS</span>
              </div>
              
              <div className="space-y-4 pt-4">
                <h3 className="text-4xl font-black text-white italic uppercase tracking-tight leading-none">
                  {data.isPro ? "ELITE_MATRIX_ACTIVE" : "PRO_STATUS_LOCKED"}
                </h3>
                <p className="text-[11px] text-white/40 uppercase font-medium leading-relaxed italic">
                  {data.isPro ? "UNLIMITED ENERGY + 5X XP MULTIPLIER ENABLED." : "UPGRADE TO UNLOCK ELITE REWARDS & UNLIMITED ENERGY."}
                </p>
              </div>

              {!data.isPro ? (
                <div className="w-full h-16 bg-secondary text-slate-950 font-black uppercase italic text-[12px] tracking-widest hover:bg-white transition-all modular-border border-none flex items-center justify-center gap-4">
                  <span>UPGRADE_TO_PRO</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              ) : (
                <div className="flex items-center gap-4 text-secondary py-5 px-8 modular-border border-secondary/20 bg-secondary/10">
                  <CheckCircle2 className="w-6 h-6" />
                  <span className="text-[11px] font-black uppercase italic tracking-widest">PERMISSIONS_SYNCED</span>
                </div>
              )}
            </Link>

            {/* NEURAL PASS */}
            <div className="modular-border p-12 space-y-10 bg-slate-900/60 border-white/5 animate-in slide-in-from-right duration-700 delay-200">
              <div className="flex justify-between items-center border-b border-white/5 pb-8">
                <h4 className="text-[11px] font-black uppercase tracking-widest text-secondary italic">SEASONAL_PASS</h4>
                <div className="px-3 py-1 bg-secondary/20 text-secondary text-[10px] font-black uppercase italic">TIER::{data.passLevel}</div>
              </div>
              <div className="space-y-6">
                <div className="flex justify-between text-[9px] font-black text-white/30 uppercase tracking-widest italic">
                  <span>PROGRESS_LOG</span>
                  <span className="text-white">{data.passXp} / 1000 XP</span>
                </div>
                <div className="h-2 w-full bg-slate-950 border border-white/5 overflow-hidden p-[1px]">
                   <div 
                    className="h-full bg-secondary shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-500"
                    style={{ width: `${data.passXp / 10}%` }}
                   />
                </div>
              </div>
              <Link href="/pass" className="flex items-center justify-between h-16 modular-border bg-white/5 group hover:bg-white/10 transition-all border-white/5 px-8">
                <span className="text-[11px] font-black uppercase text-white/40 italic tracking-widest group-hover:text-white">VIEW_REWARDS</span>
                <ChevronRight className="w-5 h-5 text-white/10 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* PERFORMANCE FEED */}
            <div className="modular-border p-10 flex-1 bg-slate-900/40 border-white/5 animate-in slide-in-from-right duration-700 delay-400">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-white/20 italic">NETWORK_ACTIVITY</h3>
                <Activity className="w-5 h-5 text-white/10" />
              </div>
              <NeuralFeed />
            </div>

          </div>
        </div>
      </main>
    </SceneContainer>
  );
}
