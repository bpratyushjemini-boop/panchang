"use client";

import React, { useMemo, useState } from "react";
import { format } from "date-fns";
import { Calendar, Bookmark, Search } from "lucide-react";
import Logo from "@/components/Logo";
import { useLanguage } from "@/hooks/useLanguage";
import { useApp } from "@/context/AppContext";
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
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2 pb-2 animate-fade-in select-none">
        {/* Mobile Branding & Desktop Greetings */}
        <div className="flex items-center gap-3.5">
          {/* App logo — mobile only */}
          <Logo size={44} className="rounded-2xl bg-primary/10 p-1 md:hidden shadow-subtle" priority />
          <div>
            <h1 className="text-xl font-extrabold text-foreground md:hidden tracking-tight leading-none">
              Panchang
            </h1>
            <h2 className="hidden md:block text-2xl font-extrabold text-foreground tracking-tight leading-none">
              {getGreeting()} ✨
            </h2>
            <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-[0.1em] mt-1.5">
              {formattedShortDate}
            </p>
          </div>
        </div>

        {/* Action controls: Search trigger, Date Indicator, Bookmark */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Search trigger button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-card hover:bg-muted/40 border border-border rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground shadow-2xs transition-all cursor-pointer"
          >
            <Search size={14} className="text-primary" />
            <span className="hidden sm:inline">{isHindi ? "खोजें..." : "Search..."}</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-mono font-extrabold text-muted-foreground/80 bg-muted/60 rounded border border-border">
              ⌘K
            </kbd>
          </button>

          <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-card border border-border rounded-full text-xs font-semibold text-foreground shadow-2xs">
            <Calendar size={14} className="text-primary shrink-0" />
            <time dateTime={dateStr}>{formattedDate}</time>
          </div>

          <button
            onClick={() => toggleBookmark(dateStr)}
            aria-label={isBookmarked ? "Remove Bookmark" : "Bookmark Date"}
            className={`p-2 rounded-full border transition-all duration-300 active:scale-90 cursor-pointer ${
              isBookmarked
                ? "bg-primary/10 text-primary border-primary/20"
                : "bg-white dark:bg-card border-border hover:bg-muted text-muted-foreground"
            }`}
          >
            <Bookmark size={14} className={isBookmarked ? "fill-primary" : ""} />
          </button>
        </div>
      </header>

      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
