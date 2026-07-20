import { SuggestedPrompt } from "@/types/chat";

export const SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    id: "explain-panchang",
    label: { en: "Today's Panchang", hi: "आज का पंचांग" },
    prompt: {
      en: "Explain today's Panchang in detail — the Tithi, Paksha, Maas, and any festivals or vrats.",
      hi: "आज के पंचांग की विस्तृत जानकारी दें — तिथि, पक्ष, मास और यदि कोई त्योहार या व्रत हो।",
    },
    icon: "Compass",
    category: "panchang",
  },
  {
    id: "explain-festival",
    label: { en: "Today's Festival", hi: "आज का त्योहार" },
    prompt: {
      en: "Is there a festival or vrat today? If yes, explain its significance, story, and rituals.",
      hi: "क्या आज कोई त्योहार या व्रत है? यदि हां, तो इसका महत्व, कथा और विधि बताएं।",
    },
    icon: "Sparkles",
    category: "festival",
  },
  {
    id: "next-festival",
    label: { en: "Next Festival", hi: "अगला त्योहार" },
    prompt: {
      en: "What is the next upcoming Hindu festival? Tell me its date, significance, and how it is celebrated.",
      hi: "अगला हिंदू त्योहार कौन सा है? इसकी तिथि, महत्व और कैसे मनाया जाता है बताएं।",
    },
    icon: "CalendarDays",
    category: "festival",
  },
  {
    id: "tithi-meaning",
    label: { en: "Tithi Meaning", hi: "तिथि का अर्थ" },
    prompt: {
      en: "What does today's Tithi mean? Explain its spiritual significance and the deity associated with it.",
      hi: "आज की तिथि का क्या अर्थ है? इसका आध्यात्मिक महत्व और इससे जुड़े देवता के बारे में बताएं।",
    },
    icon: "Moon",
    category: "panchang",
  },
  {
    id: "upcoming-vrat",
    label: { en: "Upcoming Vrat", hi: "आगामी व्रत" },
    prompt: {
      en: "What is the next upcoming vrat (fast)? Explain its importance, rules, and the deity it is dedicated to.",
      hi: "अगला व्रत कब है? इसका महत्व, नियम और यह किस देवता को समर्पित है, बताएं।",
    },
    icon: "Flame",
    category: "vrat",
  },
  {
    id: "what-is-panchang",
    label: { en: "What is Panchang?", hi: "पंचांग क्या है?" },
    prompt: {
      en: "Explain what a Panchang is — its five elements, how it works, and why it is important in Hindu culture.",
      hi: "पंचांग क्या है — इसके पाँच अंग, यह कैसे काम करता है, और हिंदू संस्कृति में इसका क्या महत्व है, समझाएं।",
    },
    icon: "BookOpen",
    category: "knowledge",
  },
];
