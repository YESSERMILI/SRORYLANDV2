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
  { id: 'events', icon: Target, label: 'CIRCUIT', href: '/events' },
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
      <nav className="fixed top-0 left-0 h-full w-32 bg-black border-r-2 border-white/10 hidden lg:flex flex-col items-center py-12 z-[100]">
        <Link href="/home" className="w-16 h-16 bento-card bg-primary flex items-center justify-center mb-20 hover:scale-110 transition-transform duration-500 glow-primary border-none">
          <Zap className="w-8 h-8 text-black fill-black" />
        </Link>
        
        <div className="flex flex-col gap-12">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link 
                key={item.id} 
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-3 transition-all group",
                  isActive ? "text-primary" : "text-white/30 hover:text-white"
                )}
              >
                <div className={cn(
                  "w-14 h-14 bento-card flex items-center justify-center transition-all duration-500 border-2",
                  isActive ? "bg-primary/20 border-primary" : "border-transparent group-hover:bg-white/5"
                )}>
                  <Icon className="w-7 h-7" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-[0.4em] italic leading-none">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {!data.isPro && (
          <Link 
            href="/subscription" 
            className="mt-auto flex flex-col items-center gap-3 text-secondary hover:text-white transition-all group"
          >
            <div className="w-14 h-14 bento-card bg-secondary flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 glow-secondary border-none">
               <Crown className="w-7 h-7" />
            </div>
            <span className="text-[9px] font-black uppercase tracking-[0.4em] italic leading-none">GET PRO</span>
          </Link>
        )}
      </nav>

      {/* MOBILE BOTTOM DOCK */}
      <nav className="fixed bottom-10 left-10 right-10 h-24 bg-black/95 backdrop-blur-3xl border-2 border-white/15 z-[100] flex lg:hidden items-center justify-around px-6 shadow-4xl">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-2 transition-all p-4",
                isActive ? "text-primary scale-125" : "text-white/30"
              )}
            >
              <Icon className="w-8 h-8" />
            </Link>
          );
        })}
        <Link href="/profile" className={cn(
          "flex flex-col items-center justify-center p-4 transition-all",
          pathname === '/profile' ? "text-secondary scale-125" : "text-white/30"
        )}>
          <User className="w-8 h-8" />
        </Link>
      </nav>
    </>
  );
}