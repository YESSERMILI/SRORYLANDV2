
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
 * Optimized for a mobile-first "Wonders" experience.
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
    <>
      {/* TACTICAL DOCK (Unified for Mobile & Desktop) */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-lg h-20 bg-white/95 backdrop-blur-2xl border border-primary/10 rounded-[2.5rem] flex items-center justify-around px-4 z-[100] shadow-[0_15px_40px_rgba(0,0,0,0.12)]">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.id} 
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1.5 transition-all px-4 py-2 rounded-2xl relative",
                isActive ? "text-primary scale-110" : "text-foreground/20 hover:text-primary/60"
              )}
            >
              <Icon className={cn("w-6 h-6", isActive && "drop-shadow-[0_0_8px_rgba(var(--primary),0.3)]")} />
              <span className="text-[8px] font-brand font-bold uppercase tracking-widest italic">
                {item.label}
              </span>
              {isActive && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
              )}
            </Link>
          );
        })}
        
        <Link 
          href="/profile"
          className={cn(
            "flex flex-col items-center gap-1.5 transition-all px-4 py-2 rounded-2xl",
            pathname === '/profile' ? "text-primary scale-110" : "text-foreground/20 hover:text-primary/60"
          )}
        >
          <User className="w-6 h-6" />
          <span className="text-[8px] font-brand font-bold uppercase tracking-widest italic">Me</span>
        </Link>
      </nav>
    </>
  );
}
