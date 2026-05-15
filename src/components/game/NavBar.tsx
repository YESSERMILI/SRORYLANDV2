"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  PlayCircle, 
  Trophy, 
  Gift, 
  User, 
  Target,
  Zap,
  LayoutGrid
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'Hub', href: '/home' },
  { id: 'play', icon: PlayCircle, label: 'Play', href: '/play' },
  { id: 'events', icon: Target, label: 'Events', href: '/events' },
  { id: 'leaderboards', icon: Trophy, label: 'Ranks', href: '/leaderboards' },
  { id: 'rewards', icon: Gift, label: 'Vault', href: '/rewards' },
  { id: 'profile', icon: User, label: 'Profile', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:bottom-auto lg:top-0 lg:left-0 lg:h-full z-[100] p-4 lg:p-8 pointer-events-none flex items-center justify-center lg:justify-start">
      <nav className={cn(
        "pointer-events-auto flex items-center justify-between gap-1 p-2 shadow-2xl transition-all duration-500 backdrop-blur-3xl",
        "bg-white/[0.04] border border-white/10",
        "w-full max-w-[95vw] rounded-[2rem] h-16 px-4 mb-2",
        "lg:flex-col lg:w-20 lg:h-[80vh] lg:max-w-none lg:rounded-[3rem] lg:py-10 lg:px-2 lg:mb-0 lg:ml-4"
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
                "w-10 h-10 lg:w-14 lg:h-14 rounded-2xl lg:rounded-[1.5rem] transition-all duration-300 flex items-center justify-center relative",
                isActive && "bg-primary/10 border border-primary/20 shadow-[0_0_20px_rgba(37,99,235,0.2)]"
              )}>
                <Icon className={cn("w-5 h-5", isActive ? "stroke-[2.5px]" : "stroke-[1.5px]")} />
                
                {isActive && (
                  <div className="absolute -bottom-1 lg:bottom-auto lg:-right-1 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_rgba(37,99,235,1)]" />
                )}
              </div>

              {/* Desktop Tooltip */}
              <span className={cn(
                "absolute left-24 hidden lg:block px-4 py-2 rounded-xl bg-card border border-white/10 text-[10px] font-black uppercase tracking-widest text-primary opacity-0 -translate-x-4 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap z-50 shadow-xl"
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