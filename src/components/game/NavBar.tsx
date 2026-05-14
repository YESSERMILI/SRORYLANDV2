"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, Sword, Trophy, ShoppingBag, User, 
  Settings, Terminal, Users
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: LayoutDashboard, label: 'Hub', href: '/home' },
  { id: 'play', icon: Sword, label: 'Arena', href: '/play' },
  { id: 'duels', icon: Users, label: 'Duel', href: '/duels' },
  { id: 'leaderboards', icon: Trophy, label: 'Ranks', href: '/leaderboards' },
  { id: 'rewards', icon: ShoppingBag, label: 'Vault', href: '/rewards' },
  { id: 'profile', icon: User, label: 'Core', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:left-0 lg:top-0 lg:right-auto lg:h-full z-50 p-3 pointer-events-none lg:flex lg:items-center">
      <nav className="glass-panel rounded-xl flex lg:flex-col items-center justify-between p-1.5 lg:p-3 pointer-events-auto w-full max-w-md mx-auto lg:w-16 lg:h-auto border-white/5 shadow-2xl">
        <div className="hidden lg:flex flex-col items-center mb-6">
           <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center border border-primary/20 mb-4 group cursor-pointer hover:border-primary/50 transition-all">
              <Terminal className="w-4 h-4 text-primary animate-pulse" />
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
                "flex-1 lg:flex-none flex flex-col items-center justify-center py-2 lg:py-4 transition-all duration-300 relative group",
                isActive ? "text-primary" : "text-white/20 hover:text-white"
              )}
            >
              <div className={cn(
                "p-2.5 rounded transition-all duration-300 relative z-10",
                isActive ? "bg-primary/10 border border-primary/20 shadow-inner" : "group-hover:bg-white/[0.04]"
              )}>
                <Icon className={cn("w-5 h-5 transition-all", isActive ? "scale-110" : "stroke-[1.5px]")} />
              </div>
              <span className={cn(
                "text-[7px] font-technical mt-1.5 transition-all italic",
                isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1 scale-90"
              )}>
                {item.label}
              </span>
              {isActive && (
                <div className="hidden lg:block absolute left-[-12px] top-1/2 -translate-y-1/2 w-0.5 h-6 bg-primary rounded-full shadow-[0_0_10px_rgba(167,139,250,0.8)]" />
              )}
            </Link>
          );
        })}

        <div className="hidden lg:flex flex-col items-center mt-6">
           <div className="w-full h-px bg-white/5 mb-4" />
           <button className="p-2 text-white/10 hover:text-white transition-colors">
              <Settings className="w-4 h-4" />
           </button>
        </div>
      </nav>
    </div>
  );
}
