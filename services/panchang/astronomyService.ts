import {
  getDaysSinceJ2000,
  getSunLongitude,
  getMoonLongitude,
  getSunriseSunset,
  getMoonriseMoonset,
  normalizeDegrees,
} from "@/utils/astronomy";
import { Location } from "@/types/panchang";
import { DetailedLunarPhaseInfo, DetailedRashiInfo } from "./types";
import { getTimezoneOffsetHours } from "@/utils/panchang";

export const RASHI_METADATA: DetailedRashiInfo[] = [
  { index: 0, nameEn: "Aries", nameHi: "मेष", sanskritName: "Mesha / मेष", symbol: "♈", elementEn: "Fire", elementHi: "अग्नि", lordEn: "Mars (Mangal)", lordHi: "मंगल" },
  { index: 1, nameEn: "Taurus", nameHi: "वृषभ", sanskritName: "Vrishabha / वृषभ", symbol: "♉", elementEn: "Earth", elementHi: "पृथ्वी", lordEn: "Venus (Shukra)", lordHi: "शुक्र" },
  { index: 2, nameEn: "Gemini", nameHi: "मिथुन", sanskritName: "Mithuna / मिथुन", symbol: "♊", elementEn: "Air", elementHi: "वायु", lordEn: "Mercury (Budh)", lordHi: "बुध" },
  { index: 3, nameEn: "Cancer", nameHi: "कर्क", sanskritName: "Karka / कर्क", symbol: "♋", elementEn: "Water", elementHi: "जल", lordEn: "Moon (Chandra)", lordHi: "चंद्र" },
  { index: 4, nameEn: "Leo", nameHi: "सिंह", sanskritName: "Simha / सिंह", symbol: "♌", elementEn: "Fire", elementHi: "अग्नि", lordEn: "Sun (Surya)", lordHi: "सूर्य" },
  { index: 5, nameEn: "Virgo", nameHi: "कन्या", sanskritName: "Kanya / कन्या", symbol: "♍", elementEn: "Earth", elementHi: "पृथ्वी", lordEn: "Mercury (Budh)", lordHi: "बुध" },
  { index: 6, nameEn: "Libra", nameHi: "तुला", sanskritName: "Tula / तुला", symbol: "♎", elementEn: "Air", elementHi: "वायु", lordEn: "Venus (Shukra)", lordHi: "शुक्र" },
  { index: 7, nameEn: "Scorpio", nameHi: "वृश्चिक", sanskritName: "Vrischika / वृश्चिक", symbol: "♏", elementEn: "Water", elementHi: "जल", lordEn: "Mars (Mangal)", lordHi: "मंगल" },
  { index: 8, nameEn: "Sagittarius", nameHi: "धनु", sanskritName: "Dhanu / धनु", symbol: "♐", elementEn: "Fire", elementHi: "अग्नि", lordEn: "Jupiter (Guru)", lordHi: "गुरु" },
  { index: 9, nameEn: "Capricorn", nameHi: "मकर", sanskritName: "Makara / मकर", symbol: "♑", elementEn: "Earth", elementHi: "पृथ्वी", lordEn: "Saturn (Shani)", lordHi: "शनि" },
  { index: 10, nameEn: "Aquarius", nameHi: "कुंभ", sanskritName: "Kumbha / कुंभ", symbol: "♒", elementEn: "Air", elementHi: "वायु", lordEn: "Saturn (Shani)", lordHi: "शनि" },
  { index: 11, nameEn: "Pisces", nameHi: "मीन", sanskritName: "Meena / मीन", symbol: "♓", elementEn: "Water", elementHi: "जल", lordEn: "Jupiter (Guru)", lordHi: "गुरु" },
];

export function computeAstronomyDetails(date: Date, location: Location) {
  const days = getDaysSinceJ2000(date);
  const sunLong = getSunLongitude(days);
  const moonLong = getMoonLongitude(days);

  const timezoneOffsetHours = getTimezoneOffsetHours(location.timezone);

  const { sunrise, sunset } = getSunriseSunset(
    date,
    location.latitude,
    location.longitude,
    timezoneOffsetHours
  );

  const separationAngle = normalizeDegrees(moonLong - sunLong);
  const tithiIndex = Math.floor(separationAngle / 12) + 1; // 1 to 30

  const { moonrise, moonset } = getMoonriseMoonset(sunrise, sunset, tithiIndex);

  const sunSignIndex = Math.floor(sunLong / 30) % 12;
  const moonSignIndex = Math.floor(moonLong / 30) % 12;

  const sunSign = RASHI_METADATA[sunSignIndex];
  const moonSign = RASHI_METADATA[moonSignIndex];

  // Lunar Phase Illumination & Age calculations
  const illuminationPercent = Math.round((1 - Math.cos((separationAngle * Math.PI) / 180)) * 50);
  const moonAgeDays = Math.round((separationAngle / 360) * 29.53);

  let phaseName = { en: "Waxing Gibbous", hi: "शुक्ल पक्ष - गिब्बस" };
  let phaseIcon = "🌒";

  if (tithiIndex === 15) {
    phaseName = { en: "Full Moon (Purnima)", hi: "पूर्णिमा (पूर्ण चंद्र)" };
    phaseIcon = "🌕";
  } else if (tithiIndex === 30) {
    phaseName = { en: "New Moon (Amavasya)", hi: "अमावस्या (नव चंद्र)" };
    phaseIcon = "🌑";
  } else if (tithiIndex === 7 || tithiIndex === 8) {
    phaseName = { en: "First Quarter", hi: "प्रथम चतुर्थांश" };
    phaseIcon = "🌓";
  } else if (tithiIndex === 22 || tithiIndex === 23) {
    phaseName = { en: "Last Quarter", hi: "अंतिम चतुर्थांश" };
    phaseIcon = "🌗";
  } else if (tithiIndex > 0 && tithiIndex < 7) {
    phaseName = { en: "Waxing Crescent", hi: "शुक्ल प्रतिपदा - अर्धचंद्र" };
    phaseIcon = "🌒";
  } else if (tithiIndex > 8 && tithiIndex < 15) {
    phaseName = { en: "Waxing Gibbous", hi: "शुक्ल अष्टमी - कुब्ज चंद्र" };
    phaseIcon = "🌔";
  } else if (tithiIndex > 15 && tithiIndex < 22) {
    phaseName = { en: "Waning Gibbous", hi: "कृष्ण प्रतिपदा - कुब्ज चंद्र" };
    phaseIcon = "🌖";
  } else if (tithiIndex > 23 && tithiIndex < 30) {
    phaseName = { en: "Waning Crescent", hi: "कृष्ण अष्टमी - अर्धचंद्र" };
    phaseIcon = "🌘";
  }

  const phaseInfo: DetailedLunarPhaseInfo = {
    nameEn: phaseName.en,
    nameHi: phaseName.hi,
    illuminationPercent,
    phaseAngle: separationAngle,
    moonAgeDays,
    icon: phaseIcon,
  };

  return {
    sunLong,
    moonLong,
    sunrise,
    sunset,
    moonrise,
    moonset,
    sunSign,
    moonSign,
    phaseInfo,
  };
}
