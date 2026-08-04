"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { calculatePanchang } from "@/utils/panchang";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Sun, Moon, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ChoghadiyaList() {
  const { selectedDate, selectedLocation, language } = useApp();
  const isHindi = language === "hi";

  const panchang = useMemo(() => {
    return calculatePanchang(selectedDate, selectedLocation);
  }, [selectedDate, selectedLocation]);

  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  // Sync clock time
  useEffect(() => {
    setCurrentTime(new Date());
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const getIntervalStatus = (startStr: string, endStr: string) => {
    if (!currentTime) return "upcoming";

    const isToday =
      selectedDate.getFullYear() === currentTime.getFullYear() &&
      selectedDate.getMonth() === currentTime.getMonth() &&
      selectedDate.getDate() === currentTime.getDate();

    if (!isToday) return "inactive";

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

  const getBadge = (status: string) => {
    if (status === "active") {
      return (
        <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/8 px-2 py-0.5 rounded-full border border-emerald-500/15 animate-pulse">
          <span className="w-1 h-1 rounded-full bg-emerald-500" />
          {isHindi ? "सक्रिय" : "ACTIVE"}
        </span>
      );
    }
    return null;
  };

  const typeColors = {
    auspicious: "border-emerald-500/15 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400",
    neutral: "border-blue-500/15 bg-blue-500/5 text-blue-700 dark:text-blue-400",
    inauspicious: "border-rose-500/15 bg-rose-500/5 text-rose-700 dark:text-rose-400",
  };

  const renderItem = (item: typeof panchang.choghadiyas.day[0]) => {
    const status = getIntervalStatus(item.start, item.end);

    return (
      <div
        key={`${item.name.en}-${item.start}`}
        className={cn(
          "flex items-center justify-between p-3 rounded-xl border transition-all duration-300 text-xs",
          status === "active"
            ? "border-primary/40 bg-primary/[0.04] ring-1 ring-primary/10 shadow-sm"
            : status === "ended"
            ? "opacity-40"
            : "border-border/40 hover:border-border/70 bg-card"
        )}
      >
        <div className="flex items-center gap-2.5">
          <div className={cn("px-2 py-1 rounded-lg border font-bold text-[9px] uppercase tracking-wide", typeColors[item.type])}>
            {isHindi 
              ? item.name.hi.split(" (")[0] 
              : item.name.en.split(" (")[0]}
          </div>
          <div>
            <span className="font-bold text-foreground block text-[12px]">
              {isHindi ? item.name.hi : item.name.en}
            </span>
            <span className="flex items-center gap-1.5 text-[10px] text-muted-foreground/70 font-medium mt-0.5">
              <Clock size={9} />
              {item.start} – {item.end}
              <span className="opacity-40">·</span>
              <span>
                {isHindi ? `स्वामी: ${item.ruler.hi}` : `Ruler: ${item.ruler.en}`}
              </span>
            </span>
          </div>
        </div>
        {getBadge(status)}
      </div>
    );
  };

  return (
    <div className="space-y-5 animate-slide-up stagger-4">
      <div className="flex items-center gap-2 text-primary font-bold text-xs tracking-[0.12em] uppercase">
        <Sparkles size={14} strokeWidth={2.2} />
        <span>{isHindi ? "चौघड़िया मुहूर्त" : "Choghadiya Timings"}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Day Choghadiya */}
        <div className="space-y-2.5">
          <h3 className="text-[13px] font-bold text-foreground flex items-center gap-2">
            <Sun size={14} className="text-amber-500" />
            {isHindi ? "दिन का चौघड़िया" : "Day Choghadiya"}
          </h3>
          <div className="flex flex-col gap-1.5">
            {panchang.choghadiyas.day.map(renderItem)}
          </div>
        </div>

        {/* Night Choghadiya */}
        <div className="space-y-2.5">
          <h3 className="text-[13px] font-bold text-foreground flex items-center gap-2">
            <Moon size={14} className="text-indigo-400" />
            {isHindi ? "रात का चौघड़िया" : "Night Choghadiya"}
          </h3>
          <div className="flex flex-col gap-1.5">
            {panchang.choghadiyas.night.map(renderItem)}
          </div>
        </div>
      </div>
    </div>
  );
}
