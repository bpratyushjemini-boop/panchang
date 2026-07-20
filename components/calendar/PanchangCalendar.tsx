"use client";

import React, { useState, useMemo } from "react";
import { DayPicker } from "react-day-picker";
import { format, isSameDay, parseISO } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar as CalendarIcon, Sun, Moon, Compass, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

// Load placeholder JSON data
import placeholderData from "@/data/panchang-placeholder.json";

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

  // Fetch data matching selected date (YYYY-MM-DD)
  const selectedDayData = useMemo<DayData | null>(() => {
    if (!selectedDate) return null;
    const y = selectedDate.getFullYear();
    const m = (selectedDate.getMonth() + 1).toString().padStart(2, "0");
    const d = selectedDate.getDate().toString().padStart(2, "0");
    const dateStr = `${y}-${m}-${d}`;
    
    const found = placeholderData.find((item) => item.date === dateStr);
    if (found) {
      return found as DayData;
    }
    
    // Generative fallback if date is outside explicit JSON mockup scope
    const isShukla = selectedDate.getDate() % 30 <= 15;
    return {
      date: dateStr,
      tithi: isShukla ? `Shukla Saptami (${selectedDate.getDate() % 15})` : `Krishna Ashtami (${selectedDate.getDate() % 15})`,
      tithiHindi: isShukla ? "शुक्ल पक्ष - सप्तमी" : "कृष्ण पक्ष - अष्टमी",
      paksha: isShukla ? "Shukla" : "Krishna",
      maas: selectedDate.getMonth() === 6 ? "Shravana" : "Ashadha",
      festival: null
    };
  }, [selectedDate]);

  // Extract dates that have active festivals to highlight them on the calendar
  const festivalDates = useMemo<Date[]>(() => {
    return placeholderData
      .filter((item) => item.festival !== null)
      .map((item) => parseISO(item.date));
  }, []);

  const handleMonthChange = (newMonth: Date) => {
    setMonth(newMonth);
  };

  return (
    <div className="space-y-6">
      {/* Calendar Wrapper Card */}
      <Card className="rounded-3xl border-border shadow-xs overflow-hidden bg-white dark:bg-card/50">
        <CardContent className="p-4 md:p-6 flex flex-col items-center">
          {/* Custom style injection for React Day Picker v10 dot styling */}
          <style>{`
            .rdp-day_selected {
              background-color: var(--primary) !important;
              color: white !important;
              font-weight: 800 !important;
              border-radius: 9999px !important;
            }
            .rdp-day_today {
              border: 1.5px solid var(--primary) !important;
              font-weight: bold;
              border-radius: 9999px !important;
            }
            .rdp-day {
              font-size: 0.875rem !important;
              font-weight: 600 !important;
              width: 2.25rem !important;
              height: 2.25rem !important;
              display: inline-flex !important;
              align-items: center !important;
              justify-content: center !important;
              border-radius: 9999px !important;
              transition: all 0.2s ease !important;
              cursor: pointer;
            }
            .rdp-day:hover:not(.rdp-day_selected) {
              background-color: var(--color-muted) !important;
            }
            .rdp-head_cell {
              font-size: 0.75rem !important;
              font-weight: 800 !important;
              text-transform: uppercase !important;
              color: var(--color-muted-foreground) !important;
              padding: 0.5rem 0 !important;
            }
            .rdp-month_caption {
              font-weight: 800 !important;
              font-size: 1.125rem !important;
              margin-bottom: 0.5rem !important;
              text-align: left !important;
            }
            .rdp-nav {
              position: absolute;
              right: 1.5rem;
              display: flex;
              gap: 0.25rem;
            }
            .rdp-button_next, .rdp-button_previous {
              border: 1px solid var(--color-border) !important;
              background: transparent !important;
              border-radius: 9999px !important;
              padding: 0.5rem !important;
              cursor: pointer !important;
              transition: background 0.2s ease !important;
            }
            .rdp-button_next:hover, .rdp-button_previous:hover {
              background-color: var(--color-muted) !important;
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
              width: 4px;
              height: 4px;
              border-radius: 9999px;
              background-color: var(--primary);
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
          <div className="flex items-center gap-4 pt-4 mt-2 border-t border-border/80 text-[10px] md:text-xs text-muted-foreground font-semibold w-full justify-center">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary block" />
              <span>Festival / Vrat Day</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full border border-primary block" />
              <span>Today's Date</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Selected Date Details Panel */}
      {selectedDayData && (
        <div className="space-y-6 animate-fade-in">
          {/* Selected Date Header */}
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-1.5">
              <CalendarIcon size={14} />
              Selected Date details • दिनांक जानकारी
            </span>
            <h3 className="text-lg md:text-xl font-black text-foreground mt-2 leading-tight">
              {format(selectedDate, "EEEE, MMMM dd, yyyy")}
            </h3>
          </div>

          {/* Details Card */}
          <Card className="rounded-3xl border-primary/20 bg-linear-to-b from-primary/5 to-transparent dark:from-primary/10 dark:to-transparent shadow-xs overflow-hidden">
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Tithi */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block flex items-center gap-1.5">
                    <Compass size={12} className="text-primary" />
                    Tithi / तिथि
                  </span>
                  <p className="text-base font-extrabold text-foreground leading-tight mt-1.5">
                    {selectedDayData.tithi}
                  </p>
                  <span className="text-[10px] text-muted-foreground font-semibold block mt-0.5">
                    {selectedDayData.tithiHindi}
                  </span>
                </div>

                {/* Paksha */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block flex items-center gap-1.5">
                    <Moon size={12} className="text-indigo-500" />
                    Paksha / पक्ष
                  </span>
                  <p className="text-base font-extrabold text-foreground leading-tight mt-1.5">
                    {selectedDayData.paksha} Paksha
                  </p>
                  <span className="text-[10px] text-muted-foreground font-semibold block mt-0.5">
                    {selectedDayData.paksha === "Shukla" ? "Waxing (Bright Half)" : "Waning (Dark Half)"}
                  </span>
                </div>

                {/* Maas */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block flex items-center gap-1.5">
                    <Sun size={12} className="text-amber-500" />
                    Maas / हिंदू मास
                  </span>
                  <p className="text-base font-extrabold text-foreground leading-tight mt-1.5">
                    {selectedDayData.maas} Month
                  </p>
                  <span className="text-[10px] text-muted-foreground font-semibold block mt-0.5">
                    Vedic Lunar month
                  </span>
                </div>
              </div>

              {/* Active Festival Segment (if any) */}
              {selectedDayData.festival && (
                <div className="pt-4 border-t border-border/50">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-1.5">
                    <Star size={12} className="text-primary fill-primary" />
                    Festival / Vrat on this day • पर्व / व्रत
                  </span>
                  <div className="mt-2 p-3 bg-primary/5 dark:bg-primary/10 border border-primary/15 rounded-2xl w-fit">
                    <p className="text-sm font-black text-primary leading-none">
                      {selectedDayData.festival}
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-border/50">
                <Link
                  href={`/calendar/${selectedDayData.date}`}
                  className="w-full py-2.5 px-4 bg-primary text-primary-foreground font-bold text-xs rounded-xl hover:shadow-md transition-all duration-300 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer text-center"
                >
                  View Full Day Details • विस्तृत विवरण
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
