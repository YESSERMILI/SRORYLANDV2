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
  { id: 'home', icon: Home, label: 'COMMAND', href: '/home' },
  { id: 'play', icon: PlayCircle, label: 'ARENA', href: '/play' },
  { id: 'events', icon: Target, label: 'CIRCUIT', href: '/events' },
  { id: 'leaderboards', icon: Trophy, label: 'RANKING', href: '/leaderboards' },
  { id: 'rewards', icon: Gift, label: 'VAULT', href: '/rewards' },
  { id: 'profile', icon: User, label: 'PROFILE', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <>
      {/* DESKTOP DOCK */}
      <nav className="fixed top-0 left-0 h-full w-24 bg-zinc-950/80 backdrop-blur-xl border-r border-white/10 hidden md:flex flex-col items-center py-10 z-[100]">
        <Link href="/home" className="mb-16 group">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/40 flex items-center justify-center group-hover:bg-primary transition-all duration-300">
            <Zap className="w-7 h-7 text-primary group-hover:text-black" />
          </div>
        </Link>
        
        <div className="flex flex-col gap-10 flex-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link 
                key={item.id} 
                href={item.href}
                className={cn(
                  "relative p-4 rounded-2xl transition-all group",
                  isActive ? "bg-primary/10 text-primary border border-primary/20" : "text-zinc-600 hover:text-white"
                )}
              >
                <Icon className="w-7 h-7" />
                {isActive && (
                  <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-primary rounded-r-full shadow-[0_0_15px_rgba(230,255,0,0.8)]" />
                )}
                {/* TOOLTIP */}
                <div className="absolute left-full ml-6 px-4 py-2 bg-zinc-900 border border-white/10 rounded text-[10px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase tracking-widest z-50">
                  {item.label}
                </div>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* MOBILE BAR */}
      <nav className="fixed bottom-0 left-0 right-0 h-22 bg-zinc-950/90 backdrop-blur-2xl border-t border-white/10 z-[100] flex md:hidden items-center justify-around px-6 pb-2">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-2 transition-all p-2",
                isActive ? "text-primary scale-110" : "text-zinc-600"
              )}
            >
              <Icon className="w-6 h-6" />
              <span className="text-[8px] font-mono tracking-tighter uppercase">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}