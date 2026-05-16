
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
  ArrowRight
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
    { label: "STREAK", value: "12d", icon: Zap, color: "text-orange-400" },
  ];

  const DAILY_QUESTS = [
    { id: 1, label: "WIN 3 RANKED DUELS", reward: "500C", completed: true },
    { id: 2, label: "SCORE 2500 IN ARENA", reward: "1T", completed: false },
    { id: 3, label: "FINISH WEEKEND SPRINT", reward: "250C", completed: false },
  ];

  return (
    <SceneContainer className="lg:pl-24 pb-32 lg:pb-0">
      <NavBar />
      
      <main className="w-full max-w-7xl mx-auto p-4 lg:p-10 flex flex-col gap-6 animate-in fade-in duration-700">
        
        {/* ROW 1: PROFILE & PRIMARY ACTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 modular-border p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <Link href="/profile" className="flex items-center gap-6 group">
              <div className="w-16 h-16 modular-border p-0.5 bg-black overflow-hidden relative border-white/10 group-hover:border-primary transition-all">
                <img src={data.avatar} alt="Profile" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-3xl font-black uppercase tracking-tight text-white italic leading-none">{data.username}</h1>
                  {data.isPro && (
                    <span className="px-2 py-0.5 border border-primary text-primary text-[7px] font-black uppercase italic">PRO_ACCESS</span>
                  )}
                </div>
                <div className="flex items-center gap-3 leading-none">
                  <p className="text-[8px] font-black text-white/30 uppercase tracking-[0.2em] italic">RANK #124</p>
                  <div className="w-1 h-1 rounded-full bg-secondary" />
                  <p className="text-[8px] font-black text-secondary uppercase tracking-[0.2em] italic">VERIFIED_NODE</p>
                </div>
              </div>
            </Link>
            
            <div className="flex gap-10 border-l border-white/5 pl-10 hidden md:flex">
              <div className="flex flex-col items-end gap-1.5">
                <span className="text-[7px] font-black text-white/20 uppercase tracking-[0.3em]">CREDITS</span>
                <div className="flex items-center gap-2.5 text-2xl font-black text-white italic leading-none">
                   <Coins className="w-4 h-4 text-yellow-500" />
                   <span>{data.coins.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className="text-[7px] font-black text-white/20 uppercase tracking-[0.3em]">TICKETS</span>
                <div className="flex items-center gap-2.5 text-2xl font-black text-white italic leading-none">
                   <Ticket className="w-4 h-4 text-primary" />
                   <span>{data.tickets}</span>
                </div>
              </div>
            </div>
          </div>

          <Link href="/play" className="lg:col-span-4 modular-border bg-primary p-6 flex flex-col justify-between group hover:bg-primary/90 transition-all border-none shadow-[0_0_30px_rgba(var(--primary),0.2)]">
             <div className="flex justify-between items-start">
               <Cpu className="w-8 h-8 text-black" />
               <ArrowUpRight className="w-5 h-5 text-black/40 group-hover:text-black transition-colors" />
             </div>
             <div className="space-y-1 text-black">
               <h2 className="text-2xl font-black uppercase italic tracking-tighter leading-none">ENTER ARENA</h2>
               <p className="text-[8px] font-black opacity-60 uppercase tracking-widest italic">ACTIVE MULTIPLIER: {data.isPro ? "X5.0" : "X2.5"} XP</p>
             </div>
          </Link>
        </div>

        {/* ROW 2: PERFORMANCE MATRIX */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STATS.map((stat, i) => (
            <div key={i} className="modular-border p-6 flex flex-col gap-4 group hover:border-white/20 transition-all">
              <stat.icon className={cn("w-4 h-4", stat.color)} />
              <div>
                <p className="text-3xl font-black text-white italic leading-none tracking-tighter">{stat.value}</p>
                <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em] mt-2 italic">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ROW 3: MAIN OPERATIONAL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* LEFT COLUMN: ACTION & MISSIONS */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            
            {/* MATCH PROTOCOLS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Link href="/play?mode=ranked" className="modular-border p-6 flex items-center justify-between group hover:bg-white/[0.03] transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-primary/20 bg-primary/5 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase italic tracking-tight">RANKED PROTOCOL</h4>
                    <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest mt-1">COMPETITIVE SESSION</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-primary transition-all" />
              </Link>
              <Link href="/play?mode=casual" className="modular-border p-6 flex items-center justify-between group hover:bg-white/[0.03] transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-secondary/20 bg-secondary/5 flex items-center justify-center">
                    <Target className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase italic tracking-tight">NORMAL MATCH</h4>
                    <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest mt-1">TRAINING SESSION</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-secondary transition-all" />
              </Link>
            </div>

            {/* DAILY MISSION LOG */}
            <div className="modular-border p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-white/40 italic">DAILY MISSION LOG</h3>
                <span className="text-[7px] font-black text-primary uppercase tracking-widest">RESETS IN 14H</span>
              </div>
              <div className="space-y-4">
                {DAILY_QUESTS.map((quest) => (
                  <div key={quest.id} className="modular-border bg-slate-950/40 p-5 flex items-center justify-between group border-white/[0.03]">
                    <div className="flex items-center gap-4">
                      {quest.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-white/10" />
                      )}
                      <span className={cn("text-[10px] font-black uppercase italic tracking-tight", quest.completed ? "text-white/20 line-through" : "text-white/80")}>
                        {quest.label}
                      </span>
                    </div>
                    <span className="text-[9px] font-black text-yellow-500 italic">{quest.reward}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* TOURNAMENT SPOTLIGHT */}
            <div className="modular-border p-8 flex flex-col gap-8 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-5">
                 <Star className="w-5 h-5 text-secondary/20 group-hover:text-secondary group-hover:rotate-45 transition-all" />
               </div>
               <div className="space-y-3">
                 <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-secondary" />
                    <p className="text-[8px] font-black text-secondary uppercase tracking-[0.3em] italic">ACTIVE TOURNAMENT</p>
                 </div>
                 <h4 className="text-3xl font-black uppercase italic text-white tracking-tighter leading-none glow-text-secondary">GRAND PRIX CIRCUIT</h4>
               </div>
               <p className="text-[10px] text-white/40 font-medium leading-relaxed uppercase italic">JOIN THE SPEED KNOWLEDGE RACE. GUARANTEED PRIZE POOL: 15,000 CREDITS.</p>
               <Link href="/events" className="block w-full py-5 bg-secondary text-slate-950 font-black text-[10px] uppercase tracking-[0.2em] text-center hover:scale-[1.02] transition-all italic modular-border border-secondary shadow-[0_0_30px_rgba(var(--secondary),0.2)]">
                  JOIN PROTOCOL
               </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: PRO STATUS & SOCIAL */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            
            {/* SUBSCRIPTION TERMINAL - HIGH IMPACT REDESIGN */}
            <div className={cn(
              "modular-border p-8 flex flex-col gap-6 relative overflow-hidden transition-all duration-500",
              data.isPro 
                ? "border-primary/40 bg-primary/5" 
                : "border-secondary/40 bg-secondary/5 group hover:border-secondary shadow-[0_0_30px_rgba(6,182,212,0.1)]"
            )}>
              <div className="flex justify-between items-center">
                <h4 className={cn(
                  "text-[9px] font-black uppercase tracking-widest italic",
                  data.isPro ? "text-primary" : "text-secondary"
                )}>MEMBERSHIP_STATUS</h4>
                <Crown className={cn("w-4 h-4", data.isPro ? "text-primary animate-pulse" : "text-secondary/40")} />
              </div>
              
              <div className="space-y-1">
                <h3 className="text-xl font-black text-white italic uppercase tracking-tight leading-none">
                  {data.isPro ? "PRO_ACCESS_ACTIVE" : "ELITE_MATRIX_LOCKED"}
                </h3>
                <p className="text-[10px] text-white/40 uppercase font-medium leading-relaxed mt-2 italic">
                  {data.isPro ? "UNLIMITED ENERGY + 5X XP MULTIPLIER ENABLED." : "UPGRADE TO PRO TO UNLOCK ELITE REWARDS & UNLIMITED ENERGY."}
                </p>
              </div>

              {!data.isPro ? (
                <Link 
                  href="/subscription" 
                  className="flex items-center justify-between h-14 bg-secondary text-black text-[9px] font-black uppercase tracking-widest hover:scale-[1.02] transition-all italic modular-border border-secondary px-6 shadow-xl"
                >
                  <span>UPGRADE_TO_PRO</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <div className="flex items-center gap-2 text-primary">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase italic tracking-widest">ELITE_PERMISSIONS_VERIFIED</span>
                </div>
              )}
            </div>

            {/* NEURAL PASS */}
            <div className="modular-border p-8 space-y-8">
              <div className="flex justify-between items-center">
                <h4 className="text-[9px] font-black uppercase tracking-widest text-primary italic">NEURAL PASS</h4>
                <span className="text-[8px] font-black text-white/30 italic">LVL {data.passLevel}</span>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-[7px] font-black text-white/20 uppercase tracking-widest">
                  <span>PROGRESS</span>
                  <span className="text-white">{data.passXp} / 1000 XP</span>
                </div>
                <Progress value={data.passXp / 10} className="h-1 bg-white/5" />
              </div>
              <Link href="/pass" className="flex items-center justify-between p-4 modular-border bg-white/[0.03] group hover:bg-white/[0.06] transition-all border-white/[0.03]">
                <span className="text-[8px] font-black uppercase text-white/60 italic tracking-widest">VIEW REWARDS</span>
                <ChevronRight className="w-4 h-4 text-white/40 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* SYSTEM FEED */}
            <div className="modular-border p-8 flex-1 min-h-[250px]">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-[9px] font-black uppercase tracking-[0.4em] text-white/40 italic">SYSTEM FEED</h3>
                <LayoutGrid className="w-3.5 h-3.5 text-white/10" />
              </div>
              <NeuralFeed />
            </div>

          </div>
        </div>
      </main>
    </SceneContainer>
  );
}
