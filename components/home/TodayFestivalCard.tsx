"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Clock } from "lucide-react";

interface FestivalData {
  name: string;
  nameHindi: string;
  type: string;
  description: string;
  descriptionHindi: string;
  muhurta: string;
}

const MOCK_TODAY_FESTIVAL: FestivalData = {
  name: "Haryali Teej",
  nameHindi: "हरियाली तीज",
  type: "Vrat & Festival",
  description: "A major monsoon festival celebrated by women for marital bliss and family well-being, commemorating the sacred union of Shiva and Parvati.",
  descriptionHindi: "अखंड सौभाग्य और सुख-समृद्धि का पावन पर्व, जो भगवान शिव और माता पार्वती के पुनर्मिलन की याद में मनाया जाता है।",
  muhurta: "06:15 – 08:45 AM",
};

export default function TodayFestivalCard() {
  return (
    <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-subtle overflow-hidden group hover:border-primary/20 transition-colors duration-300 animate-slide-up stagger-1">
      {/* Section Label */}
      <div className="px-6 pt-5 pb-1">
        <h2 className="text-[11px] font-bold text-primary uppercase tracking-[0.14em] flex items-center gap-1.5">
          <Sparkles size={13} strokeWidth={2.2} />
          Today's Festival · आज का त्योहार
        </h2>
      </div>

      <CardContent className="px-6 pb-6 pt-3 space-y-4">
        {/* Title and Type Badge */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[17px] font-extrabold text-foreground leading-snug">
              {MOCK_TODAY_FESTIVAL.name}
            </h3>
            <span className="text-xs font-medium text-muted-foreground mt-0.5 block">
              {MOCK_TODAY_FESTIVAL.nameHindi}
            </span>
          </div>
          <span className="text-[10px] font-bold bg-primary/8 text-primary border border-primary/15 px-2.5 py-1 rounded-full uppercase tracking-wider shrink-0 mt-0.5">
            {MOCK_TODAY_FESTIVAL.type}
          </span>
        </div>

        {/* Description */}
        <p className="text-[13px] font-medium text-muted-foreground leading-relaxed">
          {MOCK_TODAY_FESTIVAL.description}
        </p>
        <p className="text-[11px] font-medium text-muted-foreground/70 leading-relaxed italic">
          {MOCK_TODAY_FESTIVAL.descriptionHindi}
        </p>

        {/* Muhurta */}
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground bg-muted/50 px-3.5 py-2.5 rounded-xl border border-border/60 w-fit select-none">
          <Clock size={13} className="text-primary shrink-0" />
          <span>Puja Muhurta: {MOCK_TODAY_FESTIVAL.muhurta}</span>
        </div>
      </CardContent>
    </Card>
  );
}
