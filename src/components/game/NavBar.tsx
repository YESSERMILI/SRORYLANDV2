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
  { id: 'profile', icon: User, label: 'ME', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();
  const { data } = useGameData();

  return (
    <>
      {/* SIDE RAIL */}
      <nav className="fixed top-0 left-0 h-full w-28 bg-black border-r border-white/10 hidden lg:flex flex-col items-center py-10 z-[100]">
        <Link href="/home" className="w-14 h-14 bento-card bg-primary flex items-center justify-center mb-16 hover:scale-110 transition-transform duration-500 glow-primary border-none">
          <Zap className="w-7 h-7 text-black" />
        </Link>
        
        <div className="flex flex-col gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link 
                key={item.id} 
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-2 transition-all group",
                  isActive ? "text-primary" : "text-white/20 hover:text-white"
                )}
              >
                <div className={cn(
                  "w-12 h-12 bento-card flex items-center justify-center transition-all duration-500",
                  isActive ? "bg-primary/20 border-primary border-2" : "border-transparent group-hover:bg-white/5"
                )}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[8px] font-black uppercase tracking-[0.3em] italic">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {!data.isPro && (
          <Link 
            href="/subscription" 
            className="mt-auto flex flex-col items-center gap-2 text-secondary hover:text-white transition-all group"
          >
            <div className="w-12 h-12 bento-card bg-secondary flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 glow-secondary border-none">
               <Crown className="w-6 h-6" />
            </div>
            <span className="text-[8px] font-black uppercase tracking-[0.3em] italic">GET PRO</span>
          </Link>
        )}
      </nav>

      {/* MOBILE BOTTOM DOCK */}
      <nav className="fixed bottom-8 left-8 right-8 h-20 bg-black/95 backdrop-blur-2xl border border-white/15 z-[100] flex lg:hidden items-center justify-around px-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1.5 transition-all p-3",
                isActive ? "text-primary scale-125" : "text-white/30"
              )}
            >
              <Icon className="w-6 h-6" />
            </Link>
          );
        })}
        <Link href="/profile" className={cn(
          "flex flex-col items-center justify-center p-3 transition-all",
          pathname === '/profile' ? "text-secondary scale-125" : "text-white/30"
        )}>
          <User className="w-6 h-6" />
        </Link>
      </nav>
    </>
  );
}