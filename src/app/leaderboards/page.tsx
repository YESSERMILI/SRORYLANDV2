
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Trophy, ArrowUp, ArrowDown, ChevronLeft, Medal, Users, Target, Zap, Activity } from "lucide-react";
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
      <div className="flex-1 flex flex-col pb-32 lg:pb-0 lg:pl-20 w-full min-h-screen">
        {/* Slim HUD Header */}
        <header className="p-4 lg:p-8 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-10 h-10 glass-panel rounded flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all">
             <ChevronLeft className="w-4 h-4 text-white/40" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="text-[8px] font-technical text-primary tracking-[0.3em] uppercase italic">Global Standings</h1>
              <span className="text-xs lg:text-lg font-black italic uppercase">Challenger_Grid_01</span>
           </div>
           <div className="w-10 h-10 glass-panel rounded flex items-center justify-center text-primary/40">
             <Trophy className="w-4 h-4" />
           </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-12 py-6 flex flex-col lg:grid lg:grid-cols-12 gap-8 flex-1 overflow-y-auto no-scrollbar">
          
          {/* Tactical Podium Section */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center min-h-[450px] relative">
             <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
             
             <div className="flex items-end justify-center gap-2 lg:gap-4 pt-20 w-full max-w-md">
               {/* 2nd Place */}
               <div className="flex flex-col items-center gap-3 animate-in slide-in-from-bottom-8 duration-700 flex-1">
                  <div className="relative">
                     <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-xl border border-white/10 p-1 bg-black/40 overflow-hidden relative group">
                        <Image src={MOCK_LEADERS[1].avatar} alt="Avatar" fill className="object-cover rounded-lg opacity-70 group-hover:opacity-100 transition-opacity" />
                     </div>
                     <div className="absolute -top-2 -right-2 w-6 h-6 bg-slate-400 rounded flex items-center justify-center text-[10px] font-black text-black border border-background shadow-xl italic">02</div>
                  </div>
                  <div className="w-full h-20 lg:h-28 glass-panel rounded-t-xl flex flex-col items-center justify-center p-3 border-white/10">
                     <span className="text-[9px] font-technical text-white/40 truncate w-full text-center italic uppercase">{MOCK_LEADERS[1].name}</span>
                     <div className="flex items-center gap-1.5 mt-2">
                        <Medal className="w-3 h-3 text-slate-400" />
                        <span className="text-sm font-black italic tracking-tighter">13.2K</span>
                     </div>
                  </div>
               </div>

               {/* 1st Place - Center with Perfect Trophy Alignment */}
               <div className="flex flex-col items-center gap-4 z-10 animate-in slide-in-from-bottom-12 duration-1000 relative flex-1">
                  {/* Isolated Floating Wrapper to ensure translate-x centering remains active */}
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 pointer-events-none">
                    <div className="animate-float">
                      <Trophy className="w-10 h-10 lg:w-14 lg:h-14 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]" />
                    </div>
                  </div>
                  
                  <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-2xl border-2 border-yellow-400/40 p-1.5 bg-black/50 overflow-hidden relative shadow-[0_0_50px_rgba(250,204,21,0.2)]">
                     <Image src={MOCK_LEADERS[0].avatar} alt="Avatar" fill className="object-cover rounded-xl" />
                  </div>
                  <div className="w-full h-28 lg:h-40 bg-gradient-to-t from-yellow-400/20 to-yellow-400/5 backdrop-blur-3xl rounded-t-2xl flex flex-col items-center justify-center p-4 border-t border-x border-yellow-400/30 shadow-2xl">
                     <span className="text-[10px] font-technical text-yellow-400/80 truncate w-full text-center italic uppercase leading-none">{MOCK_LEADERS[0].name}</span>
                     <div className="flex items-center gap-2 mt-3">
                        <Trophy className="w-4 h-4 text-yellow-400" />
                        <span className="text-xl lg:text-2xl font-black italic text-yellow-400 tracking-tighter leading-none">14.5K</span>
                     </div>
                     <span className="text-[7px] font-technical text-yellow-400/40 mt-2 uppercase tracking-widest">SECTOR_ELITE</span>
                  </div>
               </div>

               {/* 3rd Place */}
               <div className="flex flex-col items-center gap-3 animate-in slide-in-from-bottom-8 duration-500 flex-1">
                  <div className="relative">
                     <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-xl border border-white/10 p-1 bg-black/40 overflow-hidden relative">
                        <Image src={MOCK_LEADERS[2].avatar} alt="Avatar" fill className="object-cover rounded-lg opacity-60" />
                     </div>
                     <div className="absolute -top-2 -right-2 w-6 h-6 bg-orange-700 rounded flex items-center justify-center text-[10px] font-black text-white border border-background shadow-xl italic">03</div>
                  </div>
                  <div className="w-full h-16 lg:h-24 glass-panel rounded-t-xl flex flex-col items-center justify-center p-3 border-white/10">
                     <span className="text-[9px] font-technical text-white/40 truncate w-full text-center italic uppercase">{MOCK_LEADERS[2].name}</span>
                     <div className="flex items-center gap-1.5 mt-2">
                        <Medal className="w-3 h-3 text-orange-700" />
                        <span className="text-sm font-black italic tracking-tighter">12.8K</span>
                     </div>
                  </div>
               </div>
             </div>
          </div>

          {/* Leaderboard List Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
             {/* Player Tactical Card */}
             <div className="glass-panel rounded-2xl p-6 border-primary/20 flex items-center justify-between animate-in zoom-in duration-700">
                <div className="flex items-center gap-6">
                   <div className="flex flex-col items-center">
                      <span className="text-[7px] font-technical text-white/20 uppercase">Position</span>
                      <span className="text-2xl font-black text-primary italic">#42</span>
                   </div>
                   <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-xl overflow-hidden border border-primary/20 p-1 bg-black/30">
                      <Image src={data.avatar} alt="Avatar" width={64} height={64} className="object-cover rounded-lg" />
                   </div>
                   <div className="flex flex-col">
                      <span className="font-bold text-sm lg:text-lg italic uppercase tracking-tight">{data.username}</span>
                      <span className="text-[8px] font-technical text-white/30 uppercase italic">OPERATOR_STATUS_ELITE</span>
                   </div>
                </div>
                <div className="text-right">
                   <p className="text-xl lg:text-2xl font-black italic tracking-tighter text-white">1,850 IQ</p>
                   <div className="flex items-center gap-2 mt-1">
                      <span className="text-[7px] font-technical text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20 flex items-center gap-1 italic">
                         <ArrowUp className="w-2.5 h-2.5" /> +2 POS
                      </span>
                   </div>
                </div>
             </div>

             {/* Competition List */}
             <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between px-2">
                   <div className="flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-white/20" />
                      <h3 className="text-[8px] font-technical text-white/30 uppercase tracking-widest italic">Sector Competitors</h3>
                   </div>
                   <span className="text-[8px] font-technical text-white/10 uppercase">Global_Link_Active</span>
                </div>
                
                {MOCK_LEADERS.slice(3).map((leader) => (
                   <div key={leader.id} className="glass-panel rounded-xl p-4 flex items-center justify-between border-white/5 hover:border-white/10 transition-all duration-300 group cursor-pointer">
                      <div className="flex items-center gap-4 lg:gap-8">
                         <span className="text-[9px] font-technical text-white/20 w-4 italic">#{leader.id}</span>
                         <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg overflow-hidden border border-white/5 p-1 bg-black/40 group-hover:border-primary/20 transition-all">
                            <Image src={leader.avatar} alt="Avatar" width={48} height={48} className="object-cover rounded-md opacity-70 group-hover:opacity-100" />
                         </div>
                         <div className="flex flex-col">
                            <span className="font-bold italic uppercase text-[11px] lg:text-sm tracking-tight">{leader.name}</span>
                            <span className="text-[7px] font-technical text-white/20 uppercase">Rival_Link_Node</span>
                         </div>
                      </div>
                      <div className="text-right flex items-center gap-6">
                         <div className="flex flex-col items-end">
                            <p className="text-base lg:text-lg font-black italic tracking-tighter">{(leader.score / 1000).toFixed(1)}K</p>
                            <span className="text-[7px] font-technical text-white/20 uppercase">Sync_IQ</span>
                         </div>
                         <div className="w-8 flex justify-center">
                           {leader.trend === 'up' && <ArrowUp className="w-4 h-4 text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.3)]" />}
                           {leader.trend === 'down' && <ArrowDown className="w-4 h-4 text-destructive drop-shadow-[0_0_8px_rgba(239,68,68,0.3)]" />}
                           {leader.trend === 'stable' && <div className="w-4 h-0.5 bg-white/20 rounded-full" />}
                         </div>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
