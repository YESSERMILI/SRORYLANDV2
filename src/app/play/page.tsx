"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { GameButton } from "@/components/game/GameButton";
import { Zap, Sword, Target, Crown, ChevronLeft, Search, Users, Sparkles, Trophy, Shield, Brain, Globe, History, ZapOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const MODES = [
  {
    id: 'ranked',
    title: 'Ranked Duel',
    tagline: 'Status • Tiers • Rewards',
    icon: Sword,
    cost: 2,
    color: 'primary',
    featured: true,
  },
  {
    id: 'sim',
    title: 'Simulation',
    tagline: 'No Stakes • Training',
    icon: Brain,
    cost: 0,
    color: 'secondary',
    featured: false,
  },
  {
    id: 'event',
    title: 'Sector Event',
    tagline: 'Premium Loot • Tickets',
    icon: Trophy,
    cost: 5,
    color: 'yellow-400',
    featured: false,
  }
];

export default function PlayPage() {
  const router = useRouter();
  const { data, useEnergy } = useGameData();
  const [isSearching, setIsSearching] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedMode, setSelectedMode] = useState(MODES[0]);

  const handleModeClick = (mode: typeof MODES[0]) => {
    setSelectedMode(mode);
    setShowConfirm(true);
  };

  const startMatch = () => {
    if (selectedMode.cost === 0 || useEnergy(selectedMode.cost)) {
      setShowConfirm(false);
      setIsSearching(true);
      setTimeout(() => {
        router.push("/arena");
      }, 3500);
    }
  };

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-32 lg:pb-0 lg:pl-32 w-full min-h-screen">
        {/* Play HUD Header */}
        <header className="p-6 lg:p-12 flex items-center justify-between sticky top-0 bg-background/40 backdrop-blur-3xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-14 h-14 glass rounded-[1.5rem] flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all group border-white/10">
            <ChevronLeft className="w-7 h-7 group-hover:text-primary transition-colors" />
          </Link>
          <div className="flex flex-col items-center gap-1">
            <h1 className="font-headline font-black uppercase tracking-[0.6em] text-[10px] lg:text-[12px] text-primary italic drop-shadow-[0_0_10px_rgba(167,139,250,0.6)] leading-none">Intelligence Hub</h1>
            <span className="text-base lg:text-3xl font-black italic uppercase tracking-tighter drop-shadow-lg">Mission Select</span>
          </div>
          <div className="hud-panel px-6 py-3 flex items-center gap-4 border-secondary/30 shadow-2xl group cursor-help transition-all hover:border-secondary/60">
            <Zap className="w-6 h-6 text-secondary fill-secondary/20 group-hover:animate-pulse" />
            <div className="flex flex-col items-start leading-none gap-1">
               <span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary/60 italic">Energy Core</span>
               <span className="text-lg lg:text-xl font-black font-headline italic tracking-tighter">{data.energy}/10</span>
            </div>
          </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-12 flex flex-col gap-12 py-12 flex-1 overflow-y-auto no-scrollbar pb-32">
          
          {/* Main Hero Mode */}
          <div 
            onClick={() => handleModeClick(MODES[0])}
            className="relative min-h-[500px] lg:min-h-[650px] w-full rounded-[4.5rem] overflow-hidden glass-card group cursor-pointer transition-all active:scale-[0.98] border-primary/40 shadow-[0_40px_100px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center text-center p-12 hover:border-primary/80 lg:hover:scale-[1.01]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(167,139,250,0.3),transparent_80%)]" />
            <div className="absolute inset-0 bg-black/40 z-0" />
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/tech/1200/800')] bg-cover bg-center opacity-10 mix-blend-overlay group-hover:scale-110 transition-transform duration-[4000ms]" />
            
            <div className="absolute top-12 flex items-center gap-4 bg-destructive/90 backdrop-blur-xl px-8 py-3 rounded-full text-[11px] font-black uppercase tracking-[0.4em] shadow-2xl z-10 border border-white/20 animate-pulse italic">
               <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_white] animate-ping" /> Ranked Grid Online
            </div>
            
            <div className="flex flex-col items-center gap-12 relative z-10">
              <div className="w-44 h-44 lg:w-64 lg:h-64 rounded-[4rem] bg-primary/20 flex items-center justify-center shadow-[0_0_120px_rgba(167,139,250,0.4)] group-hover:scale-110 transition-all duration-700 border border-primary/40 p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-50" />
                <Sword className="w-full h-full text-white relative z-10 drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]" />
              </div>
              <div className="space-y-4">
                <h3 className="text-6xl lg:text-9xl font-black font-headline uppercase tracking-tighter italic leading-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]">Ranked Duel</h3>
                <p className="text-xs lg:text-2xl text-white/50 font-black uppercase tracking-[0.6em] italic drop-shadow-lg">Climb • Conquer • Collect</p>
              </div>
              
              <div className="flex items-center gap-5 text-sm lg:text-2xl font-black text-secondary uppercase tracking-[0.4em] bg-black/80 backdrop-blur-2xl px-12 py-5 rounded-full border border-white/10 shadow-3xl mt-8 group-hover:bg-secondary/10 group-hover:border-secondary/40 transition-all italic">
                Cost: 2 <Zap className="w-7 h-7 fill-secondary" />
              </div>
            </div>
          </div>

          {/* Alternative Modules */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pb-20">
             {MODES.slice(1).map((mode) => (
               <div 
                 key={mode.id}
                 onClick={() => handleModeClick(mode)}
                 className={cn(
                   "relative h-64 lg:h-80 w-full rounded-[4rem] overflow-hidden glass-card border-white/10 group cursor-pointer transition-all active:scale-95 shadow-3xl flex items-center p-10 lg:p-16 gap-10 lg:hover:scale-[1.02]",
                   mode.id === 'event' ? "hover:border-yellow-400/50" : "hover:border-secondary/50"
                 )}
               >
                  <div className={cn(
                    "absolute inset-0 bg-gradient-to-br transition-opacity duration-700",
                    mode.id === 'event' ? "from-yellow-400/20 via-black to-black opacity-60" : "from-secondary/20 via-black to-black opacity-60"
                  )} />
                  <div className={cn(
                    "w-28 h-28 lg:w-40 lg:h-40 rounded-[3rem] flex items-center justify-center shrink-0 border transition-all duration-700 p-8 shadow-inner relative overflow-hidden",
                    mode.id === 'event' ? "bg-yellow-400/10 border-yellow-400/30 group-hover:bg-yellow-400/20" : "bg-secondary/10 border-secondary/30 group-hover:bg-secondary/20"
                  )}>
                     <mode.icon className="w-full h-full text-white relative z-10 drop-shadow-xl group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="space-y-4 relative z-10">
                     <div className="flex flex-col gap-2">
                        <h3 className={cn(
                          "text-4xl lg:text-6xl font-black font-headline uppercase tracking-tight italic leading-none",
                          mode.id === 'event' ? "text-yellow-400" : "text-white"
                        )}>{mode.title}</h3>
                        <span className={cn(
                          "text-[10px] lg:text-[12px] font-black uppercase tracking-[0.5em] italic drop-shadow-lg",
                          mode.id === 'event' ? "text-yellow-500/80" : "text-secondary/80"
                        )}>{mode.tagline}</span>
                     </div>
                     <p className="text-[10px] lg:text-sm text-white/30 font-black uppercase tracking-[0.3em] italic">No stakes • Pure grid data extraction</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Grid Synching Overlay */}
      <Dialog open={isSearching}>
        <DialogContent className="max-w-3xl bg-background/95 backdrop-blur-[40px] border-primary/30 p-24 rounded-[5rem] shadow-[0_0_250px_rgba(167,139,250,0.25)] outline-none border-t-[6px] border-t-primary/50 flex flex-col items-center">
          <div className="flex flex-col items-center text-center gap-16 py-10 w-full">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/40 blur-[150px] animate-pulse rounded-full" />
                <div className="w-56 h-56 lg:w-80 lg:h-80 border-[15px] lg:border-[25px] border-white/5 border-t-primary rounded-full animate-spin relative z-10 flex items-center justify-center shadow-3xl">
                   <div className="w-40 h-40 lg:w-56 lg:h-56 rounded-full bg-primary/10 flex items-center justify-center animate-pulse shadow-inner border border-primary/20">
                      <Search className="w-20 h-20 lg:w-28 lg:h-28 text-primary drop-shadow-[0_0_25px_rgba(167,139,250,1)]" />
                   </div>
                </div>
                <div className="absolute -bottom-8 -right-8 bg-secondary rounded-[3rem] p-8 border-[12px] border-background shadow-3xl animate-float">
                  <Users className="w-10 h-10 lg:w-14 lg:h-14 text-black" />
                </div>
             </div>
             <div className="space-y-8 w-full">
                <h2 className="text-6xl lg:text-8xl font-black font-headline uppercase tracking-tighter italic leading-none drop-shadow-2xl">Syncing Grid...</h2>
                <div className="flex flex-col gap-6 w-full max-w-md mx-auto">
                  <p className="text-[11px] lg:text-lg text-white/40 uppercase tracking-[0.6em] font-black italic">Extracting Rival Sector Data</p>
                  <div className="flex justify-center gap-8 mt-10">
                    <div className="w-5 h-5 lg:w-7 lg:h-7 rounded-full bg-primary animate-bounce shadow-[0_0_25px_rgba(167,139,250,1)]" />
                    <div className="w-5 h-5 lg:w-7 lg:h-7 rounded-full bg-secondary animate-bounce shadow-[0_0_25px_rgba(6,182,212,1)] [animation-delay:250ms]" />
                    <div className="w-5 h-5 lg:w-7 lg:h-7 rounded-full bg-primary animate-bounce shadow-[0_0_25px_rgba(167,139,250,1)] [animation-delay:500ms]" />
                  </div>
                </div>
             </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Deployment Confirmation */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-2xl glass-card border-white/20 p-20 rounded-[4.5rem] shadow-4xl outline-none border-t-[4px] border-t-primary/30">
           <DialogHeader>
              <DialogTitle className="font-headline font-black uppercase text-center mb-14 tracking-[0.6em] italic text-[11px] lg:text-[13px] text-white/40">Tactical Authorization</DialogTitle>
           </DialogHeader>
           <div className="space-y-20 text-center">
              <div className="flex flex-col items-center gap-12">
                 <div className="w-40 h-40 lg:w-56 lg:h-56 rounded-[4rem] glass flex items-center justify-center border-primary/40 relative shadow-inner group overflow-hidden">
                    <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                    <selectedMode.icon className="w-24 h-24 lg:w-32 lg:h-32 text-primary relative z-10 transition-transform group-hover:scale-110 duration-500 drop-shadow-2xl" />
                 </div>
                 <div className="space-y-6">
                    <p className="text-[11px] lg:text-[14px] font-black uppercase tracking-[0.5em] text-white/50 italic">Mission Energy Cost</p>
                    <div className={cn(
                      "flex items-center justify-center gap-8 text-7xl lg:text-9xl font-black italic drop-shadow-[0_0_30px_rgba(167,139,250,0.5)]",
                      selectedMode.cost > 0 ? "text-primary" : "text-secondary"
                    )}>
                       {selectedMode.cost > 0 ? (
                         <>
                          <Zap className="w-14 h-14 lg:w-20 lg:h-20 fill-primary" /> {selectedMode.cost}
                         </>
                       ) : (
                         "FREE"
                       )}
                    </div>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-10">
                 <GameButton variant="outline" className="h-24 text-xl rounded-[3rem] italic" onClick={() => setShowConfirm(false)}>Abort</GameButton>
                 <GameButton variant="primary" className="h-24 text-xl rounded-[3rem] italic" onClick={startMatch} glow disabled={selectedMode.cost > data.energy}>Deploy</GameButton>
              </div>
           </div>
        </DialogContent>
      </Dialog>

      <NavBar />
    </SceneContainer>
  );
}