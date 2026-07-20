"use client";

import React, { useState, useMemo } from "react";
import SectionHeader from "@/components/shared/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { useApp } from "@/context/AppContext";
import { BookOpen, Search, HelpCircle, Star, Info, ChevronDown } from "lucide-react";
import knowledgeBase from "@/data/knowledge-base.json";
import { cn } from "@/lib/utils";

export default function KnowledgePage() {
  const { language } = useApp();
  const isHindi = language === "hi";

  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState<"all" | "tithis" | "months" | "vrats" | "faqs">("all");

  const query = searchQuery.toLowerCase().trim();

  // Filter glossary concepts dynamically based on the search query
  const filteredData = useMemo(() => {
    const data = {
      tithis: knowledgeBase.tithis.filter((t) => 
        !query || t.name.toLowerCase().includes(query) || t.meaning.toLowerCase().includes(query) || t.deity.toLowerCase().includes(query)
      ),
      months: knowledgeBase.months.filter((m) => 
        !query || m.name.toLowerCase().includes(query) || m.gregorian.toLowerCase().includes(query) || m.significance.toLowerCase().includes(query)
      ),
      vrats: Object.entries(knowledgeBase.vrats).filter(([key, val]) => 
        !query || key.toLowerCase().includes(query) || val.toLowerCase().includes(query)
      ),
      concepts: Object.entries(knowledgeBase.concepts).filter(([key, val]) => 
        !query || key.toLowerCase().includes(query) || val.toLowerCase().includes(query)
      ),
      faqs: knowledgeBase.faqs.filter((faq) => 
        !query || faq.q.toLowerCase().includes(query) || faq.a.toLowerCase().includes(query)
      )
    };
    return data;
  }, [query]);

  const sections = [
    { id: "all", label: { en: "All Terms", hi: "सभी शब्द" } },
    { id: "tithis", label: { en: "Lunar Days (Tithis)", hi: "चंद्र तिथियां" } },
    { id: "months", label: { en: "Vedic Months", hi: "वैदिक मास" } },
    { id: "vrats", label: { en: "Fasting Laws (Vrats)", hi: "व्रत नियम" } },
    { id: "faqs", label: { en: "FAQs", hi: "सामान्य प्रश्न" } },
  ];

  return (
    <div className="space-y-6 md:space-y-8 pb-20 animate-fade-in select-none">
      {/* Page Header */}
      <SectionHeader
        title={{ en: "Vedic Knowledge Base", hi: "वैदिक ज्ञान कोष" }}
        subtitle={{ en: "Learn about Tithis, Vedic months, and traditional calendars", hi: "तिथियों, वैदिक महीनों और पारंपरिक कैलेंडर के बारे में जानें" }}
        category={{ en: "Glossary & Guide", hi: "शब्दावली और गाइड" }}
        language={language}
        className="pt-2"
      />

      {/* Search and Section Selectors */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input
            type="text"
            placeholder={isHindi ? "ज्ञान कोष खोजें..." : "Search knowledge base..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white dark:bg-card border border-border focus:border-primary/50 rounded-full text-sm font-semibold shadow-2xs outline-hidden transition-all duration-300 focus:ring-2 focus:ring-primary/10"
          />
        </div>

        {/* Tab Selection */}
        <div className="flex gap-1.5 p-1 bg-white/65 dark:bg-card/40 border border-border backdrop-blur-xs rounded-full shadow-2xs overflow-x-auto max-w-full">
          {sections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id as any)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 active:scale-95 whitespace-nowrap cursor-pointer",
                activeSection === sec.id
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
              )}
            >
              {sec.label[language]}
            </button>
          ))}
        </div>
      </div>

      {/* Main definitions categories lists */}
      <div className="space-y-6">
        
        {/* Core Concepts */}
        {(activeSection === "all" || activeSection === "tithis") && filteredData.concepts.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-1.5 px-1">
              <Info size={14} />
              {isHindi ? "महत्वपूर्ण अवधारणाएं" : "Core Concepts"}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredData.concepts.map(([name, desc]) => (
                <Card key={name} className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs overflow-hidden">
                  <CardContent className="p-5 space-y-2">
                    <h4 className="text-sm font-bold text-foreground">{name}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed font-semibold select-text">{desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Tithis */}
        {(activeSection === "all" || activeSection === "tithis") && filteredData.tithis.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-1.5 px-1">
              <Star size={14} />
              {isHindi ? "तिथि एवं चंद्र दिवस" : "Lunar Days (Tithis)"}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredData.tithis.map((item) => (
                <Card key={item.name} className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs overflow-hidden">
                  <CardContent className="p-5 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-foreground">{item.name}</h4>
                      <span className="text-[10px] font-bold bg-primary/6 text-primary px-2 py-0.5 rounded-full border border-primary/10">
                        {isHindi ? `तिथि ${item.number}` : `Day ${item.number}`}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed font-medium select-text">{item.meaning}</p>
                    <span className="text-[10px] text-muted-foreground/60 block font-bold">
                      {isHindi ? `शासक देव: ${item.deity}` : `Ruling Lord: ${item.deity}`}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Vedic Months */}
        {(activeSection === "all" || activeSection === "months") && filteredData.months.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-1.5 px-1">
              <BookOpen size={14} />
              {isHindi ? "वैदिक महीने" : "Vedic Months"}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredData.months.map((month) => (
                <Card key={month.name} className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs overflow-hidden">
                  <CardContent className="p-5 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-foreground">{month.name}</h4>
                      <span className="text-[10px] font-bold bg-muted text-muted-foreground px-2 py-0.5 rounded-full border border-border">
                        {month.gregorian}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed font-semibold select-text">{month.significance}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Vrat Guidelines */}
        {(activeSection === "all" || activeSection === "vrats") && filteredData.vrats.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-1.5 px-1">
              <Info size={14} />
              {isHindi ? "व्रत और उपवास नियम" : "Fasting Laws (Vrats)"}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredData.vrats.map(([title, text]) => (
                <Card key={title} className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs overflow-hidden">
                  <CardContent className="p-5 space-y-2">
                    <h4 className="text-sm font-bold text-foreground">{title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed font-semibold select-text">{text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* FAQs */}
        {(activeSection === "all" || activeSection === "faqs") && filteredData.faqs.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-1.5 px-1">
              <HelpCircle size={14} />
              {isHindi ? "सामान्य प्रश्नोत्तर" : "FAQs"}
            </h3>
            <div className="flex flex-col gap-3">
              {filteredData.faqs.map((faq, idx) => (
                <details key={idx} className="group border border-border rounded-2xl bg-white dark:bg-card/50 shadow-2xs overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex justify-between items-center p-4 font-bold text-xs md:text-sm cursor-pointer select-none text-foreground outline-hidden">
                    <span className="flex items-center gap-2 pr-4">{faq.q}</span>
                    <ChevronDown size={16} className="transition-transform duration-200 group-open:rotate-180 text-muted-foreground/60 shrink-0" />
                  </summary>
                  <div className="px-4 pb-4 text-xs text-muted-foreground leading-relaxed font-semibold border-t border-border/40 pt-3 select-text bg-muted/10">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
