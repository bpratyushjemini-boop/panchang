"use client";

import React, { useEffect, useState } from "react";
import { format } from "date-fns";
import { Calendar } from "lucide-react";

export default function Header() {
  const [currentDate, setCurrentDate] = useState<Date | null>(null);

  useEffect(() => {
    setCurrentDate(new Date(2026, 6, 21));
  }, []);

  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "Good Morning";
    if (hours < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const formattedDate = currentDate
    ? format(currentDate, "EEEE, MMMM dd, yyyy")
    : "";

  return (
    <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2 pb-2 animate-fade-in">
      {/* Mobile Branding & Desktop Greetings */}
      <div className="flex items-center gap-3.5">
        {/* App logo — mobile only */}
        <div className="w-11 h-11 rounded-2xl bg-primary/10 flex items-center justify-center text-xl md:hidden select-none shadow-subtle">
          🕉️
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-foreground md:hidden tracking-tight leading-none">
            Panchang
          </h1>
          <h2 className="hidden md:block text-2xl font-extrabold text-foreground tracking-tight leading-none">
            {getGreeting()} ✨
          </h2>
          <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.1em] mt-1.5">
            {currentDate
              ? format(currentDate, "EEEE, dd MMMM")
              : "Personal Vedic Calendar"}
          </p>
        </div>
      </div>

      {/* Date Indicator Pill */}
      {formattedDate ? (
        <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-card border border-border rounded-full text-xs font-semibold text-foreground w-fit select-none shadow-subtle">
          <Calendar size={14} className="text-primary shrink-0" />
          <time dateTime="2026-07-21">{formattedDate}</time>
        </div>
      ) : (
        <div className="h-9 w-48 bg-muted/60 rounded-full animate-pulse" />
      )}
    </header>
  );
}
