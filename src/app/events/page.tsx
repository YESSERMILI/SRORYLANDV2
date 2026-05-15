"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Trophy, Clock, Target, Shield, ChevronLeft, Zap, Ticket, ChevronRight, Info } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { GameButton } from "@/components/game/GameButton";

const TOURNAMENTS = [
  {
    id: 1,
    title: "Weekly World Cup",
    type: "Classic Trivia",
    prize: "Legendary Crate + 5000 Coins",
    timeLeft: "04:22:15",
    difficulty: "Medium",
    entryFee: 1,
    color: "primary",
    active: true,
    description: "Compete against players globally in a 10-question sprint. The top 5% receive exclusive rewards."
  },
  {
    id: 2,
    title: "Speed Challenge",
    type: "Timed Mode",
    prize: "1000 Coins",
    timeLeft: "12:45:00",
    difficulty: "Hard",
    entryFee: 0,
    color: "secondary",
    active: true,
    description: "Answers must be given within 5 seconds. Precision and speed are key to victory."
  },
  {
    id: 3,
    title: "Expert Finals",
    type: "Tournament",
    prize: "iPhone 15 Raffle Ticket",
    timeLeft: "Starts in 2d",
    difficulty: "Expert",
    entryFee: 3,
    color: "orange-500",
    active: false,
    description: "Invitation only. Qualify by reaching Level 10 or finishing top 100 in Weekly Cup."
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
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-24 lg:pb-0 lg:pl-20 w-full min-h-screen">
        <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-xl z-20 border-b border-white/[0.03] w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-10 h-10 glass-panel rounded-xl flex items-center justify-center hover:bg-white/10 transition-all">
            <ChevronLeft className="w-5 h-5 text-white/40" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-[10px] font-bold text-primary tracking-[0.4em] uppercase mb-1">Active Competitions</h1>
            <span className="text-2xl font-black uppercase">Tournaments</span>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-panel border-primary/20">
                <Ticket className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-black">{data.tickets}</span>
             </div>
          </div>
        </header>

        <div className="w-full max-w-5xl mx-auto px-4 lg:px-6 py-12 flex flex-col gap-8 flex-1">
          {/* Main Featured Tournament */}
          <div 
            onClick={() => handleJoinClick(TOURNAMENTS[0])}
            className="glass-panel p-10 rounded-3xl relative overflow-hidden group cursor-pointer border-primary/20 hover:border-primary/40 transition-all shadow-2xl"
          >
             <div className="absolute top-0 right-0 p-12 opacity-5">
                <Trophy className="w-48 h-48" />
             </div>
             <div className="relative z-10 space-y-8">
                <div className="flex items-center gap-3">
                   <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                   <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Featured Tournament</span>
                </div>
                <div className="space-y-2">
                   <h2 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter">{TOURNAMENTS[0].title}</h2>
                   <p className="text-xs text-white/40 font-bold uppercase tracking-[0.2em]">{TOURNAMENTS[0].type} • Global Standings</p>
                </div>
                <div className="flex flex-wrap items-center gap-8">
                   <div className="flex flex-col">
                      <span className="text-[8px] font-bold text-white/20 uppercase">Closes In</span>
                      <p className="text-xl font-black text-primary">{TOURNAMENTS[0].timeLeft}</p>
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[8px] font-bold text-white/20 uppercase">Grand Prize</span>
                      <p className="text-xl font-black">{TOURNAMENTS[0].prize}</p>
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[8px] font-bold text-white/20 uppercase">Entry Fee</span>
                      <p className="text-xl font-black text-primary flex items-center gap-2">
                        <Ticket className="w-4 h-4" /> {TOURNAMENTS[0].entryFee}
                      </p>
                   </div>
                </div>
                <GameButton className="h-16 px-12 text-sm" glow>ENTER COMPETITION</GameButton>
             </div>
          </div>

          {/* List of Other Tournaments */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-20">
             {TOURNAMENTS.slice(1).map((tournament) => (
               <div key={tournament.id} onClick={() => handleJoinClick(tournament)} className={cn(
                 "glass-panel p-6 rounded-2xl flex items-center justify-between group cursor-pointer transition-all border-white/5 hover:border-white/20",
                 !tournament.active && "opacity-50 grayscale pointer-events-none"
               )}>
                  <div className="flex items-center gap-6">
                     <div className="w-16 h-16 rounded-2xl glass-panel flex items-center justify-center bg-black/40">
                        <Trophy className={cn("w-7 h-7", tournament.active ? `text-${tournament.color}` : "text-white/20")} />
                     </div>
                     <div className="space-y-1">
                        <span className="text-[8px] font-bold text-white/40 uppercase">{tournament.type}</span>
                        <h3 className="text-lg font-black uppercase leading-none">{tournament.title}</h3>
                        <div className="flex items-center gap-4 text-[9px] font-bold text-white/20">
                           <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {tournament.timeLeft}</span>
                           <span className="flex items-center gap-1.5"><Ticket className="w-3 h-3" /> {tournament.entryFee} Entry</span>
                        </div>
                     </div>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center group-hover:bg-white/10 transition-all">
                    <ChevronRight className="w-5 h-5 text-white/20" />
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Tournament Details Dialog */}
      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent className="max-w-md glass-panel border-white/10 p-10 rounded-[2.5rem] bg-black/95">
           <DialogHeader>
              <DialogTitle className="text-[10px] font-bold uppercase text-center mb-8 tracking-[0.4em] text-white/40">Tournament Details</DialogTitle>
           </DialogHeader>
           
           {selectedTournament && (
             <div className="space-y-10">
                <div className="flex flex-col items-center text-center gap-6">
                   <div className="w-24 h-24 rounded-[2rem] glass-panel border-primary/30 flex items-center justify-center">
                      <Trophy className="w-12 h-12 text-primary" />
                   </div>
                   <div className="space-y-2">
                      <h3 className="text-3xl font-black uppercase tracking-tight leading-none">{selectedTournament.title}</h3>
                      <p className="text-xs text-white/40 leading-relaxed">{selectedTournament.description}</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1">
                      <span className="text-[8px] font-bold text-white/20 uppercase">Prize Pool</span>
                      <p className="text-sm font-black">{selectedTournament.prize}</p>
                   </div>
                   <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1">
                      <span className="text-[8px] font-bold text-white/20 uppercase">Best Score</span>
                      <p className="text-sm font-black text-primary">{userStats ? userStats.bestScore : "No Entry"}</p>
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="flex items-center justify-between px-2">
                      <span className="text-[10px] font-bold text-white/40">ENTRY FEE</span>
                      <div className="flex items-center gap-2">
                         <Ticket className="w-4 h-4 text-primary" />
                         <span className="text-lg font-black">{selectedTournament.entryFee} Ticket(s)</span>
                      </div>
                   </div>
                   
                   <div className="flex flex-col gap-4">
                      <GameButton 
                        className="w-full h-16 text-sm" 
                        onClick={startTournament}
                        disabled={data.tickets < selectedTournament.entryFee}
                      >
                         START TOURNAMENT
                      </GameButton>
                      <button 
                        onClick={() => setShowDetail(false)}
                        className="text-[10px] font-bold text-white/20 uppercase tracking-widest hover:text-white transition-colors"
                      >
                         MAYBE LATER
                      </button>
                   </div>
                </div>
             </div>
           )}
        </DialogContent>
      </Dialog>

      <NavBar />
    </SceneContainer>
  );
}
