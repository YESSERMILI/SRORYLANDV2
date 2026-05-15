"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  PlayCircle, 
  Trophy, 
  Gift, 
  User, 
  Target
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'CMD_HUB', href: '/home' },
  { id: 'play', icon: PlayCircle, label: 'ARENA', href: '/play' },
  { id: 'events', icon: Target, label: 'CIRCUIT', href: '/events' },
  { id: 'leaderboards', icon: Trophy, label: 'RANKS', href: '/leaderboards' },
  { id: 'rewards', icon: Gift, label: 'VAULT', href: '/rewards' },
  { id: 'profile', icon: User, label: 'USER_ID', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:bottom-auto lg:top-0 lg:left-0 lg:h-full z-[100] p-4 lg:p-6 pointer-events-none flex items-center justify-center lg:justify-start">
      <nav className={cn(
        "pointer-events-auto flex items-center justify-between gap-1 p-1.5 shadow-2xl transition-all duration-500 backdrop-blur-3xl",
        "bg-black/80 border border-white/5",
        "w-full max-w-[95vw] rounded-xl h-16",
        "lg:flex-col lg:w-20 lg:h-[90vh] lg:max-w-none lg:rounded-2xl lg:py-8 lg:px-1.5 lg:ml-2"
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
                isActive ? "text-primary" : "text-white/20 hover:text-white"
              )}
            >
              <div className={cn(
                "w-11 h-11 lg:w-14 lg:h-14 rounded-lg transition-all duration-300 flex items-center justify-center relative",
                isActive && "bg-primary/10 border border-primary/30 shadow-[0_0_20px_rgba(255,102,0,0.1)]"
              )}>
                <Icon className={cn("w-5 h-5", isActive ? "stroke-[2.5px]" : "stroke-[1.5px]")} />
                
                {isActive && (
                  <div className="absolute bottom-1 lg:bottom-auto lg:-right-0.5 w-1 h-3 bg-primary rounded-full shadow-[0_0_10px_rgba(255,102,0,1)]" />
                )}
              </div>

              {/* Desktop Tooltip */}
              <span className={cn(
                "absolute left-24 hidden lg:block px-3 py-1.5 rounded-sm bg-black border border-primary/40 text-[9px] font-black uppercase tracking-[0.2em] text-primary opacity-0 -translate-x-4 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap z-50 shadow-2xl"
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