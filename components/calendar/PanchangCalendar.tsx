"use client";

import React, { useState, useMemo } from "react";
import { DayPicker } from "react-day-picker";
import { format, isSameDay, parseISO } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar as CalendarIcon, Sun, Moon, Compass, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";
import { useApp } from "@/context/AppContext";
import { calculatePanchang } from "@/utils/panchang";
import { getFestivalsForDate } from "@/utils/festivals";

interface DayData {
  date: string;
  tithi: string;
  tithiHindi: string;
  paksha: string;
  maas: string;
  festival: string | null;
}

export default function PanchangCalendar() {
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date(2026, 6, 21)); // Reference: July 21, 2026
  const [month, setMonth] = useState<Date>(() => new Date(2026, 6, 1)); // Start view in July 2026
  const { t, language } = useLanguage();
  const { selectedLocation } = useApp();
  const isHindi = language === "hi";

  // Fetch data matching selected date (YYYY-MM-DD)
  const selectedDayData = useMemo<DayData | null>(() => {
    if (!selectedDate) return null;
    const y = selectedDate.getFullYear();
    const m = (selectedDate.getMonth() + 1).toString().padStart(2, "0");
    const d = selectedDate.getDate().toString().padStart(2, "0");
    const dateStr = `${y}-${m}-${d}`;
    
    const panchang = calculatePanchang(selectedDate, selectedLocation);
    const festivals = getFestivalsForDate(selectedDate, selectedLocation);
    
    return {
      date: dateStr,
      tithi: panchang.tithi.name,
      tithiHindi: panchang.tithi.hindiName,
      paksha: panchang.paksha.name,
      maas: panchang.maas.name,
      festival: festivals[0]?.name[language] || null
    };
  }, [selectedDate, selectedLocation, language]);

  // Extract dates in the currently viewed month that have active festivals dynamically
  const festivalDates = useMemo<Date[]>(() => {
    const list: Date[] = [];
    const year = month.getFullYear();
    const monthIndex = month.getMonth();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      const testDate = new Date(year, monthIndex, day, 12, 0, 0, 0);
      const fests = getFestivalsForDate(testDate, selectedLocation);
      if (fests.length > 0) {
        list.push(testDate);
      }
    }
    return list;
  }, [month, selectedLocation]);

  const handleMonthChange = (newMonth: Date) => {
    setMonth(newMonth);
  };

  return (
    <div className="space-y-6">
      {/* Calendar Wrapper Card */}
      <Card className="rounded-3xl border-border/90 shadow-paper overflow-hidden bg-card">
        <CardContent className="p-4 md:p-6 flex flex-col items-center">
          {/* Custom style injection for React Day Picker v10 dot styling */}
          <style>{`
            .rdp-day_selected {
              background-color: var(--primary) !important;
              color: var(--primary-foreground) !important;
              font-weight: 900 !important;
              border-radius: 9999px !important;
              box-shadow: var(--shadow-gold-glow) !important;
            }
            .rdp-day_today {
              border: 2px solid var(--primary) !important;
              font-weight: 800;
              border-radius: 9999px !important;
            }
            .rdp-day {
              font-size: 0.875rem !important;
              font-weight: 700 !important;
              width: 2.5rem !important;
              height: 2.5rem !important;
              display: inline-flex !important;
              align-items: center !important;
              justify-content: center !important;
              border-radius: 9999px !important;
              transition: all 0.2s ease !important;
              cursor: pointer;
            }
            .rdp-day:hover:not(.rdp-day_selected) {
              background-color: var(--muted) !important;
            }
            .rdp-head_cell {
              font-size: 0.75rem !important;
              font-weight: 800 !important;
              text-transform: uppercase !important;
              color: var(--muted-foreground) !important;
              padding: 0.5rem 0 !important;
            }
            .rdp-month_caption {
              font-weight: 900 !important;
              font-size: 1.25rem !important;
              margin-bottom: 0.5rem !important;
              text-align: left !important;
              color: var(--foreground) !important;
            }
            .rdp-nav {
              position: absolute;
              right: 1.5rem;
              display: flex;
              gap: 0.35rem;
            }
            .rdp-button_next, .rdp-button_previous {
              border: 1px solid var(--border) !important;
              background: var(--card) !important;
              border-radius: 9999px !important;
              padding: 0.5rem !important;
              cursor: pointer !important;
              transition: all 0.2s ease !important;
            }
            .rdp-button_next:hover, .rdp-button_previous:hover {
              background-color: var(--muted) !important;
              border-color: var(--primary) !important;
            }
            .festival-dot-cell {
              position: relative;
            }
            .festival-dot-cell::after {
              content: '';
              position: absolute;
              bottom: 4px;
              left: 50%;
              transform: translateX(-50%);
              width: 5px;
              height: 5px;
              border-radius: 9999px;
              background-color: var(--primary);
              box-shadow: 0 0 6px var(--primary);
            }
          `}</style>

          <div className="w-full relative">
            <DayPicker
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              month={month}
              onMonthChange={handleMonthChange}
              startMonth={new Date(2026, 0)}
              endMonth={new Date(2026, 11)}
              // Display customized festival dot modifier
              modifiers={{
                festival: (date) => festivalDates.some((fd) => isSameDay(fd, date)),
              }}
              modifiersClassNames={{
                festival: "festival-dot-cell",
              }}
              classNames={{
                months: "w-full",
                month_grid: "w-full border-collapse mt-2",
                weekdays: "w-full",
                week: "flex justify-between w-full mt-1.5",
                day: "rdp-day",
                selected: "rdp-day_selected",
                today: "rdp-day_today",
              }}
            />
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 pt-4 mt-2 border-t border-border/80 text-[10px] md:text-xs text-muted-foreground font-extrabold w-full justify-center">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary block shadow-2xs" />
              <span>{t("calendar.legendFestival")}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-primary block" />
              <span>{t("calendar.legendToday")}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Selected Date Details Panel */}
      {selectedDayData && (
        <div className="space-y-6 animate-fade-in">
          {/* Selected Date Header */}
          <div>
            <span className="text-xs font-black text-primary uppercase tracking-widest flex items-center gap-1.5">
              <CalendarIcon size={14} />
              {t("calendar.detailsTitle")}
            </span>
            <h3 className="text-lg md:text-xl font-black text-foreground mt-2 leading-tight">
              {format(selectedDate, "EEEE, MMMM dd, yyyy")}
            </h3>
          </div>

          {/* Details Card */}
          <Card className="rounded-3xl border-primary/30 bg-card shadow-paper overflow-hidden">
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Tithi */}
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block flex items-center gap-1.5">
                    <Compass size={12} className="text-primary" />
                    {t("home.tithi")}
                  </span>
                  <p className="text-base font-black text-foreground leading-tight mt-1.5">
                    {isHindi ? selectedDayData.tithiHindi : selectedDayData.tithi}
                  </p>
                  <span className="text-[10px] text-muted-foreground font-semibold block mt-0.5">
                    {isHindi ? selectedDayData.tithi : selectedDayData.tithiHindi}
                  </span>
                </div>

                {/* Paksha */}
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block flex items-center gap-1.5">
                    <Moon size={12} className="text-indigo-400" />
                    {t("home.paksha")}
                  </span>
                  <p className="text-base font-black text-foreground leading-tight mt-1.5">
                    {selectedDayData.paksha}
                  </p>
                  <span className="text-[10px] text-muted-foreground font-semibold block mt-0.5">
                    {selectedDayData.paksha === "Shukla" ? t("calendar.pakshaWaxing") : t("calendar.pakshaWaning")}
                  </span>
                </div>

                {/* Maas */}
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block flex items-center gap-1.5">
                    <Sun size={12} className="text-amber-500" />
                    {t("home.maas")}
                  </span>
                  <p className="text-base font-black text-foreground leading-tight mt-1.5">
                    {selectedDayData.maas}
                  </p>
                  <span className="text-[10px] text-muted-foreground font-semibold block mt-0.5">
                    {isHindi ? "वैदिक चंद्र मास" : "Vedic Lunar month"}
                  </span>
                </div>
              </div>

              {/* Active Festival Segment (if any) */}
              {selectedDayData.festival && (
                <div className="pt-4 border-t border-border/80">
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-1.5">
                    <Star size={12} className="text-primary fill-primary" />
                    {t("home.todayFestival")}
                  </span>
                  <div className="mt-2 p-3 bg-primary/10 border border-primary/20 rounded-2xl w-fit shadow-2xs">
                    <p className="text-sm font-black text-primary leading-none">
                      {selectedDayData.festival}
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-border/80">
                <Link
                  href={`/calendar/${selectedDayData.date}`}
                  className="w-full py-2.5 px-4 bg-primary text-primary-foreground font-black text-xs rounded-xl hover:shadow-md transition-all duration-300 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer text-center"
                >
                  {t("calendar.viewFullDetails")}
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
