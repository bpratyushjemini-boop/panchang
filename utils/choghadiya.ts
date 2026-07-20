export interface ChoghadiyaInterval {
  name: { en: string; hi: string };
  type: "auspicious" | "neutral" | "inauspicious";
  start: string; // "HH:MM"
  end: string;   // "HH:MM"
  ruler: { en: string; hi: string };
}

const TYPES = {
  Amrit: { en: "Amrit (Nectar)", hi: "अमृत (सर्वोत्तम)", type: "auspicious", ruler: { en: "Moon", hi: "चन्द्रमा" } },
  Shubh: { en: "Shubh (Auspicious)", hi: "शुभ (उत्तम)", type: "auspicious", ruler: { en: "Jupiter", hi: "बृहस्पति" } },
  Labh: { en: "Labh (Gain)", hi: "लाभ (उन्नति)", type: "auspicious", ruler: { en: "Mercury", hi: "बुध" } },
  Chachal: { en: "Char / Chachal (Restless)", hi: "चर / चंचल (सामान्य)", type: "neutral", ruler: { en: "Venus", hi: "शुक्र" } },
  Udveg: { en: "Udveg (Anxiety)", hi: "उद्वेग (अशुभ)", type: "inauspicious", ruler: { en: "Sun", hi: "सूर्य" } },
  Rog: { en: "Rog (Disease)", hi: "रोग (वर्जित)", type: "inauspicious", ruler: { en: "Mars", hi: "मंगल" } },
  Kaal: { en: "Kaal (Loss)", hi: "काल (हानि)", type: "inauspicious", ruler: { en: "Saturn", hi: "शनि" } },
} as const;

type ChoghadiyaKey = keyof typeof TYPES;

// Sequences of Choghadiya for each day of the week (0 = Sunday, 1 = Monday, etc.)
const DAY_SEQUENCES: ChoghadiyaKey[][] = [
  ["Udveg", "Chachal", "Labh", "Amrit", "Rog", "Kaal", "Shubh", "Udveg"], // Sunday
  ["Amrit", "Rog", "Kaal", "Shubh", "Udveg", "Chachal", "Labh", "Amrit"], // Monday
  ["Rog", "Kaal", "Shubh", "Udveg", "Chachal", "Labh", "Amrit", "Rog"],   // Tuesday
  ["Labh", "Amrit", "Rog", "Kaal", "Shubh", "Udveg", "Chachal", "Labh"],   // Wednesday
  ["Shubh", "Udveg", "Chachal", "Labh", "Amrit", "Rog", "Kaal", "Shubh"], // Thursday
  ["Chachal", "Labh", "Amrit", "Rog", "Kaal", "Shubh", "Udveg", "Chachal"], // Friday
  ["Kaal", "Shubh", "Udveg", "Chachal", "Labh", "Amrit", "Rog", "Kaal"],   // Saturday
];

const NIGHT_SEQUENCES: ChoghadiyaKey[][] = [
  ["Rog", "Kaal", "Shubh", "Udveg", "Chachal", "Labh", "Amrit", "Rog"],   // Sunday
  ["Chachal", "Labh", "Amrit", "Rog", "Kaal", "Shubh", "Udveg", "Chachal"], // Monday
  ["Kaal", "Shubh", "Udveg", "Chachal", "Labh", "Amrit", "Rog", "Kaal"],   // Tuesday
  ["Udveg", "Chachal", "Labh", "Amrit", "Rog", "Kaal", "Shubh", "Udveg"], // Wednesday
  ["Amrit", "Rog", "Kaal", "Shubh", "Udveg", "Chachal", "Labh", "Amrit"], // Thursday
  ["Rog", "Kaal", "Shubh", "Udveg", "Chachal", "Labh", "Amrit", "Rog"],   // Friday
  ["Labh", "Amrit", "Rog", "Kaal", "Shubh", "Udveg", "Chachal", "Labh"],   // Saturday
];

/**
 * Calculates Choghadiya intervals (8 Day, 8 Night) based on sunrise and sunset.
 */
export function calculateChoghadiyas(
  date: Date,
  sunriseStr: string,
  sunsetStr: string
): { day: ChoghadiyaInterval[]; night: ChoghadiyaInterval[] } {
  const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday, etc.

  const [riseH, riseM] = sunriseStr.split(":").map(Number);
  const [setH, setM] = sunsetStr.split(":").map(Number);

  const sunriseMin = riseH * 60 + riseM;
  const sunsetMin = setH * 60 + setM;

  // Day Length and interval calculations
  const dayLengthMin = sunsetMin - sunriseMin;
  const dayIntervalMin = dayLengthMin / 8;

  // Night Length and interval calculations
  const nightLengthMin = 1440 - dayLengthMin;
  const nightIntervalMin = nightLengthMin / 8;

  const formatMin = (mins: number): string => {
    const normalized = (mins + 1440) % 1440;
    const h = Math.floor(normalized / 60);
    const m = Math.floor(normalized % 60);
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
  };

  const dayIntervals: ChoghadiyaInterval[] = [];
  const nightIntervals: ChoghadiyaInterval[] = [];

  const daySeq = DAY_SEQUENCES[dayOfWeek];
  const nightSeq = NIGHT_SEQUENCES[dayOfWeek];

  // 1. Calculate Day Choghadiyas
  for (let i = 0; i < 8; i++) {
    const start = sunriseMin + i * dayIntervalMin;
    const end = start + dayIntervalMin;
    const key = daySeq[i];
    const meta = TYPES[key];

    dayIntervals.push({
      name: { en: meta.en, hi: meta.hi },
      type: meta.type as any,
      start: formatMin(start),
      end: formatMin(end),
      ruler: meta.ruler,
    });
  }

  // 2. Calculate Night Choghadiyas
  for (let i = 0; i < 8; i++) {
    const start = sunsetMin + i * nightIntervalMin;
    const end = start + nightIntervalMin;
    const key = nightSeq[i];
    const meta = TYPES[key];

    nightIntervals.push({
      name: { en: meta.en, hi: meta.hi },
      type: meta.type as any,
      start: formatMin(start),
      end: formatMin(end),
      ruler: meta.ruler,
    });
  }

  return {
    day: dayIntervals,
    night: nightIntervals,
  };
}
