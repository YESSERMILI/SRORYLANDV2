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
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'HUB', href: '/home' },
  { id: 'play', icon: PlayCircle, label: 'ARENA', href: '/play' },
  { id: 'events', icon: Target, label: 'CIRCUIT', href: '/events' },
  { id: 'leaderboards', icon: Trophy, label: 'RANKS', href: '/leaderboards' },
  { id: 'rewards', icon: Gift, label: 'VAULT', href: '/rewards' },
  { id: 'profile', icon: User, label: 'ID', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:bottom-auto lg:top-0 lg:left-0 lg:h-full z-[100] pointer-events-none flex items-center justify-center lg:justify-start p-4 lg:p-6">
      <nav className={cn(
        "pointer-events-auto glass-panel p-2 flex items-center justify-between gap-2",
        "w-full max-w-lg rounded-2xl h-16 shadow-[0_0_40px_rgba(0,0,0,0.5)]",
        "lg:flex-col lg:w-20 lg:h-fit lg:max-w-none lg:rounded-[2rem] lg:py-10 lg:px-2 lg:my-auto"
      )}>
        {/* Logo/Indicator (Desktop Only) */}
        <div className="hidden lg:flex items-center justify-center mb-6">
          <Activity className="w-6 h-6 text-primary animate-pulse" />
        </div>

        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center transition-all duration-300 relative group flex-1 lg:flex-none lg:w-full lg:aspect-square",
                isActive ? "text-primary" : "text-white/20 hover:text-white"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-xl transition-all duration-300 flex items-center justify-center relative",
                isActive && "bg-primary/10 border border-primary/20 shadow-[0_0_20px_rgba(16,185,129,0.15)]"
              )}>
                <Icon className={cn("w-5 h-5", isActive ? "stroke-[2.5px]" : "stroke-[1.5px]")} />
                
                {/* Active Indicator Glow */}
                {isActive && (
                  <div className="absolute -bottom-1 lg:bottom-auto lg:-right-1 w-1 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(16,185,129,1)]" />
                )}
              </div>

              {/* Tooltip (Desktop) */}
              <span className={cn(
                "absolute left-24 hidden lg:block px-3 py-1.5 rounded-lg glass-panel text-[9px] font-black uppercase tracking-[0.2em] text-primary opacity-0 -translate-x-4 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap z-50 border-primary/20"
              )}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
