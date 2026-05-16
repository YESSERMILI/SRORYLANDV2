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
      {/* Desktop Side Rail */}
      <nav className="fixed top-0 left-0 h-full w-28 bg-black border-r border-white/5 hidden lg:flex flex-col items-center py-12 z-[100]">
        <Link href="/home" className="w-16 h-16 rounded-[1.5rem] bg-primary flex items-center justify-center mb-20 hover:scale-110 transition-transform shadow-[0_0_30px_rgba(168,85,247,0.4)]">
          <Zap className="w-8 h-8 text-white" />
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
                  "flex flex-col items-center gap-2 transition-all group",
                  isActive ? "text-primary" : "text-white/20 hover:text-white"
                )}
              >
                <div className={cn(
                  "w-14 h-14 rounded-[1.2rem] flex items-center justify-center transition-all",
                  isActive ? "bg-primary/10 border-2 border-primary" : "border-2 border-transparent group-hover:bg-white/5"
                )}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[8px] font-black uppercase tracking-widest">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {!data.isPro && (
          <Link 
            href="/subscription" 
            className="mt-auto flex flex-col items-center gap-2 text-secondary hover:text-white transition-all group"
          >
            <div className="w-14 h-14 rounded-[1.2rem] bg-secondary flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
               <Crown className="w-6 h-6" />
            </div>
            <span className="text-[8px] font-black uppercase tracking-widest">GET PRO</span>
          </Link>
        )}
      </nav>

      {/* Mobile Bottom Dock */}
      <nav className="fixed bottom-8 left-8 right-8 h-24 bg-black/95 backdrop-blur-3xl rounded-[3rem] border-2 border-white/10 z-[100] flex lg:hidden items-center justify-around px-6 shadow-[0_30px_60px_rgba(0,0,0,0.8)]">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1.5 transition-all p-4 rounded-3xl",
                isActive ? "bg-primary text-white scale-110 shadow-lg" : "text-white/30"
              )}
            >
              <Icon className="w-7 h-7" />
            </Link>
          );
        })}
        <Link href="/profile" className={cn(
          "flex flex-col items-center justify-center p-4 rounded-3xl transition-all",
          pathname === '/profile' ? "bg-secondary text-black" : "text-white/30"
        )}>
          <User className="w-7 h-7" />
        </Link>
      </nav>
    </>
  );
}