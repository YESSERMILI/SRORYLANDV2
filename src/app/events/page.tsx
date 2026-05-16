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
    title: "Global Grand Slam",
    type: "Mixed Formats",
    prize: "10,000 Coins + Elite Badge",
    timeLeft: "04:22:15",
    difficulty: "Expert",
    entryFee: 3,
    color: "primary",
    active: true,
    description: "The ultimate test of speed and diverse knowledge. Multiple Choice, Scramble, and Logic Puzzles."
  },
  {
    id: 2,
    title: "Weekend Sprint",
    type: "Speed Run",
    prize: "2,500 Coins",
    timeLeft: "12:45:00",
    difficulty: "Medium",
    entryFee: 1,
    color: "secondary",
    active: true,
    description: "Fast-paced questions with a 7-second timer. Consistency is key."
  },
  {
    id: 3,
    title: "Masters Invitational",
    type: "Elite Tournament",
    prize: "Exclusive Prize Bundle",
    timeLeft: "Starts in 2d",
    difficulty: "Legendary",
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
    <SceneContainer>
      <div className="flex-1 flex flex-col lg:pl-28 w-full min-h-screen pb-28 lg:pb-8">
        <header className="p-4 lg:p-8 flex items-center justify-between sticky top-0 bg-slate-950/80 backdrop-blur-xl z-20 border-b border-white/[0.05] w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-10 h-10 modular-border rounded flex items-center justify-center hover:bg-white/10 transition-all">
            <ChevronLeft className="w-5 h-5 text-white/40" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-[9px] font-bold text-secondary tracking-[0.3em] uppercase mb-1">ELITE CIRCUIT</h1>
            <span className="text-xl lg:text-3xl font-black uppercase tracking-tight text-white">Tournaments</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded modular-border border-secondary/20 bg-secondary/5">
            <Ticket className="w-3.5 h-3.5 text-secondary" />
            <span className="text-xs font-black text-white">{data.tickets}</span>
          </div>
        </header>

        <div className="w-full max-w-6xl mx-auto px-4 lg:px-10 py-8 flex flex-col gap-8 flex-1">
          
          {/* Main Tournament Hero */}
          <div 
            onClick={() => handleJoinClick(TOURNAMENTS[0])}
            className="group relative h-[350px] lg:h-[450px] modular-border rounded-none overflow-hidden cursor-pointer shadow-xl border-secondary/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-slate-950 to-slate-950 z-0 opacity-90" />
            <div className="absolute inset-0 opacity-20 z-0 bg-[url('https://picsum.photos/seed/elite/1200/800')] bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" />
            
            <div className="absolute bottom-0 left-0 w-full p-8 lg:p-12 z-20 space-y-4">
               <div className="flex items-center gap-3">
                  <div className="px-3 py-1 rounded bg-secondary/20 border border-secondary/40">
                     <span className="text-[9px] font-black text-secondary uppercase tracking-[0.1em]">LIVE_EVENT</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-yellow-400">
                     <Star className="w-3 h-3 fill-yellow-400" />
                     <span className="text-[9px] font-black uppercase">Major</span>
                  </div>
               </div>
               
               <div className="space-y-1.5">
                  <h2 className="text-3xl lg:text-6xl font-black uppercase italic tracking-tighter leading-none text-white glow-text-secondary">{TOURNAMENTS[0].title}</h2>
                  <p className="text-xs lg:text-base text-white/60 font-medium tracking-tight max-w-xl">{TOURNAMENTS[0].description}</p>
               </div>

               <div className="flex flex-wrap items-center gap-8 pt-2">
                  <div className="flex flex-col">
                     <span className="text-[7px] font-black text-white/30 uppercase tracking-widest">Guaranteed Prize</span>
                     <p className="text-base font-black text-white italic">{TOURNAMENTS[0].prize}</p>
                  </div>
                  <div className="flex flex-col">
                     <span className="text-[7px] font-black text-white/30 uppercase tracking-widest">Entry Link</span>
                     <div className="flex items-center gap-1.5 text-white">
                        <Ticket className="w-4 h-4 text-secondary" />
                        <p className="text-base font-black">{TOURNAMENTS[0].entryFee}</p>
                     </div>
                  </div>
                  <GameButton className="h-12 px-8 ml-auto hidden md:flex text-sm" glow>JOIN_PROTOCOL</GameButton>
               </div>
            </div>
          </div>

          {/* List Categories */}
          <div className="space-y-4">
             <div className="flex items-center justify-between px-1">
                <h3 className="text-[9px] font-black uppercase tracking-[0.3em] text-white/40 italic">ACTIVE_DATA_NODES</h3>
                <div className="flex items-center gap-2 text-[9px] font-bold text-secondary uppercase">
                   <Globe2 className="w-3 h-3" /> 14.2K CONNECTED
                </div>
             </div>
             
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pb-16 lg:pb-0">
               {TOURNAMENTS.slice(1).map((tournament) => (
                 <div 
                   key={tournament.id} 
                   onClick={() => handleJoinClick(tournament)} 
                   className={cn(
                     "modular-border p-6 flex items-center justify-between group cursor-pointer bg-slate-900/40 border-white/5 hover:border-white/20 transition-all",
                     !tournament.active && "opacity-50 grayscale pointer-events-none"
                   )}
                 >
                    <div className="flex items-center gap-6">
                       <div className="w-16 h-16 rounded modular-border flex items-center justify-center bg-black/40 border-white/10 group-hover:border-secondary/40 transition-all">
                          <Crown className={cn("w-7 h-7", tournament.active ? `text-secondary` : "text-white/20")} />
                       </div>
                       <div className="space-y-1">
                          <div className="flex items-center gap-2">
                             <span className="text-[8px] font-black text-secondary uppercase tracking-widest">{tournament.type}</span>
                             <span className="text-[8px] font-black text-white/20 uppercase">{tournament.difficulty}</span>
                          </div>
                          <h3 className="text-lg font-black uppercase italic tracking-tight text-white">{tournament.title}</h3>
                          <div className="flex items-center gap-3">
                             <span className="flex items-center gap-1 text-[9px] font-bold text-white/30"><Clock className="w-3 h-3" /> {tournament.timeLeft}</span>
                          </div>
                       </div>
                    </div>
                    <div className="w-10 h-10 modular-border border border-white/5 flex items-center justify-center group-hover:bg-secondary group-hover:text-black transition-all">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent className="max-w-xs lg:max-w-md bg-slate-950 border-white/10 p-8 rounded-none">
           <DialogHeader>
              <DialogTitle className="text-[9px] font-bold uppercase text-center mb-6 tracking-[0.3em] text-white/40 italic">Session_Detail</DialogTitle>
           </DialogHeader>
           
           {selectedTournament && (
             <div className="space-y-10">
                <div className="flex flex-col items-center text-center gap-6">
                   <div className="w-20 h-20 modular-border border-secondary/30 flex items-center justify-center bg-secondary/5">
                      <Trophy className="w-10 h-10 text-secondary" />
                   </div>
                   <div className="space-y-2">
                      <h3 className="text-2xl font-black uppercase italic tracking-tighter leading-none text-white">{selectedTournament.title}</h3>
                      <p className="text-xs text-white/40 leading-relaxed font-medium">{selectedTournament.description}</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                   <div className="p-4 modular-border bg-white/[0.03] border-white/5 flex flex-col items-center gap-1">
                      <span className="text-[7px] font-black text-white/20 uppercase tracking-widest italic">Prize</span>
                      <p className="text-xs font-black text-center text-white">{selectedTournament.prize}</p>
                   </div>
                   <div className="p-4 modular-border bg-white/[0.03] border-white/5 flex flex-col items-center gap-1">
                      <span className="text-[7px] font-black text-white/20 uppercase tracking-widest italic">Record</span>
                      <p className="text-xs font-black text-secondary">{userStats ? userStats.bestScore : "N/A"}</p>
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="flex items-center justify-between px-2">
                      <span className="text-[9px] font-black text-white/40 uppercase tracking-widest italic">Entry Cost</span>
                      <div className="flex items-center gap-1.5 text-white">
                         <Ticket className="w-4 h-4 text-secondary" />
                         <span className="text-xl font-black italic">{selectedTournament.entryFee}</span>
                      </div>
                   </div>
                   
                   <div className="flex flex-col gap-3">
                      <GameButton 
                        className="w-full h-14 text-sm" 
                        onClick={startTournament}
                        disabled={data.tickets < selectedTournament.entryFee}
                        glow
                      >
                         INITIATE_SESSION
                      </GameButton>
                      <button 
                        onClick={() => setShowDetail(false)}
                        className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em] hover:text-white transition-colors py-1 italic"
                      >
                         ABORT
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
