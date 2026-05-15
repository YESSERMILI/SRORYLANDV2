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
      {/* Desktop Sidebar Rail - Modern Pill Design */}
      <nav className="fixed left-8 top-1/2 -translate-y-1/2 w-20 hidden lg:flex flex-col items-center py-10 gap-8 bg-slate-400/20 backdrop-blur-3xl border border-white/40 rounded-[3rem] z-[100] shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary/20 transition-transform hover:scale-110">
          <Zap className="w-6 h-6 text-black fill-black" />
        </div>
        
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "p-4 rounded-[1.5rem] transition-all relative group",
                isActive 
                  ? "bg-primary text-black shadow-md" 
                  : "text-slate-500 hover:text-black hover:bg-slate-200/50"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "stroke-[2.5px]" : "stroke-[2px]")} />
              <span className="absolute left-20 px-4 py-2 bg-black text-white text-[11px] font-bold rounded-xl opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 whitespace-nowrap pointer-events-none shadow-xl">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Mobile Bottom Bar - Modern Floating Pill */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-sm h-18 bg-white/80 backdrop-blur-2xl border border-slate-200 rounded-full z-[100] flex lg:hidden items-center justify-around px-6 shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-12 h-12 rounded-2xl transition-all",
                isActive ? "bg-primary text-black scale-110 shadow-lg shadow-primary/20" : "text-slate-400"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "stroke-[2.5px]" : "stroke-[2px]")} />
            </Link>
          );
        })}
      </nav>
    </>
  );
}