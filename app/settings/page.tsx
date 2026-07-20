"use client";

import React from "react";
import { useApp, CITIES } from "@/context/AppContext";
import { useTheme } from "next-themes";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Settings, Globe, MapPin, Monitor, Sun, Moon, Info, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { language, setLanguage, selectedLocation, setSelectedLocation } = useApp();
  const { theme, setTheme } = useTheme();

  const themeOptions = [
    { id: "light", icon: Sun, label: { en: "Light", hi: "लाइट" } },
    { id: "dark", icon: Moon, label: { en: "Dark", hi: "डार्क" } },
    { id: "system", icon: Monitor, label: { en: "System", hi: "सिस्टम" } },
  ];

  return (
    <div className="space-y-8 pb-20 animate-fade-in">
      {/* Page Header */}
      <div className="pt-2">
        <span className="text-xs md:text-sm font-semibold text-primary/80 uppercase tracking-widest block">
          User Preferences
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-foreground mt-1 tracking-tight">
          Settings • सेटिंग्स
        </h1>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-0.5">
          Configure language, theme, and location calculations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Settings Form Column */}
        <div className="md:col-span-2 space-y-6">
          {/* Language Preference Card */}
          <Card className="rounded-3xl border-border shadow-2xs bg-white dark:bg-card/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-extrabold text-foreground flex items-center gap-2">
                <Globe size={18} className="text-primary" />
                <span>Language Selection • भाषा विकल्प</span>
              </CardTitle>
              <CardDescription className="text-xs">
                Select your preferred language for dates and festival names.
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
                <span>Calculation Location • स्थान निर्धारण</span>
              </CardTitle>
              <CardDescription className="text-xs">
                Sync daily Sunrise and Sunset math to your approximate timezone coordinates.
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
                <span>Appearance Mode • थीम रूप</span>
              </CardTitle>
              <CardDescription className="text-xs">
                Switch application interface appearance colors.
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

        {/* Info Column */}
        <div className="space-y-6">
          <Card className="rounded-3xl border-border shadow-2xs bg-white dark:bg-card/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-extrabold text-foreground flex items-center gap-2">
                <Info size={18} className="text-primary" />
                <span>About Panchang</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 text-xs font-semibold text-muted-foreground leading-relaxed space-y-4">
              <p>
                Panchang is a modern bilingual Hindu & International Calendar. It blends astronomical lunar calculations (Tithi, Paksha, Maas) with standard Gregorian layouts.
              </p>
              <div className="space-y-1 bg-muted/50 p-3 rounded-2xl border border-border">
                <div className="flex justify-between">
                  <span>Version</span>
                  <span className="font-extrabold text-foreground">1.0.0-MVP</span>
                </div>
                <div className="flex justify-between">
                  <span>License</span>
                  <span className="font-extrabold text-foreground">MIT Commercial</span>
                </div>
                <div className="flex justify-between">
                  <span>Developer Team</span>
                  <span className="font-extrabold text-foreground">Advanced Agentic Coding</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
