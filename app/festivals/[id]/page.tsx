"use client";

import React, { use, useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Sparkles, BookOpen, Heart, CheckSquare, Sun, Share2, Printer } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { parseISO, format } from "date-fns";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import { FestivalBadge } from "@/components/shared/Badges";
import { getAllFestivalsForYear } from "@/utils/festivals";
import { useApp } from "@/context/AppContext";
import ShareModal from "@/components/shared/ShareModal";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function FestivalDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { t, language } = useLanguage();
  const { addRecentlyViewed, favorites, toggleFavorite } = useApp();
  const isHindi = language === "hi";

  const [isShareOpen, setIsShareOpen] = useState(false);

  // Track page navigation in recently viewed log
  useEffect(() => {
    if (id) {
      addRecentlyViewed(id);
    }
  }, [id, addRecentlyViewed]);

  // New Delhi default calculation coordinates
  const defaultLocation = {
    name: "New Delhi",
    latitude: 28.6139,
    longitude: 77.2090,
    timezone: "Asia/Kolkata",
  };

  // Determine year from the festival ID (e.g. holi-2026 or ekadashi-2026-07-10)
  const idParts = id.split("-");
  const lastPart = idParts[idParts.length - 1];
  let year = parseInt(lastPart, 10);
  
  if (isNaN(year) || year < 1000) {
    const yearMatch = id.match(/-(\d{4})-/);
    year = yearMatch ? parseInt(yearMatch[1], 10) : 2026;
  }

  // Dynamically calculate the target year's festivals to find the matched profile
  const festival = useMemo(() => {
    const yearlyMap = getAllFestivalsForYear(year, defaultLocation);
    const flattenedList = Object.values(yearlyMap).flat();
    return flattenedList.find((f) => f.id === id) || null;
  }, [id, year]);

  if (!festival) {
    return (
      <div className="flex flex-col items-center justify-center p-16 text-center space-y-4 select-none animate-fade-in">
        <p className="text-sm font-bold text-muted-foreground">
          {isHindi ? "त्योहार प्रोफ़ाइल नहीं मिली।" : "Festival profile not found."}
        </p>
        <Link 
          href="/festivals" 
          className="inline-flex items-center gap-1.5 px-4 py-2 hover:bg-muted active:scale-95 text-xs font-bold text-muted-foreground hover:text-foreground rounded-full transition-all duration-300 border border-border"
        >
          <ArrowLeft size={16} />
          <span>{isHindi ? "कैटलॉग पर वापस जाएं" : "Back to Catalog"}</span>
        </Link>
      </div>
    );
  }

  const parsedDate = parseISO(festival.date);
  const formattedDate = format(parsedDate, "EEEE, MMMM dd, yyyy");

  return (
    <div className="space-y-6 md:space-y-8 pb-20 animate-fade-in">
      {/* Back, Print & Share Action Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap no-print">
        <Link
          href="/festivals"
          className="inline-flex items-center gap-1.5 px-4 py-2 hover:bg-muted active:scale-95 text-xs font-bold text-muted-foreground hover:text-foreground rounded-full transition-all duration-300 border border-border select-none"
        >
          <ArrowLeft size={14} />
          <span>{isHindi ? "कैटलॉग पर वापस जाएं" : "Back to Catalog"}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 hover:bg-muted active:scale-95 text-xs font-bold text-muted-foreground hover:text-foreground rounded-full transition-all duration-300 border border-border cursor-pointer"
          >
            <Printer size={14} />
            <span>{isHindi ? "प्रिंट" : "Print"}</span>
          </button>
          <button
            onClick={() => setIsShareOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary/10 hover:bg-primary/15 text-primary border border-primary/20 rounded-full active:scale-95 text-xs font-bold transition-all duration-300 cursor-pointer"
          >
            <Share2 size={14} />
            <span>{isHindi ? "साझा करें" : "Share"}</span>
          </button>
        </div>
      </div>

      {/* Hero Header Card */}
      <Card className="rounded-3xl border-primary/20 bg-linear-to-b from-primary/5 to-transparent dark:from-primary/10 dark:to-transparent shadow-xs overflow-hidden">
        <CardContent className="p-6 md:p-8 space-y-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <FestivalBadge type={festival.type} />
          </div>

          <div className="flex justify-between items-start gap-4">
            <h1 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight leading-tight select-text">
              {festival.name[language]}
            </h1>
            
            <button
              onClick={() => toggleFavorite(festival.id)}
              className={cn(
                "p-2 rounded-full border transition-all hover:scale-110 active:scale-90 cursor-pointer shrink-0",
                favorites.includes(festival.id)
                  ? "bg-amber-500/10 border-amber-500/20 text-amber-500"
                  : "border-border text-muted-foreground/45 hover:text-foreground hover:bg-muted"
              )}
              aria-label="Toggle Favorite"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill={favorites.includes(festival.id) ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                className="w-5 h-5"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-4 text-sm font-semibold text-muted-foreground pt-3 border-t border-border/40 select-none">
            <span className="flex items-center gap-1.5">
              <Calendar size={16} className="text-primary" />
              {formattedDate}
            </span>
            {festival.muhurta && (
              <span className="flex items-center gap-1.5">
                <Clock size={16} className="text-primary" />
                {isHindi ? "पूजा मुहूर्त: " : "Puja Muhurta: "}{festival.muhurta}
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Grid Layout containing Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Description & Significance */}
        <div className="md:col-span-2 space-y-6">
          {/* Description */}
          <Card className="rounded-3xl border-border shadow-xs">
            <CardContent className="p-6 space-y-3">
              <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2 select-none">
                <BookOpen size={16} className="text-primary" />
                {isHindi ? "अवलोकन और इतिहास" : "Overview & History"}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-medium select-text">
                {festival.description[language]}
              </p>
            </CardContent>
          </Card>

          {/* Significance */}
          <Card className="rounded-3xl border-border shadow-xs">
            <CardContent className="p-6 space-y-3">
              <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2 select-none">
                <Heart size={16} className="text-primary" />
                {isHindi ? "आध्यात्मिक महत्व" : "Spiritual Significance"}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-medium select-text">
                {festival.significance[language]}
              </p>
            </CardContent>
          </Card>

          {/* Scriptural Story */}
          {festival.story && (
            <Card className="rounded-3xl border-border shadow-xs">
              <CardContent className="p-6 space-y-3">
                <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2 select-none">
                  <Sun size={16} className="text-primary" />
                  {isHindi ? "पौराणिक कथा और इतिहास" : "Scriptural Legend & Story"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-medium select-text">
                  {festival.story[language]}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Rituals list */}
        <div className="space-y-6">
          {festival.rituals.length > 0 && (
            <Card className="rounded-3xl border-border shadow-xs">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2 select-none">
                  <CheckSquare size={16} className="text-primary" />
                  {isHindi ? "पूजन विधि और अनुष्ठान" : "Rituals to Observe"}
                </h3>
                <ul className="space-y-3">
                  {festival.rituals.map((r: any, idx: number) => (
                    <li key={idx} className="flex gap-3 text-xs md:text-sm font-semibold text-muted-foreground leading-relaxed">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary text-[10px] font-extrabold shrink-0 mt-0.5 select-none">
                        {idx + 1}
                      </span>
                      <p className="select-text">{r[language] || r.en}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={festival.name[language]}
        subtitle={isHindi ? "हिन्दू त्योहार / व्रत विवरण" : "Hindu Festival Details"}
        detailsText={festival.description[language]}
        urlPath={`/festivals/${id}`}
      />
    </div>
  );
}
