"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Trophy, ArrowUp, ArrowDown, ChevronLeft, Medal, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const MOCK_LEADERS = [
  { id: 1, name: "CypherNode", score: 14500, avatar: "https://picsum.photos/seed/33/200/200", trend: 'up' },
  { id: 2, name: "NeonGhost", score: 13200, avatar: "https://picsum.photos/seed/44/200/200", trend: 'down' },
  { id: 3, name: "VoidWalker", score: 12800, avatar: "https://picsum.photos/seed/55/200/200", trend: 'stable' },
  { id: 4, name: "Solaris_99", score: 11500, avatar: "https://picsum.photos/seed/66/200/200", trend: 'up' },
  { id: 5, name: "GlitchMaster", score: 10200, avatar: "https://picsum.photos/seed/77/200/200", trend: 'up' },
  { id: 6, name: "X_Astro", score: 9800, avatar: "https://picsum.photos/seed/88/200/200", trend: 'down' },
  { id: 7, name: "ZionCore", score: 8500, avatar: "https://picsum.photos/seed/22/200/200", trend: 'stable' },
];

export default function LeaderboardsPage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-36 max-w-md mx-auto w-full">
        {/* Header HUD */}
        <header className="p-6 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5">
           <Link href="/home" className="w-12 h-12 glass rounded-2xl flex items-center justify-center active:scale-90 transition-all">
             <ChevronLeft className="w-6 h-6" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="font-headline font-black uppercase tracking-[0.3em] text-[10px] text-primary">Global Ranks</h1>
              <span className="text-sm font-black italic uppercase tracking-tight">Top Challengers</span>
           </div>
           <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-secondary">
             <Trophy className="w-6 h-6" />
           </div>
        </header>

        <div className="px-6 flex flex-col gap-8 flex-1 overflow-y-auto no-scrollbar pt-4">
          {/* Podium High Fidelity */}
          <div className="flex items-end justify-center gap-2 pt-12 pb-8 relative">
             {/* Background Aura */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-primary/15 blur-[100px] rounded-full pointer-events-none" />
             
             {/* 2nd Place */}
             <div className="flex flex-col items-center gap-3 animate-in slide-in-from-bottom-8 duration-700">
                <div className="relative">
                   <div className="w-16 h-16 rounded-full border-2 border-slate-400/50 p-1 bg-black/20 overflow-hidden shadow-xl">
                      <Image src={MOCK_LEADERS[1].avatar} alt="Avatar" width={64} height={64} className="object-cover rounded-full" />
                   </div>
                   <div className="absolute -top-1 -right-1 w-6 h-6 bg-slate-400 rounded-lg flex items-center justify-center text-[10px] font-black text-black border-2 border-background shadow-lg">2</div>
                </div>
                <div className="w-24 h-28 glass rounded-t-3xl flex flex-col items-center justify-center p-3 border-slate-400/20">
                   <span className="text-[10px] font-black truncate w-full text-center italic uppercase tracking-tight">NeonGhost</span>
                   <div className="flex items-center gap-1 mt-1">
                      <Medal className="w-3 h-3 text-slate-400" />
                      <span className="text-[10px] font-bold text-slate-400 tracking-tighter">13.2K</span>
                   </div>
                </div>
             </div>

             {/* 1st Place - Ultra High End */}
             <div className="flex flex-col items-center gap-3 z-10 animate-in slide-in-from-bottom-12 duration-1000">
                <div className="relative scale-125 mb-6">
                   <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-yellow-400 animate-float">
                      <Trophy className="w-8 h-8 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]" />
                   </div>
                   <div className="w-20 h-20 rounded-full border-4 border-yellow-400 p-1.5 bg-black/40 overflow-hidden shadow-[0_0_40px_rgba(250,204,21,0.4)]">
                      <Image src={MOCK_LEADERS[0].avatar} alt="Avatar" width={80} height={80} className="object-cover rounded-full" />
                   </div>
                   <div className="absolute -top-1 -right-1 w-8 h-8 bg-yellow-400 rounded-xl flex items-center justify-center text-[14px] font-black text-black border-4 border-background shadow-2xl">1</div>
                </div>
                <div className="w-32 h-40 bg-gradient-to-t from-yellow-400/30 to-yellow-400/10 backdrop-blur-2xl rounded-t-[2.5rem] flex flex-col items-center justify-center p-4 border-t-4 border-x-4 border-yellow-400/40 shadow-2xl">
                   <span className="text-sm font-black truncate w-full text-center italic uppercase tracking-tight">CypherNode</span>
                   <div className="flex items-center gap-1.5 mt-2">
                      <Trophy className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-black text-yellow-400 tracking-tighter">14.5K</span>
                   </div>
                </div>
             </div>

             {/* 3rd Place */}
             <div className="flex flex-col items-center gap-3 animate-in slide-in-from-bottom-8 duration-500">
                <div className="relative">
                   <div className="w-14 h-14 rounded-full border-2 border-orange-600/50 p-1 bg-black/20 overflow-hidden shadow-xl">
                      <Image src={MOCK_LEADERS[2].avatar} alt="Avatar" width={56} height={56} className="object-cover rounded-full" />
                   </div>
                   <div className="absolute -top-1 -right-1 w-5 h-5 bg-orange-600 rounded-lg flex items-center justify-center text-[9px] font-black text-white border-2 border-background shadow-lg">3</div>
                </div>
                <div className="w-20 h-24 glass rounded-t-2xl flex flex-col items-center justify-center p-2 border-orange-600/20">
                   <span className="text-[10px] font-black truncate w-full text-center italic uppercase tracking-tight">VoidWalker</span>
                   <div className="flex items-center gap-1 mt-1">
                      <Medal className="w-3 h-3 text-orange-600" />
                      <span className="text-[10px] font-bold text-orange-600 tracking-tighter">12.8K</span>
                   </div>
                </div>
             </div>
          </div>

          {/* User Rank Standout HUD */}
          <div className="px-2">
             <div className="glass-card rounded-[2.5rem] p-6 border-primary/50 shadow-[0_0_40px_rgba(139,92,246,0.15)] flex items-center justify-between animate-in zoom-in duration-1000">
                <div className="flex items-center gap-5">
                   <div className="flex flex-col items-center">
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Rank</span>
                      <span className="text-xl font-black text-primary italic">#42</span>
                   </div>
                   <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-primary/40 p-0.5 bg-black/20 shadow-lg">
                      <Image src={data.avatar} alt="Avatar" width={56} height={56} className="object-cover rounded-xl" />
                   </div>
                   <div className="flex flex-col">
                      <span className="font-black text-base italic uppercase tracking-tight leading-none">{data.username}</span>
                      <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em] mt-1">Combatant Status: Active</span>
                   </div>
                </div>
                <div className="text-right">
                   <p className="text-lg font-black font-headline italic tracking-tighter">1.8K</p>
                   <span className="text-[9px] font-black uppercase tracking-widest text-primary flex items-center justify-end gap-1 mt-0.5">
                      <ArrowUp className="w-2.5 h-2.5" /> 2 Pos
                   </span>
                </div>
             </div>
          </div>

          {/* Extended Leaderboard HUD */}
          <div className="space-y-3 pb-12">
             <div className="flex items-center gap-3 px-2">
                <Users className="w-4 h-4 text-white/40" />
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/40">Division Competitors</span>
             </div>
             {MOCK_LEADERS.slice(3).map((leader) => (
                <div key={leader.id} className="glass rounded-3xl p-4 flex items-center justify-between border-white/5 opacity-80 hover:opacity-100 transition-all duration-300 shadow-md hover:scale-[1.02] active:scale-98">
                   <div className="flex items-center gap-5">
                      <span className="text-[10px] font-black text-muted-foreground w-4">#{leader.id}</span>
                      <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 p-0.5 bg-black/20">
                         <Image src={leader.avatar} alt="Avatar" width={40} height={40} className="object-cover rounded-lg" />
                      </div>
                      <span className="font-black italic uppercase text-xs tracking-tight">{leader.name}</span>
                   </div>
                   <div className="text-right flex items-center gap-4">
                      <p className="text-sm font-black italic tracking-tighter">{leader.score / 1000}K</p>
                      <div className="w-8 flex justify-center">
                        {leader.trend === 'up' && <ArrowUp className="w-3.5 h-3.5 text-green-400" />}
                        {leader.trend === 'down' && <ArrowDown className="w-3.5 h-3.5 text-destructive" />}
                        {leader.trend === 'stable' && <div className="w-3.5 h-0.5 bg-white/20 rounded-full" />}
                      </div>
                   </div>
                </div>
             ))}
          </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}