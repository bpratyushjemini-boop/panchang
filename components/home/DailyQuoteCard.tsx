"use client";

import React, { useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Quote } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { useApp } from "@/context/AppContext";
import quotesData from "@/data/quotes.json";

export default function DailyQuoteCard() {
  const { selectedDate, language } = useApp();
  const isHindi = language === "hi";

  const quote = useMemo(() => {
    if (!quotesData || quotesData.length === 0) return null;
    // Select quote using stable date hashing
    const index = selectedDate.getDate() % quotesData.length;
    return quotesData[index];
  }, [selectedDate]);

  if (!quote) return null;

  return (
    <Card className="rounded-3xl border-primary/10 bg-linear-to-r from-primary/3 via-transparent to-transparent shadow-subtle overflow-hidden select-none animate-slide-up">
      <CardContent className="p-6 relative flex flex-col justify-between gap-4">
        {/* Decorative Quote Icon */}
        <Quote className="absolute right-4 top-4 text-primary/10 w-16 h-16 pointer-events-none stroke-[1.2px]" />

        <div className="space-y-3 relative z-10">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase tracking-[0.14em]">
            <BookOpen size={12} strokeWidth={2.2} />
            {isHindi ? "दैनिक स्वाध्याय" : "Daily Quote"}
          </div>

          <p className="text-sm md:text-base font-extrabold text-foreground italic leading-relaxed select-text">
            “{quote.text[language]}”
          </p>
        </div>

        <span className="text-[11px] font-bold text-primary self-end select-text bg-primary/8 px-3 py-1 rounded-full border border-primary/10">
          — {quote.source[language]}
        </span>
      </CardContent>
    </Card>
  );
}
