import { DetailedKaranaInfo } from "./types";
import { normalizeDegrees } from "@/utils/astronomy";

interface RawKaranaMeta {
  nameEn: string;
  nameHi: string;
  type: "chara" | "sthira";
  deityEn: string;
  deityHi: string;
  symbolEn: string;
  symbolHi: string;
}

export const KARANA_DATABASE: RawKaranaMeta[] = [
  { nameEn: "Bava", nameHi: "बव", type: "chara", deityEn: "Indra", deityHi: "इंद्र देव", symbolEn: "Lion", symbolHi: "सिंह" },
  { nameEn: "Balava", nameHi: "बालव", type: "chara", deityEn: "Brahma", deityHi: "ब्रह्मा जी", symbolEn: "Leopard", symbolHi: "चीता" },
  { nameEn: "Kaulava", nameHi: "कौलव", type: "chara", deityEn: "Mitra (Sun)", deityHi: "सूर्य देव", symbolEn: "Pig / Boar", symbolHi: "वराह" },
  { nameEn: "Taitila", nameHi: "तैतिल", type: "chara", deityEn: "Aryaman", deityHi: "अर्यमा", symbolEn: "Donkey", symbolHi: "गर्दभ" },
  { nameEn: "Gara", nameHi: "गर", type: "chara", deityEn: "Bhumidevi", deityHi: "भूमि देवी", symbolEn: "Elephant", symbolHi: "गज" },
  { nameEn: "Vanija", nameHi: "वणिज", type: "chara", deityEn: "Lakshmi", deityHi: "मां लक्ष्मी", symbolEn: "Ox / Trader", symbolHi: "बैल" },
  { nameEn: "Vishti (Bhadra)", nameHi: "विष्टि (भद्रा)", type: "chara", deityEn: "Yama", deityHi: "यमराज", symbolEn: "Hen / Demoness", symbolHi: "कुक्कुट / भद्रा" },
  { nameEn: "Shakuni", nameHi: "शकुनि", type: "sthira", deityEn: "Kali / Rahu", deityHi: "काली मां", symbolEn: "Vulture / Crow", symbolHi: "काक" },
  { nameEn: "Chatuspada", nameHi: "चतुष्पाद", type: "sthira", deityEn: "Rudra", deityHi: "रुद्र देव", symbolEn: "Four-legged beast", symbolHi: "चतुष्पाद पशू" },
  { nameEn: "Naga", nameHi: "नाग", type: "sthira", deityEn: "Nagas (Serpent)", deityHi: "नाग देव", symbolEn: "Serpent", symbolHi: "सर्प" },
  { nameEn: "Kimstughna", nameHi: "किंस्तुघ्न", type: "sthira", deityEn: "Vayu", deityHi: "वायु देव", symbolEn: "Worm / Insect", symbolHi: "कीट" },
];

export function computeKaranaDetails(sunLongitude: number, moonLongitude: number, date: Date): DetailedKaranaInfo {
  const diffAngle = normalizeDegrees(moonLongitude - sunLongitude);
  const karanaValue = Math.floor(diffAngle / 6) + 1; // 1 to 60 half-tithis

  let karanaIndex = 0;
  if (karanaValue === 1) {
    karanaIndex = 10; // Kimstughna (Sthira)
  } else if (karanaValue >= 58) {
    karanaIndex = 7 + (karanaValue - 58); // Shakuni(7), Chatuspada(8), Naga(9) (Sthira)
  } else {
    karanaIndex = (karanaValue - 2) % 7; // Repeating Chara Karanas (0..6)
  }

  const meta = KARANA_DATABASE[karanaIndex];

  // End time estimation calculation for 6 degree half-tithi
  const degreesInKarana = diffAngle % 6;
  const degreesLeft = 6 - degreesInKarana;
  const speedDiffPerDay = 13.176 - 0.9856; // Moon speed minus Sun speed
  const hoursLeft = (degreesLeft / speedDiffPerDay) * 24;

  const targetDate = new Date(date.getTime() + hoursLeft * 60 * 60 * 1000);
  const h = targetDate.getHours().toString().padStart(2, "0");
  const m = targetDate.getMinutes().toString().padStart(2, "0");
  const formattedEndTime = `${h}:${m}`;

  return {
    index: karanaValue,
    karanaIndex: karanaIndex + 1,
    nameEn: meta.nameEn,
    nameHi: meta.nameHi,
    type: meta.type,
    deityEn: meta.deityEn,
    deityHi: meta.deityHi,
    symbolEn: meta.symbolEn,
    symbolHi: meta.symbolHi,
    formattedEndTime,
  };
}
