"use client";

import React, { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Quote, RefreshCw, Copy, Check, Share2 } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { useApp } from "@/context/AppContext";
import quotesData from "@/data/quotes.json";
import ShareModal from "@/components/shared/ShareModal";

export default function DailyQuoteCard() {
  const { selectedDate, language } = useApp();
  const isHindi = language === "hi";

  const [quoteOffset, setQuoteOffset] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const baseIndex = useMemo(() => {
    if (!quotesData || quotesData.length === 0) return 0;
    return selectedDate.getDate() % quotesData.length;
  }, [selectedDate]);

  const activeIndex = (baseIndex + quoteOffset) % quotesData.length;
  const quote = quotesData[activeIndex];

  const handleNextQuote = () => {
    setQuoteOffset((prev) => (prev + 1) % quotesData.length);
  };

  const handleCopyQuote = () => {
    if (!quote) return;
    const textToCopy = `"${quote.text[language]}" — ${quote.source[language]}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!quote) return null;

  return (
    <>
      <Card className="rounded-3xl border-primary/15 bg-linear-to-r from-primary/5 via-transparent to-transparent dark:from-primary/10 shadow-2xs overflow-hidden select-none animate-slide-up">
        <CardContent className="p-6 relative flex flex-col justify-between gap-4">
          {/* Background Decorative Quote Icon */}
          <Quote className="absolute right-4 top-4 text-primary/10 w-16 h-16 pointer-events-none stroke-[1.2px]" />

          <div className="space-y-3 relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase tracking-[0.14em]">
                <BookOpen size={12} strokeWidth={2.2} />
                {isHindi ? "दैनिक स्वाध्याय" : "Daily Quote"}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1">
                <button
                  onClick={handleNextQuote}
                  title={isHindi ? "अगला विचार" : "Next Quote"}
                  className="p-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  <RefreshCw size={13} />
                </button>
                <button
                  onClick={handleCopyQuote}
                  title={isHindi ? "कॉपी करें" : "Copy Quote"}
                  className="p-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                </button>
                <button
                  onClick={() => setIsShareOpen(true)}
                  title={isHindi ? "साझा करें" : "Share"}
                  className="p-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  <Share2 size={13} />
                </button>
              </div>
            </div>

            <p className="text-sm md:text-base font-extrabold text-foreground italic leading-relaxed select-text">
              “{quote.text[language]}”
            </p>
          </div>

          <div className="flex justify-end">
            <span className="text-[11px] font-bold text-primary select-text bg-primary/10 dark:bg-primary/20 px-3 py-1 rounded-full border border-primary/20">
              — {quote.source[language]}
            </span>
          </div>
        </CardContent>
      </Card>

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={isHindi ? "दैनिक स्वाध्याय विचार" : "Daily Scripture Quote"}
        subtitle={quote.source[language]}
        detailsText={`"${quote.text[language]}" — ${quote.source[language]}`}
        urlPath="/"
      />
    </>
  );
}
