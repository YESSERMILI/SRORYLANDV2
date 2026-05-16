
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
  Clock
} from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { NeuralFeed } from "@/components/game/NeuralFeed";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { data } = useGameData();

  const STATS = [
    { label: "Accuracy", value: "94%", icon: Activity, color: "text-secondary" },
    { label: "Win Rate", value: "68%", icon: Trophy, color: "text-primary" },
    { label: "Streak", value: "12d", icon: Zap, color: "text-orange-400" },
  ];

  const DAILY_QUESTS = [
    { id: 1, label: "Win 3 Ranked Duels", reward: "500C", completed: true },
    { id: 2, label: "Score 2500 in Arena", reward: "1T", completed: false },
    { id: 3, label: "Finish Weekend Sprint", reward: "250C", completed: false },
  ];

  return (
    <SceneContainer className="lg:pt-6 pb-32 lg:pb-12">
      <NavBar />
      
      <main className="w-full max-w-7xl mx-auto p-4 lg:p-8 flex flex-col gap-4">
        
        {/* Row 1: System Status & Primary Action */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 modular-border bg-slate-900/60 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 modular-border p-1 bg-black overflow-hidden relative group">
                <img src={data.avatar} alt="Profile" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl lg:text-3xl font-black uppercase tracking-tight text-white italic">{data.username}</h1>
                  <span className="px-2 py-0.5 border border-primary text-primary text-[7px] font-bold uppercase italic">PRO</span>
                </div>
                <div className="flex items-center gap-3 leading-none">
                  <p className="text-[8px] font-black text-white/30 uppercase tracking-[0.2em] italic">RANK #{124}</p>
                  <div className="w-1 h-1 rounded-full bg-white/10" />
                  <p className="text-[8px] font-black text-secondary uppercase tracking-[0.2em] italic">VERIFIED_NODE</p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-8 border-l border-white/5 pl-8 hidden md:flex">
              <div className="flex flex-col items-end gap-1">
                <span className="text-[7px] font-black text-white/30 uppercase tracking-widest italic">Credits</span>
                <div className="flex items-center gap-2 text-xl font-black text-white italic leading-none">
                   <Coins className="w-4 h-4 text-yellow-500" />
                   <span>{data.coins.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-[7px] font-black text-white/30 uppercase tracking-widest italic">Tickets</span>
                <div className="flex items-center gap-2 text-xl font-black text-white italic leading-none">
                   <Ticket className="w-4 h-4 text-primary" />
                   <span>{data.tickets}</span>
                </div>
              </div>
            </div>
          </div>

          <Link href="/play" className="lg:col-span-4 modular-border bg-primary p-6 flex flex-col justify-between group hover:bg-primary/90 transition-all relative overflow-hidden">
             <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 blur-[40px] rounded-full" />
             <div className="flex justify-between items-start relative z-10">
               <Cpu className="w-8 h-8 text-black" />
               <ArrowUpRight className="w-5 h-5 text-black/40 group-hover:text-black transition-colors" />
             </div>
             <div className="space-y-1 text-black relative z-10">
               <h2 className="text-xl font-black uppercase italic tracking-tighter leading-none">Enter Arena</h2>
               <p className="text-[8px] font-black opacity-60 uppercase tracking-widest italic">Active Multiplier: x2.5 XP</p>
             </div>
          </Link>
        </div>

        {/* Row 2: Performance Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STATS.map((stat, i) => (
            <div key={i} className="modular-border bg-slate-900/40 p-5 flex flex-col gap-3 group hover:border-white/20 transition-all">
              <div className="flex items-center justify-between">
                <stat.icon className={cn("w-4 h-4", stat.color)} />
                <div className="w-1.5 h-1.5 rounded-full bg-white/5" />
              </div>
              <div>
                <p className="text-2xl font-black text-white italic leading-none tracking-tighter">{stat.value}</p>
                <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em] mt-1.5 italic">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Row 3: Main Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Left Column: Feed & Missions */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            
            {/* Action Modules */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link href="/play?mode=ranked" className="modular-border bg-slate-900/40 p-6 flex items-center justify-between group hover:bg-white/5 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 modular-border border-primary/20 bg-primary/5 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase italic tracking-tight">Ranked Protocol</h4>
                    <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest mt-0.5">Competitive Session</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-primary transition-all" />
              </Link>
              <Link href="/play?mode=casual" className="modular-border bg-slate-900/40 p-6 flex items-center justify-between group hover:bg-white/5 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 modular-border border-secondary/20 bg-secondary/5 flex items-center justify-center">
                    <Target className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase italic tracking-tight">Normal Match</h4>
                    <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest mt-0.5">Training Session</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-secondary transition-all" />
              </Link>
            </div>

            {/* Daily Missions */}
            <div className="modular-border bg-slate-900/20 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[9px] font-black uppercase tracking-[0.3em] text-white/40 italic">Daily Mission Log</h3>
                <span className="text-[7px] font-black text-primary uppercase tracking-widest">Resets in 14H</span>
              </div>
              <div className="space-y-3">
                {DAILY_QUESTS.map((quest) => (
                  <div key={quest.id} className="modular-border bg-slate-950/40 p-4 flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      {quest.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-white/10" />
                      )}
                      <span className={cn("text-[10px] font-black uppercase italic tracking-tight", quest.completed ? "text-white/40 line-through" : "text-white/80")}>
                        {quest.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] font-black text-yellow-500 italic">{quest.reward}</span>
                      {!quest.completed && <div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-all" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Feed */}
            <div className="modular-border bg-slate-900/20 p-6 flex-1 min-h-[250px]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[9px] font-black uppercase tracking-[0.3em] text-white/40 italic">System Feed</h3>
                <div className="flex gap-1.5">
                   <div className="w-3 h-0.5 bg-primary" />
                   <div className="w-1.5 h-0.5 bg-white/10" />
                </div>
              </div>
              <NeuralFeed />
            </div>
          </div>

          {/* Right Column: Events & Subscription */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            
            {/* Season Pass */}
            <div className="modular-border bg-slate-900/60 p-6 space-y-6">
              <div className="flex justify-between items-center">
                <h4 className="text-[9px] font-black uppercase tracking-widest text-primary italic">Neural Pass</h4>
                <span className="text-[8px] font-black text-white/40 italic">LVL {data.passLevel}</span>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-[7px] font-black text-white/30 uppercase tracking-widest">
                  <span>Progress</span>
                  <span className="text-white">{data.passXp} / 1000 XP</span>
                </div>
                <Progress value={data.passXp / 10} className="h-1 bg-white/5" />
              </div>
              <Link href="/pass" className="flex items-center justify-between p-3 modular-border bg-white/5 group hover:bg-white/10 transition-all">
                <span className="text-[8px] font-black uppercase text-white/60 italic tracking-widest">View Rewards</span>
                <ChevronRight className="w-4 h-4 text-white/40 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Tournament Spotlight */}
            <div className="modular-border border-secondary/20 bg-secondary/5 p-6 flex flex-col gap-6 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4">
                 <Star className="w-5 h-5 text-secondary/20 group-hover:text-secondary group-hover:rotate-45 transition-all" />
               </div>
               <div className="space-y-2">
                 <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-secondary" />
                    <p className="text-[8px] font-black text-secondary uppercase tracking-[0.3em] italic">Active Tournament</p>
                 </div>
                 <h4 className="text-2xl font-black uppercase italic text-white tracking-tighter glow-text-secondary leading-none">Grand Prix Circuit</h4>
               </div>
               <p className="text-[10px] text-white/40 font-medium leading-relaxed uppercase italic">Join the speed knowledge race. Guaranteed prize pool: 15,000 Credits.</p>
               <Link href="/events" className="block w-full py-4 bg-secondary text-slate-950 font-black text-[9px] uppercase tracking-[0.2em] text-center hover:scale-[1.02] transition-all italic modular-border border-secondary">
                  Join Protocol
               </Link>
            </div>

            {/* Upgrade/Subscription */}
            <div className="modular-border border-primary/20 bg-primary/5 p-6 flex flex-col gap-4 text-center">
              <p className="text-[8px] font-black text-primary uppercase tracking-[0.4em] italic">Premium Access</p>
              <h5 className="text-sm font-black text-white uppercase italic tracking-tight">Unlock Elite Modules</h5>
              <button className="h-10 modular-border border-primary text-primary text-[8px] font-black uppercase tracking-widest hover:bg-primary/10 transition-all italic">
                Get Pro Membership
              </button>
            </div>
          </div>
        </div>
      </main>
    </SceneContainer>
  );
}
