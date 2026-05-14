
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Coins, Ticket, Gift, Clock, Sparkles, ChevronLeft } from "lucide-react";
import Image from "next/image";
import { GameButton } from "@/components/game/GameButton";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const PRIZES = PlaceHolderImages.filter(img => img.id.includes('reward'));

export default function RewardsPage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-32">
        {/* Header */}
        <div className="p-6 flex items-center justify-between">
           <Link href="/home" className="w-10 h-10 glass rounded-xl flex items-center justify-center">
             <ChevronLeft className="w-5 h-5" />
           </Link>
           <h1 className="font-headline font-black uppercase tracking-wider text-lg">Marketplace</h1>
           <div className="glass px-3 py-1.5 rounded-xl flex items-center gap-2 border-yellow-400/20">
            <Coins className="w-4 h-4 text-yellow-400 fill-yellow-400/20" />
            <span className="text-xs font-black font-headline">{data.coins}</span>
          </div>
        </div>

        <div className="px-6 space-y-8 overflow-y-auto no-scrollbar">
           
           {/* Daily Rewards Grid */}
           <section className="space-y-4">
              <div className="flex items-center justify-between">
                 <h3 className="text-sm font-black font-headline uppercase tracking-wider text-white">Daily Login</h3>
                 <span className="text-[10px] font-bold text-muted-foreground uppercase">Day 4/7</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                 {[...Array(8)].map((_, i) => (
                    <div key={i} className={cn(
                       "aspect-square rounded-xl glass border-white/5 flex flex-col items-center justify-center gap-1",
                       i < 3 && "bg-primary/20 border-primary/50",
                       i === 3 && "bg-secondary/20 border-secondary/50 animate-pulse"
                    )}>
                       {i < 3 ? <CheckCircle2 className="w-5 h-5 text-primary" /> : i === 3 ? <Gift className="w-5 h-5 text-secondary" /> : <Clock className="w-4 h-4 text-white/10" />}
                       <span className="text-[8px] font-black uppercase text-white/50">Day {i + 1}</span>
                    </div>
                 ))}
              </div>
              <GameButton className="w-full" variant="secondary">Claim Daily 50 Coins</GameButton>
           </section>

           {/* Physical Prizes Raffles */}
           <section className="space-y-4">
              <h3 className="text-sm font-black font-headline uppercase tracking-wider text-white">Mega Draws</h3>
              <div className="grid grid-cols-1 gap-4">
                 {PRIZES.map((prize) => (
                    <div key={prize.id} className="glass rounded-2xl overflow-hidden flex border-white/10 hover:border-primary/30 transition-all group">
                       <div className="w-1/3 aspect-square relative shrink-0 bg-white/5">
                          <Image src={prize.imageUrl} alt={prize.description} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                       </div>
                       <div className="flex-1 p-4 flex flex-col justify-between">
                          <div>
                             <h4 className="font-bold text-sm leading-tight">{prize.description}</h4>
                             <p className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest font-bold">1,240 Participants</p>
                          </div>
                          <div className="flex items-center justify-between mt-4">
                             <div className="flex items-center gap-1 text-secondary font-black text-xs">
                                <Ticket className="w-3 h-3" /> 1 Ticket
                             </div>
                             <GameButton variant="outline" className="py-1 px-3 text-[10px]">Enter Draw</GameButton>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </section>

           {/* Power Ups */}
           <section className="space-y-4 pb-8">
              <h3 className="text-sm font-black font-headline uppercase tracking-wider text-white">Consumables</h3>
              <div className="grid grid-cols-2 gap-3">
                 <div className="glass p-4 rounded-2xl border-white/10 flex flex-col items-center gap-3 text-center">
                    <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
                       <Sparkles className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                       <h5 className="text-xs font-bold uppercase tracking-tight">Double XP</h5>
                       <p className="text-[8px] text-muted-foreground mt-1">Next 3 Games</p>
                    </div>
                    <div className="flex items-center gap-2 font-black text-xs text-yellow-400">
                       <Coins className="w-3 h-3" /> 250
                    </div>
                 </div>
                 <div className="glass p-4 rounded-2xl border-white/10 flex flex-col items-center gap-3 text-center">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                       <Clock className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                       <h5 className="text-xs font-bold uppercase tracking-tight">Time Freeze</h5>
                       <p className="text-[8px] text-muted-foreground mt-1">Stop Timer once</p>
                    </div>
                    <div className="flex items-center gap-2 font-black text-xs text-yellow-400">
                       <Coins className="w-3 h-3" /> 100
                    </div>
                 </div>
              </div>
           </section>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}

function CheckCircle2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
