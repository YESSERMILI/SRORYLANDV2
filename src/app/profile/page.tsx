"use client";

import { useGameData } from "@/hooks/use-game-data";
import { 
  ChevronLeft, 
  Settings, 
  BookOpen, 
  Shield, 
  LogOut, 
  Bell, 
  HelpCircle,
  FileText,
  User
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data, logout, isLoaded } = useGameData();
  const router = useRouter();

  if (!isLoaded) return null;

  return (
    <div className="h-[100dvh] bg-background flex flex-col items-center select-none overflow-hidden p-8">
      
      {/* HEADER - FIXED TOP */}
      <header className="w-full max-w-md flex items-center justify-between mb-8 shrink-0">
        <button 
          onClick={() => router.back()}
          className="w-10 h-10 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary hover:bg-primary/10 transition-all"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-brand uppercase italic text-foreground tracking-tighter">
          Reader Identity
        </h1>
        <div className="w-10" />
      </header>

      <main className="w-full max-w-md flex-1 flex flex-col items-center justify-between gap-6 overflow-hidden">
        
        {/* AVATAR SECTION */}
        <div className="flex flex-col items-center gap-4 shrink-0">
          <div className="w-28 h-28 rounded-[2.2rem] bg-primary/5 border-4 border-primary/10 relative overflow-hidden shadow-xl p-1">
            <div className="w-full h-full relative rounded-[2rem] overflow-hidden bg-primary/5 flex items-center justify-center">
              {data.avatar ? (
                <Image 
                  src={data.avatar} 
                  alt="Avatar" 
                  fill 
                  className="object-cover"
                />
              ) : (
                <User className="w-12 h-12 text-primary/20" />
              )}
            </div>
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-brand italic text-foreground tracking-tighter leading-none mb-2">
              {data.username}
            </h2>
            <p className="text-[9px] font-brand font-bold text-primary uppercase tracking-[0.3em] italic">
              Avid Reader since 2024
            </p>
          </div>
        </div>

        {/* SETTINGS MENU - COMPACT LIST */}
        <div className="w-full flex flex-col gap-2 overflow-y-auto no-scrollbar py-2">
          {[
            { label: "Account Settings", icon: Settings },
            { label: "Reading Preferences", icon: BookOpen },
            { label: "Notifications", icon: Bell },
            { label: "Safety & Privacy", icon: Shield },
            { label: "Help Center", icon: HelpCircle },
          ].map((item, i) => (
            <button 
              key={i}
              className="w-full h-14 px-5 bg-white border border-primary/5 rounded-2xl flex items-center justify-between group hover:border-primary/20 transition-all shadow-sm shrink-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <item.icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-brand font-bold text-foreground/70 italic">{item.label}</span>
              </div>
              <ChevronLeft className="w-3.5 h-3.5 text-foreground/20 rotate-180" />
            </button>
          ))}
        </div>

        {/* LOGOUT & FOOTER - FIXED BOTTOM */}
        <div className="w-full shrink-0 flex flex-col gap-6 pt-4 border-t border-primary/5">
          <button 
            onClick={logout}
            className="w-full h-14 bg-destructive/5 text-destructive border border-destructive/20 rounded-2xl font-brand uppercase italic tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 active:scale-95 transition-all shadow-sm font-bold"
          >
            <LogOut className="w-4 h-4" />
            Terminate Session
          </button>

          <div className="flex items-center justify-center gap-6 opacity-30 pb-2">
            <Link href="/regulations" className="text-[7px] font-brand font-bold text-foreground uppercase tracking-widest flex items-center gap-1">
              <FileText className="w-2.5 h-2.5" />
              Terms
            </Link>
            <span className="w-0.5 h-0.5 bg-foreground rounded-full" />
            <button type="button" className="text-[7px] font-brand font-bold text-foreground uppercase tracking-widest">Privacy</button>
          </div>
        </div>

      </main>
    </div>
  );
}
