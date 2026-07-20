export type Language = "en" | "hi";

export interface Translation {
  en: string;
  hi: string;
}

export interface PanchangTerm {
  name: string;      // English transliteration (e.g. "Shukla Saptami")
  hindiName: string; // Hindi text (e.g. "शुक्ल सप्तमी")
  value?: number;    // Index/number associated
  endTime?: string;  // End time representation (e.g., "14:32")
}

export interface TimeRange {
  start: string; // Time in "HH:MM" format
  end: string;   // Time in "HH:MM" format
  label: Translation;
  isAuspicious: boolean;
}

export interface Rashi {
  name: string;      // English name (e.g. "Aries")
  sanskritName: string; // Sanskrit/Hindi name (e.g. "Mesha / मेष")
  symbol: string;    // Unicode symbol or abbreviation
}

export interface Samvat {
  vikram: number;
  shaka: number;
  samvatsar: PanchangTerm;
}

export interface Location {
  name: string;
  latitude: number;
  longitude: number;
  timezone: string; // e.g. "Asia/Kolkata"
}

export interface LunarPhase {
  name: { en: string; hi: string };
  illumination: number; // 0 to 100
  icon: string;
}

export interface ChoghadiyaInterval {
  name: { en: string; hi: string };
  type: "auspicious" | "neutral" | "inauspicious";
  start: string;
  end: string;
  ruler: { en: string; hi: string };
}

export interface PanchangData {
  date: string; // ISO Date String YYYY-MM-DD
  tithi: PanchangTerm;
  paksha: PanchangTerm; // Shukla / Krishna
  maas: PanchangTerm;   // Hindu Month
  nakshatra: PanchangTerm;
  yoga: PanchangTerm;
  karana: PanchangTerm;
  sunrise: string; // "HH:MM"
  sunset: string;  // "HH:MM"
  moonrise: string; // "HH:MM"
  moonset: string;  // "HH:MM"
  sunSign: Rashi;
  moonSign: Rashi;
  samvat: Samvat;
  muhurtas: TimeRange[];
  lunarPhase: LunarPhase;
  choghadiyas: {
    day: ChoghadiyaInterval[];
    night: ChoghadiyaInterval[];
  };
}

export interface Festival {
  id: string;
  name: Translation;
  date: string; // YYYY-MM-DD
  type: "festival" | "vrat" | "holiday";
  description: Translation;
  significance: Translation;
  rituals: Translation[];
  pujaVidhi?: Translation;
  muhurta?: string;
  color?: string; // Hex color for custom badges
  story?: Translation;
}

export interface PanchangDay {
  date: string; // YYYY-MM-DD
  tithi: string;
  tithiHindi: string;
  paksha: string;
  maas: string;
  festival: string | null;
}

export interface Month {
  index: number; // 0-11
  name: Translation;
  days: PanchangDay[];
}

