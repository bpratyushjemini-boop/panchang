"use client";

import React, { useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Clock, Compass, HelpCircle } from "lucide-react";
import { FestivalBadge } from "@/components/shared/Badges";
import { useLanguage } from "@/hooks/useLanguage";
import { useApp } from "@/context/AppContext";
import { getFestivalsForDate } from "@/utils/festivals";
import { calculatePanchang } from "@/utils/panchang";

export default function TodayFestivalCard() {
  const { selectedDate, selectedLocation } = useApp();
  const { t, language } = useLanguage();
  const isHindi = language === "hi";

  // Fetch calculated festivals for the selected date
  const festivalList = useMemo(() => {
    return getFestivalsForDate(selectedDate, selectedLocation);
  }, [selectedDate, selectedLocation]);

  const activeFestival = festivalList[0] || null;

  // Calculate generic panchang terms for secondary info display
  const panchang = useMemo(() => {
    return calculatePanchang(selectedDate, selectedLocation);
  }, [selectedDate, selectedLocation]);

  return (
    <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-subtle overflow-hidden group hover:border-primary/20 transition-all duration-300 animate-slide-up stagger-1 select-none">
      {/* Section Label */}
      <div className="px-6 pt-5 pb-1">
        <h2 className="text-[11px] font-bold text-primary uppercase tracking-[0.14em] flex items-center gap-1.5">
          <Sparkles size={13} strokeWidth={2.2} />
          {t("home.todayFestival")}
        </h2>
      </div>

      <CardContent className="px-6 pb-6 pt-3 space-y-4">
        {activeFestival ? (
          /* Active Festival State */
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[17px] font-extrabold text-foreground leading-snug select-text">
                  {activeFestival.name[language] || activeFestival.name.en}
                </h3>
                <span className="text-xs font-semibold text-muted-foreground mt-0.5 block select-text">
                  {isHindi ? activeFestival.name.en : activeFestival.name.hi}
                </span>
              </div>
              <FestivalBadge type={activeFestival.type} className="mt-0.5" />
            </div>

            <p className="text-[13px] font-semibold text-muted-foreground leading-relaxed select-text">
              {activeFestival.description[language] || activeFestival.description.en}
            </p>
            
            {activeFestival.significance && (
              <p className="text-[11px] font-medium text-muted-foreground/60 leading-relaxed italic select-text">
                {activeFestival.significance[language] || activeFestival.significance.en}
              </p>
            )}

            {activeFestival.muhurta && (
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground bg-muted/50 px-3.5 py-2.5 rounded-xl border border-border/60 w-fit select-text">
                <Clock size={13} className="text-primary shrink-0" />
                <span>
                  {isHindi 
                    ? `पूजा मुहूर्त: ${activeFestival.muhurta}` 
                    : `Puja Muhurta: ${activeFestival.muhurta}`}
                </span>
              </div>
            )}
          </>
        ) : (
          /* Fallback: Nakshatra and Yoga details for standard lunar days */
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[17px] font-extrabold text-foreground leading-snug">
                  {isHindi ? "नक्षत्र और योग" : "Nakshatra & Yoga"}
                </h3>
                <span className="text-xs font-semibold text-muted-foreground mt-0.5 block">
                  {isHindi ? "दैनिक वैदिक प्रभाव" : "Daily Vedic Influence"}
                </span>
              </div>
              <FestivalBadge type="day" className="mt-0.5" />
            </div>

            <div className="grid grid-cols-2 gap-4 bg-muted/30 p-4 rounded-2xl border border-border/40 select-text">
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider block">
                  {isHindi ? "नक्षत्र" : "Nakshatra"}
                </span>
                <p className="text-sm font-extrabold text-foreground">
                  {isHindi ? panchang.nakshatra.hindiName : panchang.nakshatra.name}
                </p>
                <span className="text-[10px] text-muted-foreground font-semibold block">
                  {isHindi ? `समाप्ति: ${panchang.nakshatra.endTime || "--:--"}` : `Ends at ${panchang.nakshatra.endTime || "--:--"}`}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider block">
                  {isHindi ? "योग" : "Yoga"}
                </span>
                <p className="text-sm font-extrabold text-foreground">
                  {isHindi ? panchang.yoga.hindiName : panchang.yoga.name}
                </p>
                <span className="text-[10px] text-muted-foreground font-semibold block">
                  {isHindi ? `समाप्ति: ${panchang.yoga.endTime || "--:--"}` : `Ends at ${panchang.yoga.endTime || "--:--"}`}
                </span>
              </div>
            </div>

            <p className="text-[11px] font-medium text-muted-foreground/80 leading-relaxed italic">
              {isHindi
                ? `आज एक शांतिपूर्ण दिन है। दैनिक दिनचर्या और नित्य कर्म करने के लिए यह अनुकूल समय है।`
                : `Today is a peaceful lunar day. Excellent window for standard daily duties and meditation.`}
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
