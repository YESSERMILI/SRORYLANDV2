
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  LayoutGrid, 
  Bookmark, 
  Moon,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * @fileOverview The core navigation system for StoryLand.
 * Optimized for a standard mobile bottom navigation experience.
 * Enhanced Bedtime icon with a celestial pulse effect.
 */

const NAV_ITEMS = [
  { id: 'home', icon: Home, label: 'Home', href: '/home' },
  { id: 'categories', icon: LayoutGrid, label: 'Categories', href: '/categories' },
  { id: 'saved', icon: Bookmark, label: 'Saved', href: '/saved' },
  { id: 'bedtime', icon: Moon, label: 'Bedtime', href: '/bedtime' },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full h-[72px] bg-white/95 backdrop-blur-2xl border-t border-primary/10 flex items-center justify-around z-[100] shadow-[0_-2px_15px_rgba(0,0,0,0.05)]">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        const isBedtime = item.id === 'bedtime';
        const Icon = item.icon;
        
        return (
          <Link 
            key={item.id} 
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center gap-1 w-full h-full transition-all relative",
              isActive ? "text-primary" : "text-foreground/30 hover:text-primary/60"
            )}
          >
            <div className={cn(
              "p-1 rounded-xl transition-all relative",
              isActive && "bg-primary/5",
              isBedtime && !isActive && "text-primary/70 animate-pulse-slow"
            )}>
              <Icon className={cn(
                "w-6 h-6", 
                isActive && "stroke-[2.5px]",
                isBedtime && "drop-shadow-[0_0_8px_rgba(191,36,99,0.3)]"
              )} />
              
              {/* MAGICAL SHINE FOR BEDTIME */}
              {isBedtime && (
                <div className={cn(
                  "absolute inset-0 rounded-xl bg-primary/10 -z-10 blur-md transition-opacity duration-1000",
                  isActive ? "opacity-100 scale-125" : "opacity-40 animate-pulse"
                )} />
              )}
            </div>
            <span className={cn(
              "text-[9px] font-brand font-bold uppercase tracking-widest italic leading-none",
              isBedtime && "text-primary/80"
            )}>
              {item.label}
            </span>
            {isActive && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-primary rounded-b-full" />
            )}
          </Link>
        );
      })}
      
      <Link 
        href="/profile"
        className={cn(
          "flex flex-col items-center justify-center gap-1 w-full h-full transition-all relative",
          pathname === '/profile' ? "text-primary" : "text-foreground/30 hover:text-primary/60"
        )}
      >
        <div className={cn(
          "p-1 rounded-xl transition-all",
          pathname === '/profile' && "bg-primary/5"
        )}>
          <User className={cn("w-6 h-6", pathname === '/profile' && "stroke-[2.5px]")} />
        </div>
        <span className="text-[9px] font-brand font-bold uppercase tracking-widest italic leading-none">
          Me
        </span>
        {pathname === '/profile' && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-primary rounded-b-full" />
        )}
      </Link>

      <style jsx global>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.7; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </nav>
  );
}
