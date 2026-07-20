"use client";

import React from "react";
import PanchangCalendar from "@/components/calendar/PanchangCalendar";
import SectionHeader from "@/components/shared/SectionHeader";
import { useApp } from "@/context/AppContext";

export default function CalendarPage() {
  const { language } = useApp();

  return (
    <div className="space-y-6 md:space-y-8 animate-fade-in">
      {/* Reusable Section Header */}
      <SectionHeader
        title={{ en: "Calendar", hi: "कैलेंडर" }}
        subtitle={{ en: "Select dates to view daily tithi and fasts", hi: "दैनिक तिथि और व्रत देखने के लिए तिथियां चुनें" }}
        category={{ en: "Interactive Vedic Grid", hi: "इंटरैक्टिव वैदिक ग्रिड" }}
        language={language}
        className="pt-2"
      />

      {/* Main Monthly Calendar & Daily Detail Widgets */}
      <PanchangCalendar />
    </div>
  );
}
