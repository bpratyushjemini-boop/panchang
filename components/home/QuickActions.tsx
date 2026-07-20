"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Sparkles, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

const ACTIONS = [
  {
    href: "/calendar",
    title: { en: "Calendar", hi: "कैलेंडर" },
    description: {
      en: "Explore daily Tithis, Nakshatras, and solar signs.",
      hi: "दैनिक तिथि, नक्षत्र और राशि चक्रों का विवरण देखें।"
    },
    icon: Calendar,
    iconColor: "text-primary bg-primary/8",
  },
  {
    href: "/festivals",
    title: { en: "Festivals", hi: "त्योहार" },
    description: {
      en: "Browse festivals, monthly Vrats, and holidays.",
      hi: "प्रमुख हिंदू त्योहारों, मासिक व्रतों और छुट्टियों को खोजें।"
    },
    icon: Sparkles,
    iconColor: "text-amber-600 dark:text-amber-400 bg-amber-500/8",
  },
] as const;

export default function QuickActions() {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-3 animate-slide-up stagger-3">
      <h2 className="text-[11px] font-bold text-primary uppercase tracking-[0.14em] px-1 select-none">
        {t("home.quickAccess")}
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {ACTIONS.map((act) => {
          const Icon = act.icon;
          return (
            <Link key={act.href} href={act.href} className="group block">
              <Card className="rounded-2xl border-border bg-white dark:bg-card/50 shadow-subtle hover:shadow-card hover:border-border transition-all duration-300 h-full">
                <CardContent className="p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className={cn("p-2 rounded-xl", act.iconColor)}>
                      <Icon size={18} strokeWidth={2} />
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="text-muted-foreground/50 group-hover:text-primary transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-bold text-foreground group-hover:text-primary transition-colors leading-none">
                      {act.title[language]}
                    </h4>
                    <p className="text-[10px] text-muted-foreground font-medium mt-1 leading-snug line-clamp-2">
                      {act.description[language]}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
