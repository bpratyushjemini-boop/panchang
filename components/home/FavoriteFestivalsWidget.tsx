"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Star, Calendar, ChevronRight, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useApp } from "@/context/AppContext";
import { getAllFestivalsForYear } from "@/utils/festivals";
import { FestivalBadge } from "@/components/shared/Badges";
import { parseISO, format, differenceInDays } from "date-fns";

export default function FavoriteFestivalsWidget() {
  const { favorites, toggleFavorite, selectedLocation, selectedDate, language } = useApp();
  const isHindi = language === "hi";

  const currentYear = selectedDate.getFullYear();

  // Find all favorited festivals/vrats across the current year map
  const favoriteItems = useMemo(() => {
    if (!favorites || favorites.length === 0) return [];

    const yearlyMap = getAllFestivalsForYear(currentYear, selectedLocation);
    const flattened = Object.values(yearlyMap).flat();

    const matched = flattened.filter((item) => favorites.includes(item.id));
    
    // Sort by date ascending
    return matched.sort((a, b) => a.date.localeCompare(b.date));
  }, [favorites, currentYear, selectedLocation]);

  if (!favorites || favorites.length === 0) {
    return (
      <Card className="rounded-3xl border-border/50 border-dashed bg-muted/10 dark:bg-card/10">
        <CardContent className="p-5 flex flex-col items-center justify-center text-center space-y-2.5 select-none">
          <div className="p-2.5 rounded-full bg-amber-500/8 text-amber-500">
            <Star size={18} className="fill-amber-500/20" />
          </div>
          <h4 className="text-xs font-bold text-foreground">
            {isHindi ? "कोई पसंदीदा त्योहार नहीं जोड़ा गया" : "No Favorite Festivals Added"}
          </h4>
          <p className="text-[10.5px] font-medium text-muted-foreground/70 max-w-xs leading-relaxed">
            {isHindi 
              ? "त्योहार या व्रत कार्ड पर स्टार आइकन (★) दबाकर उन्हें यहाँ पिन करें।"
              : "Star (★) any festival or vrat in the catalog to pin them here for quick tracking."}
          </p>
          <Link
            href="/festivals"
            className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/8 hover:bg-primary/15 text-primary border border-primary/15 rounded-full text-[10.5px] font-bold transition-all duration-300 active:scale-95 cursor-pointer"
          >
            <Sparkles size={11} />
            <span>{isHindi ? "कैटलॉग देखें" : "Explore Catalog"}</span>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-3xl border-accent/20 bg-card shadow-paper overflow-hidden select-none">
      <CardContent className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-xl bg-accent/10 text-accent">
              <Star size={14} className="fill-accent" />
            </div>
            <div>
              <h3 className="text-[11px] font-bold text-foreground uppercase tracking-wider">
                {isHindi ? "पसंद के व्रत और त्योहार" : "Favorite Festivals & Vrats"}
              </h3>
              <p className="text-[9.5px] font-medium text-muted-foreground/70">
                {isHindi ? `${favoriteItems.length} पसंदीदा आइटम ट्रैक किए गए` : `${favoriteItems.length} saved favorites`}
              </p>
            </div>
          </div>

          <Link
            href="/festivals"
            className="text-[10.5px] font-semibold text-accent hover:underline flex items-center gap-0.5 transition-colors"
          >
            <span>{isHindi ? "सभी देखें" : "View All"}</span>
            <ChevronRight size={11} />
          </Link>
        </div>

        {/* Favorite list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {favoriteItems.map((item) => {
            const parsedDate = parseISO(item.date);
            const formattedDate = format(parsedDate, "dd MMM yyyy");
            const daysRem = differenceInDays(parsedDate, selectedDate);
            const isToday = daysRem === 0;

            return (
              <div
                key={item.id}
                className="group relative p-3 bg-card border border-border/50 hover:border-accent/30 rounded-2xl transition-all duration-300 hover:shadow-sm flex items-center justify-between gap-3"
              >
                <Link href={`/festivals/${item.id}`} className="flex-1 min-w-0">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <FestivalBadge type={item.type} />
                      {isToday ? (
                        <span className="text-[8.5px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                          {isHindi ? "आज है!" : "Today!"}
                        </span>
                      ) : daysRem > 0 ? (
                        <span className="text-[8.5px] font-medium text-muted-foreground/60">
                          {isHindi ? `${daysRem} दिन शेष` : `${daysRem} days away`}
                        </span>
                      ) : (
                        <span className="text-[8.5px] font-medium text-muted-foreground/40">
                          {isHindi ? "बीत चुका" : "Passed"}
                        </span>
                      )}
                    </div>

                    <h4 className="text-[11.5px] font-bold text-foreground group-hover:text-accent transition-colors truncate">
                      {item.name[language]}
                    </h4>

                    <div className="flex items-center gap-1 text-[9.5px] font-medium text-muted-foreground/60">
                      <Calendar size={10} className="shrink-0" />
                      <span>{formattedDate}</span>
                    </div>
                  </div>
                </Link>

                <button
                  onClick={() => toggleFavorite(item.id)}
                  title={isHindi ? "पसंदीदा से हटाएं" : "Remove from favorites"}
                  className="p-1.5 text-accent hover:text-rose-500 transition-all duration-300 rounded-full hover:bg-muted shrink-0 cursor-pointer opacity-60 hover:opacity-100"
                >
                  <Star size={13} className="fill-accent" />
                </button>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
