"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Trophy, Clock, ChevronLeft, Ticket, ChevronRight, Star, Globe2, Crown, Zap, Shield, Target } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { GameButton } from "@/components/game/GameButton";

const TOURNAMENTS = [
  {
    id: 1,
    title: "GLOBAL GRAND SLAM",
    type: "MIXED FORMATS",
    prize: "10,000 CREDITS",
    timeLeft: "04:22:15",
    difficulty: "EXPERT",
    entryFee: 3,
    active: true,
    description: "The ultimate test of speed and diverse knowledge. Multiple Choice, Scramble, and Logic Puzzles."
  },
  {
    id: 2,
    title: "WEEKEND SPRINT",
    type: "SPEED RUN",
    prize: "2,500 CREDITS",
    timeLeft: "12:45:00",
    difficulty: "MEDIUM",
    entryFee: 1,
    active: true,
    description: "Fast-paced questions with a 7-second timer. Consistency is key."
  },
  {
    id: 3,
    title: "MASTERS INVITATIONAL",
    type: "ELITE TOURNAMENT",
    prize: "EXCLUSIVE BUNDLE",
    timeLeft: "STARTS IN 2D",
    difficulty: "LEGENDARY",
    entryFee: 5,
    active: false,
    description: "Limited to top-tier performers. Qualify by reaching Level 15."
  }
];

export default function EventsPage() {
  const router = useRouter();
  const { data, useTickets } = useGameData();
  const [selectedTournament, setSelectedTournament] = useState<typeof TOURNAMENTS[0] | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const handleJoinClick = (tournament: typeof TOURNAMENTS[0]) => {
    setSelectedTournament(tournament);
    setShowDetail(true);
  };

  const startTournament = () => {
    if (selectedTournament) {
      if (selectedTournament.entryFee === 0 || useTickets(selectedTournament.entryFee)) {
        setShowDetail(false);
        router.push(`/arena?mode=tournament&id=${selectedTournament.id}`);
      }
    }
  };

  const userStats = data.tournaments.find(t => t.tournamentId === selectedTournament?.id);

  return (
    <SceneContainer className="md:pl-24 pb-24 md:pb-0">
      <NavBar />
      
      {/* TACTICAL HEADER */}
      <header className="p-6 md:p-8 flex items-center justify-between sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-white/5 w-full">
        <div className="flex items-center gap-6">
          <Link href="/home" className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <span className="text-technical text-primary">Circuit_Node_Network</span>
            <p className="text-lg font-black italic uppercase text-white">Elite_Circuit</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-3 px-5 py-2 rounded-xl bg-black/40 border border-primary/20 shadow-[0_0_20px_rgba(0,255,255,0.05)]">
              <Ticket className="w-4 h-4 text-primary" />
              <span className="text-lg font-black italic text-white">{data.tickets} <span className="text-[10px] uppercase font-mono text-zinc-500 ml-1">Passes</span></span>
           </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 lg:p-12 flex flex-col gap-10 w-full">
        
        {/* CINEMATIC HERO EVENT */}
        <section 
          onClick={() => handleJoinClick(TOURNAMENTS[0])}
          className="group relative min-h-[480px] hud-glass rounded-[2.5rem] overflow-hidden cursor-pointer border-primary/20 bg-primary/5 transition-all hover:border-primary/40"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-zinc-950/80 to-zinc-950 z-10" />
          <div className="absolute inset-0 opacity-20 z-0 bg-[url('https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 lg:p-16 z-20 gap-8">
             <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1 rounded bg-primary text-black text-[10px] font-black uppercase tracking-widest animate-pulse italic">
                   LIVE_CIRCUIT
                </div>
                <div className="flex items-center gap-2 text-primary/60">
                   <Target className="w-4 h-4" />
                   <span className="text-technical uppercase italic">Sector_Elite</span>
                </div>
             </div>
             
             <div className="space-y-3">
                <h2 className="text-6xl md:text-8xl font-black italic uppercase text-white leading-none tracking-tighter glow-text-primary">
                  {TOURNAMENTS[0].title}
                </h2>
                <p className="text-sm md:text-lg text-zinc-500 font-bold uppercase italic max-w-xl leading-relaxed">
                  {TOURNAMENTS[0].description}
                </p>
             </div>

             <div className="flex flex-wrap items-center gap-12 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                   <span className="text-technical text-primary/40">Guaranteed Prize</span>
                   <p className="text-2xl font-black text-white italic tracking-tight">{TOURNAMENTS[0].prize}</p>
                </div>
                <div className="flex flex-col">
                   <span className="text-technical text-primary/40">Difficulty</span>
                   <p className="text-2xl font-black text-primary italic tracking-tight">{TOURNAMENTS[0].difficulty}</p>
                </div>
                <div className="flex flex-col">
                   <span className="text-technical text-primary/40">Entry Cost</span>
                   <div className="flex items-center gap-2 text-white">
                      <Ticket className="w-5 h-5 text-primary" />
                      <p className="text-2xl font-black italic">{TOURNAMENTS[0].entryFee}</p>
                   </div>
                </div>
                <div className="ml-auto hidden md:block">
                   <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                      <ChevronRight className="w-8 h-8" />
                   </div>
                </div>
             </div>
          </div>
        </section>

        {/* ACTIVE EVENTS GRID */}
        <section className="space-y-6">
           <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                 <Globe2 className="w-4 h-4 text-zinc-600" />
                 <h3 className="text-technical italic">Live_Network_Streams</h3>
              </div>
              <span className="text-technical text-primary/40">Active Nodes: 14.2K</span>
           </div>
           
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-24">
             {TOURNAMENTS.slice(1).map((tournament) => (
               <div 
                 key={tournament.id} 
                 onClick={() => handleJoinClick(tournament)} 
                 className={cn(
                   "hud-glass p-8 rounded-3xl flex items-center justify-between group cursor-pointer transition-all border-white/5 hover:border-primary/20",
                   !tournament.active && "opacity-40 grayscale pointer-events-none"
                 )}
               >
                  <div className="flex items-center gap-8">
                     <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:border-primary/40 transition-all">
                        <Crown className={cn("w-8 h-8", tournament.active ? "text-primary" : "text-zinc-600")} />
                     </div>
                     <div className="space-y-1">
                        <div className="flex items-center gap-3">
                           <span className="text-technical text-primary/60">{tournament.type}</span>
                           <span className="text-[10px] font-mono text-zinc-600 uppercase">[{tournament.difficulty}]</span>
                        </div>
                        <h3 className="text-2xl font-black italic uppercase text-white tracking-tight leading-none mb-1">
                          {tournament.title}
                        </h3>
                        <div className="flex items-center gap-3 text-zinc-500 font-mono text-[10px]">
                           <Clock className="w-3.5 h-3.5" /> 
                           <span>ENDS_IN_{tournament.timeLeft}</span>
                        </div>
                     </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                     <p className="text-xl font-black italic text-white">{tournament.prize}</p>
                     <div className="flex items-center gap-2 text-primary font-mono text-[10px]">
                        <Ticket className="w-3 h-3" /> {tournament.entryFee} PASSES
                     </div>
                  </div>
               </div>
             ))}
           </div>
        </section>
      </main>

      {/* DETAIL ACCESS TERMINAL */}
      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent className="max-w-md bg-zinc-950 border-white/10 p-10 rounded-[2rem] overflow-hidden">
           <DialogHeader>
              <DialogTitle className="text-technical text-center mb-6 text-primary italic">Circuit_Node_Entry</DialogTitle>
           </DialogHeader>
           
           {selectedTournament && (
             <div className="space-y-10">
                <div className="flex flex-col items-center text-center gap-8">
                   <div className="w-24 h-24 rounded-3xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center shadow-[0_0_30px_rgba(0,255,255,0.1)]">
                      <Trophy className="w-12 h-12 text-primary" />
                   </div>
                   <div className="space-y-2">
                      <h3 className="text-4xl font-black italic uppercase text-white leading-none tracking-tighter">
                        {selectedTournament.title}
                      </h3>
                      <p className="text-xs text-zinc-500 font-bold uppercase italic leading-relaxed">
                        {selectedTournament.description}
                      </p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="hud-glass p-6 rounded-2xl bg-white/5 border-white/5 flex flex-col items-center gap-2">
                      <span className="text-technical text-primary/40">Reward</span>
                      <p className="text-sm font-black text-center text-white italic">{selectedTournament.prize}</p>
                   </div>
                   <div className="hud-glass p-6 rounded-2xl bg-white/5 border-white/5 flex flex-col items-center gap-2">
                      <span className="text-technical text-primary/40">Personal Best</span>
                      <p className="text-sm font-black text-primary italic">{userStats ? userStats.bestScore : "---"}</p>
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="flex items-center justify-between px-4">
                      <span className="text-technical">Entry_Protocol_Cost</span>
                      <div className="flex items-center gap-2 text-white">
                         <Ticket className="w-5 h-5 text-primary" />
                         <span className="text-3xl font-black italic">{selectedTournament.entryFee}</span>
                      </div>
                   </div>
                   
                   <div className="flex flex-col gap-4">
                      <button 
                        className="h-16 w-full rounded-2xl bg-primary text-black font-black uppercase italic text-lg hover:opacity-90 disabled:opacity-30 transition-all shadow-[0_0_20px_rgba(0,255,255,0.2)]" 
                        onClick={startTournament}
                        disabled={data.tickets < selectedTournament.entryFee}
                      >
                         INITIATE_SESSION
                      </button>
                      <button 
                        onClick={() => setShowDetail(false)}
                        className="text-technical text-zinc-500 hover:text-white transition-colors py-2 italic text-center"
                      >
                         ABORT_LINK
                      </button>
                   </div>
                </div>
             </div>
           )}
        </DialogContent>
      </Dialog>
    </SceneContainer>
  );
}
