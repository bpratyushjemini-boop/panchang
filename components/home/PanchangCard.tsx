"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Sun, Sunset, Compass, CalendarRange } from "lucide-react";

interface PanchangData {
  tithi: string;
  tithiHindi: string;
  tithiEndTime: string;
  paksha: string;
  pakshaHindi: string;
  maas: string;
  maasHindi: string;
  samvatVikram: number;
  samvatShaka: number;
  sunrise: string;
  sunset: string;
}

const MOCK_PANCHANG: PanchangData = {
  tithi: "Shukla Saptami (7th)",
  tithiHindi: "शुक्ल पक्ष - सप्तमी (७)",
  tithiEndTime: "04:32 PM",
  paksha: "Shukla (Waxing)",
  pakshaHindi: "शुक्ल पक्ष",
  maas: "Shravana",
  maasHindi: "श्रावण",
  samvatVikram: 2083,
  samvatShaka: 1948,
  sunrise: "05:38 AM",
  sunset: "07:19 PM",
};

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
    <div className="flex items-center gap-2.5">
      <div className="shrink-0">{icon}</div>
      <div className="min-w-0">
        <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-[0.08em] block leading-none">
          {label}
        </span>
        <span className="text-xs font-bold text-foreground mt-1 block leading-none">
          {value}
        </span>
      </div>
    </div>
  );
}

export default function PanchangCard() {
  return (
    <Card className="rounded-3xl border-primary/15 bg-linear-to-b from-primary/4 to-transparent dark:from-primary/8 dark:to-transparent shadow-subtle overflow-hidden animate-slide-up">
      {/* Section Label */}
      <div className="px-6 pt-5 pb-1">
        <h2 className="text-[11px] font-bold text-primary uppercase tracking-[0.14em] flex items-center gap-1.5">
          <Compass size={13} strokeWidth={2.2} />
          Today's Panchang • आज का पंचांग
        </h2>
      </div>

      <CardContent className="px-6 pb-6 pt-3 space-y-5">
        {/* Core Lunar Parameters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="space-y-1.5">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-[0.08em] block">
              Tithi / तिथि
            </span>
            <p className="text-[17px] font-extrabold text-foreground leading-snug">
              {MOCK_PANCHANG.tithi}
            </p>
            <span className="text-[10px] text-muted-foreground font-medium block leading-relaxed">
              {MOCK_PANCHANG.tithiHindi} · Ends at {MOCK_PANCHANG.tithiEndTime}
            </span>
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-[0.08em] block">
              Maas / मास
            </span>
            <p className="text-[17px] font-extrabold text-foreground leading-snug">
              {MOCK_PANCHANG.maas}
            </p>
            <span className="text-[10px] text-muted-foreground font-medium block">
              {MOCK_PANCHANG.maasHindi}
            </span>
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-[0.08em] block">
              Paksha / पक्ष
            </span>
            <p className="text-[17px] font-extrabold text-foreground leading-snug">
              {MOCK_PANCHANG.paksha}
            </p>
            <span className="text-[10px] text-muted-foreground font-medium block">
              {MOCK_PANCHANG.pakshaHindi}
            </span>
          </div>
        </div>

        {/* Separator */}
        <div className="h-px bg-border/60" />

        {/* Sunrise/Sunset and Samvat */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-3">
          <MiniStat
            icon={<Sun size={16} className="text-amber-500 stroke-[2px]" />}
            label="Sunrise"
            value={MOCK_PANCHANG.sunrise}
          />
          <MiniStat
            icon={<Sunset size={16} className="text-orange-500 stroke-[2px]" />}
            label="Sunset"
            value={MOCK_PANCHANG.sunset}
          />
          <MiniStat
            icon={<CalendarRange size={16} className="text-primary stroke-[2px]" />}
            label="Vikram Samvat"
            value={MOCK_PANCHANG.samvatVikram}
          />
          <MiniStat
            icon={<CalendarRange size={16} className="text-muted-foreground stroke-[2px]" />}
            label="Shaka Samvat"
            value={MOCK_PANCHANG.samvatShaka}
          />
        </div>
      </CardContent>
    </Card>
  );
}
