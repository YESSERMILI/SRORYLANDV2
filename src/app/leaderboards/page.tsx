"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Trophy, ArrowUp, ArrowDown, ChevronLeft, Medal, Users, Activity, Target, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const MOCK_LEADERS = [
  { id: 1, name: "CypherNode", score: 14500, avatar: "https://picsum.photos/seed/33/200/200", trend: 'up', division: 'ELITE' },
  { id: 2, name: "NeonGhost", score: 13200, avatar: "https://picsum.photos/seed/44/200/200", trend: 'down', division: 'ELITE' },
  { id: 3, name: "VoidWalker", score: 12800, avatar: "https://picsum.photos/seed/55/200/200", trend: 'stable', division: 'ELITE' },
  { id: 4, name: "Solaris_99", score: 11500, avatar: "https://picsum.photos/seed/66/200/200", trend: 'up', division: 'MASTER' },
  { id: 5, name: "GlitchMaster", score: 10200, avatar: "https://picsum.photos/seed/77/200/200", trend: 'up', division: 'MASTER' },
  { id: 6, name: "X_Astro", score: 9800, avatar: "https://picsum.photos/seed/88/200/200", trend: 'down', division: 'MASTER' },
  { id: 7, name: "ZionCore", score: 8500, avatar: "https://picsum.photos/seed/22/200/200", trend: 'stable', division: 'MASTER' },
];

export default function LeaderboardsPage() {
  const { data } = useGameData();

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      <header className="p-8 lg:p-12 flex items-center justify-between sticky top-0 bg-zinc-950/80 backdrop-blur-md z-50 border-b border-white/5 w-full">
         <div className="flex items-center gap-6">
           <Link href="/home" className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
             <ChevronLeft className="w-5 h-5" />
           </Link>
           <div className="flex flex-col">
              <span className="text-technical text-primary">Global_Node_Network</span>
              <h1 className="text-2xl font-black italic uppercase text-white tracking-tighter">Ranking_Hub</h1>
           </div>
         </div>
         <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 px-5 py-2 rounded-xl bg-black/40 border border-white/10 text-xs font-mono">
               <Shield className="w-4 h-4 text-primary" />
               <span className="text-white/40">Division: <span className="text-white font-bold">{data.rank}</span></span>
            </div>
         </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 lg:p-12 w-full flex flex-col gap-10 animate-in fade-in duration-700">
        
        {/* PLAYER PERSONAL STATUS */}
        <div className="hud-glass p-12 rounded-[2.5rem] hud-border flex flex-col md:flex-row items-center justify-between gap-10 border-primary/20">
           <div className="flex items-center gap-10">
              <div className="w-28 h-28 rounded-3xl border-2 border-primary/40 p-1.5 relative bg-black shadow-2xl">
                <Image src={data.avatar} alt="You" width={112} height={112} className="object-cover rounded-2xl opacity-80" />
                <div className="absolute -top-3 -left-3 bg-zinc-950 border border-primary/20 px-4 py-1.5 rounded-full text-[10px] font-mono text-primary shadow-2xl italic">MY_NODE</div>
              </div>
              <div className="space-y-2">
                 <span className="text-technical">Current_Standing</span>
                 <h2 className="text-6xl font-black italic uppercase text-white leading-none tracking-tighter">Rank #42</h2>
                 <p className="text-[10px] font-mono text-primary uppercase tracking-[0.4em] mt-3">Master Division :: Sector 7_Final</p>
              </div>
           </div>
           
           <div className="flex gap-16 text-center md:text-right">
              <div className="space-y-2">
                 <span className="text-technical">Credits_Sync</span>
                 <p className="text-4xl font-black italic text-white tracking-tighter">{data.coins.toLocaleString()}</p>
              </div>
              <div className="flex flex-col items-center md:items-end space-y-2">
                 <span className="text-technical">Weekly_Yield</span>
                 <div className="flex items-center gap-3 text-primary font-black italic text-2xl tracking-tighter">
                    <ArrowUp className="w-6 h-6" /> +12.4K
                 </div>
              </div>
           </div>
        </div>

        {/* LEADERBOARD STREAM */}
        <div className="space-y-6">
           <div className="flex items-center justify-between px-4">
              <div className="flex items-center gap-3">
                 <Users className="w-4 h-4 text-zinc-600" />
                 <span className="text-technical italic">Live_Network_Node_Sync</span>
              </div>
              <div className="flex items-center gap-2">
                 <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(0,242,255,0.6)]" />
                 <span className="text-technical text-primary/60">Stream_Active</span>
              </div>
           </div>

           <div className="flex flex-col gap-4">
              {MOCK_LEADERS.map((leader) => (
                 <div key={leader.id} className="hud-glass p-8 rounded-[2rem] hud-border flex items-center justify-between hover:bg-white/[0.03] transition-all group">
                    <div className="flex items-center gap-10">
                       <span className="text-2xl font-black italic text-zinc-700 w-10 text-center">0{leader.id}</span>
                       <div className="relative">
                          <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 p-1.5 relative overflow-hidden shadow-2xl">
                             <Image src={leader.avatar} alt={leader.name} width={64} height={64} className="object-cover rounded-xl opacity-60 group-hover:opacity-100 transition-opacity" />
                          </div>
                          {leader.id <= 3 && (
                            <div className={cn(
                              "absolute -top-3 -right-3 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center bg-zinc-950 shadow-xl",
                              leader.id === 1 ? "text-yellow-400" : "text-zinc-400"
                            )}>
                              <Medal className="w-5 h-5" />
                            </div>
                          )}
                       </div>
                       <div className="flex flex-col">
                          <span className="text-2xl font-black italic uppercase text-white leading-none mb-2 tracking-tighter">{leader.name}</span>
                          <span className="text-technical text-primary/40">{leader.division} DIVISION_ACTIVE</span>
                       </div>
                    </div>
                    
                    <div className="flex items-center gap-16">
                       <div className="text-right space-y-1">
                          <p className="text-2xl font-black italic text-white tracking-tighter">{(leader.score / 1000).toFixed(1)}K</p>
                          <p className="text-technical">Yield_Credits</p>
                       </div>
                       <div className="w-10 flex justify-center">
                          {leader.trend === 'up' && <ArrowUp className="w-8 h-8 text-primary animate-pulse" />}
                          {leader.trend === 'down' && <ArrowDown className="w-8 h-8 text-secondary" />}
                          {leader.trend === 'stable' && <div className="w-8 h-1 bg-zinc-800 rounded-full" />}
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </div>

      </main>
    </SceneContainer>
  );
}