"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, 
  Trophy, 
  Ticket, 
  ChevronRight, 
  Zap, 
  ArrowUpRight, 
  Activity, 
  Cpu,
  Target,
  ShieldCheck,
  Star,
  CheckCircle2,
  Clock,
  Crown,
  LayoutGrid,
  ArrowRight,
  User,
  Terminal
} from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { NeuralFeed } from "@/components/game/NeuralFeed";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data } = useGameData();

  const STATS = [
    { label: "ACCURACY", value: "94%", icon: Activity, color: "text-secondary" },
    { label: "WIN RATE", value: "68%", icon: Trophy, color: "text-primary" },
    { label: "STREAK", value: "12d", icon: Zap, color: "text-yellow-500" },
  ];

  const DAILY_QUESTS = [
    { id: 1, label: "WIN 3 RANKED DUELS", reward: "500C", completed: true },
    { id: 2, label: "SCORE 2500 IN ARENA", reward: "1T", completed: false },
    { id: 3, label: "FINISH WEEKEND SPRINT", reward: "250C", completed: false },
  ];

  return (
    <SceneContainer className="lg:pl-28 pb-32 lg:pb-0">
      <NavBar />
      
      <main className="w-full max-w-7xl mx-auto p-4 lg:p-10 flex flex-col gap-8 animate-in fade-in duration-700">
        
        {/* ROW 1: PROFILE & PRIMARY ACTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 modular-border p-8 flex flex-col md:flex-row items-center justify-between gap-8 bg-slate-900/60">
            <Link href="/profile" className="flex items-center gap-8 group">
              <div className="w-20 h-20 modular-border p-1 bg-slate-950 overflow-hidden relative border-white/10 group-hover:border-secondary transition-all">
                <img src={data.avatar} alt="Profile" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                <div className="absolute inset-0 bg-secondary/5 group-hover:bg-transparent transition-colors" />
              </div>
              <div className="space-y-2 text-left">
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl lg:text-4xl font-black uppercase tracking-tight text-white italic leading-none">{data.username}</h1>
                  {data.isPro && (
                    <span className="px-2 py-0.5 modular-border border-secondary text-secondary text-[8px] font-black uppercase italic shadow-[0_0_10px_rgba(6,182,212,0.3)]">ELITE_ACCESS</span>
                  )}
                </div>
                <div className="flex items-center gap-4 leading-none">
                  <p className="text-[9px] font-black text-white/40 uppercase tracking-[0.3em] italic">GLOBAL_RANK #124</p>
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                  <p className="text-[9px] font-black text-secondary uppercase tracking-[0.3em] italic">SYNCED_NODE</p>
                </div>
              </div>
            </Link>
            
            <div className="flex gap-12 border-l border-white/5 pl-12 hidden md:flex">
              <div className="flex flex-col items-end gap-2">
                <span className="text-[8px] font-black text-white/30 uppercase tracking-[0.3em] italic">CREDITS</span>
                <div className="flex items-center gap-3 text-3xl font-black text-white italic leading-none">
                   <Coins className="w-5 h-5 text-yellow-500" />
                   <span>{data.coins.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-[8px] font-black text-white/30 uppercase tracking-[0.3em] italic">PASSES</span>
                <div className="flex items-center gap-3 text-3xl font-black text-white italic leading-none">
                   <Ticket className="w-5 h-5 text-secondary" />
                   <span>{data.tickets}</span>
                </div>
              </div>
            </div>
          </div>

          <Link href="/play" className="lg:col-span-4 modular-border bg-slate-900 p-8 flex flex-col justify-between group hover:border-secondary transition-all shadow-[0_0_40px_rgba(6,182,212,0.05)] border-white/5">
             <div className="flex justify-between items-start">
               <div className="w-12 h-12 modular-border border-secondary/40 flex items-center justify-center bg-secondary/5">
                 <Cpu className="w-6 h-6 text-secondary" />
               </div>
               <ArrowUpRight className="w-6 h-6 text-white/20 group-hover:text-secondary transition-colors" />
             </div>
             <div className="space-y-1">
               <h2 className="text-3xl lg:text-5xl font-black uppercase italic tracking-tighter leading-none text-white group-hover:glow-text-secondary transition-all">ENTER ARENA</h2>
               <p className="text-[9px] font-black text-secondary/60 uppercase tracking-widest italic">ACTIVE MULTIPLIER: {data.isPro ? "X5.0" : "X2.5"} XP</p>
             </div>
          </Link>
        </div>

        {/* ROW 2: PERFORMANCE MATRIX */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STATS.map((stat, i) => (
            <div key={i} className="modular-border p-8 flex flex-col gap-6 group hover:border-white/30 transition-all bg-slate-900/60 border-white/5">
              <div className="flex items-center justify-between">
                <stat.icon className={cn("w-5 h-5", stat.color)} />
                <span className="text-[8px] font-black text-white/20 uppercase tracking-widest italic">METRIC_0{i+1}</span>
              </div>
              <div className="text-left">
                <p className="text-4xl font-black text-white italic leading-none tracking-tighter glow-text-secondary">{stat.value}</p>
                <p className="text-[9px] font-black text-white/40 uppercase tracking-[0.3em] mt-3 italic">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ROW 3: MAIN OPERATIONAL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* MATCH PROTOCOLS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/play?mode=ranked" className="modular-border p-8 flex items-center justify-between group hover:bg-white/[0.05] transition-all bg-slate-900/60 border-white/5">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 modular-border border-primary/30 bg-primary/5 flex items-center justify-center">
                    <ShieldCheck className="w-7 h-7 text-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-black text-white uppercase italic tracking-tight">RANKED PROTOCOL</h4>
                    <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest mt-1.5 italic">COMPETITIVE STAKES</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/10 group-hover:text-primary transition-all" />
              </Link>
              <Link href="/play?mode=casual" className="modular-border p-8 flex items-center justify-between group hover:bg-white/[0.05] transition-all bg-slate-900/60 border-white/5">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 modular-border border-secondary/30 bg-secondary/5 flex items-center justify-center">
                    <Target className="w-7 h-7 text-secondary" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-black text-white uppercase italic tracking-tight">TRAINING MATCH</h4>
                    <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest mt-1.5 italic">PRACTICE MODULE</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/10 group-hover:text-secondary transition-all" />
              </Link>
            </div>

            {/* DAILY MISSION LOG */}
            <div className="modular-border p-10 bg-slate-900/60 border-white/5">
              <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40 italic flex items-center gap-3">
                  <Terminal className="w-4 h-4 text-secondary" /> DAILY MISSION LOG
                </h3>
                <span className="text-[8px] font-black text-secondary uppercase tracking-widest bg-secondary/10 px-3 py-1 modular-border border-secondary/20 italic">RESETS IN 14H</span>
              </div>
              <div className="space-y-4">
                {DAILY_QUESTS.map((quest) => (
                  <div key={quest.id} className="modular-border bg-slate-950/40 p-6 flex items-center justify-between group border-white/5 hover:border-white/20 transition-all">
                    <div className="flex items-center gap-6">
                      {quest.completed ? (
                        <div className="w-6 h-6 bg-emerald-500 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                          <CheckCircle2 className="w-4 h-4 text-slate-950" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 modular-border border-white/20" />
                      )}
                      <span className={cn("text-xs font-black uppercase italic tracking-tight", quest.completed ? "text-white/20 line-through" : "text-white/90")}>
                        {quest.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black text-yellow-500 italic tracking-widest">{quest.reward}</span>
                      {quest.completed && <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest italic">CLAIMED</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* TOURNAMENT SPOTLIGHT */}
            <div className="modular-border p-10 flex flex-col gap-10 relative overflow-hidden group bg-slate-900/60 border-primary/20">
               <div className="absolute top-0 right-0 p-8">
                 <Star className="w-8 h-8 text-primary/20 group-hover:text-primary group-hover:rotate-45 transition-all duration-700" />
               </div>
               <div className="space-y-4 text-left">
                 <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-secondary" />
                    <p className="text-[9px] font-black text-secondary uppercase tracking-[0.4em] italic">ACTIVE CIRCUIT</p>
                 </div>
                 <h4 className="text-4xl lg:text-5xl font-black uppercase italic text-white tracking-tighter leading-none glow-text-secondary">GRAND PRIX TOURNAMENT</h4>
               </div>
               <p className="text-xs text-white/50 font-medium leading-relaxed uppercase italic max-w-lg text-left">ACCELERATE YOUR KNOWLEDGE. GUARANTEED PRIZE POOL: 15,000 CREDITS. OPEN TO ALL NODES.</p>
               <Link href="/events" className="inline-flex items-center justify-center h-16 bg-secondary text-slate-950 font-black text-sm uppercase tracking-[0.3em] hover:scale-[1.02] transition-all italic modular-border border-secondary shadow-[0_0_30px_rgba(6,182,212,0.3)] px-10">
                  JOIN TOURNAMENT PROTOCOL
               </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* SUBSCRIPTION TERMINAL */}
            <div className={cn(
              "modular-border p-10 flex flex-col gap-8 relative overflow-hidden transition-all duration-700",
              data.isPro 
                ? "border-secondary/40 bg-secondary/5" 
                : "border-primary/40 bg-slate-950/80 shadow-[0_0_50px_rgba(var(--primary),0.05)]"
            )}>
              <div className="flex justify-between items-center">
                <h4 className={cn(
                  "text-[10px] font-black uppercase tracking-widest italic",
                  data.isPro ? "text-secondary" : "text-primary"
                )}>ACCESS_PERMISSIONS</h4>
                <Crown className={cn("w-5 h-5", data.isPro ? "text-secondary animate-pulse" : "text-primary/40")} />
              </div>
              
              <div className="space-y-3 text-left">
                <h3 className="text-2xl font-black text-white italic uppercase tracking-tight leading-none">
                  {data.isPro ? "ELITE_MATRIX_ACTIVE" : "PRO_STATUS_LOCKED"}
                </h3>
                <p className="text-[10px] text-white/40 uppercase font-medium leading-relaxed italic">
                  {data.isPro ? "UNLIMITED ENERGY + 5X XP MULTIPLIER ENABLED." : "UPGRADE TO UNLOCK ELITE REWARDS & UNLIMITED ENERGY."}
                </p>
              </div>

              {!data.isPro ? (
                <Link 
                  href="/subscription" 
                  className="flex items-center justify-between h-16 bg-secondary text-slate-950 text-sm font-black uppercase tracking-widest hover:scale-[1.02] transition-all italic modular-border border-secondary shadow-[0_0_30px_rgba(6,182,212,0.3)] px-8"
                >
                  <span>UPGRADE_TO_PRO</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              ) : (
                <div className="flex items-center gap-3 text-secondary py-4 px-6 modular-border border-secondary/20 bg-secondary/5">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase italic tracking-widest">PERMISSIONS_SYNCED</span>
                </div>
              )}
            </div>

            {/* NEURAL PASS */}
            <div className="modular-border p-10 space-y-10 bg-slate-900/60 border-white/5">
              <div className="flex justify-between items-center border-b border-white/5 pb-6">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-secondary italic">SEASONAL_PASS</h4>
                <span className="text-[10px] font-black text-white/40 italic uppercase">TIER {data.passLevel}</span>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between text-[8px] font-black text-white/30 uppercase tracking-widest italic">
                  <span>PROGRESS_SYNC</span>
                  <span className="text-white">{data.passXp} / 1000 XP</span>
                </div>
                <div className="h-2.5 w-full bg-slate-950 modular-border border-white/10 p-0.5 overflow-hidden">
                   <div 
                    className="h-full bg-secondary shadow-[0_0_10px_rgba(6,182,212,0.5)] transition-all duration-500"
                    style={{ width: `${data.passXp / 10}%` }}
                   />
                </div>
              </div>
              <Link href="/pass" className="flex items-center justify-between h-14 modular-border bg-slate-950/40 group hover:bg-white/5 transition-all border-white/10 px-6">
                <span className="text-[9px] font-black uppercase text-white/60 italic tracking-widest">REWARD_STREAMS</span>
                <ChevronRight className="w-5 h-5 text-white/20 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* SYSTEM FEED */}
            <div className="modular-border p-10 flex-1 min-h-[300px] bg-slate-900/60 border-white/5">
              <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40 italic">NETWORK_LOGS</h3>
                <Activity className="w-4 h-4 text-white/20" />
              </div>
              <NeuralFeed />
            </div>

          </div>
        </div>
      </main>
    </SceneContainer>
  );
}
