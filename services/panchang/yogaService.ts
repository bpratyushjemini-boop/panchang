import { DetailedYogaInfo } from "./types";
import { normalizeDegrees } from "@/utils/astronomy";

interface RawYogaMeta {
  nameEn: string;
  nameHi: string;
  deityEn: string;
  deityHi: string;
  nature: "auspicious" | "inauspicious" | "neutral";
  meaningEn: string;
  meaningHi: string;
}

export const YOGA_FULL_DATABASE: RawYogaMeta[] = [
  { nameEn: "Vishkambha", nameHi: "विष्कम्भ", deityEn: "Yama", deityHi: "यमराज", nature: "inauspicious", meaningEn: "Obstacle / Pillar of impediment", meaningHi: "बाधा उत्पन्न करने वाला योग" },
  { nameEn: "Preeti", nameHi: "प्रीति", deityEn: "Vishnu", deityHi: "भगवान विष्णु", nature: "auspicious", meaningEn: "Love, affection & harmony", meaningHi: "प्रेम और सौहार्द बढ़ाने वाला" },
  { nameEn: "Ayushman", nameHi: "आयुष्मान", deityEn: "Chandra (Moon)", deityHi: "चंद्रमा", nature: "auspicious", meaningEn: "Long life & good health", meaningHi: "दीर्घायु और आरोग्य देने वाला" },
  { nameEn: "Saubhagya", nameHi: "सौभाग्य", deityEn: "Brahma", deityHi: "ब्रह्मा जी", nature: "auspicious", meaningEn: "Good fortune & prosperity", meaningHi: "सौभाग्य और सुख समृद्धि" },
  { nameEn: "Shobhana", nameHi: "शोभन", deityEn: "Brihaspati", deityHi: "बृहस्पति", nature: "auspicious", meaningEn: "Splendor & auspicious radiance", meaningHi: "सुंदरता और उन्नति दायक" },
  { nameEn: "Atiganda", nameHi: "अतिगण्ड", deityEn: "Chandra", deityHi: "चंद्र देव", nature: "inauspicious", meaningEn: "Great hurdles or difficulties", meaningHi: "अत्यधिक बाधक योग" },
  { nameEn: "Sukarma", nameHi: "सुकर्मा", deityEn: "Indra", deityHi: "इंद्र देव", nature: "auspicious", meaningEn: "Virtuous deeds & successful action", meaningHi: "सत्कर्म और सफलता देने वाला" },
  { nameEn: "Dhriti", nameHi: "धृति", deityEn: "Rahu", deityHi: "राहु देव", nature: "auspicious", meaningEn: "Patience, firmness & stability", meaningHi: "धैर्य और स्थिरता प्रदान करने वाला" },
  { nameEn: "Shoola", nameHi: "शूल", deityEn: "Shiva", deityHi: "भगवान शिव", nature: "inauspicious", meaningEn: "Sharp pain / Spear like obstacle", meaningHi: "कष्टकारी शूल योग" },
  { nameEn: "Ganda", nameHi: "गण्ड", deityEn: "Agni", deityHi: "अग्नि देव", nature: "inauspicious", meaningEn: "Complication or conflict", meaningHi: "अशुभ परिणाम देने वाला" },
  { nameEn: "Vriddhi", nameHi: "वृद्धि", deityEn: "Surya", deityHi: "सूर्य देव", nature: "auspicious", meaningEn: "Growth, expansion & success", meaningHi: "उन्नति और समृद्धि कारक" },
  { nameEn: "Dhruva", nameHi: "ध्रुव", deityEn: "Bhumidevi", deityHi: "भूमि देवी", nature: "auspicious", meaningEn: "Constancy, permanence & fixity", meaningHi: "स्थायी सफलता और मजबूती" },
  { nameEn: "Vyaghata", nameHi: "व्याघात", deityEn: "Vayu", deityHi: "वायु देव", nature: "inauspicious", meaningEn: "Impact, defeat & injury", meaningHi: "व्याघात और बाधा कारक" },
  { nameEn: "Harshana", nameHi: "हर्षण", deityEn: "Bhaga", deityHi: "भग देव", nature: "auspicious", meaningEn: "Joy, delight & happiness", meaningHi: "हर्ष और खुशी देने वाला" },
  { nameEn: "Vajra", nameHi: "वज्र", deityEn: "Varuna", deityHi: "वरुण देव", nature: "inauspicious", meaningEn: "Thunderbolt / Hardness", meaningHi: "कठोर परिणाम वाला" },
  { nameEn: "Siddhi", nameHi: "सिद्धि", deityEn: "Ganesha", deityHi: "गणेश जी", nature: "auspicious", meaningEn: "Accomplishment & perfection", meaningHi: "कार्य सिद्धि और सफलता" },
  { nameEn: "Vyatipata", nameHi: "व्यतिपात", deityEn: "Rudra", deityHi: "रुद्र देव", nature: "inauspicious", meaningEn: "Calamity or sudden shift", meaningHi: "अत्यंत अशुभ व्यतिपात योग" },
  { nameEn: "Variyan", nameHi: "वरीयान", deityEn: "Kubera", deityHi: "कुबेर देव", nature: "auspicious", meaningEn: "Excellence & luxury", meaningHi: "श्रेष्ठता और धन दायक" },
  { nameEn: "Parigha", nameHi: "परिघ", deityEn: "Vishwakarma", deityHi: "विश्वकर्मा", nature: "inauspicious", meaningEn: "Iron bar / Obstruction", meaningHi: "अवरोध पैदा करने वाला" },
  { nameEn: "Shiva", nameHi: "शिव", deityEn: "Shiva", deityHi: "भगवान शिव", nature: "auspicious", meaningEn: "Auspiciousness, peace & grace", meaningHi: "कल्याणकारी और शांतिदायक" },
  { nameEn: "Siddha", nameHi: "सिद्ध", deityEn: "Kartikeya", deityHi: "कार्तिकेय", nature: "auspicious", meaningEn: "Fulfillment & achievement", meaningHi: "सिद्धियां प्रदान करने वाला" },
  { nameEn: "Sadhya", nameHi: "साध्य", deityEn: "Savitri", deityHi: "सावित्री", nature: "auspicious", meaningEn: "Feasible, achievable goal", meaningHi: "साध्य और सुगम कार्य" },
  { nameEn: "Shubha", nameHi: "शुभ", deityEn: "Lakshmi", deityHi: "मां लक्ष्मी", nature: "auspicious", meaningEn: "Goodness, purity & wealth", meaningHi: "शुभता और धन-धान्य कारक" },
  { nameEn: "Shukla", nameHi: "शुक्ल", deityEn: "Parvati", deityHi: "माता पार्वती", nature: "auspicious", meaningEn: "Bright, luminous & pure", meaningHi: "निर्मल और फलदायी योग" },
  { nameEn: "Brahma", nameHi: "ब्रह्म", deityEn: "Ashwini Kumaras", deityHi: "अश्विनी कुमार", nature: "auspicious", meaningEn: "Divine wisdom & creation", meaningHi: "ज्ञान और बुद्धिप्रद योग" },
  { nameEn: "Indra", nameHi: "इन्द्र", deityEn: "Indra", deityHi: "इंद्र देव", nature: "auspicious", meaningEn: "Leadership, power & victory", meaningHi: "प्रभुत्व और विजय कारक" },
  { nameEn: "Vaidhriti", nameHi: "वैधृति", deityEn: "Diti", deityHi: "दिति देवी", nature: "inauspicious", meaningEn: "Divisive or unsupportive", meaningHi: "वैधृति अशुभ योग" },
];

export function computeYogaDetails(sunLongitude: number, moonLongitude: number, date: Date): DetailedYogaInfo {
  const arcPerYoga = 360 / 27; // 13.3333 degrees
  const combinedAngle = normalizeDegrees(sunLongitude + moonLongitude);
  const index = Math.floor(combinedAngle / arcPerYoga) + 1; // 1 to 27
  const meta = YOGA_FULL_DATABASE[index - 1];

  const degreesInYoga = combinedAngle % arcPerYoga;
  const degreesLeft = arcPerYoga - degreesInYoga;
  const combinedSpeedPerDay = 13.176 + 0.9856; // Moon + Sun speed degrees/day
  const hoursLeft = (degreesLeft / combinedSpeedPerDay) * 24;

  const targetDate = new Date(date.getTime() + hoursLeft * 60 * 60 * 1000);
  const h = targetDate.getHours().toString().padStart(2, "0");
  const m = targetDate.getMinutes().toString().padStart(2, "0");
  const formattedEndTime = `${h}:${m}`;

  return {
    index,
    nameEn: meta.nameEn,
    nameHi: meta.nameHi,
    deityEn: meta.deityEn,
    deityHi: meta.deityHi,
    nature: meta.nature,
    meaningEn: meta.meaningEn,
    meaningHi: meta.meaningHi,
    formattedEndTime,
  };
}
