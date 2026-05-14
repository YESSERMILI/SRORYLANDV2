"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, Sword, Trophy, ShoppingBag, User, 
  Settings, Terminal, Users
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: LayoutDashboard, label: 'HUB', href: '/home' },
  { id: 'play', icon: Sword, label: 'WAR', href: '/play' },
  { id: 'duels', icon: Users, label: 'DUEL', href: '/duels' },
  { id: 'leaderboards', icon: Trophy, label: 'RANKS', href: '/leaderboards' },
  { id: 'rewards', icon: ShoppingBag, label: 'VAULT', href: '/rewards' },
  { id: 'profile', icon: User, label: 'CORE', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:left-0 lg:top-0 lg:right-auto lg:h-full z-50 p-4 pointer-events-none lg:flex lg:items-center">
      <nav className="hud-panel rounded-2xl flex lg:flex-col items-center justify-between p-2 lg:p-4 shadow-4xl pointer-events-auto w-full max-w-lg mx-auto lg:w-20 lg:h-auto lg:max-h-[800px] border-white/5 cyber-grid-bg">
        <div className="hidden lg:flex flex-col items-center mb-8 pt-2">
           <div className="w-10 h-10 rounded-xl border border-primary/20 flex items-center justify-center bg-primary/5 mb-6 group cursor-pointer hover:border-primary/50 transition-all shadow-inner">
              <Terminal className="w-5 h-5 text-primary animate-pulse" />
           </div>
           <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </div>

        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex-1 lg:flex-none flex flex-col items-center justify-center py-3 lg:py-5 transition-all duration-300 relative group/item",
                isActive ? "text-primary" : "text-white/20 hover:text-white"
              )}
            >
              <div className={cn(
                "p-3 rounded-xl transition-all duration-700 relative z-10",
                isActive ? "bg-primary/10 border border-primary/20 shadow-[0_0_20px_rgba(195,100,50,0.15)]" : "group-hover/item:bg-white/[0.04]"
              )}>
                <Icon className={cn("w-6 h-6 transition-all", isActive ? "stroke-[2.5px] scale-110 drop-shadow-[0_0_8px_rgba(195,100,50,0.5)]" : "stroke-[1.5px]")} />
              </div>
              <span className={cn(
                "text-[8px] font-black tracking-[0.3em] mt-2 transition-all uppercase italic leading-none",
                isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1 scale-90"
              )}>
                {item.label}
              </span>
              {isActive && (
                <div className="hidden lg:block absolute left-[-20px] top-1/2 -translate-y-1/2 w-1.5 h-8 bg-primary rounded-full shadow-[0_0_20px_rgba(195,100,50,0.8)]" />
              )}
            </Link>
          );
        })}

        <div className="hidden lg:flex flex-col items-center mt-8 pb-2">
           <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent mb-6" />
           <button className="p-3 text-white/10 hover:text-white transition-colors active:scale-90">
              <Settings className="w-5 h-5" />
           </button>
        </div>
      </nav>
    </div>
  );
}
