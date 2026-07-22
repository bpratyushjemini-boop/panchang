"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Search, X, History, Sparkles, Calendar, ChevronRight, Star } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getAllFestivalsForYear } from "@/utils/festivals";
import { FestivalBadge } from "@/components/shared/Badges";
import { parseISO, format } from "date-fns";
import { cn } from "@/lib/utils";

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const {
    language,
    selectedLocation,
    selectedDate,
    favorites,
    toggleFavorite,
    searchHistory,
    addSearchQuery,
    clearSearchHistory,
  } = useApp();

  const isHindi = language === "hi";
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "festival" | "vrat" | "favorites">("all");

  // Global shortcut (Ctrl+K or Command+K or /) listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open search modal (handled by parent or custom event)
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const currentYear = selectedDate.getFullYear();

  const allFestivals = useMemo(() => {
    const yearlyMap = getAllFestivalsForYear(currentYear, selectedLocation);
    return Object.values(yearlyMap).flat();
  }, [currentYear, selectedLocation]);

  const searchResults = useMemo(() => {
    const cleanQuery = query.toLowerCase().trim();
    if (!cleanQuery && activeFilter === "all") return [];

    return allFestivals.filter((item) => {
      // 1. Tab filter
      let matchesTab = false;
      if (activeFilter === "favorites") {
        matchesTab = favorites.includes(item.id);
      } else {
        matchesTab = activeFilter === "all" || item.type.toLowerCase().includes(activeFilter);
      }

      // 2. Query filter
      if (!cleanQuery) return matchesTab;

      const matchesNameEn = item.name.en.toLowerCase().includes(cleanQuery);
      const matchesNameHi = item.name.hi ? item.name.hi.includes(cleanQuery) : false;
      const matchesDescEn = item.description?.en ? item.description.en.toLowerCase().includes(cleanQuery) : false;
      const matchesDescHi = item.description?.hi ? item.description.hi.includes(cleanQuery) : false;

      return matchesTab && (matchesNameEn || matchesNameHi || matchesDescEn || matchesDescHi);
    });
  }, [allFestivals, query, activeFilter, favorites]);

  const handleSelectResult = (item: any) => {
    if (query.trim()) {
      addSearchQuery(query.trim());
    }
    onClose();
  };

  const handleHistoryChipClick = (historyQuery: string) => {
    setQuery(historyQuery);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in select-none">
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Box */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] z-10 animate-scale-in">
        {/* Search Header Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border/80 bg-slate-50/50 dark:bg-slate-900/20">
          <Search size={18} className="text-primary shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder={isHindi ? "त्योहार, एकादशी व्रत या विषय खोजें..." : "Search festivals, vrats, or tithis..."}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim()) {
                addSearchQuery(query.trim());
              }
            }}
            className="flex-1 bg-transparent text-sm font-bold text-foreground placeholder:text-muted-foreground outline-hidden"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted"
            >
              <X size={14} />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-bold text-muted-foreground hover:text-foreground border border-border rounded-lg bg-muted/30"
          >
            Esc
          </button>
        </div>

        {/* Filters Bar */}
        <div className="flex items-center gap-1.5 px-4 py-2 bg-muted/20 border-b border-border/60 overflow-x-auto">
          {[
            { id: "all", label: { en: "All", hi: "सभी" } },
            { id: "festival", label: { en: "Festivals", hi: "त्योहार" } },
            { id: "vrat", label: { en: "Vrats", hi: "व्रत" } },
            { id: "favorites", label: { en: "★ Favorites", hi: "★ पसंदीदा" } },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={cn(
                "px-3 py-1 rounded-full text-[11px] font-extrabold transition-all active:scale-95 cursor-pointer whitespace-nowrap",
                activeFilter === tab.id
                  ? "bg-primary text-primary-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              {tab.label[language]}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Search History Section if query is empty */}
          {!query && searchHistory.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[10px] font-extrabold text-muted-foreground uppercase tracking-wider">
                  <History size={12} className="text-primary" />
                  {isHindi ? "हाल के खोज इतिहास" : "Recent Searches"}
                </span>
                <button
                  onClick={clearSearchHistory}
                  className="text-[9px] font-bold text-rose-500 hover:underline cursor-pointer"
                >
                  {isHindi ? "साफ़ करें" : "Clear"}
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {searchHistory.map((hQuery, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleHistoryChipClick(hQuery)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-muted/40 hover:bg-primary/10 hover:text-primary border border-border/60 hover:border-primary/30 rounded-xl text-[11px] font-bold text-foreground transition-all cursor-pointer"
                  >
                    <Search size={10} />
                    <span>{hQuery}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results List */}
          {searchResults.length > 0 ? (
            <div className="space-y-2">
              <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-wider block">
                {isHindi ? `${searchResults.length} परिणाम मिले` : `${searchResults.length} results found`}
              </span>

              <div className="space-y-2">
                {searchResults.map((item) => {
                  const parsedDate = parseISO(item.date);
                  const formattedDate = format(parsedDate, "dd MMM yyyy");
                  const isFav = favorites.includes(item.id);

                  return (
                    <div
                      key={item.id}
                      className="group flex items-center justify-between p-3 bg-white dark:bg-card/60 hover:bg-muted/40 border border-border hover:border-primary/30 rounded-2xl transition-all cursor-pointer"
                    >
                      <Link
                        href={`/festivals/${item.id}`}
                        onClick={() => handleSelectResult(item)}
                        className="flex-1 min-w-0 mr-2"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <FestivalBadge type={item.type} />
                          <span className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground">
                            <Calendar size={11} />
                            {formattedDate}
                          </span>
                        </div>
                        <h4 className="text-xs font-extrabold text-foreground group-hover:text-primary transition-colors truncate">
                          {item.name[language]}
                        </h4>
                        <p className="text-[11px] text-muted-foreground line-clamp-1 font-medium mt-0.5">
                          {item.description[language]}
                        </p>
                      </Link>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleFavorite(item.id);
                          }}
                          className={cn(
                            "p-1.5 rounded-full border transition-all hover:scale-110 active:scale-90 cursor-pointer",
                            isFav
                              ? "bg-amber-500/10 border-amber-500/20 text-amber-500"
                              : "border-border text-muted-foreground/45 hover:text-foreground hover:bg-muted"
                          )}
                        >
                          <Star size={13} className={isFav ? "fill-amber-500" : ""} />
                        </button>
                        <ChevronRight size={14} className="text-muted-foreground/50 group-hover:text-primary" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            query && (
              <div className="py-10 text-center space-y-2">
                <Sparkles size={24} className="mx-auto text-muted-foreground/40" />
                <p className="text-xs font-bold text-muted-foreground">
                  {isHindi ? `"${query}" के लिए कोई परिणाम नहीं मिला` : `No results matching "${query}"`}
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
