"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Sword, Trophy, ShoppingBag, User } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'Intel', href: '/home' },
  { id: 'play', icon: Sword, label: 'Combat', href: '/play' },
  { id: 'leaderboards', icon: Trophy, label: 'Ranks', href: '/leaderboards' },
  { id: 'rewards', icon: ShoppingBag, label: 'Vault', href: '/rewards' },
  { id: 'profile', icon: User, label: 'Dossier', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:left-0 lg:top-0 lg:right-auto lg:h-full z-50 pointer-events-none p-4 lg:p-6 lg:flex lg:items-center">
      <nav className="glass rounded-[2.5rem] flex lg:flex-col items-center justify-between p-2 lg:p-4 shadow-[0_-10px_50px_rgba(0,0,0,0.5)] lg:shadow-[10px_0_50px_rgba(0,0,0,0.5)] border-white/10 pointer-events-auto w-full max-w-md mx-auto lg:w-24 lg:h-auto lg:max-h-[700px] transition-all duration-500">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex-1 lg:flex-initial flex flex-col items-center justify-center gap-2 py-3 lg:py-6 transition-all duration-300 relative group",
                isActive ? "text-primary scale-110" : "text-muted-foreground hover:text-white"
              )}
            >
              {isActive && (
                <div className="absolute inset-0 bg-primary/5 rounded-[1.5rem] lg:hidden" />
              )}
              <div className={cn(
                "p-3 rounded-[1.25rem] transition-all duration-500 relative",
                isActive ? "bg-primary/20 shadow-[0_0_25px_rgba(167,139,250,0.3)]" : "group-hover:bg-white/5"
              )}>
                <Icon className={cn("w-6 h-6 lg:w-7 lg:h-7 transition-all", isActive ? "fill-primary/20 stroke-[2.5px]" : "stroke-[2px]")} />
                {isActive && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(167,139,250,1)]" />
                )}
              </div>
              <span className={cn(
                "text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] transition-all text-center",
                isActive ? "opacity-100 italic drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]" : "opacity-40"
              )}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}