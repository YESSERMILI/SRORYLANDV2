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
    <div className="fixed bottom-0 left-0 right-0 lg:bottom-auto lg:top-0 lg:left-0 lg:h-full z-[100] p-4 lg:p-8 pointer-events-none flex items-center justify-center lg:justify-start">
      <nav className={cn(
        "pointer-events-auto flex items-center justify-between gap-1 p-3 shadow-2xl transition-all duration-500",
        "bg-white/[0.03] backdrop-blur-3xl border border-white/10",
        "w-full max-w-lg rounded-[2.5rem] h-20 px-6 mb-2",
        "lg:flex-col lg:w-24 lg:h-[90vh] lg:max-w-none lg:rounded-[4rem] lg:py-12 lg:px-3 lg:mb-0 lg:ml-2"
      )}>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center transition-all duration-500 relative group flex-1 lg:flex-none lg:w-full lg:aspect-square",
                isActive ? "text-primary" : "text-white/20 hover:text-white"
              )}
            >
              <div className={cn(
                "w-12 h-12 lg:w-16 lg:h-16 rounded-[1.5rem] lg:rounded-[2rem] transition-all duration-500 flex flex-col items-center justify-center relative",
                isActive && "bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20 shadow-[0_0_30px_rgba(168,85,247,0.2)]"
              )}>
                <Icon className={cn("w-6 h-6 transition-transform group-hover:scale-110", isActive ? "stroke-[2.5px]" : "stroke-[1.5px]")} />
                
                {isActive && (
                  <div className="absolute bottom-1 lg:bottom-auto lg:right-2 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_15px_rgba(168,85,247,1)]" />
                )}
              </div>

              {/* Tooltip for Desktop */}
              <span className={cn(
                "absolute left-28 hidden lg:block px-5 py-2.5 rounded-2xl bg-background border border-white/10 text-xs font-black uppercase tracking-widest text-primary opacity-0 -translate-x-6 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap z-50 shadow-2xl"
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