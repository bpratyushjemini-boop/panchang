import { PanchangData, Location, Rashi, PanchangTerm, TimeRange } from "../types/panchang";
import {
  getDaysSinceJ2000,
  getSunLongitude,
  getMoonLongitude,
  getSunriseSunset,
  getMoonriseMoonset,
  normalizeDegrees,
} from "./astronomy";
import { calculateChoghadiyas } from "./choghadiya";

// Bilingual lists of months, tithis, nakshatras, etc.
export const MAAS_LIST = [
  { en: "Chaitra", hi: "चैत्र" },
  { en: "Vaisakha", hi: "वैशाख" },
  { en: "Jyeshtha", hi: "ज्येष्ठ" },
  { en: "Ashadha", hi: "आषाढ़" },
  { en: "Shravana", hi: "श्रावण" },
  { en: "Bhadrapada", hi: "भाद्रपद" },
  { en: "Ashvina", hi: "आश्विन" },
  { en: "Kartika", hi: "कार्तिक" },
  { en: "Margashirsha", hi: "मार्गशीर्ष" },
  { en: "Pausha", hi: "पौष" },
  { en: "Magha", hi: "माघ" },
  { en: "Phalguna", hi: "फाल्गुन" },
];

export const TITHI_LIST = [
  { en: "Pratipada (1st)", hi: "प्रतिपदा (१)" },
  { en: "Dwitiya (2nd)", hi: "द्वितीया (२)" },
  { en: "Tritiya (3rd)", hi: "तृतीया (३)" },
  { en: "Chaturthi (4th)", hi: "चतुर्थी (४)" },
  { en: "Panchami (5th)", hi: "पंचमी (५)" },
  { en: "Shashthi (6th)", hi: "षष्ठी (६)" },
  { en: "Saptami (7th)", hi: "सप्तमी (७)" },
  { en: "Ashtami (8th)", hi: "अष्टमी (८)" },
  { en: "Navami (9th)", hi: "नवमी (९)" },
  { en: "Dashami (10th)", hi: "दशमी (१०)" },
  { en: "Ekadashi (11th)", hi: "एकादशी (११)" },
  { en: "Dwadashi (12th)", hi: "द्वादशी (१२)" },
  { en: "Trayodashi (13th)", hi: "त्रयोदशी (१३)" },
  { en: "Chaturdashi (14th)", hi: "चतुर्दशी (१४)" },
  { en: "Purnima (15th - Full Moon)", hi: "पूर्णिमा (१५ - पूर्णिमा)" }, // Shukla 15
  { en: "Pratipada (1st)", hi: "प्रतिपदा (१)" },
  { en: "Dwitiya (2nd)", hi: "द्वितीया (२)" },
  { en: "Tritiya (3rd)", hi: "तृतीया (३)" },
  { en: "Chaturthi (4th)", hi: "चतुर्थी (४)" },
  { en: "Panchami (5th)", hi: "पंचमी (५)" },
  { en: "Shashthi (6th)", hi: "षष्ठी (६)" },
  { en: "Saptami (7th)", hi: "सप्तमी (७)" },
  { en: "Ashtami (8th)", hi: "अष्टमी (८)" },
  { en: "Navami (9th)", hi: "नवमी (९)" },
  { en: "Dashami (10th)", hi: "दशमी (१०)" },
  { en: "Ekadashi (11th)", hi: "एकादशी (११)" },
  { en: "Dwadashi (12th)", hi: "द्वादशी (१२)" },
  { en: "Trayodashi (13th)", hi: "त्रयोदशी (१३)" },
  { en: "Chaturdashi (14th)", hi: "चतुर्दशी (१४)" },
  { en: "Amavasya (30th - New Moon)", hi: "अमावस्या (३० - अमावस्या)" }, // Krishna 15 (or 30)
];

export const NAKSHATRA_LIST = [
  { en: "Ashwini", hi: "अश्विनी" },
  { en: "Bharani", hi: "भरणी" },
  { en: "Krittika", hi: "कृत्तिका" },
  { en: "Rohini", hi: "रोहिणी" },
  { en: "Mrigashirsha", hi: "मृगशिरा" },
  { en: "Ardra", hi: "आर्द्रा" },
  { en: "Punarvasu", hi: "पुनर्वसु" },
  { en: "Pushya", hi: "पुष्य" },
  { en: "Ashlesha", hi: "अश्लेषा" },
  { en: "Magha", hi: "मघा" },
  { en: "Purva Phalguni", hi: "पूर्वाफाल्गुनी" },
  { en: "Uttara Phalguni", hi: "उत्तराफाल्गुनी" },
  { en: "Hasta", hi: "हस्त" },
  { en: "Chitra", hi: "चित्रा" },
  { en: "Swati", hi: "स्वाती" },
  { en: "Vishakha", hi: "विशाखा" },
  { en: "Anuradha", hi: "अनुराधा" },
  { en: "Jyeshtha", hi: "ज्येष्ठा" },
  { en: "Mula", hi: "मूल" },
  { en: "Purva Ashadha", hi: "पूर्वाषाढ़ा" },
  { en: "Uttara Ashadha", hi: "उत्तराषाढ़ा" },
  { en: "Shravana", hi: "श्रवण" },
  { en: "Dhanishta", hi: "धनिष्ठा" },
  { en: "Shatabhisha", hi: "शतभिषा" },
  { en: "Purva Bhadrapada", hi: "पूर्वाभाद्रपद" },
  { en: "Uttara Bhadrapada", hi: "उत्तराभाद्रपद" },
  { en: "Revati", hi: "रेवती" },
];

export const YOGA_LIST = [
  { en: "Vishkambha", hi: "विष्कम्भ" },
  { en: "Preeti", hi: "प्रीति" },
  { en: "Ayushman", hi: "आयुष्मान" },
  { en: "Saubhagya", hi: "सौभाग्य" },
  { en: "Shobhana", hi: "शोभन" },
  { en: "Atiganda", hi: "अतिगण्ड" },
  { en: "Sukarma", hi: "सुकर्मा" },
  { en: "Dhriti", hi: "धृति" },
  { en: "Shoola", hi: "शूल" },
  { en: "Ganda", hi: "गण्ड" },
  { en: "Vriddhi", hi: "वृद्धि" },
  { en: "Dhruva", hi: "ध्रुव" },
  { en: "Vyaghata", hi: "व्याघात" },
  { en: "Harshana", hi: "हर्षण" },
  { en: "Vajra", hi: "वज्र" },
  { en: "Siddhi", hi: "सिद्धि" },
  { en: "Vyatipata", hi: "व्यतिपात" },
  { en: "Variyan", hi: "वरीयान" },
  { en: "Parigha", hi: "परिघ" },
  { en: "Shiva", hi: "शिव" },
  { en: "Siddha", hi: "सिद्ध" },
  { en: "Sadhya", hi: "साध्य" },
  { en: "Shubha", hi: "शुभ" },
  { en: "Shukla", hi: "शुक्ल" },
  { en: "Brahma", hi: "ब्रह्म" },
  { en: "Indra", hi: "इन्द्र" },
  { en: "Vaidhriti", hi: "वैधृति" },
];

export const KARANA_LIST = [
  { en: "Bava", hi: "बव" },
  { en: "Balava", hi: "बालव" },
  { en: "Kaulava", hi: "कौलव" },
  { en: "Taitila", hi: "तैतिल" },
  { en: "Gara", hi: "गर" },
  { en: "Vanija", hi: "वणिज" },
  { en: "Vishti (Bhadra)", hi: "विष्टि (भद्रा)" },
  { en: "Shakuni", hi: "शकुनि" },
  { en: "Chatuspada", hi: "चतुष्पाद" },
  { en: "Naga", hi: "नाग" },
  { en: "Kimstughna", hi: "किंस्तुघ्न" },
];

export const RASHI_LIST: Rashi[] = [
  { name: "Aries", sanskritName: "Mesha / मेष", symbol: "♈" },
  { name: "Taurus", sanskritName: "Vrishabha / वृषभ", symbol: "♉" },
  { name: "Gemini", sanskritName: "Mithuna / मिथुन", symbol: "♊" },
  { name: "Cancer", sanskritName: "Karka / कर्क", symbol: "♋" },
  { name: "Leo", sanskritName: "Simha / सिंह", symbol: "♌" },
  { name: "Virgo", sanskritName: "Kanya / कन्या", symbol: "♍" },
  { name: "Libra", sanskritName: "Tula / तुला", symbol: "♎" },
  { name: "Scorpio", sanskritName: "Vrischika / वृश्चिक", symbol: "♏" },
  { name: "Sagittarius", sanskritName: "Dhanu / धनु", symbol: "♐" },
  { name: "Capricorn", sanskritName: "Makara / मकर", symbol: "♑" },
  { name: "Aquarius", sanskritName: "Kumbha / कुंभ", symbol: "♒" },
  { name: "Pisces", sanskritName: "Meena / मीन", symbol: "♓" },
];

export const SAMVATSAR_LIST = [
  { en: "Prabhava", hi: "प्रभव" },
  { en: "Vibhava", hi: "विभव" },
  { en: "Shukla", hi: "शुक्ल" },
  { en: "Pramoda", hi: "प्रमोद" },
  { en: "Prajapati", hi: "प्रजापति" },
  { en: "Angira", hi: "अंगिरा" },
  { en: "Shrimukha", hi: "श्रीमुख" },
  { en: "Bhava", hi: "भाव" },
  { en: "Yuva", hi: "युवा" },
  { en: "Dhatri", hi: "धाता" },
  { en: "Ishvara", hi: "ईश्वर" },
  { en: "Bahudhanya", hi: "बहुधान्य" },
  { en: "Pramathi", hi: "प्रमाथी" },
  { en: "Vikrama", hi: "विक्रम" },
  { en: "Vrisha", hi: "वृष" },
  { en: "Chitrabhanu", hi: "चित्रभानु" },
  { en: "Subhanu", hi: "सुभानु" },
  { en: "Tarana", hi: "तारण" },
  { en: "Parthiva", hi: "पार्थिव" },
  { en: "Vyaya", hi: "व्यय" },
  { en: "Sarvajit", hi: "सर्वजीत" },
  { en: "Sarvadhari", hi: "सर्वधारी" },
  { en: "Virodhi", hi: "विरोधी" },
  { en: "Vikriti", hi: "विकृति" },
  { en: "Khara", hi: "खर" },
  { en: "Nandana", hi: "नंदन" },
  { en: "Vijaya", hi: "विजय" },
  { en: "Jaya", hi: "जय" },
  { en: "Manmatha", hi: "मन्मथ" },
  { en: "Durmukha", hi: "दुर्मुख" },
  { en: "Hemalamba", hi: "हेमलम्ब" },
  { en: "Vilamba", hi: "विलम्ब" },
  { en: "Vikari", hi: "विकारी" },
  { en: "Sharvari", hi: "शार्वरी" },
  { en: "Plava", hi: "प्लव" },
  { en: "Shubhakrita", hi: "शुभकृत" },
  { en: "Shobhana", hi: "शोभन" },
  { en: "Krodhi", hi: "क्रोधी" },
  { en: "Vishvavasu", hi: "विश्ववसु" },
  { en: "Parabhava", hi: "पराभव" },
  { en: "Plavanga", hi: "प्लवंग" },
  { en: "Kilaka", hi: "कीलक" },
  { en: "Saumya", hi: "सौम्य" },
  { en: "Sadharana", hi: "साधारण" },
  { en: "Virodhikrita", hi: "विरोधकृत" },
  { en: "Paridhavi", hi: "परिधावी" },
  { en: "Pramadi", hi: "प्रमादी" },
  { en: "Ananda", hi: "आनंद" },
  { en: "Rakshasa", hi: "राक्षस" },
  { en: "Anala", hi: "अनल" },
  { en: "Pingala", hi: "पिंगल" },
  { en: "Kalayukta", hi: "कालयुक्त" },
  { en: "Siddharthi", hi: "सिद्धार्थी" },
  { en: "Raudra", hi: "रौद्र" },
  { en: "Durmati", hi: "दुर्मति" },
  { en: "Dundubhi", hi: "दुन्दुभी" },
  { en: "Rudhiredgari", hi: "रुधिरोद्गारी" },
  { en: "Raktaksha", hi: "रक्ताक्ष" },
  { en: "Krodhana", hi: "क्रोधन" },
  { en: "Akshaya", hi: "अक्षय" },
];

/**
 * Calculates all Panchang parameters for a given date and location.
 */
export function calculatePanchang(date: Date, location: Location): PanchangData {
  const days = getDaysSinceJ2000(date);

  // 1. Get Sun and Moon longitudes
  const sunLong = getSunLongitude(days);
  const moonLong = getMoonLongitude(days);

  // 2. Calculate Tithi (0 to 359 degrees separation divided by 12)
  const diffAngle = normalizeDegrees(moonLong - sunLong);
  const tithiIndex = Math.floor(diffAngle / 12) + 1; // 1 to 30
  const isShukla = tithiIndex <= 15;
  const pakshaName = isShukla ? "Shukla" : "Krishna";
  const pakshaHindi = isShukla ? "शुक्ल पक्ष" : "कृष्ण पक्ष";

  const tithiTerm: PanchangTerm = {
    name: `${pakshaName} ${TITHI_LIST[tithiIndex - 1].en}`,
    hindiName: `${pakshaHindi} - ${TITHI_LIST[tithiIndex - 1].hi}`,
    value: tithiIndex,
    endTime: calculateEndTimeString(date, diffAngle, 12, 13.17 - 0.98), // speed diff
  };

  const pakshaTerm: PanchangTerm = {
    name: pakshaName,
    hindiName: pakshaHindi,
    value: isShukla ? 1 : 2,
  };

  // 3. Calculate Nakshatra (0 to 360 divided by 13.333)
  const nakshatraIndex = Math.floor(moonLong / (360 / 27)) + 1; // 1 to 27
  const nakshatraTerm: PanchangTerm = {
    name: NAKSHATRA_LIST[nakshatraIndex - 1].en,
    hindiName: NAKSHATRA_LIST[nakshatraIndex - 1].hi,
    value: nakshatraIndex,
    endTime: calculateEndTimeString(date, moonLong, 360 / 27, 13.17),
  };

  // 4. Calculate Yoga ((Sun + Moon) % 360 divided by 13.333)
  const yogaAngle = normalizeDegrees(sunLong + moonLong);
  const yogaIndex = Math.floor(yogaAngle / (360 / 27)) + 1; // 1 to 27
  const yogaTerm: PanchangTerm = {
    name: YOGA_LIST[yogaIndex - 1].en,
    hindiName: YOGA_LIST[yogaIndex - 1].hi,
    value: yogaIndex,
    endTime: calculateEndTimeString(date, yogaAngle, 360 / 27, 13.17 + 0.98),
  };

  // 5. Calculate Karana (Half of a Tithi = 6 degrees)
  // There are 60 Karanas in a month.
  const karanaValue = Math.floor(diffAngle / 6) + 1; // 1 to 60
  let karanaIndex = 0;
  if (karanaValue === 1) {
    karanaIndex = 10; // Kimstughna (fixed)
  } else if (karanaValue >= 58) {
    karanaIndex = 7 + (karanaValue - 58); // Shakuni(7), Chatuspada(8), Naga(9)
  } else {
    karanaIndex = (karanaValue - 2) % 7; // Repeating chara karanas (0=Bava, 1=Balava, etc.)
  }

  const karanaTerm: PanchangTerm = {
    name: KARANA_LIST[karanaIndex].en,
    hindiName: KARANA_LIST[karanaIndex].hi,
    value: karanaIndex + 1,
    endTime: calculateEndTimeString(date, diffAngle, 6, 13.17 - 0.98),
  };

  // 6. Calculate Sunrise/Sunset (timezone offset dynamically fetched)
  // Get timezone offset in hours
  // We can calculate offset of local time or timezoneOffset of the location if defined.
  // For the MVP, we assume timezoneOffsetHours from location or local system.
  // E.g. India is +5.5.
  const timezoneOffsetHours = getTimezoneOffsetHours(location.timezone);

  const { sunrise, sunset } = getSunriseSunset(
    date,
    location.latitude,
    location.longitude,
    timezoneOffsetHours
  );

  const { moonrise, moonset } = getMoonriseMoonset(sunrise, sunset, tithiIndex);

  // 7. Calculate Rashi
  const sunSignIndex = Math.floor(sunLong / 30);
  const moonSignIndex = Math.floor(moonLong / 30);
  const sunSign = RASHI_LIST[sunSignIndex];
  const moonSign = RASHI_LIST[moonSignIndex];

  // 8. Calculate Maas (Hindu Month)
  // In Lunar calendar (Amanta), the month is named by the Solar Rashi where Amavasya occurred.
  // We can map this directly based on Sun Sign at current date.
  // Mesha Sun = Vaisakha Maas, Meena Sun = Chaitra Maas.
  const maasIndex = (sunSignIndex + 1) % 12; // Pisces (11) maps to Chaitra (0)
  const maasTerm: PanchangTerm = {
    name: MAAS_LIST[maasIndex].en,
    hindiName: MAAS_LIST[maasIndex].hi,
    value: maasIndex + 1,
  };

  // 9. Calculate Samvat
  const gYear = date.getFullYear();
  // New Year starts on Chaitra Shukla Pratipada.
  // Approximate new year date to around April 1 (simplified) or calculate exactly if maas is Chaitra/Vaisakha
  const hasNewYearPassed = maasIndex > 0 || (maasIndex === 0 && isShukla);
  const shaka = gYear - (hasNewYearPassed ? 77 : 78);
  const vikram = shaka + 135;

  const samvatsarIndex = (vikram - 2044) % 60;
  const samvatsarTerm: PanchangTerm = {
    name: SAMVATSAR_LIST[samvatsarIndex].en,
    hindiName: SAMVATSAR_LIST[samvatsarIndex].hi,
    value: samvatsarIndex + 1,
  };

  // 10. Calculate Muhurta Timings (Rahu Kaal, Abhijit, Yamaganda, Gulika, Brahma, Amrit)
  const muhurtas = calculateDailyMuhurtas(
    sunrise,
    sunset,
    date.getDay(),
    timezoneOffsetHours
  );

  // 11. Calculate Lunar Phase details
  const illumination = Math.round((1 - Math.abs(tithiIndex - 15) / 15) * 100);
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

  const lunarPhase = {
    name: phaseName,
    illumination,
    icon: phaseIcon,
  };

  // 12. Calculate Choghadiya details
  const choghadiyas = calculateChoghadiyas(date, sunrise, sunset);

  const y = date.getFullYear();
  const m = (date.getMonth() + 1).toString().padStart(2, "0");
  const d = date.getDate().toString().padStart(2, "0");
  const localDateStr = `${y}-${m}-${d}`;

  return {
    date: localDateStr,
    tithi: tithiTerm,
    paksha: pakshaTerm,
    maas: maasTerm,
    nakshatra: nakshatraTerm,
    yoga: yogaTerm,
    karana: karanaTerm,
    sunrise,
    sunset,
    moonrise,
    moonset,
    sunSign,
    moonSign,
    samvat: {
      vikram,
      shaka,
      samvatsar: samvatsarTerm,
    },
    muhurtas,
    lunarPhase,
    choghadiyas,
  };
}

// Estimates end time of a specific component based on current angle, unit size and velocity
function calculateEndTimeString(
  date: Date,
  currentAngle: number,
  unitSize: number,
  velocityDegreesPerDay: number
): string {
  const currentProgress = currentAngle % unitSize;
  const degreesLeft = unitSize - currentProgress;
  const daysLeft = degreesLeft / velocityDegreesPerDay;
  const hoursLeft = daysLeft * 24;

  const targetDate = new Date(date.getTime() + hoursLeft * 60 * 60 * 1000);
  const h = targetDate.getHours().toString().padStart(2, "0");
  const m = targetDate.getMinutes().toString().padStart(2, "0");
  return `${h}:${m}`;
}

// Converts timezone string to hours offset (defaults to +5.5 for Asia/Kolkata)
export function getTimezoneOffsetHours(timezone: string): number {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      timeZoneName: "longOffset",
    });
    const parts = formatter.formatToParts(new Date());
    const offsetPart = parts.find((part) => part.type === "timeZoneName");
    if (offsetPart) {
      const match = offsetPart.value.match(/GMT([+-])(\d+):?(\d+)?/);
      if (match) {
        const sign = match[1] === "+" ? 1 : -1;
        const hours = parseInt(match[2], 10);
        const minutes = match[3] ? parseInt(match[3], 10) : 0;
        return sign * (hours + minutes / 60);
      }
    }
  } catch (e) {
    // Fallback
  }
  return 5.5; // Default Indian Standard Time
}

// Calculates dynamic daily Muhurtas (Abhijit, Rahu Kaal, etc.)
function calculateDailyMuhurtas(
  sunriseStr: string,
  sunsetStr: string,
  dayOfWeek: number, // 0 = Sunday, 1 = Monday, etc.
  timezoneOffsetHours: number
): TimeRange[] {
  if (sunriseStr === "--:--" || sunsetStr === "--:--") {
    return [];
  }

  const [riseH, riseM] = sunriseStr.split(":").map(Number);
  const [setH, setM] = sunsetStr.split(":").map(Number);

  const sunriseMin = riseH * 60 + riseM;
  const sunsetMin = setH * 60 + setM;
  const dayLengthMin = sunsetMin - sunriseMin;

  // Day divided into 8 parts (for Rahu Kaal, Yamaganda, Gulika)
  const octantMin = dayLengthMin / 8;

  // Day divided into 15 parts (traditional Muhurtas)
  const muhurtaMin = dayLengthMin / 15;

  const formatMin = (mins: number) => {
    let normalized = (mins + 1440) % 1440;
    const h = Math.floor(normalized / 60);
    const m = Math.floor(normalized % 60);
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
  };

  // Rahu Kaal octant mapping (Monday to Sunday)
  // 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat, 0 = Sun
  const rahuOctants = [7, 1, 6, 4, 5, 3, 2]; // 0-indexed where 0 is Sun: 8th octant (index 7), 1 is Mon: 2nd octant (index 1), etc.
  const rahuIndex = rahuOctants[dayOfWeek];

  // Yamaganda octant mapping (Mon to Sun)
  const yamaOctants = [6, 4, 3, 2, 1, 0, 7]; // Sun: 7th, Mon: 5th, Tue: 4th, Wed: 3rd, Thu: 2nd, Fri: 1st, Sat: 8th
  const yamaIndex = yamaOctants[dayOfWeek];

  // Gulika octant mapping (Mon to Sun)
  const gulikaOctants = [6, 5, 4, 3, 2, 1, 0]; // Sun: 7th, Mon: 6th, Tue: 5th, Wed: 4th, Thu: 3rd, Fri: 2nd, Sat: 1st
  const gulikaIndex = gulikaOctants[dayOfWeek];

  const rahuStart = sunriseMin + rahuIndex * octantMin;
  const rahuEnd = rahuStart + octantMin;

  const yamaStart = sunriseMin + yamaIndex * octantMin;
  const yamaEnd = yamaStart + octantMin;

  const gulikaStart = sunriseMin + gulikaIndex * octantMin;
  const gulikaEnd = gulikaStart + octantMin;

  // Abhijit Muhurta is the 8th Muhurta of the day (starts at the end of the 7th Muhurta)
  const abhijitStart = sunriseMin + 7 * muhurtaMin;
  const abhijitEnd = sunriseMin + 8 * muhurtaMin;

  // Brahma Muhurta is 2 Muhurtas before sunrise (ends 1 Muhurta before sunrise, approx 48 minutes each)
  const brahmaStart = sunriseMin - 96;
  const brahmaEnd = sunriseMin - 48;

  // Amrit Kaal: Estimated based on Nakshatra, but in dynamic logic we can define a daily auspicious window
  // e.g., 9th and 10th day Muhurtas (after Abhijit) or standard offsets.
  const amritStart = sunriseMin + 9 * muhurtaMin;
  const amritEnd = sunriseMin + 10.5 * muhurtaMin;

  return [
    {
      start: formatMin(abhijitStart),
      end: formatMin(abhijitEnd),
      label: { en: "Abhijit Muhurta", hi: "अभिजीत मुहूर्त" },
      isAuspicious: true,
    },
    {
      start: formatMin(brahmaStart),
      end: formatMin(brahmaEnd),
      label: { en: "Brahma Muhurta", hi: "ब्रह्म मुहूर्त" },
      isAuspicious: true,
    },
    {
      start: formatMin(amritStart),
      end: formatMin(amritEnd),
      label: { en: "Amrit Kaal", hi: "अमृत काल" },
      isAuspicious: true,
    },
    {
      start: formatMin(rahuStart),
      end: formatMin(rahuEnd),
      label: { en: "Rahu Kaal", hi: "राहु काल" },
      isAuspicious: false,
    },
    {
      start: formatMin(yamaStart),
      end: formatMin(yamaEnd),
      label: { en: "Yamaganda", hi: "यमगण्ड" },
      isAuspicious: false,
    },
    {
      start: formatMin(gulikaStart),
      end: formatMin(gulikaEnd),
      label: { en: "Gulika Kaal", hi: "गुलिक काल" },
      isAuspicious: false,
    },
  ];
}
