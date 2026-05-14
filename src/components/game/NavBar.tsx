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
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50 p-6 pb-10 bg-gradient-to-t from-background via-background/90 to-transparent pointer-events-none">
      <nav className="glass rounded-[2rem] flex items-center justify-between p-2 shadow-[0_-10px_50px_rgba(0,0,0,0.5)] border-white/10 pointer-events-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex-1 flex flex-col items-center justify-center gap-1.5 py-3 transition-all duration-300 relative group",
                isActive ? "text-primary" : "text-muted-foreground hover:text-white"
              )}
            >
              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-1 bg-primary rounded-full blur-[2px] shadow-[0_0_10px_rgba(167,139,250,0.8)]" />
              )}
              <div className={cn(
                "p-2.5 rounded-[1.25rem] transition-all duration-300",
                isActive ? "bg-primary/10 shadow-[0_0_20px_rgba(167,139,250,0.25)] scale-110" : "group-hover:bg-white/5"
              )}>
                <Icon className={cn("w-5 h-5 transition-all", isActive ? "fill-primary/20 stroke-[2.5px]" : "stroke-[2px]")} />
              </div>
              <span className={cn(
                "text-[9px] font-black uppercase tracking-widest transition-all",
                isActive ? "opacity-100 italic" : "opacity-40"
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