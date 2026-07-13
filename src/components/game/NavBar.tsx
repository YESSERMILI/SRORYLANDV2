"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  BookOpen, 
  Sword, 
  Target, 
  Trophy, 
  Gift, 
  User,
  Zap,
  LayoutDashboard,
  Navigation,
  Globe,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * @fileOverview The core navigation system for StoryLand.
 * 
 * Surprise sections:
 * - LIBRARY: The archive of stories.
 * - ARENA: Gamified quiz battles.
 * - CIRCUIT: Global events and tournaments.
 * - RANKING: Hall of fame for top readers.
 * - PASSPORT: Season progression and rewards.
 * - VAULT: Item extraction and inventory.
 */

const NAV_ITEMS = [
  { id: 'library', icon: BookOpen, label: 'LIBRARY', href: '/home', accent: 'text-primary' },
  { id: 'arena', icon: Sword, label: 'ARENA', href: '/play', accent: 'text-secondary' },
  { id: 'circuit', icon: Target, label: 'CIRCUIT', href: '/events', accent: 'text-white' },
  { id: 'ranking', icon: Trophy, label: 'HALL', href: '/leaderboards', accent: 'text-white' },
  { id: 'passport', icon: Sparkles, label: 'PASSPORT', href: '/pass', accent: 'text-yellow-400' },
  { id: 'vault', icon: Gift, label: 'VAULT', href: '/rewards', accent: 'text-white' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <>
      {/* DESKTOP TACTICAL DOCK */}
      <nav className="fixed top-0 left-0 h-full w-24 bg-zinc-950/40 backdrop-blur-2xl border-r border-white/5 hidden md:flex flex-col items-center py-10 z-[100] transition-all hover:bg-zinc-950/80">
        <Link href="/home" className="mb-16 group relative">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition-all duration-500 shadow-[0_0_20px_rgba(var(--primary),0.2)]">
            <Navigation className="w-7 h-7 text-primary group-hover:text-black group-hover:rotate-45 transition-all" />
          </div>
          <div className="absolute -inset-2 bg-primary/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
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
                  "relative p-4 rounded-2xl transition-all group flex items-center justify-center",
                  isActive 
                    ? "bg-white/5 text-white border border-white/10 shadow-lg" 
                    : "text-zinc-600 hover:text-white"
                )}
              >
                <Icon className={cn("w-7 h-7 transition-transform group-hover:scale-110", isActive && item.accent)} />
                
                {/* ACTIVE NODE PULSE */}
                {isActive && (
                  <div className="absolute -left-1 w-1.5 h-6 bg-primary rounded-r-full shadow-[0_0_15px_rgba(230,255,0,0.8)] animate-pulse" />
                )}

                {/* TACTICAL TOOLTIP */}
                <div className="absolute left-full ml-6 px-4 py-2 bg-zinc-900 border border-white/10 rounded-lg text-[10px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none translate-x-[-10px] group-hover:translate-x-0 uppercase tracking-widest z-50 shadow-2xl">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary animate-ping" />
                    {item.label}_NODE
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <Link href="/profile" className="mt-auto group p-4 rounded-2xl hover:bg-white/5 transition-all">
          <div className={cn(
            "w-10 h-10 rounded-xl border flex items-center justify-center transition-all",
            pathname === '/profile' ? "border-primary text-primary" : "border-white/5 text-zinc-600 group-hover:text-white"
          )}>
            <User className="w-6 h-6" />
          </div>
        </Link>
      </nav>

      {/* MOBILE NEURAL BAR */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-zinc-950/80 backdrop-blur-3xl border-t border-white/5 z-[100] flex md:hidden items-center justify-around px-4 pb-4 pt-2 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        {NAV_ITEMS.filter(i => i.id !== 'ranking').map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1.5 transition-all px-3 py-2 rounded-xl",
                isActive ? "text-white scale-110" : "text-zinc-600"
              )}
            >
              <div className="relative">
                <Icon className={cn("w-6 h-6", isActive && item.accent)} />
                {isActive && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full blur-[2px] animate-pulse" />
                )}
              </div>
              <span className="text-[7px] font-mono tracking-widest uppercase font-black opacity-60">
                {item.label.split(' ')[0]}
              </span>
            </Link>
          );
        })}
        
        <Link 
          href="/profile"
          className={cn(
            "flex flex-col items-center gap-1.5 transition-all px-3 py-2",
            pathname === '/profile' ? "text-primary" : "text-zinc-600"
          )}
        >
          <User className="w-6 h-6" />
          <span className="text-[7px] font-mono tracking-widest uppercase font-black opacity-60">ID</span>
        </Link>
      </nav>
    </>
  );
}
