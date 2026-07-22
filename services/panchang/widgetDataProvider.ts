import { calculatePanchang } from "@/utils/panchang";
import { getFestivalsForDate, getAllFestivalsForYear } from "@/utils/festivals";
import { Location } from "@/types/panchang";
import quotes from "@/data/quotes.json";
import { format, differenceInDays } from "date-fns";
import { computeDetailedMuhurtas } from "./muhuratService";

export interface HomeWidgetPayload {
  version: string;
  updatedAt: string;
  location: {
    name: string;
    latitude: number;
    longitude: number;
    timezone: string;
  };
  gregorian: {
    dateIso: string;
    dayOfWeek: string;
    dayOfMonth: number;
    monthName: string;
    year: number;
    formattedFull: string;
  };
  panchang: {
    tithi: {
      nameEn: string;
      nameHi: string;
      paksha: string;
      pakshaHi: string;
      value: number;
    };
    nakshatra: {
      nameEn: string;
      nameHi: string;
    };
    maas: {
      nameEn: string;
      nameHi: string;
    };
    sun: {
      sunrise: string;
      sunset: string;
    };
    inauspicious: {
      rahukaal: {
        start: string;
        end: string;
      };
      yamaganda: {
        start: string;
        end: string;
      };
    };
  };
  todayEvent: {
    titleEn: string;
    titleHi: string;
    type: string;
    descriptionEn?: string;
    descriptionHi?: string;
  } | null;
  upcomingEvent: {
    titleEn: string;
    titleHi: string;
    type: string;
    date: string;
    daysRemaining: number;
  } | null;
  dailyQuote: {
    textEn: string;
    textHi: string;
    sourceEn: string;
    sourceHi: string;
  };
}

/**
  * Generates a lightweight, structured JSON payload for native Mobile Widgets (iOS WidgetKit, Android AppWidget) 
  * or PWA Dynamic Home Screen Shortcuts.
  */
export function getHomeWidgetPayload(date: Date, location: Location): HomeWidgetPayload {
  const panchangData = calculatePanchang(date, location);
  const todayFestivals = getFestivalsForDate(date, location);
  const currentYear = date.getFullYear();

  // Find next upcoming festival from target date
  const yearlyMap = getAllFestivalsForYear(currentYear, location);
  const allEvents = Object.values(yearlyMap).flat();
  const dateStr = format(date, "yyyy-MM-dd");

  const futureEvents = allEvents
    .filter((f) => f.date > dateStr)
    .sort((a, b) => a.date.localeCompare(b.date));

  const nextEvent = futureEvents[0] || null;

  let upcomingPayload = null;
  if (nextEvent) {
    const daysRem = Math.max(0, differenceInDays(new Date(nextEvent.date), date));
    upcomingPayload = {
      titleEn: nextEvent.name.en,
      titleHi: nextEvent.name.hi || nextEvent.name.en,
      type: nextEvent.type,
      date: nextEvent.date,
      daysRemaining: daysRem,
    };
  }

  // Daily Quote picking algorithm based on day of year
  const startOfYear = new Date(currentYear, 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  const quoteIndex = (dayOfYear - 1) % quotes.length;
  const selectedQuote = quotes[Math.max(0, quoteIndex)];

  const todayEventObj = todayFestivals.length > 0 ? {
    titleEn: todayFestivals[0].name.en,
    titleHi: todayFestivals[0].name.hi || todayFestivals[0].name.en,
    type: todayFestivals[0].type,
    descriptionEn: todayFestivals[0].description?.en,
    descriptionHi: todayFestivals[0].description?.hi,
  } : null;

  const muhurtaDetails = computeDetailedMuhurtas(panchangData.sunrise, panchangData.sunset, date.getDay());

  return {
    version: "1.0.0",
    updatedAt: new Date().toISOString(),
    location: {
      name: location.name,
      latitude: location.latitude,
      longitude: location.longitude,
      timezone: location.timezone,
    },
    gregorian: {
      dateIso: dateStr,
      dayOfWeek: format(date, "EEEE"),
      dayOfMonth: date.getDate(),
      monthName: format(date, "MMMM"),
      year: currentYear,
      formattedFull: format(date, "EEEE, MMMM dd, yyyy"),
    },
    panchang: {
      tithi: {
        nameEn: panchangData.tithi.name,
        nameHi: panchangData.tithi.hindiName,
        paksha: panchangData.paksha.name,
        pakshaHi: panchangData.paksha.hindiName,
        value: panchangData.tithi.value || 1,
      },
      nakshatra: {
        nameEn: panchangData.nakshatra.name,
        nameHi: panchangData.nakshatra.hindiName,
      },
      maas: {
        nameEn: panchangData.maas.name,
        nameHi: panchangData.maas.hindiName,
      },
      sun: {
        sunrise: panchangData.sunrise,
        sunset: panchangData.sunset,
      },
      inauspicious: {
        rahukaal: {
          start: muhurtaDetails.rahuKaal.startTime,
          end: muhurtaDetails.rahuKaal.endTime,
        },
        yamaganda: {
          start: muhurtaDetails.yamaganda.startTime,
          end: muhurtaDetails.yamaganda.endTime,
        },
      },
    },
    todayEvent: todayEventObj,
    upcomingEvent: upcomingPayload,
    dailyQuote: {
      textEn: selectedQuote.text.en,
      textHi: selectedQuote.text.hi,
      sourceEn: selectedQuote.source.en,
      sourceHi: selectedQuote.source.hi,
    },
  };
}
