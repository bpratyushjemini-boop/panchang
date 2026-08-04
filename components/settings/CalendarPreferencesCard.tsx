"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar, AlertTriangle, Moon } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export default function CalendarPreferencesCard() {
  const { calendarPreferences, setCalendarPreferences, language } = useApp();
  const isHindi = language === "hi";

  const weekStartOptions = [
    { value: 0, label: { en: "Sunday", hi: "रविवार" } },
    { value: 1, label: { en: "Monday", hi: "सोमवार" } },
    { value: 6, label: { en: "Saturday", hi: "शनिवार" } },
  ];

  return (
    <Card className="rounded-3xl border-border/90 shadow-paper bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-black text-foreground flex items-center gap-2">
          <Calendar size={18} className="text-primary" />
          <span>{isHindi ? "कैलेंडर प्राथमिकताएं" : "Calendar Preferences"}</span>
        </CardTitle>
        <CardDescription className="text-xs">
          {isHindi ? "सप्ताह की शुरुआत, अशुभ मुहूर्त और चंद्र मास प्रणाली समायोजित करें" : "Configure week start day, inauspicious timing visibility, and lunar month system"}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 pt-0 space-y-5 select-none">
        {/* Start of Week */}
        <div className="space-y-2">
          <label className="text-xs font-black text-muted-foreground uppercase tracking-wider block">
            {isHindi ? "सप्ताह की शुरुआत का दिन" : "First Day of the Week"}
          </label>
          <div className="flex gap-2">
            {weekStartOptions.map((opt) => {
              const isSelected = calendarPreferences.startOfWeek === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => setCalendarPreferences({ startOfWeek: opt.value as any })}
                  className={cn(
                    "flex-1 py-2 px-3 border text-xs font-black rounded-2xl transition-all duration-200 active:scale-95 cursor-pointer",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-2xs"
                      : "border-border/80 hover:bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  {opt.label[language]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Show Inauspicious Timings Toggle */}
        <div className="flex items-center justify-between pt-3 border-t border-border/80">
          <div className="space-y-0.5">
            <span className="text-xs font-black text-foreground flex items-center gap-1.5">
              <AlertTriangle size={14} className="text-amber-500" />
              {isHindi ? "राहुकाल व अशुभ मुहूर्त दिखाएं" : "Show Inauspicious Timings"}
            </span>
            <p className="text-[11px] text-muted-foreground font-semibold">
              {isHindi ? "राहुकाल, यमगंड और वर्ज्यम के समय को पंचांग कार्ड पर प्रदर्शित करें" : "Display Rahukaal and Yamaganda time windows on Panchang cards"}
            </p>
          </div>

          <button
            onClick={() => setCalendarPreferences({ showInauspiciousTimings: !calendarPreferences.showInauspiciousTimings })}
            className={cn(
              "w-11 h-6 rounded-full transition-colors relative duration-300 p-0.5 cursor-pointer shrink-0 shadow-2xs",
              calendarPreferences.showInauspiciousTimings ? "bg-primary" : "bg-muted-foreground/40"
            )}
          >
            <div
              className={cn(
                "w-5 h-5 bg-card rounded-full transition-transform duration-300 shadow-md",
                calendarPreferences.showInauspiciousTimings ? "translate-x-5" : "translate-x-0"
              )}
            />
          </button>
        </div>

        {/* Lunar Month System (Amanta vs Purnimanta) */}
        <div className="flex items-center justify-between pt-3 border-t border-border/80">
          <div className="space-y-0.5">
            <span className="text-xs font-black text-foreground flex items-center gap-1.5">
              <Moon size={14} className="text-primary" />
              {isHindi ? "अमान्त चंद्र मास प्रणाली" : "Lunar Month Calculation System"}
            </span>
            <p className="text-[11px] text-muted-foreground font-semibold">
              {calendarPreferences.useLunarMonths
                ? (isHindi ? "अमान्त प्रणाली (अमावस्या को महीना समाप्त होता है)" : "Amanta System (Month ends on Amavasya)")
                : (isHindi ? "पूर्णिमान्त प्रणाली (पूर्णिमा को महीना समाप्त होता है)" : "Purnimanta System (Month ends on Purnima)")}
            </p>
          </div>

          <button
            onClick={() => setCalendarPreferences({ useLunarMonths: !calendarPreferences.useLunarMonths })}
            className={cn(
              "w-11 h-6 rounded-full transition-colors relative duration-300 p-0.5 cursor-pointer shrink-0 shadow-2xs",
              calendarPreferences.useLunarMonths ? "bg-primary" : "bg-muted-foreground/40"
            )}
          >
            <div
              className={cn(
                "w-5 h-5 bg-card rounded-full transition-transform duration-300 shadow-md",
                calendarPreferences.useLunarMonths ? "translate-x-5" : "translate-x-0"
              )}
            />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
