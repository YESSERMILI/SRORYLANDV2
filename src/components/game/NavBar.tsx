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
    <div className="fixed bottom-0 left-0 right-0 lg:bottom-auto lg:top-0 lg:left-0 lg:h-full z-[100] p-4 pointer-events-none flex items-center justify-center lg:justify-start">
      <nav className={cn(
        "pointer-events-auto flex items-center justify-between gap-1 p-2 shadow-2xl transition-all duration-500",
        "bg-black/80 backdrop-blur-2xl border border-white/10",
        // Mobile: Horizontal Pill
        "w-full max-w-md rounded-[2.5rem] h-20",
        // Desktop: Vertical Sidebar
        "lg:flex-col lg:w-24 lg:h-[90vh] lg:max-w-none lg:rounded-[3rem] lg:py-8 lg:px-2 lg:ml-4"
      )}>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center transition-all duration-300 relative group",
                "flex-1 lg:flex-none lg:w-full lg:aspect-square",
                isActive ? "text-primary scale-110" : "text-white/40 hover:text-white"
              )}
            >
              <div className={cn(
                "p-3 rounded-2xl transition-all duration-500 flex flex-col items-center justify-center",
                isActive && "bg-primary/10 border border-primary/20 shadow-[0_0_25px_rgba(16,185,129,0.2)]"
              )}>
                <Icon className={cn("w-5 h-5", isActive ? "stroke-[3px]" : "stroke-[2px]")} />
                
                {/* Active Label - Visible on Sidebar when active or hovered */}
                <span className={cn(
                  "text-[7px] font-black uppercase tracking-[0.2em] mt-1.5 transition-all duration-300",
                  isActive ? "opacity-100" : "opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100"
                )}>
                  {item.label}
                </span>
              </div>

              {/* Active Indicator Dot */}
              {isActive && (
                <div className="absolute -right-1 lg:right-auto lg:-bottom-1 w-1 h-1 bg-primary rounded-full hidden lg:block" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
