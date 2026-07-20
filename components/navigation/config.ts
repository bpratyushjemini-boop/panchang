import { Home, Calendar, Sparkles, Settings, Bot, LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: {
    en: string;
    hi: string;
  };
  icon: LucideIcon;
  description: {
    en: string;
    hi: string;
  };
}

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    href: "/",
    label: { en: "Home", hi: "मुख्य" },
    icon: Home,
    description: { en: "Today's Panchang & Muhurtas", hi: "आज का पंचांग और मुहूर्त" },
  },
  {
    href: "/calendar",
    label: { en: "Calendar", hi: "कैलेंडर" },
    icon: Calendar,
    description: { en: "Monthly Hindu Calendar", hi: "मासिक हिंदू कैलेंडर" },
  },
  {
    href: "/festivals",
    label: { en: "Festivals", hi: "त्योहार" },
    icon: Sparkles,
    description: { en: "Upcoming Vrats & Holidays", hi: "आगामी व्रत और अवकाश" },
  },
  {
    href: "/ai",
    label: { en: "AI Assistant", hi: "एआई सहायक" },
    icon: Bot,
    description: { en: "Bilingual Vedic Guide", hi: "द्विभाषी वैदिक गाइड" },
  },
  {
    href: "/settings",
    label: { en: "Settings", hi: "सेटिंग्स" },
    icon: Settings,
    description: { en: "Location & Language settings", hi: "स्थान और भाषा प्राथमिकताएं" },
  },
];
