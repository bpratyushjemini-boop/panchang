"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Monitor, Sun, Moon, Type, Navigation } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTheme } from "next-themes";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export default function UserPreferencesCard() {
  const { userPreferences, setUserPreferences, language, setSelectedLocation } = useApp();
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();
  const isHindi = language === "hi";

  const themeOptions = [
    { id: "light", icon: Sun, label: { en: "Light", hi: "लाइट" } },
    { id: "dark", icon: Moon, label: { en: "Dark", hi: "डार्क" } },
    { id: "system", icon: Monitor, label: { en: "System", hi: "सिस्टम" } },
  ];

  const fontOptions = [
    { id: "sm", label: { en: "Small", hi: "छोटा" } },
    { id: "base", label: { en: "Default", hi: "सामान्य" } },
    { id: "lg", label: { en: "Large", hi: "बड़ा" } },
  ] as const;

  const handleAutoLocationToggle = () => {
    const nextVal = !userPreferences.autoLocation;
    setUserPreferences({ autoLocation: nextVal });

    if (nextVal && typeof window !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          // Find closest matching city or create dynamic local city payload
          setSelectedLocation({
            name: isHindi ? "वर्तमान स्थान (जीपीएस)" : "Current Location (GPS)",
            latitude,
            longitude,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata",
          });
        },
        (err) => {
          console.warn("Geolocation permission rejected or failed", err);
        }
      );
    }
  };

  return (
    <Card className="rounded-3xl border-border shadow-2xs bg-white dark:bg-card/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-extrabold text-foreground flex items-center gap-2">
          <Monitor size={18} className="text-primary" />
          <span>{isHindi ? "उपयोगकर्ता प्राथमिकताएं" : "User Preferences"}</span>
        </CardTitle>
        <CardDescription className="text-xs">
          {isHindi ? "थीम, फ़ॉन्ट आकार और ऑटो-लोकेशन सेटिंग्स प्रबंधित करें" : "Customize appearance mode, text scaling, and automatic location detection"}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 pt-0 space-y-5 select-none">
        {/* Theme Preference */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block">
            {isHindi ? "थीम रंग-रूप" : "Appearance Theme"}
          </label>
          <div className="flex gap-2">
            {themeOptions.map((opt) => {
              const Icon = opt.icon;
              const isSelected = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => {
                    setTheme(opt.id);
                    setUserPreferences({ theme: opt.id as any });
                  }}
                  className={cn(
                    "flex-1 flex flex-col items-center justify-center py-2.5 border text-xs font-extrabold rounded-2xl gap-1.5 transition-all duration-200 active:scale-95 cursor-pointer",
                    isSelected
                      ? "bg-primary/10 border-primary/40 text-primary shadow-2xs"
                      : "border-border hover:bg-muted/40 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon size={16} />
                  <span>{opt.label[language]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Font Size Preference */}
        <div className="space-y-2 pt-3 border-t border-border/40">
          <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
            <Type size={14} className="text-primary" />
            {isHindi ? "फ़ॉन्ट का आकार" : "Font Size Scaling"}
          </label>
          <div className="flex gap-2">
            {fontOptions.map((font) => {
              const isSelected = userPreferences.fontSize === font.id;
              return (
                <button
                  key={font.id}
                  onClick={() => setUserPreferences({ fontSize: font.id })}
                  className={cn(
                    "flex-1 py-2 px-3 border text-xs font-extrabold rounded-2xl transition-all duration-200 active:scale-95 cursor-pointer",
                    isSelected
                      ? "bg-primary/10 border-primary/40 text-primary shadow-2xs"
                      : "border-border hover:bg-muted/40 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {font.label[language]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Auto Location Toggle */}
        <div className="flex items-center justify-between pt-3 border-t border-border/40">
          <div className="space-y-0.5">
            <span className="text-xs font-extrabold text-foreground flex items-center gap-1.5">
              <Navigation size={14} className="text-primary" />
              {isHindi ? "स्वचालित स्थान पहचान" : "Auto Location Detection"}
            </span>
            <p className="text-[11px] text-muted-foreground font-medium">
              {isHindi ? "जीपीएस निर्देशांक का उपयोग करके स्थानीय सूर्योदय/सूर्यास्त प्राप्त करें" : "Use device GPS to calculate precise local solar timings"}
            </p>
          </div>

          <button
            onClick={handleAutoLocationToggle}
            className={cn(
              "w-11 h-6 rounded-full transition-colors relative duration-300 p-0.5 cursor-pointer shrink-0",
              userPreferences.autoLocation ? "bg-primary" : "bg-muted-foreground/30"
            )}
          >
            <div
              className={cn(
                "w-5 h-5 bg-white rounded-full transition-transform duration-300 shadow-md",
                userPreferences.autoLocation ? "translate-x-5" : "translate-x-0"
              )}
            />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
