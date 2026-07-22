import { Location } from "@/types/panchang";

export interface CalculationOptions {
  latitude: number;
  longitude: number;
  timezone: string;
  elevationMeters?: number;
  ayanamshaSystem?: "Lahiri" | "Raman" | "Krishnamurti";
}

export interface DetailedNakshatraInfo {
  index: number; // 1 to 27
  nameEn: string;
  nameHi: string;
  rulerEn: string;
  rulerHi: string;
  deityEn: string;
  deityHi: string;
  symbolEn: string;
  symbolHi: string;
  pada: number; // 1, 2, 3, or 4
  gunaEn: "Sattva" | "Rajas" | "Tamas";
  gunaHi: string;
  ganaEn: "Deva" | "Manushya" | "Rakshasa";
  ganaHi: string;
  yoniEn: string;
  yoniHi: string;
  nadiEn: "Adi" | "Madhya" | "Antya";
  nadiHi: string;
  degreesStart: number;
  degreesEnd: number;
  formattedEndTime: string;
}

export interface DetailedYogaInfo {
  index: number; // 1 to 27
  nameEn: string;
  nameHi: string;
  deityEn: string;
  deityHi: string;
  nature: "auspicious" | "inauspicious" | "neutral";
  meaningEn: string;
  meaningHi: string;
  formattedEndTime: string;
}

export interface DetailedKaranaInfo {
  index: number; // 1 to 60
  karanaIndex: number; // 1 to 11
  nameEn: string;
  nameHi: string;
  type: "chara" | "sthira"; // Chara (Movable) or Sthira (Fixed)
  deityEn: string;
  deityHi: string;
  symbolEn: string;
  symbolHi: string;
  formattedEndTime: string;
}

export interface DetailedRashiInfo {
  index: number; // 0 to 11
  nameEn: string;
  nameHi: string;
  sanskritName: string;
  symbol: string;
  elementEn: "Fire" | "Earth" | "Air" | "Water";
  elementHi: string;
  lordEn: string;
  lordHi: string;
}

export interface DetailedMuhuratInfo {
  id: string;
  nameEn: string;
  nameHi: string;
  startTime: string;
  endTime: string;
  category: "auspicious" | "inauspicious";
  descriptionEn: string;
  descriptionHi: string;
}

export interface ChoghadiyaSlot {
  index: number;
  nameEn: string;
  nameHi: string;
  rulerEn: string;
  rulerHi: string;
  nature: "good" | "bad" | "neutral";
  natureEn: "Auspicious" | "Inauspicious" | "Neutral";
  natureHi: "शुभ" | "अशुभ" | "सामान्य";
  startTime: string;
  endTime: string;
}

export interface DetailedChoghadiyaInfo {
  dayChoghadiyas: ChoghadiyaSlot[];
  nightChoghadiyas: ChoghadiyaSlot[];
}

export interface DetailedLunarPhaseInfo {
  nameEn: string;
  nameHi: string;
  illuminationPercent: number;
  phaseAngle: number;
  moonAgeDays: number;
  icon: string;
}

export interface AdvancedPanchangResult {
  dateIso: string;
  location: Location;
  sun: {
    sunrise: string;
    sunset: string;
    longitude: number;
    sunSign: DetailedRashiInfo;
  };
  moon: {
    moonrise: string;
    moonset: string;
    longitude: number;
    moonSign: DetailedRashiInfo;
    phase: DetailedLunarPhaseInfo;
  };
  tithi: {
    value: number;
    nameEn: string;
    nameHi: string;
    pakshaEn: string;
    pakshaHi: string;
    formattedEndTime: string;
  };
  nakshatra: DetailedNakshatraInfo;
  yoga: DetailedYogaInfo;
  karana: DetailedKaranaInfo;
  muhurtas: {
    rahuKaal: DetailedMuhuratInfo;
    yamaganda: DetailedMuhuratInfo;
    gulikaKalam: DetailedMuhuratInfo;
    abhijitMuhurat: DetailedMuhuratInfo;
    brahmaMuhurta: DetailedMuhuratInfo;
    amritKaal: DetailedMuhuratInfo;
    allMuhurtas: DetailedMuhuratInfo[];
  };
  choghadiya: DetailedChoghadiyaInfo;
}
