import React from "react";
import Logo from "@/components/Logo";

export default function Loading() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[50vh] p-4 text-center select-none animate-fade-in">
      <div className="space-y-4 flex flex-col items-center">
        {/* Pulsing Brand Logo */}
        <div className="w-16 h-16 rounded-3xl bg-card border border-border/90 flex items-center justify-center shadow-paper animate-pulse">
          <Logo size={40} className="p-1" priority />
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-black text-primary uppercase tracking-[0.16em]">
            Panchang
          </p>
          <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block animate-pulse">
            Vedic Math loading...
          </span>
        </div>
      </div>
    </div>
  );
}
