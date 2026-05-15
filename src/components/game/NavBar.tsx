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
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'Home', href: '/home' },
  { id: 'play', icon: PlayCircle, label: 'Play', href: '/play' },
  { id: 'events', icon: Target, label: 'Events', href: '/events' },
  { id: 'leaderboards', icon: Trophy, label: 'Ranking', href: '/leaderboards' },
  { id: 'rewards', icon: Gift, label: 'Store', href: '/rewards' },
  { id: 'profile', icon: User, label: 'Profile', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Navigation - High-End Floating Rail */}
      <nav className="fixed left-6 top-1/2 -translate-y-1/2 w-16 hidden lg:flex flex-col items-center py-8 gap-4 bg-card/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] z-[100] shadow-2xl">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
          <Zap className="w-5 h-5 text-background" />
        </div>
        
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "p-3 rounded-xl transition-all relative group",
                isActive 
                  ? "bg-primary text-background shadow-lg shadow-primary/30" 
                  : "text-white/40 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="absolute left-20 px-3 py-1.5 bg-slate-900 border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Mobile Navigation - Sleek Bottom Pill */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md h-14 bg-card/90 backdrop-blur-3xl border border-white/10 rounded-2xl z-[100] flex lg:hidden items-center justify-around px-2 shadow-2xl">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-10 h-10 rounded-xl transition-all",
                isActive ? "bg-primary text-background shadow-lg shadow-primary/20" : "text-white/30"
              )}
            >
              <Icon className="w-5 h-5" />
            </Link>
          );
        })}
      </nav>
    </>
  );
}