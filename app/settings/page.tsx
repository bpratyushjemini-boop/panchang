"use client";

import React from "react";
import { useApp, CITIES } from "@/context/AppContext";
import { useTheme } from "next-themes";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Globe, MapPin, Monitor, Sun, Moon, Info, ChevronDown, MessageSquare, ShieldCheck, FileText, Code } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionHeader from "@/components/shared/SectionHeader";
import { useLanguage } from "@/hooks/useLanguage";

export default function SettingsPage() {
  const { language, setLanguage, selectedLocation, setSelectedLocation } = useApp();
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  const isHindi = language === "hi";

  const themeOptions = [
    { id: "light", icon: Sun, label: { en: "Light", hi: "लाइट" } },
    { id: "dark", icon: Moon, label: { en: "Dark", hi: "डार्क" } },
    { id: "system", icon: Monitor, label: { en: "System", hi: "सिस्टम" } },
  ];

  return (
    <div className="space-y-6 md:space-y-8 pb-20 animate-fade-in">
      {/* Reusable Section Header */}
      <SectionHeader
        title={{ en: t("settings.title"), hi: t("settings.title") }}
        subtitle={{ en: t("settings.subtitle"), hi: t("settings.subtitle") }}
        category={{ en: t("settings.category"), hi: t("settings.category") }}
        language={language}
        className="pt-2 shrink-0"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Settings Form Column */}
        <div className="md:col-span-2 space-y-6">
          {/* Language Preference Card */}
          <Card className="rounded-3xl border-border shadow-2xs bg-white dark:bg-card/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-extrabold text-foreground flex items-center gap-2">
                <Globe size={18} className="text-primary" />
                <span>{t("settings.langSelection")}</span>
              </CardTitle>
              <CardDescription className="text-xs">
                {t("settings.langSelectionDesc")}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0 flex gap-3">
              <button
                onClick={() => setLanguage("en")}
                className={cn(
                  "flex-1 py-3 px-4 border text-xs font-extrabold rounded-2xl transition-all duration-300 active:scale-95 cursor-pointer",
                  language === "en"
                    ? "bg-primary border-primary text-primary-foreground shadow-xs"
                    : "border-border hover:bg-muted/40 text-muted-foreground hover:text-foreground"
                )}
              >
                English
              </button>
              <button
                onClick={() => setLanguage("hi")}
                className={cn(
                  "flex-1 py-3 px-4 border text-xs font-extrabold rounded-2xl transition-all duration-300 active:scale-95 cursor-pointer",
                  language === "hi"
                    ? "bg-primary border-primary text-primary-foreground shadow-xs"
                    : "border-border hover:bg-muted/40 text-muted-foreground hover:text-foreground"
                )}
              >
                हिन्दी (Hindi)
              </button>
            </CardContent>
          </Card>

          {/* Location Preferences */}
          <Card className="rounded-3xl border-border shadow-2xs bg-white dark:bg-card/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-extrabold text-foreground flex items-center gap-2">
                <MapPin size={18} className="text-primary" />
                <span>{t("settings.locationSelection")}</span>
              </CardTitle>
              <CardDescription className="text-xs">
                {t("settings.locationSelectionDesc")}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CITIES.map((city) => {
                  const isSelected = selectedLocation.name === city.name;
                  return (
                    <button
                      key={city.name}
                      onClick={() => setSelectedLocation(city)}
                      className={cn(
                        "w-full text-left py-2.5 px-4 border text-xs font-bold rounded-xl transition-all duration-300 active:scale-98 flex items-center justify-between cursor-pointer",
                        isSelected
                          ? "bg-primary/5 dark:bg-primary/10 border-primary/40 text-primary"
                          : "border-border/60 hover:bg-muted/30 text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span>{city.name}</span>
                      {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-primary block" />}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Theme Preferences */}
          <Card className="rounded-3xl border-border shadow-2xs bg-white dark:bg-card/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-extrabold text-foreground flex items-center gap-2">
                <Monitor size={18} className="text-primary" />
                <span>{t("settings.appearanceMode")}</span>
              </CardTitle>
              <CardDescription className="text-xs">
                {t("settings.appearanceModeDesc")}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0 flex gap-2">
              {themeOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setTheme(opt.id)}
                    className={cn(
                      "flex-1 flex flex-col items-center justify-center py-3 border text-xs font-extrabold rounded-2xl gap-2 transition-all duration-300 active:scale-95 cursor-pointer",
                      isSelected
                        ? "bg-primary/5 dark:bg-primary/10 border-primary/40 text-primary shadow-2xs"
                        : "border-border hover:bg-muted/40 text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Icon size={16} />
                    <span>{opt.label[language]}</span>
                  </button>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Info & Legal Section Column */}
        <div className="space-y-6">
          <Card className="rounded-3xl border-border shadow-2xs bg-white dark:bg-card/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-extrabold text-foreground flex items-center gap-2">
                <Info size={18} className="text-primary" />
                <span>{t("settings.aboutTitle")}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 text-xs font-semibold text-muted-foreground leading-relaxed space-y-4">
              <p>
                {t("settings.aboutDesc")}
              </p>
              
              <div className="space-y-1 bg-muted/50 p-3 rounded-2xl border border-border">
                <div className="flex justify-between">
                  <span>{t("settings.version")}</span>
                  <span className="font-extrabold text-foreground">1.0.0-PROD</span>
                </div>
                <div className="flex justify-between">
                  <span>{t("settings.license")}</span>
                  <span className="font-extrabold text-foreground">MIT Commercial</span>
                </div>
                <div className="flex justify-between">
                  <span>{t("settings.developerTeam")}</span>
                  <span className="font-extrabold text-foreground">Advanced Agentic Coding</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Legal Accordion card */}
          <Card className="rounded-3xl border-border shadow-2xs bg-white dark:bg-card/50">
            <CardContent className="p-5 space-y-4">
              {/* Privacy Policy */}
              <details className="group border-b border-border/60 pb-3 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex justify-between items-center font-bold text-xs cursor-pointer select-none text-foreground outline-hidden py-1">
                  <span className="flex items-center gap-2">
                    <ShieldCheck size={14} className="text-primary" />
                    {isHindi ? "गोपनीयता नीति" : "Privacy Policy"}
                  </span>
                  <ChevronDown size={14} className="transition-transform duration-200 group-open:rotate-180 text-muted-foreground/60" />
                </summary>
                <div className="mt-2.5 text-[11px] text-muted-foreground leading-relaxed font-semibold">
                  {isHindi
                    ? "हम कोई भी व्यक्तिगत डेटा एकत्र नहीं करते हैं। आपकी थीम, भाषा और स्थान विवरण आपके डिवाइस पर लोकल स्टोरेज (LocalStorage) में सुरक्षित रूप से सहेजे जाते हैं।"
                    : "We do not collect any personal data. Your theme, language, and calculations location coordinates are stored locally on your device inside LocalStorage."}
                </div>
              </details>

              {/* Terms of Service */}
              <details className="group border-b border-border/60 pb-3 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex justify-between items-center font-bold text-xs cursor-pointer select-none text-foreground outline-hidden py-1">
                  <span className="flex items-center gap-2">
                    <FileText size={14} className="text-primary" />
                    {isHindi ? "सेवा की शर्तें" : "Terms of Service"}
                  </span>
                  <ChevronDown size={14} className="transition-transform duration-200 group-open:rotate-180 text-muted-foreground/60" />
                </summary>
                <div className="mt-2.5 text-[11px] text-muted-foreground leading-relaxed font-semibold">
                  {isHindi
                    ? "यह पंचांग एप्लिकेशन केवल व्यक्तिगत और धार्मिक मार्गदर्शन के लिए 'जैसा है' रूप में प्रदान किया गया है। पंचांगीय गणनाएँ मानक गणितीय सूत्रों पर आधारित हैं।"
                    : "This application is provided 'as is' for personal guidance only. Astronomical lunar math is calculated using standard Vedic formulas and local geographic coordinate mappings."}
                </div>
              </details>

              {/* Feedback channels */}
              <details className="group border-b border-border/60 pb-3 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex justify-between items-center font-bold text-xs cursor-pointer select-none text-foreground outline-hidden py-1">
                  <span className="flex items-center gap-2">
                    <MessageSquare size={14} className="text-primary" />
                    {isHindi ? "प्रतिक्रिया व सहायता" : "Feedback & Support"}
                  </span>
                  <ChevronDown size={14} className="transition-transform duration-200 group-open:rotate-180 text-muted-foreground/60" />
                </summary>
                <div className="mt-2.5 text-[11px] text-muted-foreground leading-relaxed font-semibold">
                  {isHindi
                    ? "त्रुटि रिपोर्ट, सुझाव या प्रश्नों के लिए कृपया support@panchang.dev पर संपर्क करें।"
                    : "For bug reports, feature suggestions, or general queries, please contact our support team at support@panchang.dev."}
                </div>
              </details>

              {/* GitHub Link */}
              <div className="flex items-center justify-between font-bold text-xs text-foreground py-1">
                <span className="flex items-center gap-2">
                  <Code size={14} className="text-primary" />
                  {isHindi ? "गीथूब रिपॉजिटरी" : "GitHub Repository"}
                </span>
                <a
                  href="https://github.com/pagalpan/Panchang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-bold bg-primary/10 text-primary border border-primary/20 px-2 py-1 rounded-lg hover:bg-primary/20 transition-all"
                >
                  {isHindi ? "देखें" : "View Source"}
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
