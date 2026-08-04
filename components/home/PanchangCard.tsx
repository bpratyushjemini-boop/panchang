"use client";

import React, { useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Sun, Sunset, Compass, CalendarRange } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { useApp } from "@/context/AppContext";
import { calculatePanchang } from "@/utils/panchang";

/** Reusable stat block for the bottom grid */
function MiniStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-muted/30 border border-border/40 hover:border-border/70 transition-all duration-300">
      <div className="shrink-0 p-1.5 rounded-lg bg-card">{icon}</div>
      <div className="min-w-0">
        <span className="text-[9.5px] text-muted-foreground font-semibold uppercase tracking-[0.1em] block leading-none">
          {label}
        </span>
        <span className="text-xs font-bold text-foreground mt-1 block leading-none select-text">
          {value}
        </span>
      </div>
    </div>
  );
}

export default function PanchangCard() {
  const { selectedDate, selectedLocation } = useApp();
  const { t, language } = useLanguage();
  const isHindi = language === "hi";

  // Calculate live panchang data from the engine for the selected date and city coordinates
  const panchang = useMemo(() => {
    return calculatePanchang(selectedDate, selectedLocation);
  }, [selectedDate, selectedLocation]);

  return (
    <Card className="rounded-3xl border border-border/80 bg-card shadow-paper overflow-hidden animate-slide-up select-none">
      {/* Section Label */}
      <div className="px-6 pt-5 pb-1">
        <h2 className="text-[10.5px] font-black text-primary uppercase tracking-[0.14em] flex items-center gap-1.5">
          <Compass size={13} strokeWidth={2.2} />
          {t("home.todayPanchang")}
        </h2>
      </div>

      <CardContent className="px-6 pb-6 pt-3 space-y-5">
        {/* Core Lunar Parameters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="space-y-1.5">
            <span className="text-[9.5px] font-bold text-muted-foreground uppercase tracking-[0.12em] block">
              {t("home.tithi")}
            </span>
            <p className="text-lg md:text-xl font-black text-foreground leading-snug select-text">
              {isHindi ? panchang.tithi.hindiName : panchang.tithi.name}
            </p>
            <span className="text-[10px] text-muted-foreground/80 font-medium block leading-relaxed select-text">
              {isHindi 
                ? `समाप्ति समय: ${panchang.tithi.endTime || "--:--"}` 
                : `Ends at ${panchang.tithi.endTime || "--:--"}`}
            </span>
          </div>

          <div className="space-y-1.5">
            <span className="text-[9.5px] font-bold text-muted-foreground uppercase tracking-[0.12em] block">
              {t("home.maas")}
            </span>
            <p className="text-lg md:text-xl font-black text-foreground leading-snug select-text">
              {isHindi ? panchang.maas.hindiName : panchang.maas.name}
            </p>
            <span className="text-[10px] text-muted-foreground/80 font-medium block">
              {isHindi ? "वैदिक मास" : "Vedic Month"}
            </span>
          </div>

          <div className="space-y-1.5">
            <span className="text-[9.5px] font-bold text-muted-foreground uppercase tracking-[0.12em] block">
              {t("home.paksha")}
            </span>
            <p className="text-lg md:text-xl font-black text-foreground leading-snug select-text flex items-center gap-1.5">
              <span className="text-lg">{panchang.lunarPhase.icon}</span>
              <span>{isHindi ? panchang.paksha.hindiName : `${panchang.paksha.name} Paksha`}</span>
            </p>
            <span className="text-[10px] text-muted-foreground/80 font-medium block select-text leading-relaxed">
              {isHindi 
                ? `${panchang.lunarPhase.name.hi} (${panchang.lunarPhase.illumination}% प्रकाशित)` 
                : `${panchang.lunarPhase.name.en} (${panchang.lunarPhase.illumination}% illuminated)`}
            </span>
          </div>
        </div>

        {/* Separator */}
        <div className="h-px bg-border/60" />

        {/* Sunrise/Sunset and Samvat */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <MiniStat
            icon={<Sun size={15} className="text-amber-500 stroke-[2px]" />}
            label={t("home.sunrise")}
            value={panchang.sunrise}
          />
          <MiniStat
            icon={<Sunset size={15} className="text-amber-700 dark:text-amber-400 stroke-[2px]" />}
            label={t("home.sunset")}
            value={panchang.sunset}
          />
          <MiniStat
            icon={<CalendarRange size={15} className="text-primary stroke-[2px]" />}
            label={t("home.vikramSamvat")}
            value={panchang.samvat.vikram}
          />
          <MiniStat
            icon={<CalendarRange size={15} className="text-muted-foreground stroke-[2px]" />}
            label={t("home.shakaSamvat")}
            value={panchang.samvat.shaka}
          />
        </div>
      </CardContent>
    </Card>
  );
}
