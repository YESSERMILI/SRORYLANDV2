"use client";

import { cn } from "@/lib/utils";

interface SegmentedProgressProps {
  value: number; // 0 to 100
  segments?: number;
  className?: string;
  colorClassName?: string;
}

export function SegmentedProgress({ value, segments = 10, className, colorClassName }: SegmentedProgressProps) {
  return (
    <div className={cn("flex gap-0.5 h-3 w-full bg-black/40 rounded-sm p-0.5", className)}>
      {[...Array(segments)].map((_, i) => {
        const threshold = (i / segments) * 100;
        const isActive = value > threshold;
        return (
          <div 
            key={i}
            className={cn(
              "h-full flex-1 transition-all duration-300 rounded-[1px]",
              isActive 
                ? (colorClassName || "bg-primary shadow-[0_0_10px_rgba(16,185,129,0.5)]") 
                : "bg-white/5"
            )}
          />
        );
      })}
    </div>
  );
}