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
  Activity,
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
      {/* Modern Side Dock */}
      <nav className="fixed top-0 left-0 h-full w-20 lg:w-24 bg-zinc-950/80 backdrop-blur-md border-r border-white/10 hidden md:flex flex-col items-center py-8 z-[100]">
        <Link href="/home" className="mb-12 group">
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/40 flex items-center justify-center group-hover:bg-primary transition-all duration-300">
            <Zap className="w-6 h-6 text-primary group-hover:text-black" />
          </div>
        </Link>
        
        <div className="flex flex-col gap-8 flex-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link 
                key={item.id} 
                href={item.href}
                className={cn(
                  "relative p-3 rounded-xl transition-all group",
                  isActive ? "bg-primary/10 text-primary border border-primary/20" : "text-zinc-500 hover:text-white"
                )}
              >
                <Icon className="w-6 h-6" />
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-primary rounded-r-full" />
                )}
                {/* Tooltip */}
                <div className="absolute left-full ml-4 px-3 py-1 bg-zinc-900 border border-white/10 rounded text-[10px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase tracking-widest z-50">
                  {item.label}
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-auto">
          <div className="w-10 h-10 rounded-full border border-white/10 p-0.5">
            <div className="w-full h-full rounded-full bg-zinc-800" />
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Bar */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-zinc-950/90 backdrop-blur-xl border-t border-white/10 z-[100] flex md:hidden items-center justify-around px-4">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 transition-all",
                isActive ? "text-primary scale-110" : "text-zinc-500"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[8px] font-mono tracking-tighter">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}