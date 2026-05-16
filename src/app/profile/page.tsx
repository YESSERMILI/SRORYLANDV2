"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Settings, 
  Zap, 
  ChevronLeft, 
  Trophy, 
  Flame, 
  Sword, 
  History, 
  Activity, 
  LogOut, 
  Shield, 
  Cpu,
  Target,
  Terminal
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data, logout } = useGameData();

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      {/* HUD HEADER */}
      <header className="p-6 md:p-8 flex items-center justify-between sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-white/5 w-full">
        <div className="flex items-center gap-6">
          <Link href="/home" className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <span className="text-technical text-primary">Neural_Identity_Protocol</span>
            <p className="text-lg font-black italic uppercase text-white">Profile_Control</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={logout} 
            className="flex items-center gap-3 px-6 py-2 rounded-xl bg-secondary/10 border border-secondary/20 text-secondary hover:bg-secondary hover:text-white transition-all group"
          >
            <LogOut className="w-4 h-4" />
            <span className="text-[10px] font-mono uppercase tracking-widest">Terminate_Link</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 lg:p-12 flex flex-col gap-10 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* IDENTITY CARD */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="hud-glass p-10 rounded-[2rem] relative overflow-hidden group border-primary/20 bg-primary/5">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Shield className="w-32 h-32 rotate-12" />
              </div>
              
              <div className="flex flex-col items-center text-center gap-8 relative z-10">
                <div className="w-40 h-40 rounded-3xl border-4 border-primary/40 p-1.5 relative shadow-[0_0_50px_rgba(0,255,255,0.2)] bg-black">
                  <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover rounded-2xl opacity-90" />
                  <div className="absolute -bottom-4 -right-4 bg-primary text-black text-xl font-black px-4 py-1 rounded shadow-xl italic skew-x-[-10deg]">
                    LVL {data.level}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h2 className="text-5xl font-black italic uppercase text-white leading-none tracking-tighter">{data.username}</h2>
                  <div className="flex items-center justify-center gap-2 text-primary">
                    <Activity className="w-3 h-3" />
                    <span className="text-[10px] font-mono uppercase tracking-[0.3em]">{data.rank} Division</span>
                  </div>
                </div>

                <div className="w-full space-y-4 pt-4">
                  <div className="flex justify-between text-[10px] font-mono text-primary/40 tracking-widest uppercase">
                    <span>XP_SYNC_STATUS</span>
                    <span>{data.xp % 1000} / 1000</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-900/50 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-primary glow-primary transition-all duration-1000" 
                      style={{ width: `${(data.xp % 1000) / 10}%` }} 
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="hud-glass p-8 rounded-2xl border-white/5 space-y-6">
               <div className="flex items-center gap-3">
                  <Settings className="w-4 h-4 text-zinc-500" />
                  <span className="text-technical">System_Settings</span>
               </div>
               <button className="w-full py-4 text-xs font-mono uppercase tracking-widest border border-white/5 rounded-xl hover:bg-white/5 transition-all">Update_Avatar</button>
               <button className="w-full py-4 text-xs font-mono uppercase tracking-widest border border-white/5 rounded-xl hover:bg-white/5 transition-all">Change_Handle</button>
            </div>
          </div>

          {/* PERFORMANCE ANALYTICS */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <section className="space-y-6">
              <div className="flex items-center gap-4">
                <Target className="w-5 h-5 text-primary" />
                <h3 className="text-technical italic">Node_Analytics_Report</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 {[
                    { label: "BATTLES", val: data.stats.battles, icon: Sword, color: "text-primary" },
                    { label: "ACCURACY", val: data.stats.accuracy + "%", icon: Cpu, color: "text-secondary" },
                    { label: "STREAK", val: data.streak, icon: Flame, color: "text-orange-500" }
                 ].map((stat, i) => (
                    <div key={i} className="hud-glass p-8 rounded-2xl border-white/5 flex flex-col items-center text-center gap-4 group hover:border-primary/20 transition-all">
                       <stat.icon className={cn("w-8 h-8 opacity-40 group-hover:opacity-100 transition-all", stat.color)} />
                       <div>
                          <p className="text-3xl font-black italic text-white uppercase">{stat.val}</p>
                          <p className="text-technical mt-1">{stat.label}</p>
                       </div>
                    </div>
                 ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex items-center gap-4">
                <History className="w-5 h-5 text-zinc-500" />
                <h3 className="text-technical italic">Recent_Link_Logs</h3>
              </div>
              
              <div className="flex flex-col gap-3">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="hud-glass p-6 rounded-2xl flex items-center justify-between group hover:bg-white/[0.02] transition-all border-white/5">
                    <div className="flex items-center gap-6">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center",
                        i % 2 === 0 ? "bg-primary/10 text-primary border border-primary/20" : "bg-zinc-900 text-zinc-500 border border-white/5"
                      )}>
                        {i % 2 === 0 ? <Trophy className="w-6 h-6" /> : <Activity className="w-6 h-6" />}
                      </div>
                      <div>
                        <p className="text-lg font-black italic uppercase text-white leading-none mb-1">
                          {i % 2 === 0 ? "Victory_Link" : "Neural_Training"}
                        </p>
                        <p className="text-technical text-primary/40">Sector_{40 + i} • 14:02 UTC</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className={cn(
                         "text-xl font-bold italic",
                         i % 2 === 0 ? "text-primary" : "text-zinc-500"
                       )}>+{450 + (i * 100)} XP</p>
                       <p className="text-technical">MOD_{i % 2 === 0 ? "RANK" : "CASUAL"}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

        </div>

      </main>
    </SceneContainer>
  );
}
