"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Trophy, ArrowUp, ArrowDown, ChevronLeft, Medal, Users, Activity, Target } from "lucide-react";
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
         <Link href="/home" className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
           <ChevronLeft className="w-5 h-5" />
         </Link>
         <div className="flex flex-col items-center">
            <span className="text-technical text-primary">Global Node Network</span>
            <h1 className="text-2xl font-black italic uppercase text-white">Ranking_Hub</h1>
         </div>
         <div className="w-10 h-10" />
      </header>

      <main className="max-w-6xl mx-auto p-6 lg:p-12 w-full flex flex-col gap-10">
        
        {/* PLAYER STATUS PANEL */}
        <div className="hud-glass p-10 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-10 border-primary/20">
           <div className="flex items-center gap-8">
              <div className="w-24 h-24 rounded-3xl border-2 border-primary/40 p-1 relative">
                <Image src={data.avatar} alt="You" width={96} height={96} className="object-cover rounded-2xl opacity-80" />
                <div className="absolute -top-3 -left-3 bg-zinc-900 border border-primary/20 px-3 py-1 rounded-full text-[10px] font-mono text-primary">MY_DATA</div>
              </div>
              <div>
                 <p className="text-technical">Current Standing</p>
                 <h2 className="text-5xl font-black italic uppercase text-white leading-none">Rank #42</h2>
                 <p className="text-[10px] font-mono text-primary uppercase tracking-[0.2em] mt-2">Master Division :: Sector 7</p>
              </div>
           </div>
           
           <div className="flex gap-12 text-center md:text-right">
              <div>
                 <p className="text-technical">Credits Node</p>
                 <p className="text-3xl font-bold italic text-white">1,850</p>
              </div>
              <div className="flex flex-col items-center md:items-end">
                 <p className="text-technical">Weekly Progress</p>
                 <div className="flex items-center gap-2 text-primary font-bold italic text-lg">
                    <ArrowUp className="w-4 h-4" /> +12 NODES
                 </div>
              </div>
           </div>
        </div>

        {/* LEADERBOARD TRACK */}
        <div className="space-y-6">
           <div className="flex items-center justify-between px-4">
              <div className="flex items-center gap-3">
                 <Users className="w-4 h-4 text-zinc-600" />
                 <span className="text-technical">Active_Node_Sync</span>
              </div>
              <span className="text-technical text-primary/40">Real-time Stream [LIVE]</span>
           </div>

           <div className="flex flex-col gap-3">
              {MOCK_LEADERS.map((leader) => (
                 <div key={leader.id} className="hud-glass p-6 rounded-2xl flex items-center justify-between hover:bg-white/[0.03] transition-all group">
                    <div className="flex items-center gap-8">
                       <span className="text-xl font-bold italic text-zinc-700 w-8">0{leader.id}</span>
                       <div className="relative">
                          <div className="w-14 h-14 rounded-xl bg-zinc-900 border border-white/10 p-1 relative overflow-hidden">
                             <Image src={leader.avatar} alt={leader.name} width={56} height={56} className="object-cover rounded-lg opacity-70 group-hover:opacity-100 transition-opacity" />
                          </div>
                          {leader.id <= 3 && <Medal className={cn("absolute -top-2 -right-2 w-5 h-5", leader.id === 1 ? "text-yellow-400" : "text-zinc-400")} />}
                       </div>
                       <div className="flex flex-col">
                          <span className="text-xl font-black italic uppercase text-white leading-none mb-1">{leader.name}</span>
                          <span className="text-technical text-primary/40">{leader.division} DIVISION</span>
                       </div>
                    </div>
                    
                    <div className="flex items-center gap-12">
                       <div className="text-right">
                          <p className="text-xl font-bold italic text-white">{(leader.score / 1000).toFixed(1)}K</p>
                          <p className="text-technical">CREDITS</p>
                       </div>
                       <div className="w-8 flex justify-center">
                          {leader.trend === 'up' && <ArrowUp className="w-6 h-6 text-primary" />}
                          {leader.trend === 'down' && <ArrowDown className="w-6 h-6 text-secondary" />}
                          {leader.trend === 'stable' && <div className="w-6 h-0.5 bg-zinc-700" />}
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