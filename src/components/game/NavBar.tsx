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
  Zap,
  LayoutGrid
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'Dashboard', href: '/home' },
  { id: 'play', icon: PlayCircle, label: 'Arena', href: '/play' },
  { id: 'events', icon: Target, label: 'Circuit', href: '/events' },
  { id: 'leaderboards', icon: Trophy, label: 'Rank', href: '/leaderboards' },
  { id: 'rewards', icon: Gift, label: 'Vault', href: '/rewards' },
  { id: 'profile', icon: User, label: 'Profile', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Navigation - System Rail */}
      <nav className="fixed top-0 left-0 h-full w-20 hidden lg:flex flex-col items-center py-8 bg-slate-950 border-r border-white/5 z-[100]">
        <Link href="/home" className="mb-12 group">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-[0_0_20px_rgba(99,102,241,0.3)]">
            <Zap className="w-6 h-6 text-white" />
          </div>
        </Link>
        
        <div className="flex flex-col gap-6 flex-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link 
                key={item.id} 
                href={item.href}
                className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center transition-all group relative",
                  isActive 
                    ? "bg-primary/10 text-primary border border-primary/20" 
                    : "text-white/20 hover:text-white/60 hover:bg-white/5"
                )}
                title={item.label}
              >
                <Icon className="w-5 h-5" />
                {isActive && (
                  <div className="absolute -left-4 w-1 h-6 bg-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="mt-auto">
          <div className="w-10 h-10 rounded-full border border-white/10 p-0.5">
             <div className="w-full h-full rounded-full bg-slate-800 animate-pulse" />
          </div>
        </div>
      </nav>

      {/* Mobile Navigation - Control Strip */}
      <nav className="fixed bottom-0 left-0 w-full h-20 bg-slate-950/90 backdrop-blur-xl border-t border-white/10 z-[100] flex lg:hidden items-center justify-around px-4">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 transition-all",
                isActive ? "text-primary" : "text-white/20"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[8px] font-black uppercase tracking-tighter">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
