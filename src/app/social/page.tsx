"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Users, MessageSquare, Shield, Trophy, ChevronLeft, Globe, Search, UserPlus, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const TEAM_MEMBERS = [
  { name: "Global_Thinker", role: "Leader", score: 14500, avatar: "https://picsum.photos/seed/1/200/200", status: "online" },
  { name: "Scholar_99", role: "Expert", score: 12200, avatar: "https://picsum.photos/seed/2/200/200", status: "online" },
  { name: "QuizMaster", role: "Member", score: 8500, avatar: "https://picsum.photos/seed/3/200/200", status: "offline" },
  { name: "Logic_Flow", role: "Member", score: 4200, avatar: "https://picsum.photos/seed/4/200/200", status: "online" },
];

export default function SocialPage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-24 lg:pb-0 lg:pl-20 w-full min-h-screen">
        <header className="p-6 lg:p-8 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-xl z-20 border-b border-white/5 w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-10 h-10 glass-panel rounded-xl flex items-center justify-center hover:bg-white/10">
            <ChevronLeft className="w-5 h-5 text-muted-foreground" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-xl font-extrabold tracking-tight">Teams & Community</h1>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Connect with other players</p>
          </div>
          <button className="w-10 h-10 glass-panel rounded-xl flex items-center justify-center">
             <Globe className="w-5 h-5 text-muted-foreground" />
          </button>
        </header>

        <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-8 flex flex-col lg:grid lg:grid-cols-12 gap-10 flex-1 overflow-y-auto no-scrollbar pb-32">
           
           {/* Team Info */}
           <div className="lg:col-span-4 flex flex-col gap-8">
              <div className="glass-panel p-10 rounded-[2.5rem] flex flex-col items-center text-center gap-8">
                 <div className="w-28 h-28 rounded-3xl bg-secondary/10 border-2 border-secondary/20 flex items-center justify-center shadow-inner">
                    <Users className="w-14 h-14 text-secondary" />
                 </div>
                 <div className="space-y-2">
                    <h2 className="text-3xl font-extrabold tracking-tight">{data.clan || "UNALIGNED"}</h2>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Rank 12 Team</p>
                 </div>
                 <div className="grid grid-cols-2 gap-4 w-full">
                    <div className="p-5 glass-panel rounded-2xl flex flex-col gap-1 items-center">
                       <span className="text-xl font-extrabold">142K</span>
                       <span className="text-[10px] font-bold text-muted-foreground uppercase">Team Score</span>
                    </div>
                    <div className="p-5 glass-panel rounded-2xl flex flex-col gap-1 items-center">
                       <span className="text-xl font-extrabold">24/30</span>
                       <span className="text-[10px] font-bold text-muted-foreground uppercase">Members</span>
                    </div>
                 </div>
                 <button className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm transition-all hover:bg-white/10">Team Settings</button>
              </div>

              <div className="glass-panel p-8 rounded-3xl space-y-6">
                 <div className="flex items-center justify-between">
                    <h3 className="section-title mb-0">Team Chat</h3>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                 </div>
                 <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                       <p className="text-xs font-bold text-primary mb-1">Global_Thinker:</p>
                       <p className="text-xs text-muted-foreground leading-relaxed">Great job in the weekly tournament everyone!</p>
                    </div>
                 </div>
                 <button className="w-full h-12 bg-white/5 rounded-2xl text-xs font-bold border border-white/5">Open Chat Hub</button>
              </div>
           </div>

           {/* Team Roster */}
           <div className="lg:col-span-8 flex flex-col gap-8">
              <div className="flex items-center justify-between px-2">
                 <h3 className="section-title mb-0">Active Team Members</h3>
                 <div className="flex items-center gap-6">
                    <Search className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-primary transition-colors" />
                    <UserPlus className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-primary transition-colors" />
                 </div>
              </div>

              <div className="flex flex-col gap-4">
                 {TEAM_MEMBERS.map((member, i) => (
                    <div key={i} className="glass-panel p-6 rounded-3xl flex items-center justify-between hover:bg-white/[0.03] transition-all cursor-pointer group">
                       <div className="flex items-center gap-6">
                          <div className="relative">
                             <div className="w-14 h-14 rounded-2xl border border-white/10 p-1 bg-background overflow-hidden">
                                <Image src={member.avatar} alt="Avatar" width={56} height={56} className="object-cover rounded-xl" />
                             </div>
                             <div className={cn(
                                "absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-background",
                                member.status === 'online' ? "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)]" : "bg-white/10"
                             )} />
                          </div>
                          <div className="flex flex-col">
                             <h4 className="text-lg font-bold leading-none">{member.name}</h4>
                             <span className="text-xs font-bold text-muted-foreground mt-1">{member.role} • Level {20 + i}</span>
                          </div>
                       </div>
                       <div className="text-right flex items-center gap-8">
                          <div className="flex flex-col items-end">
                             <p className="text-xl font-extrabold text-primary">{(member.score / 1000).toFixed(1)}K</p>
                             <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Score</span>
                          </div>
                          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-all" />
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
      <NavBar />
    </SceneContainer>
  );
}
