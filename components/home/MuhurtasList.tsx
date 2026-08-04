"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { calculatePanchang } from "@/utils/panchang";
import { CheckCircle2, AlertTriangle, Clock, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MuhurtasList() {
  const { selectedDate, selectedLocation, language } = useApp();
  const panchang = calculatePanchang(selectedDate, selectedLocation);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  // Sync timer on mount to update active states
  useEffect(() => {
    setCurrentTime(new Date());
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const getMuhurtaStatus = (startStr: string, endStr: string) => {
    if (!currentTime) return "upcoming";

    const isToday =
      selectedDate.getFullYear() === currentTime.getFullYear() &&
      selectedDate.getMonth() === currentTime.getMonth() &&
      selectedDate.getDate() === currentTime.getDate();

    if (!isToday) {
      return "inactive";
    }

    const curMin = currentTime.getHours() * 60 + currentTime.getMinutes();

    const [startH, startM] = startStr.split(":").map(Number);
    const [endH, endM] = endStr.split(":").map(Number);
    
    const startMin = startH * 60 + startM;
    const endMin = endH * 60 + endM;

    if (curMin >= startMin && curMin <= endMin) {
      return "active";
    } else if (curMin > endMin) {
      return "ended";
    }
    return "upcoming";
  };

  const auspicious = panchang.muhurtas.filter((m) => m.isAuspicious);
  const inauspicious = panchang.muhurtas.filter((m) => !m.isAuspicious);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/8 px-2 py-0.5 rounded-full border border-emerald-500/15 animate-pulse">
            <span className="w-1 h-1 rounded-full bg-emerald-500" />
            {language === "en" ? "ACTIVE" : "सक्रिय"}
          </span>
        );
      case "ended":
        return (
          <span className="text-[9px] font-medium text-muted-foreground/60 bg-muted/30 px-2 py-0.5 rounded-full border border-border/30">
            {language === "en" ? "ENDED" : "समाप्त"}
          </span>
        );
      case "upcoming":
        return (
          <span className="text-[9px] font-medium text-amber-600 dark:text-amber-400 bg-amber-500/8 px-2 py-0.5 rounded-full border border-amber-500/15">
            {language === "en" ? "UPCOMING" : "आगामी"}
          </span>
        );
      default:
        return null;
    }
  };

  const renderMuhurtaItem = (m: typeof auspicious[0]) => {
    const status = getMuhurtaStatus(m.start, m.end);

    return (
      <div
        key={m.label.en}
        className={cn(
          "flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300",
          status === "active"
            ? "border-primary/40 bg-primary/[0.04] ring-1 ring-primary/10 shadow-sm"
            : status === "ended"
            ? "opacity-35 border-border/30 bg-card"
            : "border-border/40 bg-card hover:border-border/70"
        )}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={cn(
              "p-2 rounded-xl border",
              m.isAuspicious
                ? "bg-emerald-500/8 text-emerald-500 border-emerald-500/15"
                : "bg-rose-500/8 text-rose-500 border-rose-500/15"
            )}
          >
            {m.isAuspicious ? (
              <CheckCircle2 size={16} className="stroke-[2px]" />
            ) : (
              <AlertTriangle size={16} className="stroke-[2px]" />
            )}
          </div>
          <div>
            <h4 className="text-[12.5px] font-bold text-foreground">
              {m.label[language]}
            </h4>
            <span className="flex items-center gap-1.5 text-[10px] text-muted-foreground/70 font-medium mt-0.5">
              <Clock size={10} />
              {m.start} – {m.end}
            </span>
          </div>
        </div>
        {getStatusBadge(status)}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 text-primary font-bold text-xs tracking-[0.12em] uppercase">
        <Flame size={14} strokeWidth={2.2} />
        <span>{language === "en" ? "Muhurtas & Daily Timings" : "शुभ-अशुभ मुहूर्त एवं काल"}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Auspicious Muhurtas */}
        <div className="space-y-3">
          <h3 className="text-[13px] font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {language === "en" ? "Auspicious Timings (Shubh)" : "शुभ मुहूर्त (सकारात्मक)"}
          </h3>
          <div className="flex flex-col gap-1.5">
            {auspicious.map(renderMuhurtaItem)}
          </div>
        </div>

        {/* Inauspicious Timings */}
        <div className="space-y-3">
          <h3 className="text-[13px] font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            {language === "en" ? "Inauspicious Timings (Ashubh)" : "अशुभ काल (वर्जित समय)"}
          </h3>
          <div className="flex flex-col gap-1.5">
            {inauspicious.map(renderMuhurtaItem)}
          </div>
        </div>
      </div>
    </div>
  );
}
