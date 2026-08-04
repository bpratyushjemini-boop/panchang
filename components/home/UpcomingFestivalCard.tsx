"use client";

import React, { useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays, Timer, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FestivalBadge } from "@/components/shared/Badges";
import { useLanguage } from "@/hooks/useLanguage";
import { useApp } from "@/context/AppContext";
import { getUpcomingFestivals } from "@/utils/festivals";
import { parseISO, format } from "date-fns";

export default function UpcomingFestivalCard() {
  const { selectedDate, selectedLocation } = useApp();
  const { t, language } = useLanguage();
  const isHindi = language === "hi";

  // Scan the calculations engine for the next 3 upcoming festivals/vrats dynamically
  const upcomingEvents = useMemo(() => {
    return getUpcomingFestivals(selectedDate, selectedLocation, 3);
  }, [selectedDate, selectedLocation]);

  return (
    <Card className="rounded-3xl border-border/80 bg-card shadow-paper overflow-hidden animate-slide-up stagger-2 select-none">
      {/* Header */}
      <div className="px-6 pt-5 pb-1 flex items-center justify-between">
        <h2 className="text-[10.5px] font-black text-primary uppercase tracking-[0.14em] flex items-center gap-1.5">
          <Timer size={12} strokeWidth={2.2} />
          {t("home.upcomingEvents")}
        </h2>
        <Link
          href="/festivals"
          className="text-[10.5px] font-semibold text-primary hover:text-primary/80 flex items-center gap-0.5 group transition-colors"
        >
          <span>{t("home.viewAll")}</span>
          <ArrowRight size={10} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <CardContent className="px-6 pb-6 pt-3 space-y-2">
        {upcomingEvents.length > 0 ? (
          upcomingEvents.map((item) => {
            let eventDate: Date;
            try {
              eventDate = parseISO(item.date);
            } catch (e) {
              eventDate = new Date();
            }

            const formattedEventDate = format(eventDate, "MMM dd, yyyy");

            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-border/50 hover:border-primary/25 hover:bg-muted/20 transition-all duration-300 group/item"
              >
                {/* Left: Name and Date */}
                <div className="min-w-0 flex-1">
                  <h4 className="text-[13px] font-bold text-foreground leading-tight truncate select-text group-hover/item:text-primary transition-colors duration-300">
                    {item.name[language] || item.name.en}
                  </h4>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium select-text">
                      <CalendarDays size={10} className="shrink-0" />
                      {formattedEventDate}
                    </span>
                    <FestivalBadge type={item.type} />
                  </div>
                </div>

                {/* Right: Countdown */}
                <span className="text-[10.5px] font-bold text-primary bg-primary/8 px-2.5 py-1 rounded-lg border border-primary/15 whitespace-nowrap shrink-0 tabular-nums">
                  {item.daysRemaining === 0
                    ? (isHindi ? "आज" : "Today")
                    : item.daysRemaining === 1
                      ? t("home.tomorrow")
                      : isHindi 
                        ? `${item.daysRemaining} दिन शेष`
                        : `${item.daysRemaining}d left`}
                </span>
              </div>
            );
          })
        ) : (
          /* Empty state */
          <div className="py-8 text-center text-xs font-medium text-muted-foreground">
            {isHindi ? "कोई आगामी त्योहार नहीं मिला" : "No upcoming festivals found"}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
