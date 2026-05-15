"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home as HomeIcon, 
  PlayCircle, 
  Trophy, 
  Gift, 
  User, 
  Target, 
  Users, 
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: HomeIcon, label: 'Home', href: '/home' },
  { id: 'play', icon: PlayCircle, label: 'Play', href: '/play' },
  { id: 'events', icon: Target, label: 'Tournaments', href: '/events' },
  { id: 'leaderboards', icon: Trophy, label: 'Rankings', href: '/leaderboards' },
  { id: 'pass', icon: Zap, label: 'Pass', href: '/pass' },
  { id: 'rewards', icon: Gift, label: 'Rewards', href: '/rewards' },
  { id: 'profile', icon: User, label: 'Profile', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:left-0 lg:top-0 lg:right-auto lg:h-full z-50 p-3 pointer-events-none lg:flex lg:items-center">
      <nav className="glass-panel rounded-2xl flex lg:flex-col items-center justify-between p-1.5 lg:p-2 pointer-events-auto w-full max-w-lg mx-auto lg:w-20 lg:h-auto border-white/10 shadow-2xl overflow-x-auto no-scrollbar bg-black/80 backdrop-blur-2xl">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex-1 lg:flex-none flex flex-col items-center justify-center p-2.5 transition-all duration-300 relative group shrink-0",
                isActive ? "text-primary" : "text-white/40 hover:text-white"
              )}
            >
              <div className={cn(
                "p-2.5 rounded-xl transition-all duration-300",
                isActive ? "bg-primary/10 border border-primary/20 shadow-[0_0_20px_rgba(0,242,255,0.15)]" : "group-hover:bg-white/[0.05]"
              )}>
                <Icon className={cn("w-5 h-5 transition-all", isActive ? "scale-110" : "stroke-[1.5px]")} />
              </div>
              <span className={cn(
                "text-[9px] font-bold mt-1.5 transition-all uppercase tracking-wider",
                isActive ? "opacity-100" : "opacity-0"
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
