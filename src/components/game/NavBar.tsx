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
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: HomeIcon, label: 'Home', href: '/home' },
  { id: 'play', icon: PlayCircle, label: 'Play', href: '/play' },
  { id: 'events', icon: Target, label: 'Events', href: '/events' },
  { id: 'leaderboards', icon: Trophy, label: 'Ranks', href: '/leaderboards' },
  { id: 'pass', icon: Zap, label: 'Pass', href: '/pass' },
  { id: 'rewards', icon: Gift, label: 'Vault', href: '/rewards' },
  { id: 'profile', icon: User, label: 'Profile', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:bottom-auto lg:top-0 lg:left-0 lg:h-full z-[100] p-4 lg:p-6 pointer-events-none flex items-center justify-center lg:justify-start">
      <nav className={cn(
        "pointer-events-auto flex items-center justify-between gap-1 p-2 shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-500",
        "bg-black/60 backdrop-blur-2xl border border-white/10",
        // Mobile: Floating Bottom Pill
        "w-full max-w-md rounded-full h-16 sm:h-20 px-4 mb-2 sm:mb-4",
        // Desktop: Vertical Floating Sidebar
        "lg:flex-col lg:w-20 lg:h-[85vh] lg:max-w-none lg:rounded-[3rem] lg:py-8 lg:px-2 lg:mb-0 lg:ml-2"
      )}>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center transition-all duration-300 relative group flex-1 lg:flex-none lg:w-full lg:aspect-square",
                isActive ? "text-primary" : "text-white/30 hover:text-white"
              )}
            >
              <div className={cn(
                "w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-500 flex flex-col items-center justify-center relative",
                isActive && "bg-primary/10 border border-primary/20 shadow-[0_0_20px_rgba(16,185,129,0.15)]"
              )}>
                <Icon className={cn("w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110", isActive ? "stroke-[2.5px]" : "stroke-[1.5px]")} />
                
                {/* Emerald Active Glow Indicator */}
                {isActive && (
                  <div className="absolute -bottom-1 lg:bottom-auto lg:-right-1 w-1 h-1 bg-primary rounded-full shadow-[0_0_10px_#10b981]" />
                )}
              </div>

              {/* Tooltip-style Label for Desktop */}
              <span className={cn(
                "absolute left-24 hidden lg:block px-3 py-1.5 rounded-lg bg-black border border-white/10 text-[10px] font-black uppercase tracking-widest text-primary opacity-0 -translate-x-4 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap z-50 shadow-2xl"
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
