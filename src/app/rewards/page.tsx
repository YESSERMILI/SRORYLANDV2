"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, 
  Ticket, 
  Gift, 
  Clock, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight,
  CheckCircle2, 
  Star, 
  Zap, 
  ShoppingBag,
  Trophy,
  Shield
} from "lucide-react";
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
      <div className="flex-1 flex flex-col pb-36 lg:pb-0 lg:pl-24 w-full min-h-screen">
        {/* Marketplace HUD Header */}
        <header className="p-6 lg:p-10 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-12 h-12 glass rounded-2xl flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all group">
             <ChevronLeft className="w-6 h-6 group-hover:text-primary transition-colors" />
           </Link>
           <div className="flex flex-col items-center">
              <h1 className="font-headline font-black uppercase tracking-[0.4em] text-[10px] lg:text-xs text-primary italic drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]">The Vault</h1>
              <span className="text-sm lg:text-2xl font-black italic uppercase tracking-tighter">Rewards & Loot</span>
           </div>
           <div className="flex items-center gap-3">
              <div className="hud-panel px-4 py-2 flex items-center gap-3 border-yellow-400/20 shadow-lg shadow-yellow-400/5">
                <Coins className="w-5 h-5 text-yellow-400 fill-yellow-400/20" />
                <span className="text-sm lg:text-lg font-black font-headline italic tracking-tighter">{data.coins.toLocaleString()}</span>
              </div>
              <div className="hud-panel px-4 py-2 flex items-center gap-3 border-primary/20 shadow-lg shadow-primary/5">
                <Ticket className="w-5 h-5 text-primary fill-primary/20" />
                <span className="text-sm lg:text-lg font-black font-headline italic tracking-tighter">{data.tickets}</span>
              </div>
           </div>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-10 flex flex-col lg:grid lg:grid-cols-12 gap-12 overflow-y-auto no-scrollbar flex-1 pb-32">
           
           {/* Left Sidebar: Daily Node & Status */}
           <div className="lg:col-span-4 flex flex-col gap-10">
              <section className="space-y-6">
                 <div className="flex items-center gap-3 px-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.4em] text-white/40 italic">Daily Extraction</h3>
                 </div>
                 <div className="glass-card rounded-[3.5rem] p-8 border-primary/30 shadow-2xl space-y-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                       <Gift className="w-32 h-32 text-primary" />
                    </div>
                    <div className="grid grid-cols-4 gap-4 relative z-10">
                       {[...Array(7)].map((_, i) => (
                          <div key={i} className={cn(
                             "aspect-square rounded-[1.25rem] glass border-white/5 flex flex-col items-center justify-center gap-1.5 transition-all duration-500",
                             i < 3 && "bg-primary/20 border-primary/40 shadow-[0_0_15px_rgba(167,139,250,0.3)]",
                             i === 3 && "bg-secondary/20 border-secondary/50 animate-pulse shadow-[0_0_15px_rgba(6,182,212,0.3)] scale-110",
                             i > 3 && "opacity-30"
                          )}>
                             {i < 3 ? <CheckCircle2 className="w-6 h-6 text-primary" /> : i === 3 ? <Star className="w-6 h-6 text-secondary animate-float" /> : <div className="w-5 h-5 rounded-full border border-white/10" />}
                             <span className={cn("text-[8px] font-black uppercase tracking-tighter", i === 3 ? "text-secondary" : "text-white/40")}>Day {i + 1}</span>
                          </div>
                       ))}
                    </div>
                    <GameButton className="w-full h-16 rounded-[1.75rem]" variant="secondary" glow>Claim Daily Reward</GameButton>
                 </div>
              </section>

              <div className="glass-card rounded-[3.5rem] p-10 border-l-[6px] border-l-secondary space-y-4">
                 <div className="flex items-center gap-3">
                    <Star className="w-6 h-6 text-secondary" />
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary">Premium Status</h4>
                 </div>
                 <h3 className="text-3xl font-black font-headline italic uppercase tracking-tighter leading-none">VIP Extraction Active</h3>
                 <p className="text-xs text-white/40 font-bold leading-relaxed uppercase tracking-widest">+50% XP Gain • +2 Daily Tickets</p>
              </div>
           </div>

           {/* Right Column: Premium Rewards & Gear */}
           <div className="lg:col-span-8 flex flex-col gap-12">
              <section className="space-y-6">
                 <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-3">
                       <Trophy className="w-5 h-5 text-yellow-400" />
                       <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.4em] text-white/40 italic">Premium Raffles</h3>
                    </div>
                    <span className="text-[10px] font-black text-secondary flex items-center gap-1 cursor-pointer hover:neon-text-secondary transition-all italic">VIEW ALL <ChevronRight className="w-3 h-3" /></span>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {PRIZES.map((prize) => (
                       <div key={prize.id} className="relative group rounded-[4rem] overflow-hidden glass-card border-white/5 hover:border-primary/40 transition-all duration-700 shadow-2xl">
                          <div className="aspect-[4/3] relative overflow-hidden bg-black/40">
                             <Image src={prize.imageUrl} alt={prize.description} fill className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" />
                             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                          </div>
                          <div className="p-10 flex flex-col gap-6 relative z-10">
                             <div className="space-y-1">
                                <h4 className="text-3xl font-black font-headline italic uppercase tracking-tighter leading-none">{prize.description}</h4>
                                <p className="text-[9px] text-white/30 uppercase tracking-[0.5em] font-black italic">Limited Entry Raffle</p>
                             </div>
                             <div className="flex items-center justify-between mt-4 pt-6 border-t border-white/5">
                                <div className="flex flex-col gap-1">
                                   <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">Entry Fee</span>
                                   <div className="flex items-center gap-2 text-secondary font-black text-xl italic tracking-tighter">
                                      <Ticket className="w-5 h-5 fill-secondary/20" /> 1 Ticket
                                   </div>
                                </div>
                                <GameButton variant="outline" className="h-14 px-8 rounded-2xl text-[10px] italic">Enter Draw</GameButton>
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>
              </section>

              <section className="space-y-6 pb-20">
                 <div className="flex items-center gap-3 px-2">
                    <ShoppingBag className="w-5 h-5 text-white/40" />
                    <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.4em] text-white/40 italic">Tactical Gear Shop</h3>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                       { id: 'xp', name: 'Double XP', desc: '3 Battles Burst', price: 500, icon: Zap, color: 'primary' },
                       { id: 'time', name: 'Time Lock', desc: 'Pause Timer 1x', price: 250, icon: Clock, color: 'secondary' },
                       { id: 'shield', name: 'Error Shield', desc: 'Mistake Protection', price: 1000, icon: Shield, color: 'destructive' },
                    ].map((item) => (
                       <div key={item.id} className="glass-card p-10 rounded-[3.5rem] flex flex-col items-center gap-6 text-center border-white/5 group cursor-pointer transition-all hover:scale-105 active:scale-95 shadow-2xl">
                          <div className={cn(
                             "w-20 h-20 rounded-[1.75rem] flex items-center justify-center border transition-all duration-500 shadow-inner group-hover:scale-110",
                             item.color === 'primary' && "bg-primary/10 border-primary/20 text-primary group-hover:bg-primary/20",
                             item.color === 'secondary' && "bg-secondary/10 border-secondary/20 text-secondary group-hover:bg-secondary/20",
                             item.color === 'destructive' && "bg-destructive/10 border-destructive/20 text-destructive group-hover:bg-destructive/20"
                          )}>
                             <item.icon className="w-10 h-10" />
                          </div>
                          <div className="space-y-1">
                             <h5 className="text-xl font-black font-headline italic uppercase tracking-tight leading-none">{item.name}</h5>
                             <p className="text-[9px] text-white/30 uppercase tracking-widest font-black italic">{item.desc}</p>
                          </div>
                          <div className="flex items-center gap-2 font-black text-lg text-yellow-400 italic tracking-tighter">
                             <Coins className="w-5 h-5 fill-yellow-400/20" /> {item.price.toLocaleString()}
                          </div>
                       </div>
                    ))}
                 </div>
              </section>
           </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}