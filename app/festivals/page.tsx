"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Calendar, ChevronRight, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { parseISO, format } from "date-fns";
import SectionHeader from "@/components/shared/SectionHeader";
import { FestivalBadge } from "@/components/shared/Badges";
import EmptyState from "@/components/shared/EmptyState";
import { useApp } from "@/context/AppContext";
import { getAllFestivalsForYear } from "@/utils/festivals";
import { useLanguage } from "@/hooks/useLanguage";

export default function FestivalsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "festival" | "vrat" | "holiday" | "favorites">("all");
  const { selectedLocation, selectedDate, favorites, toggleFavorite, addSearchQuery } = useApp();
  const { t, language } = useLanguage();
  const isHindi = language === "hi";

  const activeYear = selectedDate.getFullYear();

  // Dynamically calculate the entire year's festivals using the engine based on active city coordinates
  const festivalsData = useMemo(() => {
    const yearlyMap = getAllFestivalsForYear(activeYear, selectedLocation);
    return Object.values(yearlyMap).flat();
  }, [activeYear, selectedLocation]);

  const filteredFestivals = useMemo(() => {
    return festivalsData.filter((f) => {
      // 1. Category/Favorites filter
      let matchesTab = false;
      if (activeFilter === "favorites") {
        matchesTab = favorites.includes(f.id);
      } else {
        matchesTab = activeFilter === "all" || f.type.toLowerCase().includes(activeFilter);
      }
      
      // 2. Search query match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === "" ||
        f.name.en.toLowerCase().includes(query) ||
        (f.name.hi && f.name.hi.includes(query)) ||
        f.description.en.toLowerCase().includes(query) ||
        (f.description.hi && f.description.hi.includes(query));

      return matchesTab && matchesSearch;
    });
  }, [festivalsData, searchQuery, activeFilter, favorites]);

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      addSearchQuery(searchQuery.trim());
    }
  };

  const filterTabs = [
    { id: "all", label: { en: "All • सभी", hi: "सभी • All" } },
    { id: "festival", label: { en: "Festivals • त्योहार", hi: "त्योहार • Festivals" } },
    { id: "vrat", label: { en: "Vrats • व्रत", hi: "व्रत • Vrats" } },
    { id: "holiday", label: { en: "Holidays • अवकाश", hi: "अवकाश • Holidays" } },
    { id: "favorites", label: { en: "★ Favorites", hi: "★ पसंदीदा" } },
  ];

  return (
    <div className="space-y-6 md:space-y-8 pb-20 animate-fade-in">
      {/* Reusable Section Header */}
      <SectionHeader
        title={{ en: "Festivals & Vrats", hi: "व्रत और त्योहार" }}
        subtitle={{ en: "Search and filter all religious fasts and holidays", hi: "सभी धार्मिक उपवासों और छुट्टियों को खोजें और फ़िल्टर करें" }}
        category={{ en: "Year 2026 Catalog", hi: "वर्ष २०२६ कैटलॉग" }}
        language={language}
        className="pt-2"
      />

      {/* Search and Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center select-none">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input
            type="text"
            placeholder={language === "en" ? "Search festivals, vrats, or keywords..." : "त्योहार, व्रत या कीवर्ड खोजें..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            className="w-full pl-11 pr-4 py-3 bg-white dark:bg-card border border-border focus:border-primary/50 rounded-full text-sm font-semibold shadow-2xs outline-hidden transition-all duration-300 focus:ring-2 focus:ring-primary/10"
          />
        </div>

        {/* Tab Filters */}
        <div className="flex gap-1.5 p-1 bg-white/65 dark:bg-card/40 border border-border backdrop-blur-xs rounded-full shadow-2xs overflow-x-auto max-w-full">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 active:scale-95 whitespace-nowrap cursor-pointer",
                activeFilter === tab.id
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
              )}
            >
              {tab.label[language]}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredFestivals.length > 0 ? (
          filteredFestivals.map((fest) => {
            const parsedDate = parseISO(fest.date);
            const formattedDate = format(parsedDate, "dd MMM yyyy");
            const isFav = favorites.includes(fest.id);

            return (
              <div key={fest.id} className="relative group">
                <Link href={`/festivals/${fest.id}`} className="block h-full">
                  <Card className="rounded-3xl border-border overflow-hidden transition-all duration-300 hover:border-primary/40 hover:-translate-y-1 shadow-2xs hover:shadow-md bg-white dark:bg-card/50 h-full">
                    <CardContent className="p-5 flex items-center justify-between gap-4 h-full">
                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <FestivalBadge type={fest.type} />
                          <span className="flex items-center gap-1 text-[10px] text-muted-foreground font-semibold">
                            <Calendar size={12} />
                            {formattedDate}
                          </span>
                        </div>

                        <h3 className="text-base font-extrabold text-foreground group-hover:text-primary transition-colors duration-300 truncate">
                          {fest.name[language]}
                        </h3>

                        <p className="text-xs text-muted-foreground line-clamp-1 font-medium">
                          {fest.description[language]}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleFavorite(fest.id);
                          }}
                          className={cn(
                            "p-2 rounded-full border transition-all hover:scale-110 active:scale-90 cursor-pointer",
                            isFav
                              ? "bg-amber-500/10 border-amber-500/20 text-amber-500"
                              : "border-border text-muted-foreground/45 hover:text-foreground hover:bg-muted"
                          )}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill={isFav ? "currentColor" : "none"}
                            stroke="currentColor"
                            strokeWidth="2"
                            className="w-4 h-4"
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        </button>

                        <div className="p-2 border border-border group-hover:border-primary/20 text-muted-foreground group-hover:text-primary rounded-full transition-all duration-300 group-hover:scale-105">
                          <ChevronRight size={16} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            );
          })
        ) : (
          <div className="col-span-2 pt-4">
            <EmptyState
              title={language === "en" ? "No festivals found" : "कोई त्योहार नहीं मिला"}
              description={language === "en" ? "Try adjusting your search query, toggling favorites, or switching filters." : "कृपया अपनी खोज बदलें या पसंदीदा फ़िल्टर बदलें।"}
              icon={Sparkles}
            />
          </div>
        )}
      </div>
    </div>
  );
}
