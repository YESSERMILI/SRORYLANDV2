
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
    <div className="fixed bottom-0 left-0 right-0 lg:bottom-auto lg:top-0 lg:left-0 lg:h-full z-[100] p-3 lg:p-6 pointer-events-none flex items-center justify-center lg:justify-start">
      <nav className={cn(
        "pointer-events-auto flex items-center justify-between gap-1.5 p-1.5 shadow-2xl transition-all duration-500 backdrop-blur-xl",
        "bg-black border border-white/10",
        "w-full max-w-[98vw] rounded-xl h-16",
        "lg:flex-col lg:w-16 lg:h-[85vh] lg:max-w-none lg:rounded-2xl lg:py-8 lg:px-1.5 lg:ml-1"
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
                "w-10 h-10 lg:w-12 lg:h-12 rounded-lg transition-all duration-300 flex items-center justify-center relative",
                isActive && "bg-primary/10 border border-primary/40 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
              )}>
                <Icon className={cn("w-5 h-5", isActive ? "stroke-[2.5px]" : "stroke-[1.5px]")} />
                
                {isActive && (
                  <div className="absolute bottom-1 lg:bottom-auto lg:-right-1 w-0.5 h-3 bg-primary rounded-full shadow-[0_0_10px_rgba(16,185,129,1)]" />
                )}
              </div>

              {/* Desktop Tooltip */}
              <span className={cn(
                "absolute left-20 hidden lg:block px-3 py-1.5 rounded-md bg-black border border-primary/40 text-[9px] font-black uppercase tracking-[0.2em] text-primary opacity-0 -translate-x-2 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap z-50 shadow-xl"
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
