"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { calculatePanchang } from "@/utils/panchang";
import { CheckCircle2, AlertTriangle, Clock, Flame } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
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

    // Compare hours & minutes of current time
    // But only if selectedDate is today!
    const isToday =
      selectedDate.getFullYear() === currentTime.getFullYear() &&
      selectedDate.getMonth() === currentTime.getMonth() &&
      selectedDate.getDate() === currentTime.getDate();

    if (!isToday) {
      // If it's another day, don't show active status relative to current time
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
          <span className="flex items-center gap-1 text-[10px] md:text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full animate-pulse border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {language === "en" ? "ACTIVE NOW" : "सक्रिय"}
          </span>
        );
      case "ended":
        return (
          <span className="text-[10px] md:text-xs font-semibold text-muted-foreground bg-muted px-2 py-0.5 rounded-full border border-border">
            {language === "en" ? "ENDED" : "समाप्त"}
          </span>
        );
      case "upcoming":
        return (
          <span className="text-[10px] md:text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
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
          "flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 shadow-2xs bg-white dark:bg-card/50",
          status === "active"
            ? "border-primary/50 shadow-md ring-2 ring-primary/10 dark:bg-primary/5 bg-primary/2"
            : status === "ended"
            ? "opacity-60 border-border bg-slate-50 dark:bg-slate-900/10"
            : "border-border hover:border-muted-foreground/30"
        )}
      >
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "p-2.5 rounded-xl border",
              m.isAuspicious
                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                : "bg-rose-500/10 text-rose-500 border-rose-500/20"
            )}
          >
            {m.isAuspicious ? (
              <CheckCircle2 size={18} className="stroke-[2.2px]" />
            ) : (
              <AlertTriangle size={18} className="stroke-[2.2px]" />
            )}
          </div>
          <div>
            <h4 className="text-sm md:text-base font-bold text-foreground">
              {m.label[language]}
            </h4>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold mt-1">
              <Clock size={12} />
              {m.start} - {m.end}
            </span>
          </div>
        </div>
        {getStatusBadge(status)}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-primary font-medium text-sm md:text-base tracking-wider uppercase">
        <Flame size={16} />
        <span>{language === "en" ? "Muhurtas & Daily Timings" : "शुभ-अशुभ मुहूर्त एवं काल"}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Auspicious Muhurtas */}
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            {language === "en" ? "Auspicious Timings (Shubh)" : "शुभ मुहूर्त (सकारात्मक)"}
          </h3>
          <div className="flex flex-col gap-3">
            {auspicious.map(renderMuhurtaItem)}
          </div>
        </div>

        {/* Inauspicious Timings */}
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-rose-500 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            {language === "en" ? "Inauspicious Timings (Ashubh)" : "अशुभ काल (वर्जित समय)"}
          </h3>
          <div className="flex flex-col gap-3">
            {inauspicious.map(renderMuhurtaItem)}
          </div>
        </div>
      </div>
    </div>
  );
}
