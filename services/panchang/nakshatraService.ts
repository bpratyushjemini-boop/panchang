import { DetailedNakshatraInfo } from "./types";

interface RawNakshatraMeta {
  nameEn: string;
  nameHi: string;
  rulerEn: string;
  rulerHi: string;
  deityEn: string;
  deityHi: string;
  symbolEn: string;
  symbolHi: string;
  gunaEn: "Sattva" | "Rajas" | "Tamas";
  gunaHi: string;
  ganaEn: "Deva" | "Manushya" | "Rakshasa";
  ganaHi: string;
  yoniEn: string;
  yoniHi: string;
  nadiEn: "Adi" | "Madhya" | "Antya";
  nadiHi: string;
}

export const NAKSHATRA_FULL_DATABASE: RawNakshatraMeta[] = [
  { nameEn: "Ashwini", nameHi: "अश्विनी", rulerEn: "Ketu", rulerHi: "केतु", deityEn: "Ashwini Kumaras", deityHi: "अश्विनी कुमार", symbolEn: "Horse's head", symbolHi: "अश्व का मस्तक", gunaEn: "Sattva", gunaHi: "सत्व", ganaEn: "Deva", ganaHi: "देव", yoniEn: "Horse", yoniHi: "अश्व", nadiEn: "Adi", nadiHi: "आदि" },
  { nameEn: "Bharani", nameHi: "भरणी", rulerEn: "Venus", rulerHi: "शुक्र", deityEn: "Yama", deityHi: "यमराज", symbolEn: "Yoni / Vessel", symbolHi: "योनि / पात्र", gunaEn: "Rajas", gunaHi: "रजस", ganaEn: "Manushya", ganaHi: "मनुष्य", yoniEn: "Elephant", yoniHi: "गज", nadiEn: "Madhya", nadiHi: "मध्य" },
  { nameEn: "Krittika", nameHi: "कृत्तिका", rulerEn: "Sun", rulerHi: "सूर्य", deityEn: "Agni", deityHi: "अग्नि देव", symbolEn: "Flame / Razor", symbolHi: "अग्नि शिखा", gunaEn: "Rajas", gunaHi: "रजस", ganaEn: "Rakshasa", ganaHi: "राक्षस", yoniEn: "Sheep", yoniHi: "मेष", nadiEn: "Antya", nadiHi: "अन्त्य" },
  { nameEn: "Rohini", nameHi: "रोहिणी", rulerEn: "Moon", rulerHi: "चंद्र", deityEn: "Brahma / Prajapati", deityHi: "ब्रह्मा", symbolEn: "Chariot / Cart", symbolHi: "रथ / शकट", gunaEn: "Rajas", gunaHi: "रजस", ganaEn: "Manushya", ganaHi: "मनुष्य", yoniEn: "Serpent", yoniHi: "सर्प", nadiEn: "Antya", nadiHi: "अन्त्य" },
  { nameEn: "Mrigashirsha", nameHi: "मृगशिरा", rulerEn: "Mars", rulerHi: "मंगल", deityEn: "Soma (Moon God)", deityHi: "सोम देव", symbolEn: "Deer's head", symbolHi: "हिरण का सिर", gunaEn: "Tamas", gunaHi: "तपस", ganaEn: "Deva", ganaHi: "देव", yoniEn: "Serpent", yoniHi: "सर्प", nadiEn: "Madhya", nadiHi: "मध्य" },
  { nameEn: "Ardra", nameHi: "आर्द्रा", rulerEn: "Rahu", rulerHi: "राहु", deityEn: "Rudra (Shiva)", deityHi: "रुद्र", symbolEn: "Teardrop / Diamond", symbolHi: "अश्रु बूंद", gunaEn: "Tamas", gunaHi: "तपस", ganaEn: "Manushya", ganaHi: "मनुष्य", yoniEn: "Dog", yoniHi: "श्वान", nadiEn: "Adi", nadiHi: "आदि" },
  { nameEn: "Punarvasu", nameHi: "पुनर्वसु", rulerEn: "Jupiter", rulerHi: "गुरु", deityEn: "Aditi", deityHi: "अदिति", symbolEn: "Bow and Quiver", symbolHi: "धनुष और बाण", gunaEn: "Sattva", gunaHi: "सत्व", ganaEn: "Deva", ganaHi: "देव", yoniEn: "Cat", yoniHi: "मार्जार", nadiEn: "Adi", nadiHi: "आदि" },
  { nameEn: "Pushya", nameHi: "पुष्य", rulerEn: "Saturn", rulerHi: "शनि", deityEn: "Brihaspati", deityHi: "बृहस्पति", symbolEn: "Cow's udder / Lotus", symbolHi: "कमल का फूल", gunaEn: "Tamas", gunaHi: "तपस", ganaEn: "Deva", ganaHi: "देव", yoniEn: "Goat", yoniHi: "अजा", nadiEn: "Madhya", nadiHi: "मध्य" },
  { nameEn: "Ashlesha", nameHi: "अश्लेषा", rulerEn: "Mercury", rulerHi: "बुध", deityEn: "Nagas (Serpent Deities)", deityHi: "नाग देवता", symbolEn: "Coiled Serpent", symbolHi: "सर्प चक्र", gunaEn: "Sattva", gunaHi: "सत्व", ganaEn: "Rakshasa", ganaHi: "राक्षस", yoniEn: "Cat", yoniHi: "मार्जार", nadiEn: "Antya", nadiHi: "अन्त्य" },
  { nameEn: "Magha", nameHi: "मघा", rulerEn: "Ketu", rulerHi: "केतु", deityEn: "Pitrus (Ancestors)", deityHi: "पितृ देव", symbolEn: "Royal Throne", symbolHi: "राज सिंहासन", gunaEn: "Tamas", gunaHi: "तपस", ganaEn: "Rakshasa", ganaHi: "राक्षस", yoniEn: "Rat", yoniHi: "मूषक", nadiEn: "Antya", nadiHi: "अन्त्य" },
  { nameEn: "Purva Phalguni", nameHi: "पूर्वाफाल्गुनी", rulerEn: "Venus", rulerHi: "शुक्र", deityEn: "Bhaga (God of Fortune)", deityHi: "भग देव", symbolEn: "Hammock / Couch", symbolHi: "झूला / शय्या", gunaEn: "Rajas", gunaHi: "रजस", ganaEn: "Manushya", ganaHi: "मनुष्य", yoniEn: "Rat", yoniHi: "मूषक", nadiEn: "Madhya", nadiHi: "मध्य" },
  { nameEn: "Uttara Phalguni", nameHi: "उत्तराफाल्गुनी", rulerEn: "Sun", rulerHi: "सूर्य", deityEn: "Aryaman (God of Patronage)", deityHi: "अर्यमा", symbolEn: "Bed / Four Legs", symbolHi: "चारपाई", gunaEn: "Rajas", gunaHi: "रजस", ganaEn: "Manushya", ganaHi: "मनुष्य", yoniEn: "Bull", yoniHi: "वृष", nadiEn: "Adi", nadiHi: "आदि" },
  { nameEn: "Hasta", nameHi: "हस्त", rulerEn: "Moon", rulerHi: "चंद्र", deityEn: "Savitar (Sun God)", deityHi: "सवितृ", symbolEn: "Open Hand / Fist", symbolHi: "खुली हथेली", gunaEn: "Rajas", gunaHi: "रजस", ganaEn: "Deva", ganaHi: "देव", yoniEn: "Buffalo", yoniHi: "महिष", nadiEn: "Adi", nadiHi: "आदि" },
  { nameEn: "Chitra", nameHi: "चित्रा", rulerEn: "Mars", rulerHi: "मंगल", deityEn: "Vishwakarma", deityHi: "विश्वकर्मा", symbolEn: "Bright Gem / Pearl", symbolHi: "उज्ज्वल रत्न", gunaEn: "Tamas", gunaHi: "तपस", ganaEn: "Rakshasa", ganaHi: "राक्षस", yoniEn: "Tiger", yoniHi: "व्याघ्र", nadiEn: "Madhya", nadiHi: "मध्य" },
  { nameEn: "Swati", nameHi: "स्वाती", rulerEn: "Rahu", rulerHi: "राहु", deityEn: "Vayu (Wind God)", deityHi: "वायु देव", symbolEn: "Coral / Sword", symbolHi: "तलवार / पौधा", gunaEn: "Tamas", gunaHi: "तपस", ganaEn: "Deva", ganaHi: "देव", yoniEn: "Buffalo", yoniHi: "महिष", nadiEn: "Antya", nadiHi: "अन्त्य" },
  { nameEn: "Vishakha", nameHi: "विशाखा", rulerEn: "Jupiter", rulerHi: "गुरु", deityEn: "Indra & Agni", deityHi: "इंद्र व अग्नि", symbolEn: "Triumphal Arch", symbolHi: "विजय द्वार", gunaEn: "Sattva", gunaHi: "सत्व", ganaEn: "Rakshasa", ganaHi: "राक्षस", yoniEn: "Tiger", yoniHi: "व्याघ्र", nadiEn: "Antya", nadiHi: "अन्त्य" },
  { nameEn: "Anuradha", nameHi: "अनुराधा", rulerEn: "Saturn", rulerHi: "शनि", deityEn: "Mitra (God of Friendship)", deityHi: "मित्र देव", symbolEn: "Lotus / Staff", symbolHi: "कमल का पुष्प", gunaEn: "Tamas", gunaHi: "तपस", ganaEn: "Deva", ganaHi: "देव", yoniEn: "Deer", yoniHi: "मृग", nadiEn: "Madhya", nadiHi: "मध्य" },
  { nameEn: "Jyeshtha", nameHi: "ज्येष्ठा", rulerEn: "Mercury", rulerHi: "बुध", deityEn: "Indra", deityHi: "इंद्र देव", symbolEn: "Circular Amulet", symbolHi: "कुंडल / रक्षा सूत्र", gunaEn: "Sattva", gunaHi: "सत्व", ganaEn: "Rakshasa", ganaHi: "राक्षस", yoniEn: "Deer", yoniHi: "मृग", nadiEn: "Adi", nadiHi: "आदि" },
  { nameEn: "Mula", nameHi: "मूल", rulerEn: "Ketu", rulerHi: "केतु", deityEn: "Nirriti (Goddess of Destruction)", deityHi: "निर्ऋति", symbolEn: "Tied Roots / Elephant Goad", symbolHi: "जड़ का समूह", gunaEn: "Tamas", gunaHi: "तपस", ganaEn: "Rakshasa", ganaHi: "राक्षस", yoniEn: "Dog", yoniHi: "श्वान", nadiEn: "Adi", nadiHi: "आदि" },
  { nameEn: "Purva Ashadha", nameHi: "पूर्वाषाढ़ा", rulerEn: "Venus", rulerHi: "शुक्र", deityEn: "Apas (Water Element)", deityHi: "जल देव", symbolEn: "Elephant Tusk / Fan", symbolHi: "हाथी दांत", gunaEn: "Rajas", gunaHi: "रजस", ganaEn: "Manushya", ganaHi: "मनुष्य", yoniEn: "Monkey", yoniHi: "वानर", nadiEn: "Madhya", nadiHi: "मध्य" },
  { nameEn: "Uttara Ashadha", nameHi: "उत्तराषाढ़ा", rulerEn: "Sun", rulerHi: "सूर्य", deityEn: "Vishwadevas (Universal Gods)", deityHi: "विश्वेदेव", symbolEn: "Elephant Tusk / Small Bed", symbolHi: "छोटा मंच", gunaEn: "Rajas", gunaHi: "रजस", ganaEn: "Manushya", ganaHi: "मनुष्य", yoniEn: "Mongoose", yoniHi: "नकुल", nadiEn: "Antya", nadiHi: "अन्त्य" },
  { nameEn: "Shravana", nameHi: "श्रवण", rulerEn: "Moon", rulerHi: "चंद्र", deityEn: "Vishnu", deityHi: "भगवान विष्णु", symbolEn: "Three Footprints / Ear", symbolHi: "त्रिपद / कर्ण", gunaEn: "Rajas", gunaHi: "रजस", ganaEn: "Deva", ganaHi: "देव", yoniEn: "Monkey", yoniHi: "वानर", nadiEn: "Antya", nadiHi: "अन्त्य" },
  { nameEn: "Dhanishta", nameHi: "धनिष्ठा", rulerEn: "Mars", rulerHi: "मंगल", deityEn: "Eight Vasus", deityHi: "अष्ट वसु", symbolEn: "Drum (Damaru) / Flute", symbolHi: "डमरू", gunaEn: "Tamas", gunaHi: "तपस", ganaEn: "Rakshasa", ganaHi: "राक्षस", yoniEn: "Lion", yoniHi: "सिंह", nadiEn: "Madhya", nadiHi: "मध्य" },
  { nameEn: "Shatabhisha", nameHi: "शतभिषा", rulerEn: "Rahu", rulerHi: "राहु", deityEn: "Varuna (Cosmic Ocean)", deityHi: "वरुण देव", symbolEn: "Empty Circle / 100 Physicians", symbolHi: "शून्य वृत्त", gunaEn: "Tamas", gunaHi: "तपस", ganaEn: "Rakshasa", ganaHi: "राक्षस", yoniEn: "Horse", yoniHi: "अश्व", nadiEn: "Adi", nadiHi: "आदि" },
  { nameEn: "Purva Bhadrapada", nameHi: "पूर्वाभाद्रपद", rulerEn: "Jupiter", rulerHi: "गुरु", deityEn: "Aja Ekapada (One-Footed Goat)", deityHi: "अज एकपाद", symbolEn: "Swords / Two-faced man", symbolHi: "दोहरी तलवार", gunaEn: "Sattva", gunaHi: "सत्व", ganaEn: "Manushya", ganaHi: "मनुष्य", yoniEn: "Lion", yoniHi: "सिंह", nadiEn: "Adi", nadiHi: "आदि" },
  { nameEn: "Uttara Bhadrapada", nameHi: "उत्तराभाद्रपद", rulerEn: "Saturn", rulerHi: "शनि", deityEn: "Ahirbudhnya (Serpent of Deep)", deityHi: "अहिरबुध्न्य", symbolEn: "Twins / Back legs of couch", symbolHi: "जोड़ा / शय्या", gunaEn: "Tamas", gunaHi: "तपस", ganaEn: "Manushya", ganaHi: "मनुष्य", yoniEn: "Cow", yoniHi: "गौ", nadiEn: "Madhya", nadiHi: "मध्य" },
  { nameEn: "Revati", nameHi: "रेवती", rulerEn: "Mercury", rulerHi: "बुध", deityEn: "Pushan (Nourisher)", deityHi: "पूषा देव", symbolEn: "Fish / Pair of Fish", symbolHi: "मीनाक्षी / मत्स्य युगल", gunaEn: "Sattva", gunaHi: "सत्व", ganaEn: "Deva", ganaHi: "देव", yoniEn: "Elephant", yoniHi: "गज", nadiEn: "Antya", nadiHi: "अन्त्य" },
];

export function computeNakshatraDetails(moonLongitude: number, date: Date): DetailedNakshatraInfo {
  const arcPerNakshatra = 360 / 27; // 13.3333 degrees
  const index = Math.floor(moonLongitude / arcPerNakshatra) + 1; // 1 to 27
  const meta = NAKSHATRA_FULL_DATABASE[index - 1];

  const degreesInNakshatra = moonLongitude % arcPerNakshatra;
  const pada = Math.floor((degreesInNakshatra / arcPerNakshatra) * 4) + 1; // 1, 2, 3, or 4

  const degreesStart = (index - 1) * arcPerNakshatra;
  const degreesEnd = index * arcPerNakshatra;

  // End time estimation calculation
  const degreesLeft = arcPerNakshatra - degreesInNakshatra;
  const lunarSpeedPerDay = 13.176; // Average lunar velocity degrees/day
  const hoursLeft = (degreesLeft / lunarSpeedPerDay) * 24;

  const targetDate = new Date(date.getTime() + hoursLeft * 60 * 60 * 1000);
  const h = targetDate.getHours().toString().padStart(2, "0");
  const m = targetDate.getMinutes().toString().padStart(2, "0");
  const formattedEndTime = `${h}:${m}`;

  return {
    index,
    nameEn: meta.nameEn,
    nameHi: meta.nameHi,
    rulerEn: meta.rulerEn,
    rulerHi: meta.rulerHi,
    deityEn: meta.deityEn,
    deityHi: meta.deityHi,
    symbolEn: meta.symbolEn,
    symbolHi: meta.symbolHi,
    pada,
    gunaEn: meta.gunaEn,
    gunaHi: meta.gunaHi,
    ganaEn: meta.ganaEn,
    ganaHi: meta.ganaHi,
    yoniEn: meta.yoniEn,
    yoniHi: meta.yoniHi,
    nadiEn: meta.nadiEn,
    nadiHi: meta.nadiHi,
    degreesStart,
    degreesEnd,
    formattedEndTime,
  };
}
