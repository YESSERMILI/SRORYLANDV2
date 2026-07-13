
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
  FileText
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
    <div className="min-h-screen bg-background flex flex-col items-center select-none overflow-x-hidden p-6 pb-32">
      
      {/* HEADER */}
      <header className="w-full max-w-md flex items-center justify-between mb-12">
        <button 
          onClick={() => router.back()}
          className="w-12 h-12 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary hover:bg-primary/10 transition-all"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-brand uppercase italic text-foreground tracking-tighter">
          Reader Identity
        </h1>
        <div className="w-12" />
      </header>

      <main className="w-full max-w-md flex flex-col items-center gap-10">
        
        {/* AVATAR SECTION */}
        <div className="flex flex-col items-center gap-6">
          <div className="w-32 h-32 rounded-[2.5rem] bg-primary/5 border-4 border-primary/10 relative overflow-hidden shadow-2xl p-1">
            <div className="w-full h-full relative rounded-[2.2rem] overflow-hidden">
              <Image 
                src={data.avatar} 
                alt="Avatar" 
                fill 
                className="object-cover"
              />
            </div>
          </div>
          <div className="text-center">
            <h2 className="text-3xl font-brand italic text-foreground tracking-tighter leading-none mb-2">
              {data.username}
            </h2>
            <p className="text-[9px] font-brand font-bold text-primary uppercase tracking-[0.3em] italic">
              Avid Reader since 2024
            </p>
          </div>
        </div>

        {/* SETTINGS MENU */}
        <div className="w-full flex flex-col gap-3">
          {[
            { label: "Account Settings", icon: Settings },
            { label: "Reading Preferences", icon: BookOpen },
            { label: "Notifications", icon: Bell },
            { label: "Safety & Privacy", icon: Shield },
            { label: "Help Center", icon: HelpCircle },
          ].map((item, i) => (
            <button 
              key={i}
              className="w-full h-16 px-6 bg-white border border-primary/5 rounded-[1.5rem] flex items-center justify-between group hover:border-primary/20 transition-all shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-brand font-bold text-foreground/70 italic">{item.label}</span>
              </div>
              <ChevronLeft className="w-4 h-4 text-foreground/20 rotate-180" />
            </button>
          ))}
        </div>

        {/* LOGOUT SECTION */}
        <div className="w-full pt-6 border-t border-primary/5 flex flex-col gap-6">
          <button 
            onClick={logout}
            className="w-full h-16 bg-destructive/5 text-destructive border border-destructive/20 rounded-[1.5rem] font-brand uppercase italic tracking-[0.2em] text-xs flex items-center justify-center gap-3 active:scale-95 transition-all shadow-sm font-bold"
          >
            <LogOut className="w-4 h-4" />
            Terminate Session
          </button>

          <div className="flex items-center justify-center gap-6 opacity-30">
            <Link href="/regulations" className="text-[8px] font-brand font-bold text-foreground uppercase tracking-widest flex items-center gap-1">
              <FileText className="w-3 h-3" />
              Terms
            </Link>
            <span className="w-1 h-1 bg-foreground rounded-full" />
            <span className="text-[8px] font-brand font-bold text-foreground uppercase tracking-widest">Privacy</span>
          </div>
        </div>

      </main>
    </div>
  );
}
