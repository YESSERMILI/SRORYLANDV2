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
  Crown,
  Zap
} from "lucide-react";
import { useGameData } from "@/hooks/use-game-data";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'HOME', href: '/home' },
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
      <nav className="fixed top-0 left-0 h-full w-24 bg-black border-r border-white/5 hidden lg:flex flex-col items-center py-10 z-[100]">
        <Link href="/home" className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-16 hover:scale-110 transition-transform">
          <Zap className="w-7 h-7 text-white" />
        </Link>
        
        <div className="flex flex-col gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link 
                key={item.id} 
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-2 transition-all group",
                  isActive ? "text-primary" : "text-white/20 hover:text-white"
                )}
              >
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                  isActive ? "bg-primary/10 border-2 border-primary" : "border-2 border-transparent group-hover:bg-white/5"
                )}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[8px] font-black uppercase tracking-widest">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {!data.isPro && (
          <Link 
            href="/subscription" 
            className="mt-auto flex flex-col items-center gap-2 text-secondary hover:text-white transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
               <Crown className="w-5 h-5" />
            </div>
            <span className="text-[8px] font-black uppercase tracking-widest">PRO</span>
          </Link>
        )}
      </nav>

      {/* Mobile Bottom Dock */}
      <nav className="fixed bottom-6 left-6 right-6 h-20 bg-black/90 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 z-[100] flex lg:hidden items-center justify-around px-4 shadow-2xl">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1.5 transition-all p-3 rounded-2xl",
                isActive ? "bg-primary text-white scale-110" : "text-white/30"
              )}
            >
              <Icon className="w-6 h-6" />
            </Link>
          );
        })}
        <Link href="/profile" className={cn(
          "flex flex-col items-center justify-center p-3 rounded-2xl transition-all",
          pathname === '/profile' ? "bg-secondary text-black" : "text-white/30"
        )}>
          <User className="w-6 h-6" />
        </Link>
      </nav>
    </>
  );
}