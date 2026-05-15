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
  { id: 'events', icon: Target, label: 'Tournaments', href: '/events' },
  { id: 'leaderboards', icon: Trophy, label: 'Rankings', href: '/leaderboards' },
  { id: 'rewards', icon: Gift, label: 'Shop', href: '/rewards' },
  { id: 'profile', icon: User, label: 'Profile', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Navigation - Top Floating Header */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-full max-w-5xl hidden lg:flex items-center justify-between px-8 py-4 bg-slate-900/60 backdrop-blur-2xl border border-white/5 rounded-full z-[100] shadow-2xl">
        <Link href="/home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center glow-indigo group-hover:scale-105 transition-transform">
            <Zap className="w-5 h-5 text-white fill-white/20" />
          </div>
          <span className="font-black text-lg tracking-tight uppercase italic text-white">Quiz<span className="text-primary">Mind</span></span>
        </Link>
        
        <div className="flex items-center gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link 
                key={item.id} 
                href={item.href}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2",
                  isActive 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "text-white/40 hover:text-white hover:bg-white/5"
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Navigation - Bottom Bar */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md h-16 bg-slate-900/90 backdrop-blur-3xl border border-white/10 rounded-2xl z-[100] flex lg:hidden items-center justify-around px-2 shadow-2xl">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all",
                isActive ? "text-primary scale-110" : "text-white/30"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[8px] font-bold mt-1 uppercase tracking-tighter">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}