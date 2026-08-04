"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Sparkles, Bot, Clock, Settings, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import { useApp } from "@/context/AppContext";

export default function QuickActions() {
  const { language } = useLanguage();
  const { setSelectedDate } = useApp();
  const isHindi = language === "hi";

  const ACTIONS = [
    {
      type: "link",
      href: "/calendar",
      title: { en: "Calendar Grid", hi: "कैलेंडर ग्रिड" },
      description: {
        en: "Browse monthly Tithis, Nakshatras & Solar signs",
        hi: "मासिक तिथि, नक्षत्र और सूर्य राशि देखें"
      },
      icon: Calendar,
      iconColor: "text-primary bg-primary/8",
    },
    {
      type: "link",
      href: "/festivals",
      title: { en: "Festivals & Vrats", hi: "त्योहार और व्रत" },
      description: {
        en: "Full catalog of Hindu festivals & Ekadashi fasts",
        hi: "सभी हिंदू त्योहारों और एकादशी व्रत की सूची"
      },
      icon: Sparkles,
      iconColor: "text-amber-600 dark:text-amber-400 bg-amber-500/8",
    },
    {
      type: "link",
      href: "/ai",
      title: { en: "Ask AI Assistant", hi: "एआई से पूछें" },
      description: {
        en: "Bilingual AI guidance for ritual vidhi & astrology",
        hi: "पूजा विधि और ज्योतिष के लिए द्विभाषी मार्गदर्शन"
      },
      icon: Bot,
      iconColor: "text-indigo-600 dark:text-indigo-400 bg-indigo-500/8",
    },
    {
      type: "action",
      onClick: () => setSelectedDate(new Date(2026, 6, 21)), // Reset to today
      title: { en: "Jump to Today", hi: "आज के दिन पर जाएं" },
      description: {
        en: "Reset calendar view to current today's date",
        hi: "कैलेंडर व्यू को आज की तारीख पर लाएं"
      },
      icon: Clock,
      iconColor: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/8",
    },
    {
      type: "link",
      href: "/settings",
      title: { en: "Preferences", hi: "सेटिंग्स और पसंद" },
      description: {
        en: "Customize theme, font size & calendar settings",
        hi: "थीम, फ़ॉन्ट आकार और कैलेंडर प्राथमिकताएं बदलें"
      },
      icon: Settings,
      iconColor: "text-purple-600 dark:text-purple-400 bg-purple-500/8",
    },
  ];

  const renderCard = (act: typeof ACTIONS[0], idx: number) => {
    const Icon = act.icon;

    const cardInner = (
      <Card className="rounded-2xl border-border/50 bg-card hover:shadow-paper hover:border-primary/25 transition-all duration-500 h-full hover:-translate-y-0.5 group-hover:bg-muted/10">
        <CardContent className="p-3.5 flex flex-col justify-between gap-3 h-full">
          <div className="flex items-center justify-between">
            <div className={cn("p-2 rounded-xl shrink-0", act.iconColor)}>
              <Icon size={15} strokeWidth={2.2} />
            </div>
            <ArrowUpRight
              size={13}
              className="text-muted-foreground/30 group-hover:text-primary/70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
          <div>
            <h4 className="text-[12px] font-bold text-foreground group-hover:text-primary transition-colors duration-300 leading-tight">
              {act.title[language]}
            </h4>
            <p className="text-[10px] text-muted-foreground/70 font-medium mt-1 leading-tight line-clamp-2">
              {act.description[language]}
            </p>
          </div>
        </CardContent>
      </Card>
    );

    if (act.type === "link" && act.href) {
      return (
        <Link key={idx} href={act.href} className="group block">
          {cardInner}
        </Link>
      );
    }

    return (
      <button
        key={idx}
        onClick={act.onClick}
        className="group block text-left w-full cursor-pointer active:scale-[0.97] transition-transform"
      >
        {cardInner}
      </button>
    );
  };

  return (
    <div className="space-y-3 animate-slide-up stagger-3 select-none">
      <h2 className="text-[10.5px] font-black text-primary uppercase tracking-[0.14em] px-1">
        {isHindi ? "त्वरित उपयोग विकल्प" : "Quick Actions"}
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {ACTIONS.map(renderCard)}
      </div>
    </div>
  );
}
