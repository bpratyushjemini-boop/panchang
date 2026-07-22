"use client";

import React, { useMemo } from "react";
import { SUGGESTED_PROMPTS } from "@/lib/ai/prompts";
import { useLanguage } from "@/hooks/useLanguage";
import { useApp } from "@/context/AppContext";
import { calculatePanchang } from "@/utils/panchang";
import { getFestivalsForDate, getAllFestivalsForYear } from "@/utils/festivals";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatSuggestionsProps {
  onSelectPrompt: (promptText: string) => void;
}

export default function ChatSuggestions({ onSelectPrompt }: ChatSuggestionsProps) {
  const { language } = useLanguage();
  const { selectedDate, selectedLocation, favorites, recentlyAskedAI, clearAIQuestions } = useApp();
  const isHindi = language === "hi";

  // Generate dynamic, context-aware suggestions based on active Vedic calendar math and user favorites
  const smartSuggestions = useMemo(() => {
    const list = [...SUGGESTED_PROMPTS];
    
    try {
      const panchang = calculatePanchang(selectedDate, selectedLocation);
      const festivals = getFestivalsForDate(selectedDate, selectedLocation);
      
      // 1. Add active festival query
      if (festivals.length > 0) {
        const primaryFest = festivals[0];
        const nameEn = primaryFest.name.en;
        const nameHi = primaryFest.name.hi || nameEn;
        list.unshift({
          id: "dynamic-festival",
          label: { 
            en: `About ${nameEn}`, 
            hi: `${nameHi} के बारे में` 
          },
          prompt: {
            en: `Tell me the ritual instructions, puja vidhi, and legends behind today's festival: ${nameEn}.`,
            hi: `आज के त्योहार ${nameHi} के पूजा विधान, सामग्री और कथा के बारे में विस्तार से बताएं।`
          },
          icon: "Sparkles",
          category: "festival"
        });
      }

      // 2. Add favorited festival query if favorites exist
      if (favorites && favorites.length > 0) {
        const yearlyMap = getAllFestivalsForYear(selectedDate.getFullYear(), selectedLocation);
        const flattened = Object.values(yearlyMap).flat();
        const favObj = flattened.find((f) => favorites.includes(f.id));

        if (favObj) {
          list.unshift({
            id: "dynamic-fav",
            label: {
              en: `Fav: ${favObj.name.en}`,
              hi: `पसंदीदा: ${favObj.name.hi || favObj.name.en}`
            },
            prompt: {
              en: `When does my favorite festival ${favObj.name.en} occur next, and what are its main rituals?`,
              hi: `मेरा पसंदीदा त्योहार ${favObj.name.hi || favObj.name.en} कब आएगा और इसकी मुख्य पूजा विधि क्या है?`
            },
            icon: "Star",
            category: "festival"
          });
        }
      }

      // 3. Add tithi-specific questions
      const tithiVal = panchang.tithi.value;
      if (tithiVal === 11 || tithiVal === 26) {
        list.unshift({
          id: "dynamic-ekadashi",
          label: { en: "Ekadashi Rules", hi: "एकादशी व्रत नियम" },
          prompt: {
            en: "What are the rules, foods to avoid, and benefits of observing today's Ekadashi fast?",
            hi: "आज की एकादशी व्रत के पारण समय, निषेध खाद्य पदार्थों और आध्यात्मिक लाभों के बारे में बताएं।"
          },
          icon: "Flame",
          category: "vrat"
        });
      }
    } catch (e) {
      console.error(e);
    }

    return list.slice(0, 6); // Keep top 6 items
  }, [selectedDate, selectedLocation, favorites]);

  return (
    <div className="px-4 py-3 space-y-4 animate-fade-in stagger-2 select-none shrink-0 border-t border-border bg-slate-50/50 dark:bg-slate-900/10">
      {/* Dynamic Suggestions List */}
      <div className="space-y-2">
        <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.14em] px-1">
          {isHindi ? "स्मार्ट सुझाव" : "Smart AI Suggestions"}
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {smartSuggestions.map((item) => {
            const IconComponent = (Icons as any)[item.icon] || Icons.HelpCircle;

            return (
              <button
                key={item.id}
                onClick={() => onSelectPrompt(item.prompt[language])}
                className="flex items-center gap-2 p-2.5 bg-white dark:bg-card border border-border hover:border-primary/20 rounded-xl text-left transition-all duration-300 hover:shadow-2xs active:scale-[0.98] cursor-pointer group min-w-0"
              >
                <div className="p-1.5 rounded-lg bg-primary/5 text-primary group-hover:bg-primary/10 shrink-0 transition-colors">
                  <IconComponent size={12} strokeWidth={2.2} />
                </div>
                <span className="text-[11px] font-bold text-foreground leading-tight truncate">
                  {item.label[language]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recently Asked AI Questions Log */}
      {recentlyAskedAI.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-border/40">
          <div className="flex items-center justify-between px-1">
            <h5 className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
              {isHindi ? "हाल ही में पूछे गए प्रश्न" : "Recently Asked Questions"}
            </h5>
            <button
              onClick={clearAIQuestions}
              className="text-[9px] font-bold text-rose-500 hover:underline cursor-pointer"
            >
              {isHindi ? "इतिहास मिटाएं" : "Clear"}
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {recentlyAskedAI.map((question, index) => (
              <button
                key={index}
                onClick={() => onSelectPrompt(question)}
                className="px-3 py-1.5 bg-white dark:bg-card hover:bg-primary/5 hover:text-primary hover:border-primary/25 border border-border/60 rounded-lg text-[10px] font-semibold text-muted-foreground transition-all duration-200 cursor-pointer truncate max-w-full text-left"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
