
"use client";

import { useEffect, useState } from "react";
import { Activity, MessageSquare, Zap, Trophy, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const FEED_MESSAGES = [
  { user: "Neon_01", action: "reached Platinum Tier", icon: Trophy, color: "text-primary" },
  { user: "CypherNode", action: "won a 1v1 Duel", icon: Zap, color: "text-secondary" },
  { user: "Void_Ghost", action: "completed Daily Raid", icon: Activity, color: "text-orange-500" },
  { user: "Astro_X", action: "joined Sector 7", icon: Users, color: "text-primary" },
  { user: "Matrix_9", action: "unlocked Legendary Avatar", icon: Trophy, color: "text-yellow-400" },
];

export function NeuralFeed() {
  const [messages, setMessages] = useState(FEED_MESSAGES.slice(0, 3));

  useEffect(() => {
    const interval = setInterval(() => {
      const nextMsg = FEED_MESSAGES[Math.floor(Math.random() * FEED_MESSAGES.length)];
      setMessages(prev => [nextMsg, ...prev.slice(0, 2)]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-2">
      {messages.map((msg, i) => (
        <div 
          key={i} 
          className={cn(
            "flex items-center gap-3 p-2.5 rounded-lg border border-white/5 bg-white/[0.02] transition-all animate-in slide-in-from-left duration-500",
            i === 0 ? "opacity-100 scale-100" : "opacity-40 scale-95"
          )}
        >
          <div className="w-6 h-6 rounded bg-black/40 flex items-center justify-center shrink-0">
            <msg.icon className={cn("w-3.5 h-3.5", msg.color)} />
          </div>
          <div className="flex flex-wrap items-baseline gap-1.5 overflow-hidden">
            <span className="text-[10px] font-black italic text-white/60 truncate max-w-[80px]">{msg.user}</span>
            <span className="text-[9px] font-bold text-white/20 uppercase tracking-tight">{msg.action}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
