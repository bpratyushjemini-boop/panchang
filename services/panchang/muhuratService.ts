import { DetailedMuhuratInfo } from "./types";

export function computeDetailedMuhurtas(
  sunriseStr: string,
  sunsetStr: string,
  dayOfWeek: number // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
) {
  if (sunriseStr === "--:--" || sunsetStr === "--:--") {
    return {
      rahuKaal: createEmptyMuhurat("rahuKaal", "Rahu Kaal", "राहु काल", "inauspicious"),
      yamaganda: createEmptyMuhurat("yamaganda", "Yamaganda", "यमगण्ड", "inauspicious"),
      gulikaKalam: createEmptyMuhurat("gulikaKalam", "Gulika Kalam", "गुलिक काल", "inauspicious"),
      abhijitMuhurat: createEmptyMuhurat("abhijit", "Abhijit Muhurat", "अभिजीत मुहूर्त", "auspicious"),
      brahmaMuhurta: createEmptyMuhurat("brahma", "Brahma Muhurta", "ब्रह्म मुहूर्त", "auspicious"),
      amritKaal: createEmptyMuhurat("amrit", "Amrit Kaal", "अमृत काल", "auspicious"),
      allMuhurtas: [],
    };
  }

  const [riseH, riseM] = sunriseStr.split(":").map(Number);
  const [setH, setM] = sunsetStr.split(":").map(Number);

  const sunriseMin = riseH * 60 + riseM;
  const sunsetMin = setH * 60 + setM;
  const dayLengthMin = sunsetMin - sunriseMin;

  const octantMin = dayLengthMin / 8;
  const muhurtaMin = dayLengthMin / 15;

  const formatMin = (mins: number) => {
    const normalized = (mins + 1440) % 1440;
    const h = Math.floor(normalized / 60);
    const m = Math.floor(normalized % 60);
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
  };

  // Rahu Kaal octant mapping (Sunday to Saturday)
  const rahuOctants = [7, 1, 6, 4, 5, 3, 2];
  const rahuIndex = rahuOctants[dayOfWeek];

  // Yamaganda octant mapping (Sunday to Saturday)
  const yamaOctants = [4, 3, 2, 1, 0, 6, 5];
  const yamaIndex = yamaOctants[dayOfWeek];

  // Gulika Kalam octant mapping (Sunday to Saturday)
  const gulikaOctants = [6, 5, 4, 3, 2, 1, 0];
  const gulikaIndex = gulikaOctants[dayOfWeek];

  const rahuStart = sunriseMin + rahuIndex * octantMin;
  const rahuEnd = rahuStart + octantMin;

  const yamaStart = sunriseMin + yamaIndex * octantMin;
  const yamaEnd = yamaStart + octantMin;

  const gulikaStart = sunriseMin + gulikaIndex * octantMin;
  const gulikaEnd = gulikaStart + octantMin;

  // Abhijit Muhurta is the 8th Muhurta of the day
  const abhijitStart = sunriseMin + 7 * muhurtaMin;
  const abhijitEnd = sunriseMin + 8 * muhurtaMin;

  // Brahma Muhurta is 2 Muhurtas before sunrise
  const brahmaStart = sunriseMin - 96;
  const brahmaEnd = sunriseMin - 48;

  // Amrit Kaal (Post Abhijit window)
  const amritStart = sunriseMin + 9 * muhurtaMin;
  const amritEnd = sunriseMin + 10.5 * muhurtaMin;

  const rahuKaal: DetailedMuhuratInfo = {
    id: "rahuKaal",
    nameEn: "Rahu Kaal",
    nameHi: "राहु काल",
    startTime: formatMin(rahuStart),
    endTime: formatMin(rahuEnd),
    category: "inauspicious",
    descriptionEn: "Inauspicious time window ruled by Rahu. Avoid initiating new major financial or holy ventures.",
    descriptionHi: "राहु द्वारा शासित अशुभ समय। नए महत्वपूर्ण कार्यों की शुरुआत से बचें।",
  };

  const yamaganda: DetailedMuhuratInfo = {
    id: "yamaganda",
    nameEn: "Yamaganda",
    nameHi: "यमगण्ड",
    startTime: formatMin(yamaStart),
    endTime: formatMin(yamaEnd),
    category: "inauspicious",
    descriptionEn: "Inauspicious period ruled by Yama. Not suitable for undertaking important travel or signing agreements.",
    descriptionHi: "यमराज द्वारा शासित समय। महत्वपूर्ण यात्रा या सौदों के लिए वर्जित।",
  };

  const gulikaKalam: DetailedMuhuratInfo = {
    id: "gulikaKalam",
    nameEn: "Gulika Kalam",
    nameHi: "गुलिक काल",
    startTime: formatMin(gulikaStart),
    endTime: formatMin(gulikaEnd),
    category: "inauspicious",
    descriptionEn: "Period ruled by Gulika (son of Saturn). Actions performed may be repeated multiple times.",
    descriptionHi: "शनि पुत्र गुलिक द्वारा शासित समय। इस दौरान किए गए कार्य बार-बार दोहराने पड़ते हैं।",
  };

  const abhijitMuhurat: DetailedMuhuratInfo = {
    id: "abhijit",
    nameEn: "Abhijit Muhurat",
    nameHi: "अभिजीत मुहूर्त",
    startTime: formatMin(abhijitStart),
    endTime: formatMin(abhijitEnd),
    category: "auspicious",
    descriptionEn: "Highly auspicious midday window capable of destroying all doshas. Ideal for starting all important works.",
    descriptionHi: "सर्वाधिक शुभ दोपहर का मुहूर्त। सभी दोषों का नाश कर कार्य में सफलता दिलाता है।",
  };

  const brahmaMuhurta: DetailedMuhuratInfo = {
    id: "brahma",
    nameEn: "Brahma Muhurta",
    nameHi: "ब्रह्म मुहूर्त",
    startTime: formatMin(brahmaStart),
    endTime: formatMin(brahmaEnd),
    category: "auspicious",
    descriptionEn: "Pre-dawn spiritual window dedicated to meditation, prayer, study, and spiritual awakening.",
    descriptionHi: "सूर्योदय से पूर्व का पावन समय। ध्यान, पूजा, अध्ययन और साधना के लिए सर्वश्रेष्ठ।",
  };

  const amritKaal: DetailedMuhuratInfo = {
    id: "amrit",
    nameEn: "Amrit Kaal",
    nameHi: "अमृत काल",
    startTime: formatMin(amritStart),
    endTime: formatMin(amritEnd),
    category: "auspicious",
    descriptionEn: "Auspicious nectar period for worshipping deities and initiating holy rites.",
    descriptionHi: "अमृतमयी शुभ काल। देव पूजन और शुभ कार्यों के लिए उत्तम।",
  };

  return {
    rahuKaal,
    yamaganda,
    gulikaKalam,
    abhijitMuhurat,
    brahmaMuhurta,
    amritKaal,
    allMuhurtas: [abhijitMuhurat, brahmaMuhurta, amritKaal, rahuKaal, yamaganda, gulikaKalam],
  };
}

function createEmptyMuhurat(
  id: string,
  nameEn: string,
  nameHi: string,
  category: "auspicious" | "inauspicious"
): DetailedMuhuratInfo {
  return {
    id,
    nameEn,
    nameHi,
    startTime: "--:--",
    endTime: "--:--",
    category,
    descriptionEn: "N/A",
    descriptionHi: "N/A",
  };
}
