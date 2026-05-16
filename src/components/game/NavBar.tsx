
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
  Crown
} from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'DASHBOARD', href: '/home' },
  { id: 'play', icon: PlayCircle, label: 'ARENA', href: '/play' },
  { id: 'events', icon: Target, label: 'CIRCUITS', href: '/events' },
  { id: 'leaderboards', icon: Trophy, label: 'RANKINGS', href: '/leaderboards' },
  { id: 'rewards', icon: Gift, label: 'VAULT', href: '/rewards' },
  { id: 'profile', icon: User, label: 'PROFILE', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();
  const { data } = useGameData();

  return (
    <>
      {/* Desktop Side Rail */}
      <nav className="fixed top-0 left-0 h-full w-24 bg-slate-950 border-r border-white/5 hidden lg:flex flex-col items-center py-10 z-[100]">
        <Link href="/home" className="w-12 h-12 modular-border border-primary flex items-center justify-center mb-12 hover:scale-105 transition-transform">
          <Zap className="w-6 h-6 text-primary" />
        </Link>
        
        <div className="flex flex-col gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link 
                key={item.id} 
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1.5 transition-all group",
                  isActive ? "text-primary" : "text-white/20 hover:text-white"
                )}
              >
                <div className={cn(
                  "w-10 h-10 modular-border flex items-center justify-center transition-all",
                  isActive ? "border-primary bg-primary/5 shadow-[0_0_15px_rgba(var(--primary),0.2)]" : "border-white/5 group-hover:border-white/20"
                )}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[7px] font-black uppercase tracking-widest">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {!data.isPro && (
          <Link 
            href="/subscription" 
            className="mt-auto flex flex-col items-center gap-1.5 text-secondary hover:text-white transition-all group"
          >
            <div className="w-10 h-10 modular-border border-secondary bg-secondary/5 flex items-center justify-center group-hover:bg-secondary group-hover:text-black transition-all">
               <Crown className="w-4 h-4" />
            </div>
            <span className="text-[7px] font-black uppercase tracking-widest">PRO</span>
          </Link>
        )}
      </nav>

      {/* Mobile Floating Dock */}
      <nav className="fixed bottom-4 left-4 right-4 h-16 bg-slate-950/90 backdrop-blur-xl modular-border border-white/10 z-[100] flex lg:hidden items-center justify-around px-2 shadow-2xl">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 transition-all",
                isActive ? "text-primary scale-110" : "text-white/20"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[6px] font-black uppercase tracking-tighter">{item.label}</span>
            </Link>
          );
        })}
        {!data.isPro && (
          <Link 
            href="/subscription" 
            className="flex flex-col items-center justify-center gap-1 text-secondary"
          >
            <Crown className="w-5 h-5" />
            <span className="text-[6px] font-black uppercase tracking-tighter">PRO</span>
          </Link>
        )}
      </nav>
    </>
  );
}
