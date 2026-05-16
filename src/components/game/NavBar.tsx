"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  PlayCircle, 
  Target, 
  Trophy, 
  Gift, 
  User,
  Crown,
  Zap
} from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'HOME', href: '/home' },
  { id: 'play', icon: PlayCircle, label: 'ARENA', href: '/play' },
  { id: 'events', icon: Target, label: 'EVENTS', href: '/events' },
  { id: 'leaderboards', icon: Trophy, label: 'RANKS', href: '/leaderboards' },
  { id: 'rewards', icon: Gift, label: 'VAULT', href: '/rewards' },
  { id: 'profile', icon: User, label: 'PROFILE', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();
  const { data } = useGameData();

  return (
    <>
      {/* SIDE RAIL */}
      <nav className="fixed top-0 left-0 h-full w-24 bg-black border-r border-white/5 hidden lg:flex flex-col items-center py-8 z-[100]">
        <Link href="/home" className="w-12 h-12 bento-card bg-primary flex items-center justify-center mb-12 hover:scale-105 transition-transform glow-primary border-none">
          <Zap className="w-6 h-6 text-black" />
        </Link>
        
        <div className="flex flex-col gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link 
                key={item.id} 
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1.5 transition-all group",
                  isActive ? "text-primary" : "text-white/20 hover:text-white"
                )}
              >
                <div className={cn(
                  "w-10 h-10 bento-card flex items-center justify-center transition-all",
                  isActive ? "bg-primary/10 border-primary" : "border-transparent group-hover:bg-white/5"
                )}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[7px] font-black uppercase tracking-[0.2em] italic">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {!data.isPro && (
          <Link 
            href="/subscription" 
            className="mt-auto flex flex-col items-center gap-1.5 text-secondary hover:text-white transition-all group"
          >
            <div className="w-10 h-10 bento-card bg-secondary flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all glow-secondary border-none">
               <Crown className="w-5 h-5" />
            </div>
            <span className="text-[7px] font-black uppercase tracking-[0.2em] italic">GET PRO</span>
          </Link>
        )}
      </nav>

      {/* MOBILE BOTTOM DOCK */}
      <nav className="fixed bottom-6 left-6 right-6 h-16 bg-black/95 backdrop-blur-xl border border-white/10 z-[100] flex lg:hidden items-center justify-around px-2">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 transition-all p-2.5",
                isActive ? "text-primary scale-110" : "text-white/30"
              )}
            >
              <Icon className="w-5 h-5" />
            </Link>
          );
        })}
        <Link href="/profile" className={cn(
          "flex flex-col items-center justify-center p-2.5 transition-all",
          pathname === '/profile' ? "text-secondary" : "text-white/30"
        )}>
          <User className="w-5 h-5" />
        </Link>
      </nav>
    </>
  );
}
