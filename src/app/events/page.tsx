"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Trophy, Clock, Target, ChevronLeft, Ticket, ChevronRight, Info, Star, Globe2, Crown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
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
    description: "The ultimate test of speed and diverse knowledge. Features multiple formats: Multiple Choice, Word Scramble, and Logic Puzzles."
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
    description: "Fast-paced questions with a 7-second timer. Consistency is key to climbing the ranks."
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
    description: "Entry is limited to top-tier performers. Qualify by reaching Level 15."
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
        <header className="p-4 lg:p-10 flex items-center justify-between sticky top-0 bg-background/40 backdrop-blur-xl z-20 border-b border-white/[0.05] w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-10 h-10 glass-panel rounded-xl flex items-center justify-center hover:bg-white/10 transition-all">
            <ChevronLeft className="w-5 h-5 text-white/40" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-[10px] font-bold text-primary tracking-[0.4em] uppercase mb-1">Elite Circuit</h1>
            <span className="text-2xl font-black uppercase tracking-tight">Competitions</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-panel border-primary/20 bg-primary/5">
            <Ticket className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-black">{data.tickets}</span>
          </div>
        </header>

        <div className="w-full max-w-6xl mx-auto px-4 lg:px-6 py-12 flex flex-col gap-10 flex-1">
          
          {/* Featured Premium Tournament Card */}
          <div 
            onClick={() => handleJoinClick(TOURNAMENTS[0])}
            className="group relative h-[450px] rounded-[3rem] overflow-hidden cursor-pointer shadow-2xl border border-primary/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-black to-secondary/10 z-0" />
            <div className="absolute inset-0 opacity-20 z-0 bg-[url('https://picsum.photos/seed/elite/1200/800')] bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
            
            <div className="absolute bottom-0 left-0 w-full p-10 lg:p-16 z-20 space-y-6">
               <div className="flex items-center gap-4">
                  <div className="px-4 py-1.5 rounded-full bg-primary/20 border border-primary/40 backdrop-blur-md">
                     <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Live Premium Event</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-yellow-400">
                     <Star className="w-3 h-3 fill-yellow-400" />
                     <span className="text-[10px] font-black uppercase">Major</span>
                  </div>
               </div>
               
               <div className="space-y-2">
                  <h2 className="text-4xl lg:text-7xl font-black uppercase italic tracking-tighter leading-none">{TOURNAMENTS[0].title}</h2>
                  <p className="text-sm lg:text-lg text-white/60 font-medium tracking-wide max-w-2xl">{TOURNAMENTS[0].description}</p>
               </div>

               <div className="flex flex-wrap items-center gap-10 pt-4">
                  <div className="flex flex-col">
                     <span className="text-[8px] font-black text-white/30 uppercase tracking-widest">Prize Pool</span>
                     <p className="text-xl font-black text-white italic">{TOURNAMENTS[0].prize}</p>
                  </div>
                  <div className="flex flex-col">
                     <span className="text-[8px] font-black text-white/30 uppercase tracking-widest">Entry Fee</span>
                     <div className="flex items-center gap-2">
                        <Ticket className="w-5 h-5 text-primary" />
                        <p className="text-xl font-black text-white">{TOURNAMENTS[0].entryFee}</p>
                     </div>
                  </div>
                  <div className="flex flex-col">
                     <span className="text-[8px] font-black text-white/30 uppercase tracking-widest">Difficulty</span>
                     <p className="text-xl font-black text-secondary">{TOURNAMENTS[0].difficulty}</p>
                  </div>
                  <GameButton className="h-16 px-12 ml-auto hidden md:flex" glow>JOIN WORLD CUP</GameButton>
               </div>
            </div>
          </div>

          {/* Other Categories */}
          <div className="space-y-6">
             <div className="flex items-center justify-between px-2">
                <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white/40">Active Pro Circuits</h3>
                <div className="flex items-center gap-2 text-[10px] font-bold text-primary uppercase">
                   <Globe2 className="w-3.5 h-3.5" /> 14,204 Registered
                </div>
             </div>
             
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-20">
               {TOURNAMENTS.slice(1).map((tournament) => (
                 <div 
                   key={tournament.id} 
                   onClick={() => handleJoinClick(tournament)} 
                   className={cn(
                     "glass-panel p-8 rounded-[2.5rem] flex items-center justify-between group cursor-pointer transition-all border-white/5 hover:border-white/20 hover:bg-white/[0.04] shadow-xl",
                     !tournament.active && "opacity-50 grayscale pointer-events-none"
                   )}
                 >
                    <div className="flex items-center gap-8">
                       <div className="w-20 h-20 rounded-3xl glass-panel flex items-center justify-center bg-black/40 border-white/10 group-hover:border-primary/40 transition-all">
                          <Crown className={cn("w-9 h-9", tournament.active ? `text-primary` : "text-white/20")} />
                       </div>
                       <div className="space-y-2">
                          <div className="flex items-center gap-3">
                             <span className="text-[9px] font-black text-primary uppercase tracking-widest">{tournament.type}</span>
                             <div className="w-1 h-1 rounded-full bg-white/10" />
                             <span className="text-[9px] font-black text-white/30 uppercase">{tournament.difficulty}</span>
                          </div>
                          <h3 className="text-xl font-black uppercase italic tracking-tight">{tournament.title}</h3>
                          <div className="flex items-center gap-4">
                             <span className="flex items-center gap-1.5 text-[10px] font-bold text-white/40"><Clock className="w-3 h-3" /> {tournament.timeLeft}</span>
                          </div>
                       </div>
                    </div>
                    <div className="w-12 h-12 rounded-2xl border border-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                      <ChevronRight className="w-6 h-6" />
                    </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>

      {/* Tournament Details Dialog */}
      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent className="max-w-md glass-panel border-white/10 p-10 rounded-[3rem] bg-black/95">
           <DialogHeader>
              <DialogTitle className="text-[10px] font-bold uppercase text-center mb-8 tracking-[0.4em] text-white/40 italic">Competition Protocol</DialogTitle>
           </DialogHeader>
           
           {selectedTournament && (
             <div className="space-y-12">
                <div className="flex flex-col items-center text-center gap-8">
                   <div className="w-28 h-28 rounded-[2.5rem] glass-panel border-primary/30 flex items-center justify-center shadow-[0_0_40px_rgba(0,242,255,0.1)]">
                      <Trophy className="w-14 h-14 text-primary" />
                   </div>
                   <div className="space-y-3">
                      <h3 className="text-4xl font-black uppercase italic tracking-tighter leading-none">{selectedTournament.title}</h3>
                      <p className="text-sm text-white/40 leading-relaxed font-medium">{selectedTournament.description}</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/5 flex flex-col items-center gap-2">
                      <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">Guaranteed Prize</span>
                      <p className="text-sm font-black text-center">{selectedTournament.prize}</p>
                   </div>
                   <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/5 flex flex-col items-center gap-2">
                      <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">Personal Best</span>
                      <p className="text-sm font-black text-primary">{userStats ? userStats.bestScore : "No Entry"}</p>
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="flex items-center justify-between px-4">
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">ENTRY FEE REQUIRED</span>
                      <div className="flex items-center gap-2">
                         <Ticket className="w-5 h-5 text-primary" />
                         <span className="text-2xl font-black italic">{selectedTournament.entryFee}</span>
                      </div>
                   </div>
                   
                   <div className="flex flex-col gap-4">
                      <GameButton 
                        className="w-full h-20 text-lg rounded-[2rem]" 
                        onClick={startTournament}
                        disabled={data.tickets < selectedTournament.entryFee}
                        glow
                      >
                         INITIATE ENTRY
                      </GameButton>
                      <button 
                        onClick={() => setShowDetail(false)}
                        className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em] hover:text-white transition-colors py-2 italic"
                      >
                         CANCEL REQUEST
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