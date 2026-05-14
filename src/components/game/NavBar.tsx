
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Sword, Trophy, ShoppingBag, User } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'Home', href: '/home' },
  { id: 'play', icon: Sword, label: 'Play', href: '/play' },
  { id: 'leaderboards', icon: Trophy, label: 'Ranks', href: '/leaderboards' },
  { id: 'rewards', icon: ShoppingBag, label: 'Store', href: '/rewards' },
  { id: 'profile', icon: User, label: 'Profile', href: '/profile' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50 p-4 pb-8 bg-gradient-to-t from-background via-background/90 to-transparent">
      <div className="glass rounded-2xl flex items-center justify-between p-2 neon-border">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex-1 flex flex-col items-center justify-center gap-1 py-2 transition-all",
                isActive ? "text-primary scale-110" : "text-muted-foreground hover:text-white"
              )}
            >
              <div className={cn(
                "p-2 rounded-xl transition-all",
                isActive && "bg-primary/10 shadow-[0_0_10px_rgba(139,92,246,0.3)]"
              )}>
                <Icon className={cn("w-5 h-5", isActive ? "fill-primary/20 stroke-[3px]" : "stroke-[2px]")} />
              </div>
              <span className="text-[10px] font-headline font-bold uppercase tracking-tighter">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
