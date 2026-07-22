"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, Globe, Calendar, Compass, ShieldCheck, Cpu, Code } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeader from "@/components/shared/SectionHeader";
import { useLanguage } from "@/hooks/useLanguage";
import Logo from "@/components/Logo";

export default function AboutPage() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const FEATURES = [
    {
      icon: Compass,
      title: { en: "Vedic Astronomy Math", hi: "वैदिक खगोलीय गणित" },
      description: {
        en: "Real-time calculation of Tithis, Nakshatras, Yogas, and Karanas using astronomical planetary longitudes.",
        hi: "खगोलीय ग्रहों के देशांतरों का उपयोग करके तिथियों, नक्षत्रों, योगों और करणों की वास्तविक समय गणना।"
      }
    },
    {
      icon: Calendar,
      title: { en: "Bilingual Calendar", hi: "द्विभाषी कैलेंडर" },
      description: {
        en: "Seamless English and Hindi experience with full localization across dates, festivals, and ritual descriptions.",
        hi: "तारीखों, त्योहारों और पूजा विधियों के पूर्ण अनुवाद के साथ सहज अंग्रेजी और हिंदी अनुभव।"
      }
    },
    {
      icon: Globe,
      title: { en: "Multi-Location Support", hi: "बहु-स्थान सहायता" },
      description: {
        en: "Precise local sunrise, sunset, and solar time adjustments for cities across India and worldwide.",
        hi: "भारत और दुनिया भर के शहरों के लिए सटीक स्थानीय सूर्योदय, सूर्यास्त और सौर समय।"
      }
    },
    {
      icon: ShieldCheck,
      title: { en: "Privacy-First & Offline", hi: "गोपनीयता और ऑफलाइन सक्षम" },
      description: {
        en: "All preferences, bookmarks, and favorites are stored 100% locally on your device with offline PWA support.",
        hi: "आपकी सभी प्राथमिकताएं, बुकमार्क और पसंदीदा 100% स्थानीय रूप से सहेजे जाते हैं।"
      }
    }
  ];

  return (
    <div className="space-y-6 md:space-y-8 pb-20 animate-fade-in select-none">
      {/* Back Action Header */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 hover:bg-muted active:scale-95 text-xs font-bold text-muted-foreground hover:text-foreground rounded-full transition-all duration-300 border border-border"
        >
          <ArrowLeft size={14} />
          <span>{isHindi ? "मुख्य पृष्ठ पर वापस जाएं" : "Back to Home"}</span>
        </Link>
      </div>

      {/* Section Header */}
      <SectionHeader
        title={{ en: "About Panchang", hi: "पंचांग के बारे में" }}
        subtitle={{ en: "Discover the modern bilingual Hindu Vedic calendar platform", hi: "आधुनिक द्विभाषी हिंदू वैदिक कैलेंडर मंच के बारे में जानें" }}
        category={{ en: "Mission & Architecture", hi: "मिशन और संरचना" }}
        language={language}
        className="pt-2"
      />

      {/* Hero Banner Card */}
      <Card className="rounded-3xl border-primary/20 bg-linear-to-br from-primary/8 via-transparent to-transparent dark:from-primary/15 shadow-subtle overflow-hidden">
        <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
          <Logo size={80} className="rounded-3xl bg-primary/10 p-2 shrink-0 shadow-md" priority />
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-extrabold uppercase tracking-wider">
              <Sparkles size={12} />
              <span>Version 1.0.0 Production</span>
            </div>
            <h2 className="text-xl md:text-3xl font-extrabold text-foreground tracking-tight">
              {isHindi ? "प्राचीन वैदिक ज्ञान, आधुनिक तकनीक के साथ" : "Ancient Vedic Wisdom Powered by Modern Technology"}
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground font-medium leading-relaxed max-w-2xl select-text">
              {isHindi
                ? "पंचांग एक आधुनिक, प्रतिक्रियाशील और सुरुचिपूर्ण एप्लिकेशन है जो पारंपरिक हिंदू पंचांगीय गणनाओं को वैश्विक उपयोगकर्ताओं के लिए सुलभ और स्पष्ट बनाता है।"
                : "Panchang is a modern, responsive application designed to bring traditional Hindu Vedic calendar calculations to users worldwide with precision, beauty, and privacy."}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FEATURES.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <Card key={idx} className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs hover:border-primary/30 transition-all duration-300">
              <CardContent className="p-6 space-y-3">
                <div className="p-3 rounded-2xl bg-primary/10 text-primary w-fit">
                  <Icon size={22} strokeWidth={2} />
                </div>
                <h3 className="text-base font-extrabold text-foreground">
                  {feat.title[language]}
                </h3>
                <p className="text-xs text-muted-foreground font-semibold leading-relaxed select-text">
                  {feat.description[language]}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tech Stack Specs */}
      <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs">
        <CardContent className="p-6 md:p-8 space-y-4">
          <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-3">
            <Cpu size={18} className="text-primary" />
            <span>{isHindi ? "तकनीकी संरचना" : "Technology Stack Specs"}</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-muted/30 border border-border/60 rounded-2xl">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Core Framework</span>
              <p className="text-xs font-extrabold text-foreground mt-1">Next.js 16 (App Router)</p>
            </div>
            <div className="p-4 bg-muted/30 border border-border/60 rounded-2xl">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Type Safety</span>
              <p className="text-xs font-extrabold text-foreground mt-1">TypeScript 5.x</p>
            </div>
            <div className="p-4 bg-muted/30 border border-border/60 rounded-2xl">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Styling</span>
              <p className="text-xs font-extrabold text-foreground mt-1">Vanilla Tailwind CSS</p>
            </div>
            <div className="p-4 bg-muted/30 border border-border/60 rounded-2xl">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Offline Capability</span>
              <p className="text-xs font-extrabold text-foreground mt-1">Progressive Web App (PWA)</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
