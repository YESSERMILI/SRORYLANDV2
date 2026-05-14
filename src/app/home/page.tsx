
"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { GameButton } from "@/components/game/GameButton";
import { Flame, Coins, Ticket, Play, ChevronRight, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const BANNERS = PlaceHolderImages.filter(img => img.id.includes('event-banner'));

export default function HomePage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-32">
        {/* Top Bar */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl border-2 border-primary overflow-hidden">
                <Image src={data.avatar} alt="Avatar" width={48} height={48} className="object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-secondary rounded-lg flex items-center justify-center text-[10px] font-black text-white border-2 border-background">
                {data.level}
              </div>
            </div>
            <div>
              <p className="text-xs font-headline font-black uppercase tracking-tight text-primary">{data.rank}</p>
              <h2 className="text-sm font-bold truncate max-w-[120px]">{data.username}</h2>
            </div>
          </div>

          <div className="flex gap-2">
            <div className="glass px-3 py-1.5 rounded-xl flex items-center gap-2 border-yellow-400/20">
              <Coins className="w-4 h-4 text-yellow-400 fill-yellow-400/20" />
              <span className="text-xs font-black font-headline">{data.coins}</span>
            </div>
            <div className="glass px-3 py-1.5 rounded-xl flex items-center gap-2 border-secondary/20">
              <Ticket className="w-4 h-4 text-secondary fill-secondary/20" />
              <span className="text-xs font-black font-headline">{data.tickets}</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="px-6 flex flex-col items-center">
          <div className="w-full aspect-[4/3] relative flex flex-col items-center justify-center">
            {/* Play Button - Large, Centered */}
            <Link href="/play" className="group">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse group-hover:bg-primary/40 rounded-full" />
                <div className="w-40 h-40 glass rounded-[2rem] border-primary/40 flex flex-col items-center justify-center gap-2 shadow-[0_0_40px_rgba(139,92,246,0.3)] animate-float relative z-10 transition-transform group-active:scale-90">
                  <Play className="w-12 h-12 text-white fill-white ml-2" />
                  <span className="font-headline font-black uppercase tracking-widest text-sm">Play Now</span>
                </div>
              </div>
            </Link>

            {/* Daily Streak */}
            <div className="absolute top-0 right-0 flex flex-col items-center animate-in fade-in slide-in-from-top-4 delay-300 duration-1000">
               <div className="relative">
                  <Flame className="w-10 h-10 text-orange-500 fill-orange-500/20 animate-pulse" />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-black pt-1">{data.streak}</span>
               </div>
               <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mt-1">Streak</span>
            </div>

            {/* Energy */}
            <div className="absolute top-0 left-0 flex flex-col items-center animate-in fade-in slide-in-from-top-4 delay-500 duration-1000">
               <div className="relative">
                  <Zap className="w-10 h-10 text-secondary fill-secondary/20" />
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black pt-1">{data.energy}/10</span>
               </div>
               <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mt-1">Energy</span>
            </div>
          </div>

          {/* XP Progression */}
          <div className="w-full mt-4 space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Level Progression</span>
              <span className="text-xs font-black text-primary">{data.xp} / {data.level * 1000} XP</span>
            </div>
            <SegmentedProgress value={(data.xp / (data.level * 1000)) * 100} segments={15} />
          </div>
        </div>

        {/* Current Events Carousel */}
        <div className="mt-8 px-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black font-headline uppercase tracking-wider text-white">Live Events</h3>
            <span className="text-[10px] font-bold text-primary uppercase flex items-center gap-1 cursor-pointer">View All <ChevronRight className="w-3 h-3" /></span>
          </div>

          <div className="relative h-40 w-full rounded-2xl overflow-hidden glass border-white/10 group cursor-pointer">
            <Image 
              src={BANNERS[0].imageUrl} 
              alt="Event" 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-4 flex flex-col justify-end">
              <div className="bg-primary/90 backdrop-blur-sm self-start px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest mb-1">Featured</div>
              <h4 className="font-headline font-black uppercase text-lg tracking-tight leading-none">Ramadan Arena Cup</h4>
              <p className="text-[10px] text-white/70 font-bold uppercase tracking-wider mt-1">Win iPhone 15 Pro Max</p>
            </div>
          </div>
        </div>

        {/* Daily Quest */}
        <div className="mt-8 px-6">
           <div className="glass rounded-2xl p-4 border-l-4 border-l-secondary flex items-center justify-between">
              <div className="space-y-1">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-secondary">Daily Mission</h4>
                 <p className="text-sm font-bold">Win 3 Ranked Duels</p>
                 <div className="w-32 h-1.5 bg-black/40 rounded-full overflow-hidden">
                    <div className="h-full bg-secondary w-1/3" />
                 </div>
              </div>
              <div className="flex flex-col items-center">
                 <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Coins className="w-5 h-5 text-secondary" />
                 </div>
                 <span className="text-[8px] font-black mt-1 text-white/50">+100</span>
              </div>
           </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
