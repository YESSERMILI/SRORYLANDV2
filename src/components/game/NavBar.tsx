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
  { id: 'leaderboards', icon: Trophy, label: 'Rankings', href: '/leaderboards' },
  { id: 'rewards', icon: Gift, label: 'Store', href: '/rewards' },
  { id: 'profile', icon: User, label: 'Profile', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar Rail */}
      <nav className="fixed left-6 top-1/2 -translate-y-1/2 w-20 hidden lg:flex flex-col items-center py-8 gap-6 bg-card/40 backdrop-blur-xl border border-white/5 rounded-full z-[100] shadow-2xl">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mb-4">
          <Zap className="w-6 h-6 text-black" />
        </div>
        
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "p-3 rounded-full transition-all relative group",
                isActive 
                  ? "bg-primary text-black" 
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="absolute left-16 px-3 py-1 bg-black text-white text-[10px] font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Mobile Bottom Bar */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm h-16 bg-card/60 backdrop-blur-2xl border border-white/5 rounded-full z-[100] flex lg:hidden items-center justify-around px-4 shadow-2xl">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center transition-all",
                isActive ? "text-primary scale-110" : "text-slate-500"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "stroke-[2.5px]" : "stroke-[1.5px]")} />
            </Link>
          );
        })}
      </nav>
    </>
  );
}