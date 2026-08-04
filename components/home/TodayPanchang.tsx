"use client";

import { useApp } from "@/context/AppContext";
import { calculatePanchang } from "@/utils/panchang";
import { Sun, Moon, MapPin, CalendarDays, Compass, Star } from "lucide-react";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";

export default function TodayPanchang() {
  const { selectedDate, selectedLocation, language } = useApp();
  const panchang = calculatePanchang(selectedDate, selectedLocation);

  const formattedGregorian = format(selectedDate, "EEEE, MMMM dd, yyyy");
  const formattedGregorianHi = format(selectedDate, "EEEE, dd MMMM, yyyy"); // Simple date display

  // Hindi day translation helper
  const getHindiDay = (dayEn: string) => {
    const days: Record<string, string> = {
      Monday: "सोमवार",
      Tuesday: "मंगलवार",
      Wednesday: "बुधवार",
      Thursday: "गुरुवार",
      Friday: "शुक्रवार",
      Saturday: "शनिवार",
      Sunday: "रविवार",
    };
    return days[dayEn] || dayEn;
  };

  const getHindiMonth = (monthEn: string) => {
    const months: Record<string, string> = {
      January: "जनवरी",
      February: "फ़रवरी",
      March: "मार्च",
      April: "अप्रैल",
      May: "मई",
      June: "जून",
      July: "जुलाई",
      August: "अगस्त",
      September: "सितंबर",
      October: "अक्टूबर",
      November: "नवंबर",
      December: "दिसंबर",
    };
    return months[monthEn] || monthEn;
  };

  const getBilingualGregorianDate = () => {
    if (language === "hi") {
      const dayName = format(selectedDate, "EEEE");
      const monthName = format(selectedDate, "MMMM");
      const dayNum = format(selectedDate, "dd");
      const yearNum = format(selectedDate, "yyyy");
      return `${getHindiDay(dayName)}, ${dayNum} ${getHindiMonth(monthName)} ${yearNum}`;
    }
    return formattedGregorian;
  };

  return (
    <div className="space-y-6">
      {/* Date and Location Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-primary font-extrabold text-xs md:text-sm tracking-widest uppercase">
            <CalendarDays size={16} />
            <span>{language === "en" ? "Selected Date" : "चयनित तिथि"}</span>
          </div>
          <h1 className="text-xl md:text-3xl font-black tracking-tight mt-1 text-foreground">
            {getBilingualGregorianDate()}
          </h1>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-card border border-border/90 shadow-paper rounded-full text-xs md:text-sm font-bold w-fit">
          <MapPin size={16} className="text-primary animate-pulse" />
          <span>{selectedLocation.name}</span>
        </div>
      </div>

      {/* Hero Panchang Panel */}
      <Card className="border-primary/30 bg-linear-to-b from-primary/10 via-card to-card rounded-3xl overflow-hidden shadow-paper">
        <CardContent className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tithi, Paksha, Maas Core info */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest block">
                  {language === "en" ? "Hindu Month & Paksha" : "हिंदू मास एवं पक्ष"}
                </span>
                <h2 className="text-2xl md:text-3xl font-black text-foreground mt-1">
                  {language === "en" ? `${panchang.maas.name} (${panchang.paksha.name})` : `${panchang.maas.hindiName} (${panchang.paksha.hindiName})`}
                </h2>
              </div>

              <div>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest block">
                  {language === "en" ? "Today's Tithi" : "आज की तिथि"}
                </span>
                <p className="text-xl md:text-2xl font-black text-primary mt-1">
                  {language === "en" ? panchang.tithi.name : panchang.tithi.hindiName}
                </p>
                <p className="text-xs text-muted-foreground mt-1 font-semibold">
                  {language === "en" ? `Ends by ${panchang.tithi.endTime}` : `समाप्ति समय: ${panchang.tithi.endTime}`}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-muted/50 p-3.5 rounded-2xl border border-border/80 shadow-2xs">
                  <span className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-wider block">
                    {language === "en" ? "Vikram Samvat" : "विक्रम संवत"}
                  </span>
                  <span className="text-base font-black text-foreground block mt-0.5">
                    {panchang.samvat.vikram}
                  </span>
                </div>
                <div className="bg-muted/50 p-3.5 rounded-2xl border border-border/80 shadow-2xs">
                  <span className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-wider block">
                    {language === "en" ? "Shaka Samvat" : "शक संवत"}
                  </span>
                  <span className="text-base font-black text-foreground block mt-0.5">
                    {panchang.samvat.shaka}
                  </span>
                </div>
              </div>
            </div>

            {/* Sun Sign, Moon Sign, Nakshatra, etc. */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-4 rounded-2xl border border-border/90 shadow-2xs flex flex-col justify-between hover:border-primary/30 transition-all">
                <div className="flex items-center gap-2">
                  <Star size={16} className="text-amber-500 fill-amber-500/20" />
                  <span className="text-xs font-bold text-muted-foreground uppercase">
                    {language === "en" ? "Nakshatra" : "नक्षत्र"}
                  </span>
                </div>
                <div className="mt-4">
                  <span className="text-base font-black text-foreground block">
                    {language === "en" ? panchang.nakshatra.name : panchang.nakshatra.hindiName}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-semibold block mt-1">
                    {language === "en" ? `Until ${panchang.nakshatra.endTime}` : `अंत: ${panchang.nakshatra.endTime}`}
                  </span>
                </div>
              </div>

              <div className="bg-card p-4 rounded-2xl border border-border/90 shadow-2xs flex flex-col justify-between hover:border-primary/30 transition-all">
                <div className="flex items-center gap-2">
                  <Compass size={16} className="text-amber-600" />
                  <span className="text-xs font-bold text-muted-foreground uppercase">
                    {language === "en" ? "Samvatsar" : "संवत्सर"}
                  </span>
                </div>
                <div className="mt-4">
                  <span className="text-base font-black text-foreground block truncate">
                    {language === "en" ? panchang.samvat.samvatsar.name : panchang.samvat.samvatsar.hindiName}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-semibold block mt-1">
                    {language === "en" ? "Hindu Year" : "संवत्सर वर्ष"}
                  </span>
                </div>
              </div>

              <div className="bg-card p-4 rounded-2xl border border-border/90 shadow-2xs flex flex-col justify-between hover:border-primary/30 transition-all">
                <div className="flex items-center gap-2">
                  <Sun size={16} className="text-primary" />
                  <span className="text-xs font-bold text-muted-foreground uppercase">
                    {language === "en" ? "Sun Sign" : "सूर्य राशि"}
                  </span>
                </div>
                <div className="mt-4">
                  <span className="text-base font-black text-foreground block">
                    {language === "en" ? panchang.sunSign.name : panchang.sunSign.sanskritName.split(" / ")[1]}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-semibold block mt-1">
                    {panchang.sunSign.sanskritName.split(" / ")[0]} ({panchang.sunSign.symbol})
                  </span>
                </div>
              </div>

              <div className="bg-card p-4 rounded-2xl border border-border/90 shadow-2xs flex flex-col justify-between hover:border-primary/30 transition-all">
                <div className="flex items-center gap-2">
                  <Moon size={16} className="text-indigo-400" />
                  <span className="text-xs font-bold text-muted-foreground uppercase">
                    {language === "en" ? "Moon Sign" : "चन्द्र राशि"}
                  </span>
                </div>
                <div className="mt-4">
                  <span className="text-base font-black text-foreground block">
                    {language === "en" ? panchang.moonSign.name : panchang.moonSign.sanskritName.split(" / ")[1]}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-semibold block mt-1">
                    {panchang.moonSign.sanskritName.split(" / ")[0]} ({panchang.moonSign.symbol})
                  </span>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-border/80" />

          {/* Sunrise, Sunset, Moonrise, Moonset panel */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-500/15 text-amber-600 dark:text-amber-400 rounded-2xl border border-amber-500/20">
                <Sun size={20} className="stroke-[2.5px]" />
              </div>
              <div>
                <span className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase block">
                  {language === "en" ? "Sunrise" : "सूर्योदय"}
                </span>
                <span className="text-base font-black text-foreground block">
                  {panchang.sunrise} AM
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-700/15 text-amber-700 dark:text-amber-300 rounded-2xl border border-amber-700/20">
                <Sun size={20} className="rotate-180 stroke-[2.5px]" />
              </div>
              <div>
                <span className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase block">
                  {language === "en" ? "Sunset" : "सूर्यास्त"}
                </span>
                <span className="text-base font-black text-foreground block">
                  {panchang.sunset} PM
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-500/15 text-indigo-500 dark:text-indigo-300 rounded-2xl border border-indigo-500/20">
                <Moon size={20} className="stroke-[2.5px]" />
              </div>
              <div>
                <span className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase block">
                  {language === "en" ? "Moonrise" : "चन्द्रोदय"}
                </span>
                <span className="text-base font-black text-foreground block">
                  {panchang.moonrise}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-stone-500/15 text-stone-600 dark:text-stone-300 rounded-2xl border border-stone-500/20">
                <Moon size={20} className="rotate-180 stroke-[2.5px]" />
              </div>
              <div>
                <span className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase block">
                  {language === "en" ? "Moonset" : "चन्द्रास्त"}
                </span>
                <span className="text-base font-black text-foreground block">
                  {panchang.moonset}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grid of Nakshatra, Yoga, Karana details for tech-details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="rounded-3xl shadow-paper border-border/90">
          <CardContent className="p-5 space-y-2">
            <span className="text-xs font-bold text-primary uppercase tracking-widest">
              {language === "en" ? "Yoga" : "योग"}
            </span>
            <h3 className="text-lg font-black text-foreground">
              {language === "en" ? panchang.yoga.name : panchang.yoga.hindiName}
            </h3>
            <p className="text-xs text-muted-foreground font-semibold">
              {language === "en" ? `Active until ${panchang.yoga.endTime}` : `सक्रिय समय: ${panchang.yoga.endTime} तक`}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-3xl shadow-paper border-border/90">
          <CardContent className="p-5 space-y-2">
            <span className="text-xs font-bold text-primary uppercase tracking-widest">
              {language === "en" ? "Karana" : "करण"}
            </span>
            <h3 className="text-lg font-black text-foreground">
              {language === "en" ? panchang.karana.name : panchang.karana.hindiName}
            </h3>
            <p className="text-xs text-muted-foreground font-semibold">
              {language === "en" ? `Active until ${panchang.karana.endTime}` : `सक्रिय समय: ${panchang.karana.endTime} तक`}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-3xl shadow-paper border-border/90">
          <CardContent className="p-5 space-y-2">
            <span className="text-xs font-bold text-primary uppercase tracking-widest">
              {language === "en" ? "Paksha" : "पक्ष"}
            </span>
            <h3 className="text-lg font-black text-foreground">
              {language === "en" ? `${panchang.paksha.name} Paksha` : panchang.paksha.hindiName}
            </h3>
            <p className="text-xs text-muted-foreground font-semibold">
              {language === "en" ? "Current phase: " : "वर्तमान चरण: "}
              {panchang.paksha.name === "Shukla"
                ? (language === "en" ? "Waxing Moon" : "शुक्ल (चंद्र वृद्धि)")
                : (language === "en" ? "Waning Moon" : "कृष्ण (चंद्र ह्रास)")}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
