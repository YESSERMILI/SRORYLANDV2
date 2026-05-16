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
  { id: 'home', icon: Home, label: 'DASHBOARD', href: '/home' },
  { id: 'play', icon: PlayCircle, label: 'ARENA', href: '/play' },
  { id: 'events', icon: Target, label: 'CIRCUITS', href: '/events' },
  { id: 'leaderboards', icon: Trophy, label: 'RANKINGS', href: '/leaderboards' },
  { id: 'rewards', icon: Gift, label: 'VAULT', href: '/rewards' },
  { id: 'profile', icon: User, label: 'PROFILE', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Header Navigation */}
      <nav className="fixed top-0 left-0 w-full h-16 bg-slate-950/95 border-b border-white/10 hidden lg:flex items-center justify-between px-8 z-[100] backdrop-blur-md">
        <div className="flex items-center gap-8">
          <Link href="/home" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary flex items-center justify-center transition-transform group-hover:scale-105">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-black italic text-lg tracking-tighter">QUIZ MIND</span>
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
                    "px-4 h-16 flex items-center gap-2 transition-all border-b-2",
                    isActive 
                      ? "text-primary border-primary bg-primary/5" 
                      : "text-white/40 border-transparent hover:text-white hover:bg-white/5"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-4">
           <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10" />
        </div>
      </nav>

      {/* Mobile Bottom Dock */}
      <nav className="fixed bottom-4 left-4 right-4 h-16 bg-slate-950/90 backdrop-blur-xl border border-white/10 z-[100] flex lg:hidden items-center justify-around px-2 rounded-2xl shadow-2xl">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 transition-all w-12",
                isActive ? "text-primary scale-110" : "text-white/20"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[7px] font-black uppercase tracking-tighter">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}