"use client";

import { SceneContainer } from "@/components/game/SceneContainer";
import { NavBar } from "@/components/game/NavBar";
import { useGameData } from "@/hooks/use-game-data";
import { Users, MessageSquare, Shield, Trophy, ChevronLeft, Globe, Search, UserPlus } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const CLAN_MEMBERS = [
  { name: "Void_X", rank: "Leader", score: 14500, avatar: "https://picsum.photos/seed/1/200/200", status: "online" },
  { name: "Neon_Ghost", rank: "Elite", score: 12200, avatar: "https://picsum.photos/seed/2/200/200", status: "online" },
  { name: "CypherNode", rank: "Member", score: 8500, avatar: "https://picsum.photos/seed/3/200/200", status: "offline" },
  { name: "Operator_09", rank: "Member", score: 4200, avatar: "https://picsum.photos/seed/4/200/200", status: "online" },
];

export default function SocialPage() {
  const { data } = useGameData();

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col pb-24 lg:pb-0 lg:pl-20 w-full min-h-screen">
        <header className="p-4 lg:p-6 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-xl z-20 border-b border-white/[0.03] w-full max-w-7xl mx-auto">
          <Link href="/home" className="w-9 h-9 hud-panel rounded flex items-center justify-center hover:bg-white/10 transition-all">
            <ChevronLeft className="w-4 h-4 text-white/40" />
          </Link>
          <div className="flex flex-col items-center">
            <h1 className="text-[8px] font-technical text-secondary tracking-[0.4em] uppercase italic">Sector_Alliance</h1>
            <span className="text-sm font-black italic uppercase">Social & Hub</span>
          </div>
          <button className="w-9 h-9 hud-panel rounded flex items-center justify-center">
             <Globe className="w-4 h-4 text-white/40" />
          </button>
        </header>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-6 py-8 flex flex-col lg:grid lg:grid-cols-12 gap-8 overflow-y-auto no-scrollbar flex-1 pb-24">
           
           {/* Clan Identity */}
           <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="hud-panel p-8 rounded-lg flex flex-col items-center text-center gap-6 border-secondary/20 bg-secondary/[0.01]">
                 <div className="w-24 h-24 rounded-lg border-2 border-secondary/40 flex items-center justify-center bg-black/40 relative shadow-[0_0_30px_rgba(139,92,246,0.1)]">
                    <Shield className="w-12 h-12 text-secondary drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                 </div>
                 <div className="space-y-1">
                    <h2 className="text-3xl font-black italic uppercase leading-none">{data.clan || "UNALIGNED"}</h2>
                    <p className="text-[9px] font-technical text-white/40 uppercase tracking-widest italic">Sector Alliance :: Level 12</p>
                 </div>
                 <div className="grid grid-cols-2 gap-3 w-full">
                    <div className="p-4 hud-panel rounded flex flex-col gap-1 items-center">
                       <span className="text-xl font-black italic tracking-tighter">142K</span>
                       <span className="text-[7px] font-technical text-white/20 uppercase">Clan Score</span>
                    </div>
                    <div className="p-4 hud-panel rounded flex flex-col gap-1 items-center">
                       <span className="text-xl font-black italic tracking-tighter">24/30</span>
                       <span className="text-[7px] font-technical text-white/20 uppercase">Operators</span>
                    </div>
                 </div>
                 <button className="w-full h-12 bg-white/5 border border-white/10 rounded font-black italic text-xs uppercase hover:bg-white/10 transition-all tracking-widest">CLAN_SETTINGS</button>
              </div>

              <div className="hud-panel p-6 rounded-lg space-y-4">
                 <div className="flex items-center justify-between">
                    <h3 className="text-[8px] font-technical text-secondary uppercase tracking-widest italic">Alliance Comms</h3>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                 </div>
                 <div className="space-y-3">
                    <div className="p-3 rounded bg-white/[0.02] border border-white/[0.03]">
                       <p className="text-[10px] font-black italic text-primary leading-none mb-1">Void_X:</p>
                       <p className="text-[10px] text-white/50 italic leading-relaxed">Raid starts in 10. Be ready operators.</p>
                    </div>
                 </div>
                 <button className="w-full h-10 bg-white/5 rounded text-[8px] font-technical uppercase italic tracking-widest border border-white/5">OPEN_CHAT</button>
              </div>
           </div>

           {/* Alliance Members */}
           <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="flex items-center justify-between px-2">
                 <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-white/20" />
                    <h3 className="text-[8px] font-technical text-white/40 uppercase tracking-widest italic">Active Operators</h3>
                 </div>
                 <div className="flex items-center gap-4">
                    <Search className="w-3.5 h-3.5 text-white/20 cursor-pointer" />
                    <UserPlus className="w-3.5 h-3.5 text-white/20 cursor-pointer" />
                 </div>
              </div>

              <div className="flex flex-col gap-2">
                 {CLAN_MEMBERS.map((member, i) => (
                    <div key={i} className="hud-panel p-4 rounded-lg flex items-center justify-between group transition-all hover:bg-white/[0.03] cursor-pointer">
                       <div className="flex items-center gap-4">
                          <div className="relative">
                             <div className="w-10 h-10 rounded border border-white/10 p-0.5 bg-black">
                                <Image src={member.avatar} alt="Avatar" width={40} height={40} className="object-cover opacity-80" />
                             </div>
                             <div className={cn(
                                "absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-background",
                                member.status === 'online' ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-white/10"
                             )} />
                          </div>
                          <div className="flex flex-col">
                             <h4 className="text-sm font-black italic uppercase leading-none">{member.name}</h4>
                             <span className="text-[8px] font-technical text-white/30 uppercase italic">{member.rank} :: Sector_Alpha</span>
                          </div>
                       </div>
                       <div className="text-right">
                          <p className="text-lg font-black italic tracking-tighter text-white">{member.score.toLocaleString()} IQ</p>
                          <span className="text-[7px] font-technical text-white/10 uppercase italic">OPERATOR_LINKED</span>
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
