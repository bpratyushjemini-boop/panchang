"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays, Timer, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface UpcomingEvent {
  name: string;
  nameHindi: string;
  date: string;
  daysRemaining: number;
  type: "vrat" | "festival" | "holiday";
}

const MOCK_UPCOMING: UpcomingEvent[] = [
  {
    name: "Nag Panchami",
    nameHindi: "नाग पंचमी",
    date: "July 24, 2026",
    daysRemaining: 3,
    type: "festival",
  },
  {
    name: "Independence Day",
    nameHindi: "स्वतंत्रता दिवस",
    date: "August 15, 2026",
    daysRemaining: 25,
    type: "holiday",
  },
  {
    name: "Raksha Bandhan",
    nameHindi: "रक्षा बंधन",
    date: "August 28, 2026",
    daysRemaining: 38,
    type: "festival",
  },
];

const TYPE_STYLES: Record<string, string> = {
  vrat: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/15",
  holiday: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/15",
  festival: "bg-primary/8 text-primary border-primary/15",
};

export default function UpcomingFestivalCard() {
  return (
    <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-subtle overflow-hidden animate-slide-up stagger-2">
      {/* Header */}
      <div className="px-6 pt-5 pb-1 flex items-center justify-between">
        <h2 className="text-[11px] font-bold text-primary uppercase tracking-[0.14em] flex items-center gap-1.5">
          <Timer size={13} strokeWidth={2.2} />
          Upcoming · आगामी
        </h2>
        <Link
          href="/festivals"
          className="text-[11px] font-semibold text-primary hover:text-primary/80 flex items-center gap-0.5 group transition-colors"
        >
          <span>View All</span>
          <ArrowRight size={11} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <CardContent className="px-6 pb-6 pt-3 space-y-2.5">
        {MOCK_UPCOMING.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-border/50 hover:border-border hover:bg-muted/30 transition-all duration-200"
          >
            {/* Left: Name and Date */}
            <div className="min-w-0">
              <h4 className="text-[13px] font-bold text-foreground leading-tight truncate">
                {item.name}
              </h4>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium">
                  <CalendarDays size={10} className="shrink-0" />
                  {item.date}
                </span>
                <span className={cn(
                  "text-[9px] font-bold px-1.5 py-px rounded-md border uppercase tracking-wider",
                  TYPE_STYLES[item.type]
                )}>
                  {item.type}
                </span>
              </div>
            </div>

            {/* Right: Countdown */}
            <span className="text-[11px] font-bold text-primary bg-primary/6 dark:bg-primary/10 px-3 py-1.5 rounded-xl border border-primary/10 whitespace-nowrap shrink-0 tabular-nums">
              {item.daysRemaining === 1
                ? "Tomorrow"
                : `${item.daysRemaining}d left`}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
