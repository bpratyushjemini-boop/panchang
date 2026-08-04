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
    <div className="space-y-3 animate-slide-up stagger-5 select-none">
      {/* Action Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3.5 bg-card border border-border/60 hover:border-primary/30 rounded-2xl text-xs font-semibold text-muted-foreground hover:text-foreground transition-all duration-300 shadow-sm cursor-pointer group"
      >
        <span className="flex items-center gap-2">
          <Sliders size={13} className="text-primary" />
          <span>{isHindi ? "डैशबोर्ड कस्टमाइज़ करें और बुकमार्क्स" : "Customize Dashboard & Bookmarks"}</span>
        </span>
        <ChevronDown size={13} className={cn("transition-transform duration-300 text-muted-foreground/50", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <Card className="rounded-3xl border-border/70 bg-card shadow-paper overflow-hidden animate-fade-in">
          <CardContent className="p-5 space-y-5">
            {/* Widget Visibility Toggles */}
            <div className="space-y-3">
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase tracking-[0.14em]">
                <LayoutDashboard size={11} strokeWidth={2.2} />
                {isHindi ? "विजेट दृश्यता" : "Widget Visibility"}
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5">
                {WIDGETS.map((widget) => {
                  const active = dashboardWidgets[widget.id] !== false;
                  return (
                    <button
                      key={widget.id}
                      onClick={() => toggleDashboardWidget(widget.id)}
                      className={cn(
                        "flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-[10.5px] font-semibold border transition-all duration-300 active:scale-[0.97] text-left cursor-pointer",
                        active
                          ? "bg-primary/8 text-primary border-primary/20"
                          : "bg-muted/20 text-muted-foreground border-border/40 hover:bg-muted/40"
                      )}
                    >
                      <div className={cn("w-3.5 h-3.5 rounded-sm border border-current flex items-center justify-center shrink-0 transition-colors", active && "bg-primary text-primary-foreground")}>
                        {active && <Check size={9} className="stroke-[3px]" />}
                      </div>
                      <span className="truncate">{widget.label[language]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bookmarks Section */}
            {dashboardWidgets.bookmarks !== false && (
              <div className="space-y-2.5 pt-1 border-t border-border/30">
                <span className="flex items-center gap-1.5 text-[10px] font-semibold text-primary uppercase tracking-[0.12em]">
                  <Bookmark size={11} strokeWidth={2} />
                  {isHindi ? "बुकमार्क किए गए दिन" : "Bookmarked Calendar Days"}
                </span>

                {bookmarks.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {bookmarks.map((dateStr) => {
                      let displayDate = dateStr;
                      try {
                        displayDate = format(parseISO(dateStr), "dd MMM yyyy");
                      } catch {}
                      return (
                        <div
                          key={dateStr}
                          className="flex items-center gap-1 bg-muted/20 hover:bg-muted/40 border border-border/40 rounded-lg px-2.5 py-1 transition-all text-[10.5px] group/bk"
                        >
                          <button
                            onClick={() => handleDateJump(dateStr)}
                            className="font-semibold text-foreground hover:text-primary transition-colors cursor-pointer mr-0.5"
                          >
                            {displayDate}
                          </button>
                          <button
                            onClick={() => toggleBookmark(dateStr)}
                            className="text-muted-foreground/40 hover:text-rose-500 transition-colors p-0.5 opacity-0 group-hover/bk:opacity-100"
                          >
                            <X size={9} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-[10.5px] font-medium text-muted-foreground/60 italic">
                    {isHindi ? "कैलेंडर पर दिनों को बाद में देखने के लिए बुकमार्क करें।" : "Bookmark days on the calendar to see them here later."}
                  </p>
                )}
              </div>
            )}

            {/* Recently Viewed Section */}
            {dashboardWidgets.recentlyViewed !== false && (
              <div className="space-y-2.5 pt-1 border-t border-border/30">
                <span className="flex items-center gap-1.5 text-[10px] font-semibold text-primary uppercase tracking-[0.12em]">
                  <History size={11} strokeWidth={2} />
                  {isHindi ? "हाल ही में देखे गए दिन" : "Recently Viewed"}
                </span>

                {recentlyViewed.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {recentlyViewed.map((dateStr) => {
                      let displayDate = dateStr;
                      try {
                        displayDate = format(parseISO(dateStr), "dd MMM yyyy");
                      } catch {}
                      return (
                        <button
                          key={dateStr}
                          onClick={() => handleDateJump(dateStr)}
                          className="flex items-center gap-1.5 bg-muted/20 hover:bg-primary/6 border border-border/40 hover:border-primary/15 rounded-lg px-2.5 py-1 transition-all text-[10.5px] font-semibold text-foreground hover:text-primary cursor-pointer"
                        >
                          <Eye size={9} />
                          {displayDate}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-[10.5px] font-medium text-muted-foreground/60 italic">
                    {isHindi ? "आपके हाल ही में देखे गए दिन यहाँ दिखाई देंगे।" : "Dates you visit in the calendar will display here."}
                  </p>
                )}
              </div>
            )}

            {/* Search History */}
            {searchHistory.length > 0 && (
              <div className="space-y-2.5 pt-1 border-t border-border/30">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold text-primary uppercase tracking-[0.12em]">
                    <History size={11} strokeWidth={2} />
                    {isHindi ? "खोज इतिहास" : "Recent Searches"}
                  </span>
                  <button onClick={clearSearchHistory} className="text-[9px] font-semibold text-rose-500/80 hover:text-rose-500 hover:underline transition-colors cursor-pointer">
                    {isHindi ? "इतिहास साफ करें" : "Clear History"}
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {searchHistory.map((query) => (
                    <span
                      key={query}
                      className="px-2 py-0.5 bg-muted/20 border border-border/30 rounded-md text-[10px] font-medium text-muted-foreground/70"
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
