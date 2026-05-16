"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Trophy, Clock, ChevronLeft, Ticket, ChevronRight, Star, Globe2, Crown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { GameButton } from "@/components/game/GameButton";

const TOURNAMENTS = [
  {
    id: 1,
    title: "GLOBAL GRAND SLAM",
    type: "MIXED FORMATS",
    prize: "10,000 Coins + Elite Badge",
    timeLeft: "04:22:15",
    difficulty: "EXPERT",
    entryFee: 3,
    color: "primary",
    active: true,
    description: "The ultimate test of speed and diverse knowledge. Multiple Choice, Scramble, and Logic Puzzles."
  },
  {
    id: 2,
    title: "WEEKEND SPRINT",
    type: "SPEED RUN",
    prize: "2,500 Coins",
    timeLeft: "12:45:00",
    difficulty: "MEDIUM",
    entryFee: 1,
    color: "secondary",
    active: true,
    description: "Fast-paced questions with a 7-second timer. Consistency is key."
  },
  {
    id: 3,
    title: "MASTERS INVITATIONAL",
    type: "ELITE TOURNAMENT",
    prize: "Exclusive Prize Bundle",
    timeLeft: "Starts in 2d",
    difficulty: "LEGENDARY",
    entryFee: 5,
    color: "yellow-500",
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
    <SceneContainer className="lg:pl-32 bg-black">
      <NavBar />
      
      <header className="p-8 lg:p-12 flex items-center justify-between sticky top-0 bg-black/80 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
        <Link href="/home" className="w-12 h-12 bento-card bg-zinc-900 flex items-center justify-center hover:bg-white hover:text-black transition-all">
          <ChevronLeft className="w-6 h-6" />
        </Link>
        <div className="text-center">
          <h1 className="text-[10px] font-black text-secondary tracking-[0.4em] uppercase mb-1">ELITE CIRCUIT</h1>
          <span className="text-4xl text-impact text-white">TOURNAMENTS</span>
        </div>
        <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-secondary text-black font-black text-xs italic">
          <Ticket className="w-4 h-4 fill-black" />
          <span>{data.tickets}</span>
        </div>
      </header>

      <div className="w-full max-w-6xl mx-auto px-8 py-10 flex flex-col gap-10 flex-1">
        
        {/* Main Tournament Hero */}
        <div 
          onClick={() => handleJoinClick(TOURNAMENTS[0])}
          className="group relative min-h-[450px] bento-card overflow-hidden cursor-pointer shadow-2xl border-white/5 animate-in zoom-in duration-700"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-black/80 to-black z-10 opacity-90" />
          <div className="absolute inset-0 opacity-40 z-0 bg-[url('https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-12 lg:p-16 z-20 gap-8">
             <div className="flex items-center gap-4">
                <div className="px-4 py-1.5 rounded-lg bg-secondary text-black text-[10px] font-black uppercase tracking-widest animate-pulse">
                   LIVE EVENT
                </div>
                <div className="flex items-center gap-2 text-yellow-400">
                   <Star className="w-4 h-4 fill-yellow-400" />
                   <span className="text-[10px] font-black uppercase">MAJOR</span>
                </div>
             </div>
             
             <div className="space-y-4">
                <h2 className="text-6xl lg:text-8xl text-impact text-white glow-text-primary">{TOURNAMENTS[0].title}</h2>
                <p className="text-sm lg:text-lg text-white/60 font-bold uppercase italic max-w-xl">{TOURNAMENTS[0].description}</p>
             </div>

             <div className="flex flex-wrap items-center gap-12 pt-4">
                <div className="flex flex-col">
                   <span className="text-[8px] font-black text-white/40 uppercase tracking-widest">GUARANTEED PRIZE</span>
                   <p className="text-xl font-black text-white italic">{TOURNAMENTS[0].prize}</p>
                </div>
                <div className="flex flex-col">
                   <span className="text-[8px] font-black text-white/40 uppercase tracking-widest">ENTRY FEE</span>
                   <div className="flex items-center gap-2 text-white">
                      <Ticket className="w-5 h-5 text-secondary" />
                      <p className="text-xl font-black">{TOURNAMENTS[0].entryFee}</p>
                   </div>
                </div>
                <div className="ml-auto">
                   <GameButton variant="primary" className="h-16 px-10 text-sm" glow>JOIN TOURNAMENT</GameButton>
                </div>
             </div>
          </div>
        </div>

        {/* List Categories */}
        <div className="space-y-6 pb-32">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 italic">ACTIVE EVENTS</h3>
              <div className="flex items-center gap-2 text-[10px] font-black text-secondary uppercase italic">
                 <Globe2 className="w-4 h-4" /> 14.2K PLAYERS CONNECTED
              </div>
           </div>
           
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             {TOURNAMENTS.slice(1).map((tournament) => (
               <div 
                 key={tournament.id} 
                 onClick={() => handleJoinClick(tournament)} 
                 className={cn(
                   "bento-card p-8 flex items-center justify-between group cursor-pointer bg-zinc-900 border-white/5 hover:border-secondary transition-all",
                   !tournament.active && "opacity-50 grayscale pointer-events-none"
                 )}
               >
                  <div className="flex items-center gap-8">
                     <div className="w-16 h-16 rounded-2xl bg-black border border-white/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-black transition-all">
                        <Crown className={cn("w-8 h-8", tournament.active ? `text-secondary` : "text-white/20")} />
                     </div>
                     <div className="space-y-1">
                        <div className="flex items-center gap-3">
                           <span className="text-[9px] font-black text-secondary uppercase tracking-widest">{tournament.type}</span>
                           <span className="text-[9px] font-black text-white/30 uppercase">{tournament.difficulty}</span>
                        </div>
                        <h3 className="text-2xl text-impact text-white">{tournament.title}</h3>
                        <div className="flex items-center gap-3">
                           <span className="flex items-center gap-1.5 text-[10px] font-black text-white/40 italic"><Clock className="w-4 h-4" /> {tournament.timeLeft}</span>
                        </div>
                     </div>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all shadow-xl">
                    <ChevronRight className="w-6 h-6" />
                  </div>
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent className="max-w-md bg-zinc-950 border-white/10 p-12 rounded-[2.5rem] overflow-hidden">
           <DialogHeader>
              <DialogTitle className="text-[10px] font-black uppercase text-center mb-8 tracking-[0.4em] text-secondary italic">EVENT DETAILS</DialogTitle>
           </DialogHeader>
           
           {selectedTournament && (
             <div className="space-y-10">
                <div className="flex flex-col items-center text-center gap-8">
                   <div className="w-24 h-24 rounded-[2rem] bg-secondary/10 border-2 border-secondary/20 flex items-center justify-center">
                      <Trophy className="w-12 h-12 text-secondary" />
                   </div>
                   <div className="space-y-2">
                      <h3 className="text-4xl text-impact text-white leading-none">{selectedTournament.title}</h3>
                      <p className="text-xs text-white/40 leading-relaxed font-bold uppercase italic">{selectedTournament.description}</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="p-6 bento-card bg-white/5 border-white/5 flex flex-col items-center gap-2">
                      <span className="text-[8px] font-black text-white/30 uppercase tracking-widest italic">REWARD</span>
                      <p className="text-xs font-black text-center text-white italic">{selectedTournament.prize}</p>
                   </div>
                   <div className="p-6 bento-card bg-white/5 border-white/5 flex flex-col items-center gap-2">
                      <span className="text-[8px] font-black text-white/30 uppercase tracking-widest italic">YOUR BEST</span>
                      <p className="text-xs font-black text-secondary italic">{userStats ? userStats.bestScore : "NO SCORE"}</p>
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="flex items-center justify-between px-4">
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest italic">ENTRY COST</span>
                      <div className="flex items-center gap-2 text-white">
                         <Ticket className="w-5 h-5 text-secondary" />
                         <span className="text-3xl font-black italic">{selectedTournament.entryFee}</span>
                      </div>
                   </div>
                   
                   <div className="flex flex-col gap-4">
                      <GameButton 
                        className="w-full h-20 text-lg" 
                        onClick={startTournament}
                        disabled={data.tickets < selectedTournament.entryFee}
                        variant="secondary"
                        glow
                      >
                         START GAME
                      </GameButton>
                      <button 
                        onClick={() => setShowDetail(false)}
                        className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] hover:text-white transition-colors py-2 italic"
                      >
                         CANCEL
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