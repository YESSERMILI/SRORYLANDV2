
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, Sword, Trophy, ShoppingBag, User, 
  Settings, Terminal, Users, Flame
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
    <div className="fixed bottom-0 left-0 right-0 lg:left-0 lg:top-0 lg:right-auto lg:h-full z-50 p-3 lg:p-4 pointer-events-none lg:flex lg:items-center">
      <nav className="hud-panel rounded-xl flex lg:flex-col items-center justify-between p-1.5 lg:p-3 shadow-2xl pointer-events-auto w-full max-w-lg mx-auto lg:w-16 lg:h-auto lg:max-h-[700px] border-white/10 cyber-grid-bg">
        <div className="hidden lg:flex flex-col items-center mb-6 pt-2">
           <div className="w-8 h-8 rounded border border-primary/20 flex items-center justify-center bg-primary/5 mb-4 group cursor-pointer hover:border-primary/50 transition-all">
              <Terminal className="w-4 h-4 text-primary" />
           </div>
           <div className="w-full h-px bg-white/5" />
        </div>

        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex-1 lg:flex-none flex flex-col items-center justify-center py-2.5 lg:py-4 transition-all duration-300 relative group/item",
                isActive ? "text-primary" : "text-white/20 hover:text-white"
              )}
            >
              <div className={cn(
                "p-2 rounded-lg transition-all duration-500 relative z-10",
                isActive ? "bg-primary/10 border border-primary/20" : "group-hover/item:bg-white/5"
              )}>
                <Icon className={cn("w-5 h-5 transition-all", isActive ? "stroke-[2.5px] scale-110" : "stroke-[1.5px]")} />
                {isActive && (
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_rgba(195,100,50,1)] lg:hidden" />
                )}
              </div>
              <span className={cn(
                "text-[7px] font-black tracking-[0.2em] mt-1 transition-all uppercase italic",
                isActive ? "opacity-100" : "opacity-0 scale-90"
              )}>
                {item.label}
              </span>
              {isActive && (
                <div className="hidden lg:block absolute left-[-12px] top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-full shadow-[0_0_15px_rgba(195,100,50,0.5)]" />
              )}
            </Link>
          );
        })}

        <div className="hidden lg:flex flex-col items-center mt-6 pb-2">
           <div className="w-full h-px bg-white/5 mb-4" />
           <button className="p-2 text-white/10 hover:text-white transition-colors">
              <Settings className="w-4 h-4" />
           </button>
        </div>
      </nav>
    </div>
  );
}
