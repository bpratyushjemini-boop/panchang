"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Card, CardContent } from "@/components/ui/card";
import { Bookmark, History, LayoutDashboard, Sliders, ChevronDown, Check, Eye, X } from "lucide-react";
import { format, parseISO } from "date-fns";
import { cn } from "@/lib/utils";

export default function DashboardManager() {
  const {
    language,
    bookmarks,
    toggleBookmark,
    recentlyViewed,
    setSelectedDate,
    dashboardWidgets,
    toggleDashboardWidget,
    clearSearchHistory,
    searchHistory
  } = useApp();
  const isHindi = language === "hi";

  const [isOpen, setIsOpen] = useState(false);

  // Widget options bilingual list
  const WIDGETS = [
    { id: "quote", label: { en: "Daily Quote", hi: "दैनिक स्वाध्याय" } },
    { id: "panchang", label: { en: "Panchang Hero Card", hi: "मुख्य पंचांग कार्ड" } },
    { id: "favorites", label: { en: "Favorite Festivals & Vrats", hi: "पसंदीदा त्योहार और व्रत" } },
    { id: "festivals", label: { en: "Today's Festival", hi: "आज का त्योहार" } },
    { id: "upcoming", label: { en: "Upcoming Festivals", hi: "आगामी त्योहार" } },
    { id: "quickActions", label: { en: "Quick Access Actions", hi: "त्वरित उपयोग विकल्प" } },
    { id: "recentlyViewed", label: { en: "Recently Viewed Dates", hi: "हाल ही में देखे गए" } },
    { id: "bookmarks", label: { en: "Bookmarked Calendar Days", hi: "बुकमार्क किए गए दिन" } },
  ];

  const handleDateJump = (dateStr: string) => {
    try {
      const parsed = parseISO(dateStr);
      setSelectedDate(parsed);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-4 animate-slide-up stagger-5 select-none">
      {/* Action Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-muted/30 border border-border hover:border-primary/20 rounded-2xl text-xs font-bold text-muted-foreground hover:text-foreground transition-all duration-300 active:scale-99"
      >
        <span className="flex items-center gap-2">
          <Sliders size={14} className="text-primary" />
          <span>{isHindi ? "डैशबोर्ड कस्टमाइज़ करें और बुकमार्क्स" : "Customize Dashboard & Bookmarks"}</span>
        </span>
        <ChevronDown size={14} className={cn("transition-transform duration-300", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-subtle overflow-hidden">
          <CardContent className="p-5 space-y-6">
            {/* Widget Visibility Toggles */}
            <div className="space-y-3">
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase tracking-[0.14em]">
                <LayoutDashboard size={12} strokeWidth={2.2} />
                {isHindi ? "विजेट दृश्यता" : "Widget Visibility"}
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {WIDGETS.map((widget) => {
                  const active = dashboardWidgets[widget.id] !== false;
                  return (
                    <button
                      key={widget.id}
                      onClick={() => toggleDashboardWidget(widget.id)}
                      className={cn(
                        "flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-bold border transition-all active:scale-95 text-left",
                        active
                          ? "bg-primary/6 text-primary border-primary/20"
                          : "bg-muted/10 text-muted-foreground border-border/60 hover:bg-muted/20"
                      )}
                    >
                      <div className={cn("w-3.5 h-3.5 rounded-sm border border-current flex items-center justify-center shrink-0", active && "bg-primary text-primary-foreground")}>
                        {active && <Check size={10} className="stroke-[3px]" />}
                      </div>
                      <span className="truncate">{widget.label[language]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bookmarks Section */}
            {dashboardWidgets.bookmarks !== false && (
              <div className="space-y-3 pt-1 border-t border-border/40">
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase tracking-[0.14em]">
                  <Bookmark size={12} strokeWidth={2.2} />
                  {isHindi ? "बुकमार्क किए गए दिन" : "Bookmarked Calendar Days"}
                </span>

                {bookmarks.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {bookmarks.map((dateStr) => {
                      let displayDate = dateStr;
                      try {
                        displayDate = format(parseISO(dateStr), "dd MMM yyyy");
                      } catch {}
                      return (
                        <div
                          key={dateStr}
                          className="flex items-center gap-1 bg-muted/40 hover:bg-muted border border-border/60 rounded-xl px-2.5 py-1.5 transition-all text-[11px]"
                        >
                          <button
                            onClick={() => handleDateJump(dateStr)}
                            className="font-bold text-foreground hover:text-primary transition-colors cursor-pointer mr-0.5"
                          >
                            {displayDate}
                          </button>
                          <button
                            onClick={() => toggleBookmark(dateStr)}
                            className="text-muted-foreground/60 hover:text-rose-500 transition-colors p-0.5"
                          >
                            <X size={10} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-[11px] font-medium text-muted-foreground italic">
                    {isHindi ? "कैलेंडर पर दिनों को बाद में देखने के लिए बुकमार्क करें।" : "Bookmark days on the calendar to see them here later."}
                  </p>
                )}
              </div>
            )}

            {/* Recently Viewed Section */}
            {dashboardWidgets.recentlyViewed !== false && (
              <div className="space-y-3 pt-1 border-t border-border/40">
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase tracking-[0.14em]">
                  <History size={12} strokeWidth={2.2} />
                  {isHindi ? "हाल ही में देखे गए दिन" : "Recently Viewed"}
                </span>

                {recentlyViewed.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {recentlyViewed.map((dateStr) => {
                      let displayDate = dateStr;
                      try {
                        displayDate = format(parseISO(dateStr), "dd MMM yyyy");
                      } catch {}
                      return (
                        <button
                          key={dateStr}
                          onClick={() => handleDateJump(dateStr)}
                          className="flex items-center gap-1.5 bg-muted/40 hover:bg-primary/6 border border-border/60 hover:border-primary/20 rounded-xl px-3 py-1.5 transition-all text-[11px] font-bold text-foreground hover:text-primary"
                        >
                          <Eye size={10} />
                          {displayDate}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-[11px] font-medium text-muted-foreground italic">
                    {isHindi ? "आपके हाल ही में देखे गए दिन यहाँ दिखाई देंगे।" : "Dates you visit in the calendar will display here."}
                  </p>
                )}
              </div>
            )}

            {/* Search History */}
            {searchHistory.length > 0 && (
              <div className="space-y-3 pt-1 border-t border-border/40">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase tracking-[0.14em]">
                    <History size={12} strokeWidth={2.2} />
                    {isHindi ? "खोज इतिहास" : "Recent Searches"}
                  </span>
                  <button onClick={clearSearchHistory} className="text-[9px] font-bold text-rose-500 hover:underline">
                    {isHindi ? "इतिहास साफ करें" : "Clear History"}
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {searchHistory.map((query) => (
                    <span
                      key={query}
                      className="px-2.5 py-1 bg-muted/30 border border-border/50 rounded-lg text-[10px] font-semibold text-muted-foreground"
                    >
                      {query}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
