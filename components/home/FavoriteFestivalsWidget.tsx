"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Star, Calendar, ChevronRight, Heart, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useApp } from "@/context/AppContext";
import { getAllFestivalsForYear } from "@/utils/festivals";
import { FestivalBadge } from "@/components/shared/Badges";
import { parseISO, format, differenceInDays } from "date-fns";
import { cn } from "@/lib/utils";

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
      <Card className="rounded-3xl border-border border-dashed bg-muted/20 dark:bg-card/20 shadow-2xs">
        <CardContent className="p-5 flex flex-col items-center justify-center text-center space-y-2 select-none">
          <div className="p-2.5 rounded-full bg-amber-500/10 text-amber-500">
            <Star size={20} className="fill-amber-500/30" />
          </div>
          <h4 className="text-xs font-extrabold text-foreground">
            {isHindi ? "कोई पसंदीदा त्योहार नहीं जोड़ा गया" : "No Favorite Festivals Added"}
          </h4>
          <p className="text-[11px] font-semibold text-muted-foreground max-w-xs">
            {isHindi 
              ? "त्योहार या व्रत कार्ड पर स्टार आइकन (★) दबाकर उन्हें यहाँ पिन करें।"
              : "Star (★) any festival or vrat in the catalog to pin them here for quick tracking."}
          </p>
          <Link
            href="/festivals"
            className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 rounded-full text-[11px] font-extrabold transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <Sparkles size={12} />
            <span>{isHindi ? "कैटलॉग देखें" : "Explore Catalog"}</span>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-3xl border-amber-500/20 bg-linear-to-br from-amber-500/5 via-transparent to-transparent dark:from-amber-500/10 shadow-2xs overflow-hidden select-none">
      <CardContent className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-500/15 text-amber-500">
              <Star size={16} className="fill-amber-500" />
            </div>
            <div>
              <h3 className="text-xs font-extrabold text-foreground uppercase tracking-wider">
                {isHindi ? "पसंद के व्रत और त्योहार" : "Favorite Festivals & Vrats"}
              </h3>
              <p className="text-[10px] font-semibold text-muted-foreground">
                {isHindi ? `${favoriteItems.length} पसंदीदा आइटम ट्रैक किए गए` : `${favoriteItems.length} saved favorites`}
              </p>
            </div>
          </div>

          <Link
            href="/festivals"
            className="text-[11px] font-extrabold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
          >
            <span>{isHindi ? "सभी देखें" : "View All"}</span>
            <ChevronRight size={12} />
          </Link>
        </div>

        {/* Favorite list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {favoriteItems.map((item) => {
            const parsedDate = parseISO(item.date);
            const formattedDate = format(parsedDate, "dd MMM yyyy");
            const daysRem = differenceInDays(parsedDate, selectedDate);
            const isToday = daysRem === 0;

            return (
              <div
                key={item.id}
                className="group relative p-3 bg-white dark:bg-card border border-border/80 hover:border-amber-500/40 rounded-2xl transition-all duration-300 shadow-2xs hover:shadow-xs flex items-center justify-between gap-3"
              >
                <Link href={`/festivals/${item.id}`} className="flex-1 min-w-0">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <FestivalBadge type={item.type} />
                      {isToday ? (
                        <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          {isHindi ? "आज है!" : "Today!"}
                        </span>
                      ) : daysRem > 0 ? (
                        <span className="text-[9px] font-bold text-muted-foreground">
                          {isHindi ? `${daysRem} दिन शेष` : `${daysRem} days away`}
                        </span>
                      ) : (
                        <span className="text-[9px] font-bold text-muted-foreground/60">
                          {isHindi ? "बीत चुका" : "Passed"}
                        </span>
                      )}
                    </div>

                    <h4 className="text-xs font-extrabold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors truncate">
                      {item.name[language]}
                    </h4>

                    <div className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground">
                      <Calendar size={11} className="shrink-0" />
                      <span>{formattedDate}</span>
                    </div>
                  </div>
                </Link>

                <button
                  onClick={() => toggleFavorite(item.id)}
                  title={isHindi ? "पसंदीदा से हटाएं" : "Remove from favorites"}
                  className="p-1.5 text-amber-500 hover:text-rose-500 transition-colors rounded-full hover:bg-muted shrink-0 cursor-pointer"
                >
                  <Star size={14} className="fill-amber-500" />
                </button>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
