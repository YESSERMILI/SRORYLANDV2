"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { Flame, Coins, Play, ChevronRight, Zap, Target, Trophy, Ticket, Sparkles, Star, Bell, LayoutGrid } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const BANNERS = PlaceHolderImages.filter(img => img.id.includes('event-banner'));

export default function HomePage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-32 lg:pb-0 lg:pl-32 w-full min-h-screen">
        {/* Superior Hub Header */}
        <div className="p-4 lg:p-10 flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-1000 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4 lg:gap-8">
            <Link href="/profile" className="relative group">
              <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700" />
              <div className="w-16 h-16 lg:w-24 lg:h-24 rounded-[2.5rem] border-[3px] border-primary/40 overflow-hidden relative z-10 shadow-2xl p-1 bg-black/60 backdrop-blur-xl group-hover:scale-105 transition-transform">
                <Image src={data.avatar} alt="Avatar" width={96} height={96} className="object-cover rounded-[2.2rem]" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 lg:w-10 lg:h-10 bg-secondary rounded-2xl flex items-center justify-center text-[12px] lg:text-[14px] font-black text-black border-[3px] border-background z-20 shadow-2xl">
                {data.level}
              </div>
            </Link>
            <div className="hidden sm:flex flex-col gap-1">
              <div className="flex items-center gap-2">
                 <p className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.4em] text-primary drop-shadow-[0_0_10px_rgba(167,139,250,0.6)] italic">{data.rank} SECTOR</p>
                 <span className="w-1 h-1 rounded-full bg-white/20" />
                 <p className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.4em] text-white/30 italic">RANKED ELITE</p>
              </div>
              <h2 className="text-2xl lg:text-4xl font-black font-headline italic leading-none tracking-tighter uppercase drop-shadow-lg">{data.username}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:gap-5">
            <div className="hidden md:flex items-center gap-3">
              <div className="hud-panel flex items-center gap-3 border-orange-500/20 px-6 py-3 shadow-orange-500/5 group">
                <Flame className="w-5 h-5 text-orange-500 fill-orange-500/20 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-black font-headline italic">{data.streak}D STREAK</span>
              </div>
              <div className="hud-panel flex items-center gap-3 border-secondary/20 px-6 py-3 shadow-secondary/5 group">
                <Zap className="w-5 h-5 text-secondary fill-secondary/20 group-hover:animate-pulse" />
                <span className="text-sm font-black font-headline italic">{data.energy}/10</span>
              </div>
            </div>
            
            <div className="hud-panel flex items-center gap-3 border-yellow-400/20 px-6 py-3 shadow-yellow-400/10 hover:border-yellow-400/40 transition-all cursor-help">
              <Coins className="w-5 h-5 text-yellow-400 fill-yellow-400/20" />
              <span className="text-sm lg:text-base font-black font-headline italic tracking-tighter">{data.coins.toLocaleString()}</span>
            </div>

            <button className="w-12 h-12 lg:w-14 lg:h-14 glass rounded-2xl flex items-center justify-center hover:bg-white/10 active:scale-90 transition-all group border-white/10">
               <Bell className="w-6 h-6 text-white/40 group-hover:text-primary transition-colors" />
            </button>
          </div>
        </div>

        <div className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 mt-4 overflow-y-auto no-scrollbar pb-16">
          
          {/* Main Tactical Zone */}
          <div className="lg:col-span-8 flex flex-col gap-10">
            
            {/* The Arena Deployment - Cinematic Card */}
            <div className="relative group overflow-hidden rounded-[4rem] p-12 lg:p-20 flex flex-col items-center justify-center min-h-[500px] lg:min-h-[600px] shadow-[0_40px_100px_rgba(0,0,0,0.8)] transition-all duration-700 hover:shadow-[0_40px_120px_rgba(167,139,250,0.15)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(167,139,250,0.2),transparent_70%)]" />
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0" />
              <div className="absolute inset-0 border-[3px] border-white/5 rounded-[4rem] group-hover:border-primary/20 transition-all" />
              
              <Link href="/play" className="relative z-10 flex flex-col items-center gap-12 group/btn">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/40 blur-[120px] animate-pulse rounded-full opacity-0 group-hover/btn:opacity-100 transition-opacity duration-1000" />
                  <div className="w-48 h-48 lg:w-72 lg:h-72 glass rounded-[4.5rem] border-primary/30 flex flex-col items-center justify-center gap-6 shadow-[0_0_120px_rgba(167,139,250,0.2)] animate-float overflow-hidden transition-all duration-700 group-hover/btn:scale-110 group-hover/btn:border-primary/60">
                    <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-primary/20 flex items-center justify-center border border-primary/40 group-hover/btn:bg-primary/50 transition-all shadow-inner relative overflow-hidden">
                       <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent animate-pulse" />
                      <Play className="w-12 h-12 lg:w-16 lg:h-16 text-white fill-white ml-2 relative z-10 drop-shadow-2xl" />
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <span className="font-headline font-black uppercase tracking-[0.6em] text-[11px] text-white/30 italic">Initialize</span>
                      <span className="font-headline font-black uppercase tracking-tight text-4xl lg:text-7xl text-primary italic leading-none drop-shadow-[0_0_30px_rgba(167,139,250,0.8)]">Arena</span>
                    </div>
                  </div>
                </div>
              </Link>

              <div className="w-full mt-14 space-y-6 max-w-xl relative z-10">
                <div className="flex justify-between items-end px-2">
                   <div className="flex items-center gap-3">
                      <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                      <span className="text-[11px] font-black uppercase tracking-[0.5em] text-white/40 italic">Sector Progression</span>
                   </div>
                  <span className="text-[11px] font-black text-primary italic tracking-widest">{data.xp} / {data.level * 1000} IQ POINTS</span>
                </div>
                <div className="p-2 glass rounded-full border-white/5 bg-black/60 shadow-inner">
                  <SegmentedProgress value={(data.xp / (data.level * 1000)) * 100} segments={30} className="h-5" />
                </div>
              </div>
            </div>

            {/* Tactical Grid: Missions & Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="glass-card rounded-[3rem] p-10 space-y-6 border-l-[8px] border-l-orange-500 shadow-2xl hover:translate-y-[-4px] transition-all">
                  <div className="flex items-center justify-between">
                     <div className="p-3 bg-orange-500/10 rounded-2xl border border-orange-500/20">
                        <Flame className="w-8 h-8 text-orange-500" />
                     </div>
                     <span className="text-[11px] font-black uppercase tracking-widest text-orange-500/60 italic">Multi-Day Link</span>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-5xl font-black font-headline italic uppercase tracking-tighter drop-shadow-lg">{data.streak} Days</h4>
                    <p className="text-xs text-white/30 font-bold leading-relaxed uppercase tracking-[0.2em] italic">Maintain tactical frequency for 2X rewards.</p>
                  </div>
               </div>
               
               <div className="glass-card rounded-[3rem] p-10 space-y-8 border-l-[8px] border-l-secondary shadow-2xl hover:translate-y-[-4px] transition-all">
                  <div className="flex items-center justify-between">
                     <div className="p-3 bg-secondary/10 rounded-2xl border border-secondary/20">
                        <Target className="w-8 h-8 text-secondary" />
                     </div>
                     <span className="text-[11px] font-black uppercase tracking-widest text-secondary/60 italic">Current Objective</span>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-3xl font-black font-headline italic uppercase leading-[1.1] tracking-tight">Win 3 Ranked Grid Sessions</h4>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-[0.3em] text-white/20 italic">
                           <span>Progress</span>
                           <span className="text-secondary">1 / 3</span>
                        </div>
                        <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                            <div className="h-full bg-secondary w-1/3 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                        </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Intelligence Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-10">
            <section className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-3">
                   <LayoutGrid className="w-4 h-4 text-primary" />
                   <h3 className="text-[11px] font-black font-headline uppercase tracking-[0.5em] text-white/30 italic">Live Grid Events</h3>
                </div>
                <span className="text-[10px] font-black text-secondary flex items-center gap-1 cursor-pointer hover:neon-text-secondary transition-all italic tracking-widest">LIVE <ChevronRight className="w-3 h-3" /></span>
              </div>
              <div className="relative aspect-[4/3] rounded-[3.5rem] overflow-hidden glass border-white/10 group cursor-pointer shadow-2xl">
                <Image src={BANNERS[0].imageUrl} alt="Event" fill className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-[2000ms]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-10 flex flex-col justify-end gap-3">
                   <div className="px-4 py-1.5 bg-primary/90 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-[0.3em] self-start border border-white/20 shadow-2xl italic">Major Tournament</div>
                   <h4 className="text-3xl font-black font-headline italic uppercase tracking-tighter leading-none drop-shadow-2xl">Ramadan Cyber Cup</h4>
                   <p className="text-[10px] text-white/50 font-bold uppercase tracking-[0.3em] flex items-center gap-3 mt-2">
                      <Zap className="w-4 h-4 text-secondary fill-secondary/20" /> 500,000 IQ REWARDS
                   </p>
                </div>
              </div>
            </section>

            <section className="space-y-6">
               <div className="flex items-center justify-between px-2">
                 <div className="flex items-center gap-3">
                    <Trophy className="w-4 h-4 text-primary" />
                    <h3 className="text-[11px] font-black font-headline uppercase tracking-[0.5em] text-white/30 italic">Sector Rankings</h3>
                 </div>
                 <Link href="/leaderboards" className="text-[10px] font-black text-primary flex items-center gap-1 hover:neon-text-primary transition-all italic tracking-widest">ALL <ChevronRight className="w-3 h-3" /></Link>
              </div>
              <div className="glass rounded-[3.5rem] p-8 space-y-6 border-white/10 shadow-2xl relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
                 {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-[1.75rem] hover:bg-white/[0.05] transition-all group cursor-pointer border border-transparent hover:border-white/5">
                       <div className="flex items-center gap-5">
                          <span className={cn(
                             "text-[12px] font-black w-6 text-center italic",
                             i === 0 ? "text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]" : "text-white/20"
                          )}>#{i+1}</span>
                          <div className="w-12 h-12 rounded-2xl bg-black/60 border border-white/10 overflow-hidden relative p-0.5">
                             <Image src={`https://picsum.photos/seed/${i+500}/48/48`} alt="Ranker" width={48} height={48} className="object-cover rounded-xl" />
                             <div className="absolute inset-0 bg-primary/5" />
                          </div>
                          <div className="flex flex-col">
                             <span className="text-sm font-black italic uppercase tracking-tight group-hover:text-primary transition-colors">Cipher_{i+1}</span>
                             <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] italic">VETERAN TIER</span>
                          </div>
                       </div>
                       <div className="flex items-center gap-2">
                          <span className="text-sm font-black italic tracking-tighter text-white/60">{(18500 - i * 900).toLocaleString()}</span>
                          <Star className="w-3 h-3 text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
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