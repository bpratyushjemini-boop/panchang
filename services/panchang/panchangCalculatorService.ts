import { Location } from "@/types/panchang";
import { AdvancedPanchangResult, CalculationOptions } from "./types";
import { computeAstronomyDetails } from "./astronomyService";
import { computeNakshatraDetails } from "./nakshatraService";
import { computeYogaDetails } from "./yogaService";
import { computeKaranaDetails } from "./karanaService";
import { computeDetailedMuhurtas } from "./muhuratService";
import { computeDetailedChoghadiya } from "./choghadiyaService";
import { format } from "date-fns";
import { TITHI_LIST } from "@/utils/panchang";
import { normalizeDegrees } from "@/utils/astronomy";

export function computeAdvancedPanchang(
  date: Date,
  location: Location,
  options?: Partial<CalculationOptions>
): AdvancedPanchangResult {
  // 1. Calculate Astronomical coordinates and solar/lunar events
  const astro = computeAstronomyDetails(date, location);

  // 2. Compute Tithi
  const diffAngle = normalizeDegrees(astro.moonLong - astro.sunLong);
  const tithiIndex = Math.floor(diffAngle / 12) + 1; // 1 to 30
  const isShukla = tithiIndex <= 15;
  const pakshaEn = isShukla ? "Shukla" : "Krishna";
  const pakshaHi = isShukla ? "शुक्ल पक्ष" : "कृष्ण पक्ष";
  const tithiMeta = TITHI_LIST[tithiIndex - 1];

  // End time estimation calculation for 12 degree tithi
  const degreesInTithi = diffAngle % 12;
  const degreesLeft = 12 - degreesInTithi;
  const speedDiffPerDay = 13.176 - 0.9856;
  const hoursLeft = (degreesLeft / speedDiffPerDay) * 24;

  const targetDate = new Date(date.getTime() + hoursLeft * 60 * 60 * 1000);
  const h = targetDate.getHours().toString().padStart(2, "0");
  const m = targetDate.getMinutes().toString().padStart(2, "0");
  const formattedTithiEndTime = `${h}:${m}`;

  // 3. Compute Nakshatra details
  const nakshatra = computeNakshatraDetails(astro.moonLong, date);

  // 4. Compute Yoga details
  const yoga = computeYogaDetails(astro.sunLong, astro.moonLong, date);

  // 5. Compute Karana details
  const karana = computeKaranaDetails(astro.sunLong, astro.moonLong, date);

  // 6. Compute Muhurtas (Rahu Kaal, Yamaganda, Gulika, Abhijit, Brahma, Amrit)
  const muhurtas = computeDetailedMuhurtas(astro.sunrise, astro.sunset, date.getDay());

  // 7. Compute Choghadiyas
  const choghadiya = computeDetailedChoghadiya(date, astro.sunrise, astro.sunset);

  const dateIso = format(date, "yyyy-MM-dd");

  return {
    dateIso,
    location,
    sun: {
      sunrise: astro.sunrise,
      sunset: astro.sunset,
      longitude: astro.sunLong,
      sunSign: astro.sunSign,
    },
    moon: {
      moonrise: astro.moonrise,
      moonset: astro.moonset,
      longitude: astro.moonLong,
      moonSign: astro.moonSign,
      phase: astro.phaseInfo,
    },
    tithi: {
      value: tithiIndex,
      nameEn: `${pakshaEn} ${tithiMeta.en}`,
      nameHi: `${pakshaHi} - ${tithiMeta.hi}`,
      pakshaEn,
      pakshaHi,
      formattedEndTime: formattedTithiEndTime,
    },
    nakshatra,
    yoga,
    karana,
    muhurtas,
    choghadiya,
  };
}
