
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { 
  Coins, Ticket, Gift, Clock, Sparkles, ChevronLeft, ChevronRight,
  CheckCircle2, Star, Zap, ShoppingBag, Trophy, Shield, 
  Smartphone, Headphones, Wifi, MessageSquare, CreditCard, Monitor
} from "lucide-react";
import Image from "next/image";
import { GameButton } from "@/components/game/GameButton";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const PRIZES = PlaceHolderImages.filter(img => img.id.includes('reward'));

export default function RewardsPage() {
  const { data } = useGameData();

  const CATEGORIES = [
    { id: 'telecom', label: 'Operator Perks', icon: Wifi, color: 'text-primary' },
    { id: 'hardware', label: 'Gear Shop', icon: Monitor, color: 'text-secondary' },
    { id: 'digital', label: 'Vouchers', icon: CreditCard, color: 'text-yellow-400' },
  ];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-36 lg:pb-0 lg:pl-24 w-full min-h-screen">
        {/* Marketplace HUD Header */}
        <header className="p-6 lg:p-10 flex items-center justify-between sticky top-0 bg-background/60 backdrop-blur-2xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
           <Link href="/home" className="w-12 h-12 hud-glass rounded-2xl flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all group">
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
                    <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.4em] text-white/40 italic">Extraction Link</h3>
                 </div>
                 <div className="hud-panel rounded-[2.5rem] p-8 border-primary/30 space-y-8 relative overflow-hidden bg-black/60">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                       <Gift className="w-32 h-32 text-primary" />
                    </div>
                    <div className="grid grid-cols-4 gap-3 relative z-10">
                       {[...Array(7)].map((_, i) => (
                          <div key={i} className={cn(
                             "aspect-square rounded-xl hud-glass border-white/5 flex flex-col items-center justify-center gap-1.5 transition-all duration-500",
                             i < 3 && "bg-primary/20 border-primary/40 shadow-[0_0_15px_rgba(167,139,250,0.3)]",
                             i === 3 && "bg-secondary/20 border-secondary/50 animate-pulse scale-105",
                             i > 3 && "opacity-30"
                          )}>
                             {i < 3 ? <CheckCircle2 className="w-5 h-5 text-primary" /> : i === 3 ? <Star className="w-5 h-5 text-secondary animate-float" /> : <div className="w-4 h-4 rounded-full border border-white/10" />}
                             <span className={cn("text-[7px] font-black uppercase", i === 3 ? "text-secondary" : "text-white/40")}>D{i + 1}</span>
                          </div>
                       ))}
                    </div>
                    <button className="w-full h-14 rounded-2xl bg-secondary text-black font-black italic text-xs uppercase tracking-widest hover:scale-[1.02] transition-transform">Claim Daily Extraction</button>
                 </div>
              </section>

              {/* Operator Status */}
              <div className="hud-panel rounded-[2.5rem] p-8 border-l-[6px] border-l-primary space-y-4">
                 <div className="flex items-center gap-3">
                    <Wifi className="w-5 h-5 text-primary" />
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Operator Sync</h4>
                 </div>
                 <div className="space-y-1">
                    <h3 className="text-2xl font-black italic uppercase tracking-tighter leading-none">Premium Carrier Active</h3>
                    <p className="text-[9px] text-white/30 font-bold uppercase tracking-widest">Subscriber benefits unlocked</p>
                 </div>
                 <div className="pt-4 flex items-center justify-between border-t border-white/5">
                    <div className="flex flex-col">
                       <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">Renewal</span>
                       <span className="text-xs font-black italic">14 Days Left</span>
                    </div>
                    <button className="text-[9px] font-black text-primary border-b border-primary/30 pb-0.5">MANAGE PLAN</button>
                 </div>
              </div>
           </div>

           {/* Right Column: Premium Rewards & Gear */}
           <div className="lg:col-span-8 flex flex-col gap-12">
              
              {/* Category Quick Filter */}
              <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
                 {CATEGORIES.map((cat) => (
                    <button key={cat.id} className="hud-glass px-6 py-3 rounded-2xl flex items-center gap-3 border-white/5 hover:border-white/20 transition-all shrink-0">
                       <cat.icon className={cn("w-4 h-4", cat.color)} />
                       <span className="text-[10px] font-black uppercase tracking-widest italic">{cat.label}</span>
                    </button>
                 ))}
              </div>

              {/* Real World Hardware Raffle */}
              <section className="space-y-6">
                 <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-3">
                       <Trophy className="w-5 h-5 text-yellow-400" />
                       <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.4em] text-white/40 italic">Elite Physical Raffle</h3>
                    </div>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {PRIZES.map((prize) => (
                       <div key={prize.id} className="relative group rounded-[2.5rem] overflow-hidden hud-panel border-white/5 hover:border-primary/40 transition-all duration-700 shadow-2xl">
                          <div className="aspect-[16/10] relative overflow-hidden bg-black/40">
                             <Image src={prize.imageUrl} alt={prize.description} fill className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000" />
                             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                             <div className="absolute top-4 left-4 hud-glass px-3 py-1 rounded-full border-yellow-400/20">
                                <span className="text-[7px] font-black text-yellow-400 uppercase italic">HARDWARE</span>
                             </div>
                          </div>
                          <div className="p-6 space-y-4">
                             <div className="space-y-1">
                                <h4 className="text-xl font-black italic uppercase tracking-tight leading-none">{prize.description}</h4>
                                <p className="text-[8px] text-white/30 uppercase tracking-[0.3em] font-black italic">Next Draw: Friday 20:00</p>
                             </div>
                             <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                <div className="flex flex-col">
                                   <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">Cost</span>
                                   <div className="flex items-center gap-2 text-secondary font-black text-lg italic">
                                      <Ticket className="w-4 h-4" /> 1 Ticket
                                   </div>
                                </div>
                                <button className="h-10 px-6 rounded-xl bg-white/5 border border-white/10 text-[9px] font-black uppercase italic hover:bg-primary hover:text-black transition-all">Enter Raffle</button>
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>
              </section>

              {/* Telecom Digital Rewards */}
              <section className="space-y-6">
                 <div className="flex items-center gap-3 px-2">
                    <Wifi className="w-5 h-5 text-primary" />
                    <h3 className="text-[10px] font-black font-headline uppercase tracking-[0.4em] text-white/40 italic">Operator Digital Vault</h3>
                 </div>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                       { name: '5GB DATA', cost: 1200, icon: Wifi, color: 'text-primary' },
                       { name: '100 SMS', cost: 450, icon: MessageSquare, color: 'text-secondary' },
                       { name: '24H UNLIMITED', cost: 2500, icon: Zap, color: 'text-yellow-400' },
                       { name: 'GIFT CARD', cost: 5000, icon: CreditCard, color: 'text-primary' },
                    ].map((perk, i) => (
                       <div key={i} className="hud-panel p-6 rounded-[2rem] flex flex-col items-center gap-4 text-center border-white/5 group hover:border-primary/30 transition-all cursor-pointer">
                          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                             <perk.icon className={cn("w-6 h-6", perk.color)} />
                          </div>
                          <div className="space-y-1">
                             <h5 className="text-xs font-black italic uppercase tracking-tight leading-none">{perk.name}</h5>
                             <div className="flex items-center justify-center gap-1.5 text-[10px] font-black text-yellow-400">
                                <Coins className="w-3 h-3" /> {perk.cost}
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
                       <div key={item.id} className="hud-panel p-8 rounded-[2rem] flex flex-col items-center gap-6 text-center border-white/5 group cursor-pointer transition-all hover:scale-105 active:scale-95 shadow-2xl">
                          <div className={cn(
                             "w-16 h-16 rounded-2xl flex items-center justify-center border transition-all duration-500 shadow-inner group-hover:scale-110",
                             item.color === 'primary' && "bg-primary/10 border-primary/20 text-primary",
                             item.color === 'secondary' && "bg-secondary/10 border-secondary/20 text-secondary",
                             item.color === 'destructive' && "bg-destructive/10 border-destructive/20 text-destructive"
                          )}>
                             <item.icon className="w-8 h-8" />
                          </div>
                          <div className="space-y-1">
                             <h5 className="text-lg font-black italic uppercase tracking-tight leading-none">{item.name}</h5>
                             <p className="text-[8px] text-white/30 uppercase tracking-widest font-black italic">{item.desc}</p>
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
