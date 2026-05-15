"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, Sword, Trophy, ShoppingBag, User, 
  Target, Globe, MessageSquare, Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: LayoutDashboard, label: 'HUB', href: '/home' },
  { id: 'play', icon: Sword, label: 'ARENA', href: '/play' },
  { id: 'events', icon: Target, label: 'RAIDS', href: '/events' },
  { id: 'leaderboards', icon: Globe, label: 'RANKS', href: '/leaderboards' },
  { id: 'pass', icon: Zap, label: 'PASS', href: '/pass' },
  { id: 'rewards', icon: ShoppingBag, label: 'VAULT', href: '/rewards' },
  { id: 'profile', icon: User, label: 'DOSSIER', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:left-0 lg:top-0 lg:right-auto lg:h-full z-50 p-2 pointer-events-none lg:flex lg:items-center">
      <nav className="glass-panel rounded-lg flex lg:flex-col items-center justify-between p-1 lg:p-2 pointer-events-auto w-full max-w-lg mx-auto lg:w-16 lg:h-auto border-white/5 shadow-2xl overflow-x-auto no-scrollbar">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex-1 lg:flex-none flex flex-col items-center justify-center p-2 transition-all duration-300 relative group shrink-0",
                isActive ? "text-primary" : "text-white/20 hover:text-white"
              )}
            >
              <div className={cn(
                "p-2 rounded transition-all duration-300",
                isActive ? "bg-primary/10 border border-primary/20 shadow-[0_0_15px_rgba(0,242,255,0.2)]" : "group-hover:bg-white/[0.04]"
              )}>
                <Icon className={cn("w-4 h-4 transition-all", isActive ? "scale-110" : "stroke-[1.5px]")} />
              </div>
              <span className={cn(
                "text-[6px] font-technical mt-1 transition-all italic",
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
