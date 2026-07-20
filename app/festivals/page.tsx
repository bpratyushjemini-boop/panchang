"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Sparkles, Calendar, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import festivalsData from "@/data/festivals.json";
import { parseISO, format } from "date-fns";

export default function FestivalsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "festival" | "vrat" | "holiday">("all");

  const filteredFestivals = useMemo(() => {
    return festivalsData.filter((f) => {
      // 1. Category check
      const matchesTab = activeFilter === "all" || f.type.toLowerCase().includes(activeFilter);
      
      // 2. Search check
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === "" ||
        f.name.en.toLowerCase().includes(query) ||
        f.name.hi.includes(query) ||
        f.description.en.toLowerCase().includes(query) ||
        f.description.hi.includes(query);

      return matchesTab && matchesSearch;
    });
  }, [searchQuery, activeFilter]);

  const filterTabs = [
    { id: "all", label: "All • सभी" },
    { id: "festival", label: "Festivals • त्योहार" },
    { id: "vrat", label: "Vrats • व्रत" },
    { id: "holiday", label: "Holidays • अवकाश" },
  ];

  const getTypeStyles = (type: string) => {
    switch (type) {
      case "vrat":
        return "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20";
      case "holiday":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
      default:
        return "bg-primary/10 text-primary border-primary/20";
    }
  };

  return (
    <div className="space-y-8 pb-20 animate-fade-in">
      {/* Page Header */}
      <div className="pt-2">
        <span className="text-xs md:text-sm font-semibold text-primary/80 uppercase tracking-widest block">
          Year 2026 Catalog
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-foreground mt-1 tracking-tight">
          Festivals & Vrats • व्रत और त्योहार
        </h1>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-0.5">
          Search and filter all religious fasts and holidays
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input
            type="text"
            placeholder="Search festivals, vrats, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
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
              {tab.label}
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
            return (
              <Link key={fest.id} href={`/festivals/${fest.id}`} className="block group">
                <Card className="rounded-3xl border-border overflow-hidden transition-all duration-300 group-hover:border-primary/40 group-hover:-translate-y-1 shadow-2xs group-hover:shadow-md bg-white dark:bg-card/50 h-full">
                  <CardContent className="p-5 flex items-center justify-between gap-4 h-full">
                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={cn(
                            "text-[10px] font-bold px-2 py-0.5 rounded-full border tracking-wider uppercase",
                            getTypeStyles(fest.type)
                          )}
                        >
                          {fest.type}
                        </span>
                        <span className="flex items-center gap-1 text-[10px] text-muted-foreground font-semibold">
                          <Calendar size={12} />
                          {formattedDate}
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold text-foreground group-hover:text-primary transition-colors duration-300 truncate">
                        {fest.name.en} <span className="text-xs text-muted-foreground font-semibold">({fest.name.hi})</span>
                      </h3>

                      <p className="text-xs text-muted-foreground line-clamp-1 font-medium">
                        {fest.description.en}
                      </p>
                    </div>

                    <div className="p-2 border border-border group-hover:border-primary/20 text-muted-foreground group-hover:text-primary rounded-full transition-all duration-300 group-hover:scale-105 shrink-0">
                      <ChevronRight size={16} />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })
        ) : (
          <div className="col-span-2 flex flex-col items-center justify-center p-16 bg-white dark:bg-card/40 border border-dashed border-border rounded-3xl text-center">
            <Sparkles className="text-muted-foreground/60 mb-2" size={40} />
            <p className="text-sm font-semibold text-muted-foreground">
              No matching festivals or Vrats found in the catalog.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
