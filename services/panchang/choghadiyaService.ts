import { DetailedChoghadiyaInfo, ChoghadiyaSlot } from "./types";

interface ChoghadiyaRule {
  en: string;
  hi: string;
  rulerEn: string;
  rulerHi: string;
  nature: "good" | "bad" | "neutral";
  natureEn: "Auspicious" | "Inauspicious" | "Neutral";
  natureHi: "शुभ" | "अशुभ" | "सामान्य";
}

const CHOGHADIYA_TYPES: Record<string, ChoghadiyaRule> = {
  Amrit: { en: "Amrit", hi: "अमृत", rulerEn: "Moon", rulerHi: "चंद्रमा", nature: "good", natureEn: "Auspicious", natureHi: "शुभ" },
  Shubh: { en: "Shubh", hi: "शुभ", rulerEn: "Jupiter", rulerHi: "गुरु", nature: "good", natureEn: "Auspicious", natureHi: "शुभ" },
  Labh: { en: "Labh", hi: "लाभ", rulerEn: "Mercury", rulerHi: "बुध", nature: "good", natureEn: "Auspicious", natureHi: "शुभ" },
  Char: { en: "Char", hi: "चर", rulerEn: "Venus", rulerHi: "शुक्र", nature: "neutral", natureEn: "Neutral", natureHi: "सामान्य" },
  Rog: { en: "Rog", hi: "रोग", rulerEn: "Mars", rulerHi: "मंगल", nature: "bad", natureEn: "Inauspicious", natureHi: "अशुभ" },
  Kaal: { en: "Kaal", hi: "काल", rulerEn: "Saturn", rulerHi: "शनि", nature: "bad", natureEn: "Inauspicious", natureHi: "अशुभ" },
  Udveg: { en: "Udveg", hi: "उद्वेग", rulerEn: "Sun", rulerHi: "सूर्य", nature: "bad", natureEn: "Inauspicious", natureHi: "अशुभ" },
};

// Day Choghadiya sequence starting from sunrise for each day of week (0=Sun, 1=Mon, ..., 6=Sat)
const DAY_SEQUENCE: string[][] = [
  ["Udveg", "Char", "Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg"], // Sun
  ["Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Char", "Labh", "Amrit"], // Mon
  ["Rog", "Udveg", "Char", "Labh", "Amrit", "Kaal", "Shubh", "Rog"], // Tue
  ["Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Char", "Labh"], // Wed
  ["Shubh", "Rog", "Udveg", "Char", "Labh", "Amrit", "Kaal", "Shubh"], // Thu
  ["Char", "Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Char"], // Fri
  ["Kaal", "Shubh", "Rog", "Udveg", "Char", "Labh", "Amrit", "Kaal"], // Sat
];

// Night Choghadiya sequence starting from sunset for each day of week
const NIGHT_SEQUENCE: string[][] = [
  ["Shubh", "Amrit", "Char", "Rog", "Kaal", "Labh", "Udveg", "Shubh"], // Sun
  ["Char", "Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Char"], // Mon
  ["Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Char", "Rog", "Kaal"], // Tue
  ["Udveg", "Shubh", "Amrit", "Char", "Rog", "Kaal", "Labh", "Udveg"], // Wed
  ["Amrit", "Char", "Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit"], // Thu
  ["Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Char", "Rog"], // Fri
  ["Labh", "Udveg", "Shubh", "Amrit", "Char", "Rog", "Kaal", "Labh"], // Sat
];

export function computeDetailedChoghadiya(
  date: Date,
  sunriseStr: string,
  sunsetStr: string
): DetailedChoghadiyaInfo {
  if (sunriseStr === "--:--" || sunsetStr === "--:--") {
    return { dayChoghadiyas: [], nightChoghadiyas: [] };
  }

  const [riseH, riseM] = sunriseStr.split(":").map(Number);
  const [setH, setM] = sunsetStr.split(":").map(Number);

  const sunriseMin = riseH * 60 + riseM;
  const sunsetMin = setH * 60 + setM;
  const dayLengthMin = sunsetMin - sunriseMin;
  const nightLengthMin = 1440 - dayLengthMin;

  const daySlotLen = dayLengthMin / 8;
  const nightSlotLen = nightLengthMin / 8;

  const dayOfWeek = date.getDay();
  const daySeq = DAY_SEQUENCE[dayOfWeek];
  const nightSeq = NIGHT_SEQUENCE[dayOfWeek];

  const formatMin = (mins: number) => {
    const normalized = (mins + 1440) % 1440;
    const h = Math.floor(normalized / 60);
    const m = Math.floor(normalized % 60);
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
  };

  const dayChoghadiyas: ChoghadiyaSlot[] = daySeq.map((name, i) => {
    const startMins = sunriseMin + i * daySlotLen;
    const endMins = startMins + daySlotLen;
    const rule = CHOGHADIYA_TYPES[name];

    return {
      index: i + 1,
      nameEn: rule.en,
      nameHi: rule.hi,
      rulerEn: rule.rulerEn,
      rulerHi: rule.rulerHi,
      nature: rule.nature,
      natureEn: rule.natureEn,
      natureHi: rule.natureHi,
      startTime: formatMin(startMins),
      endTime: formatMin(endMins),
    };
  });

  const nightChoghadiyas: ChoghadiyaSlot[] = nightSeq.map((name, i) => {
    const startMins = sunsetMin + i * nightSlotLen;
    const endMins = startMins + nightSlotLen;
    const rule = CHOGHADIYA_TYPES[name];

    return {
      index: i + 1,
      nameEn: rule.en,
      nameHi: rule.hi,
      rulerEn: rule.rulerEn,
      rulerHi: rule.rulerHi,
      nature: rule.nature,
      natureEn: rule.natureEn,
      natureHi: rule.natureHi,
      startTime: formatMin(startMins),
      endTime: formatMin(endMins),
    };
  });

  return {
    dayChoghadiyas,
    nightChoghadiyas,
  };
}
