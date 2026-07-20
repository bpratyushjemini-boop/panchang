import React from "react";
import PanchangCalendar from "@/components/calendar/PanchangCalendar";

export default function CalendarPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="pt-2">
        <span className="text-xs md:text-sm font-semibold text-primary/80 uppercase tracking-widest block">
          Interactive Vedic Grid
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-foreground mt-1 tracking-tight">
          Calendar • कैलेंडर
        </h1>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-0.5">
          Select dates to view daily tithi and fasts
        </p>
      </div>

      {/* Main Monthly Calendar & Daily Detail Widgets */}
      <PanchangCalendar />
    </div>
  );
}
