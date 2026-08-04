"use client";

import React, { useMemo, useState } from "react";
import { format } from "date-fns";
import { Calendar, Bookmark, Search } from "lucide-react";
import Logo from "@/components/Logo";
import { useLanguage } from "@/hooks/useLanguage";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import GlobalSearchModal from "@/components/shared/GlobalSearchModal";

export default function Header() {
  const { t, language } = useLanguage();
  const { selectedDate, bookmarks, toggleBookmark } = useApp();
  const isHindi = language === "hi";
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const dateStr = useMemo(() => {
    const y = selectedDate.getFullYear();
    const m = (selectedDate.getMonth() + 1).toString().padStart(2, "0");
    const d = selectedDate.getDate().toString().padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, [selectedDate]);

  const isBookmarked = bookmarks.includes(dateStr);

  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return t("home.greetingMorning");
    if (hours < 17) return t("home.greetingAfternoon");
    return t("home.greetingEvening");
  };

  const formattedDate = useMemo(() => {
    return format(selectedDate, "EEEE, MMMM dd, yyyy");
  }, [selectedDate]);

  const formattedShortDate = useMemo(() => {
    return format(selectedDate, "EEEE, dd MMMM");
  }, [selectedDate]);

  return (
    <>
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pt-1 pb-1 animate-fade-in select-none">
        {/* Mobile Branding & Desktop Greetings */}
        <div className="flex items-center gap-3.5">
          {/* App logo — mobile only */}
          <div className="md:hidden p-1 rounded-2xl bg-primary/8 border border-primary/15 shadow-sm">
            <Logo size={40} priority />
          </div>
          <div>
            <h1 className="text-lg font-black text-foreground md:hidden tracking-tight leading-none">
              Panchang
            </h1>
            <h2 className="hidden md:block text-2xl font-black text-foreground tracking-[-0.02em] leading-none">
              {getGreeting()} ✨
            </h2>
            <p className="text-[10.5px] font-semibold text-muted-foreground uppercase tracking-[0.1em] mt-1.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/80 inline-block" />
              {formattedShortDate}
            </p>
          </div>
        </div>

        {/* Action controls: Search trigger, Date Indicator, Bookmark */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Search trigger button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 bg-card hover:bg-muted/60 border border-border/70 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 cursor-pointer group"
          >
            <Search size={13} className="text-primary group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">{isHindi ? "खोजें..." : "Search..."}</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-mono font-medium text-muted-foreground/70 bg-muted/60 rounded border border-border/50">
              ⌘K
            </kbd>
          </button>

          <div className="flex items-center gap-2 px-3.5 py-2 bg-card border border-border/70 rounded-full text-xs font-semibold text-foreground shadow-sm">
            <Calendar size={13} className="text-primary shrink-0" />
            <time dateTime={dateStr}>{formattedDate}</time>
          </div>

          <button
            onClick={() => toggleBookmark(dateStr)}
            aria-label={isBookmarked ? "Remove Bookmark" : "Bookmark Date"}
            className={cn(
              "p-2 rounded-full border transition-all duration-300 active:scale-90 cursor-pointer",
              isBookmarked
                ? "bg-primary/12 text-primary border-primary/25 shadow-sm"
                : "bg-card border-border/70 hover:bg-muted text-muted-foreground shadow-sm"
            )}
          >
            <Bookmark size={14} className={isBookmarked ? "fill-primary" : ""} />
          </button>
        </div>
      </header>

      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}

