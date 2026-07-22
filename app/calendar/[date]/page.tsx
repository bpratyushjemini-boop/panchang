"use client";

import React, { use, useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Sun, Moon, Compass, Star, BookOpen, Share2, Printer } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { calculatePanchang } from "@/utils/panchang";
import { getFestivalsForDate } from "@/utils/festivals";
import { parseISO, format } from "date-fns";
import { useLanguage } from "@/hooks/useLanguage";
import { FestivalBadge } from "@/components/shared/Badges";
import { useApp } from "@/context/AppContext";
import ShareModal from "@/components/shared/ShareModal";

interface PageProps {
  params: Promise<{ date: string }>;
}

export default function DayDetailPage({ params }: PageProps) {
  const { date } = use(params);
  const { t, language } = useLanguage();
  const { addRecentlyViewed } = useApp();
  const isHindi = language === "hi";

  const [isShareOpen, setIsShareOpen] = useState(false);

  // Add this day date to recently viewed list on landing
  useEffect(() => {
    if (date) {
      addRecentlyViewed(date);
    }
  }, [date, addRecentlyViewed]);

  let parsedDate: Date;
  try {
    parsedDate = parseISO(date);
  } catch (e) {
    parsedDate = new Date();
  }

  // New Delhi default calculation coordinates
  const defaultLocation = {
    name: "New Delhi",
    latitude: 28.6139,
    longitude: 77.2090,
    timezone: "Asia/Kolkata",
  };

  const panchang = calculatePanchang(parsedDate, defaultLocation);
  const dayFestival = getFestivalsForDate(parsedDate, defaultLocation)[0] || null;

  // Dynamic fallback descriptions for holy days in Hindi and English
  const getFallbackDetails = () => {
    const tVal = panchang.tithi.value || 1;
    if (tVal === 11 || tVal === 26) {
      return {
        description: {
          en: "Today is Ekadashi, a highly sacred day in the Hindu calendar dedicated to Lord Vishnu. Fasting on this day is believed to cleanse the mind, body, and spirit.",
          hi: "आज एकादशी है, जो भगवान विष्णु को समर्पित हिंदू कैलेंडर में एक अत्यंत पवित्र दिन है। माना जाता है कि इस दिन व्रत रखने से मन, शरीर और आत्मा की शुद्धि होती है।"
        },
        significance: {
          en: "Fasting on Ekadashi helps control the senses and clean the digestive tract. It is believed to bring mental peace and liberate one from past karmic baggage.",
          hi: "एकादशी व्रत रखने से इंद्रियों पर नियंत्रण और पाचन तंत्र की शुद्धि होती है। माना जाता है कि यह मानसिक शांति प्रदान करता है और मोक्ष का मार्ग प्रशस्त करता है।"
        },
        story: {
          en: "According to scripture, the deity of Ekadashi emerged from Lord Vishnu to slay the demon Mura. Pleased with her victory, Lord Vishnu blessed that whoever observes a fast on this day will be granted spiritual liberation.",
          hi: "पौराणिक कथा के अनुसार, भगवान विष्णु के शरीर से एकादशी देवी उत्पन्न हुई थीं जिन्होंने अत्याचारी मुर नामक राक्षस का वध किया था। उनकी इस विजय से प्रसन्न होकर विष्णु जी ने वरदान दिया कि जो भी इस दिन व्रत रखेगा उसे मोक्ष प्राप्त होगा।"
        }
      };
    }
    if (tVal === 13 || tVal === 28) {
      return {
        description: {
          en: "Today is Trayodashi, celebrated as Pradosh Vrat, a bi-weekly twilight fast dedicated to Lord Shiva and Goddess Parvati.",
          hi: "आज त्रयोदशी है, जिसे प्रदोष व्रत के रूप में मनाया जाता है। यह भगवान शिव और माता पार्वती को समर्पित पाक्षिक संध्याकालीन उपवास है।"
        },
        significance: {
          en: "Observing this fast with devotion during the Pradosh Kaal (sunset twilight hour) is believed to fulfill desires and remove all sins.",
          hi: "प्रदोष काल (सूर्यास्त के समय) में श्रद्धापूर्वक यह व्रत रखने से सभी मनोकामनाएं पूरी होती हैं और पापों का नाश होता है।"
        },
        story: {
          en: "It is believed that on this day, the gods and demons churned the ocean, revealing the toxic poison Halahal. Lord Shiva swallowed the poison to protect the universe, and the gods celebrated Shiva's grace during twilight.",
          hi: "माना जाता है कि इस दिन समुद्र मंथन के दौरान हलाहल विष निकला था। सृष्टि की रक्षा के लिए भगवान शिव ने उस विष को कंठ में धारण कर लिया, और देवताओं ने संध्या समय भगवान शिव की स्तुति कर उत्सव मनाया था।"
        }
      };
    }
    if (tVal === 15) {
      return {
        description: {
          en: "Today is Purnima (Full Moon), a highly auspicious day for spiritual practices, meditation, and Satyanarayan Puja.",
          hi: "आज पूर्णिमा (पूर्ण चंद्र) है, जो आध्यात्मिक साधना, ध्यान और सत्यनारायण पूजा के लिए अत्यंत शुभ दिन है।"
        },
        significance: {
          en: "The full moon energy amplifies mental clarity and positive vibes. It is considered highly beneficial for starting new holy ventures.",
          hi: "पूर्णिमा की ऊर्जा मानसिक स्पष्टता और सकारात्मक तरंगों को बढ़ाती है। नए शुभ कार्यों की शुरुआत के लिए इसे अत्यंत हितकारी माना जाता है।"
        },
        story: {
          en: "Purnima is historically celebrated as a day of divine illumination. Many spiritual gurus choose this day to transmit wisdom, notably Guru Purnima, honoring the birth of sage Ved Vyasa.",
          hi: "पूर्णिमा को ऐतिहासिक रूप से दिव्य प्रकाश के दिन के रूप में मनाया जाता है। कई आध्यात्मिक गुरुओं ने इस दिन को ज्ञान संचार के लिए चुना है, विशेष रूप से गुरु पूर्णिमा, जो वेदव्यास जी के जन्मोत्सव का प्रतीक है।"
        }
      };
    }
    if (tVal === 30) {
      return {
        description: {
          en: "Today is Amavasya (New Moon), a solemn day dedicated to ancestral remembrance, Pitru Tarpan, and charitable works.",
          hi: "आज अमावस्या (नया चंद्र) है, जो पूर्वजों के स्मरण, पितृ तर्पण और दान-पुण्य के कार्यों के लिए समर्पित एक गंभीर दिन है।"
        },
        significance: {
          en: "It is a day of low outer energy, making it ideal for inner meditation, prayer, expressing gratitude to ancestors, and offering food to the needy.",
          hi: "यह बाहरी ऊर्जा के धीमे होने का दिन है, जो आंतरिक ध्यान, प्रार्थना, पितृ कृतज्ञता और जरूरतमंदों को भोजन दान करने के लिए आदर्श माना गया है।"
        },
        story: {
          en: "Scriptures state that on Amavasya, the sun and moon are in conjunction, allowing ancestral spirits to easily visit earth to receive offerings of gratitude (Shraddha) from their descendants.",
          hi: "शास्त्रों के अनुसार अमावस्या के दिन सूर्य और चंद्रमा का संयोग होता है, जिससे पितृ आत्माएं आसानी से भूलोक पर आकर अपने वंशजों से कृतज्ञता रूपी श्राद्ध या तर्पण स्वीकार करती हैं।"
        }
      };
    }
    return {
      description: {
        en: `A peaceful day in the month of ${panchang.maas.name}. This lunar day invites self-reflection, mindfulness, and gratitude for nature's seasonal transition.`,
        hi: `${panchang.maas.name} मास का एक शांत दिन। यह चंद्र दिवस हमें आत्म-चिंतन, ध्यान और मौसमी बदलावों के प्रति कृतज्ञता की ओर प्रेरित करता है।`
      },
      significance: {
        en: "A standard day in the Hindu calendar to perform daily duties (Nitya Karma) with detachment, offering the fruits of labor to the divine.",
        hi: "हिंदू कैलेंडर का एक सामान्य दिन जिसमें दैनिक कार्यों (नित्य कर्म) को निष्काम भाव से कर प्रभु चरणों में अर्पित करना फलदायी माना गया है।"
      },
      story: {
        en: "Every day in the Vedic calendar is governed by specific deities. This day encourages us to align our actions with our dharma and connect with the cosmic rhythm.",
        hi: "वैदिक कैलेंडर का प्रत्येक दिन विशिष्ट देवताओं द्वारा संचालित होता है। यह दिन हमें अपने धर्म के अनुरूप कार्य करने और ब्रह्मांडीय लय से जुड़ने की प्रेरणा देता है।"
      }
    };
  };

  const fallback = getFallbackDetails();

  const details = {
    title: dayFestival ? dayFestival.name[language] : (panchang.tithi.value === 11 || panchang.tithi.value === 26 ? (isHindi ? "एकादशी व्रत" : "Ekadashi Vrat") : (isHindi ? panchang.tithi.hindiName : panchang.tithi.name)),
    description: dayFestival ? dayFestival.description[language] : fallback.description[language],
    significance: dayFestival ? dayFestival.significance[language] : fallback.significance[language],
    story: dayFestival ? (dayFestival.story?.[language] || "") : fallback.story[language],
    rituals: dayFestival ? dayFestival.rituals : [],
    type: dayFestival ? dayFestival.type : (panchang.tithi.value === 11 || panchang.tithi.value === 13 || panchang.tithi.value === 26 || panchang.tithi.value === 28 ? "vrat" : "day"),
  };

  const formattedGregorian = format(parsedDate, "EEEE, MMMM dd, yyyy");

  return (
    <div className="space-y-6 md:space-y-8 pb-20 animate-fade-in">
      {/* Back Button */}
      {/* Back, Print & Share Action Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap no-print">
        <Link
          href="/calendar"
          className="inline-flex items-center gap-1.5 px-4 py-2 hover:bg-muted active:scale-95 text-xs font-bold text-muted-foreground hover:text-foreground rounded-full transition-all duration-300 border border-border select-none"
        >
          <ArrowLeft size={14} />
          <span>{isHindi ? "कैलेंडर पर वापस जाएं" : "Back to Calendar"}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 hover:bg-muted active:scale-95 text-xs font-bold text-muted-foreground hover:text-foreground rounded-full transition-all duration-300 border border-border cursor-pointer"
          >
            <Printer size={14} />
            <span>{isHindi ? "प्रिंट" : "Print"}</span>
          </button>
          <button
            onClick={() => setIsShareOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary/10 hover:bg-primary/15 text-primary border border-primary/20 rounded-full active:scale-95 text-xs font-bold transition-all duration-300 cursor-pointer"
          >
            <Share2 size={14} />
            <span>{isHindi ? "साझा करें" : "Share"}</span>
          </button>
        </div>
      </div>

      {/* Hero Header Card */}
      <Card className="rounded-3xl border-primary/20 bg-linear-to-b from-primary/5 to-transparent dark:from-primary/10 dark:to-transparent shadow-xs overflow-hidden">
        <CardContent className="p-6 md:p-8 space-y-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <FestivalBadge type={details.type} />
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight leading-tight select-text">
            {details.title}
          </h1>

          <div className="flex flex-col md:flex-row md:items-center gap-4 text-sm font-semibold text-muted-foreground pt-3 border-t border-border/40 select-none">
            <span className="flex items-center gap-1.5">
              <Calendar size={16} className="text-primary" />
              {formattedGregorian}
            </span>
            {dayFestival?.muhurta && (
              <span className="flex items-center gap-1.5">
                <Compass size={16} className="text-primary" />
                {isHindi ? "पूजा मुहूर्त: " : "Puja Muhurta: "}{dayFestival.muhurta}
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Astro Grid Info */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 select-none">
        <div className="p-4 bg-white dark:bg-card/40 border border-border rounded-2xl">
          <span className="text-[10px] font-bold text-muted-foreground uppercase">{t("home.tithi")}</span>
          <p className="text-sm font-extrabold text-foreground mt-1 truncate">
            {isHindi ? panchang.tithi.hindiName : panchang.tithi.name}
          </p>
        </div>
        <div className="p-4 bg-white dark:bg-card/40 border border-border rounded-2xl">
          <span className="text-[10px] font-bold text-muted-foreground uppercase">{t("home.paksha")}</span>
          <p className="text-sm font-extrabold text-foreground mt-1 truncate">
            {isHindi ? panchang.paksha.hindiName : `${panchang.paksha.name} Paksha`}
          </p>
        </div>
        <div className="p-4 bg-white dark:bg-card/40 border border-border rounded-2xl">
          <span className="text-[10px] font-bold text-muted-foreground uppercase">{t("home.maas")}</span>
          <p className="text-sm font-extrabold text-foreground mt-1 truncate">
            {isHindi ? panchang.maas.hindiName : `${panchang.maas.name} Maas`}
          </p>
        </div>
        <div className="p-4 bg-white dark:bg-card/40 border border-border rounded-2xl">
          <span className="text-[10px] font-bold text-muted-foreground uppercase">{isHindi ? "राशि" : "Moon Sign"}</span>
          <p className="text-sm font-extrabold text-foreground mt-1 truncate">
            {isHindi 
              ? `${panchang.moonSign.sanskritName}` 
              : `${panchang.moonSign.name} (${panchang.moonSign.symbol})`}
          </p>
        </div>
      </div>

      {/* Detailed Content Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Description & Significance */}
        <div className="md:col-span-2 space-y-6">
          <Card className="rounded-3xl border-border shadow-xs">
            <CardContent className="p-6 space-y-3">
              <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2 select-none">
                <BookOpen size={16} className="text-primary" />
                {isHindi ? "विवरण और महत्व" : "Description & Significance"}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-medium select-text">
                {details.description}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-border shadow-xs">
            <CardContent className="p-6 space-y-3">
              <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2 select-none">
                <Star size={16} className="text-primary" />
                {isHindi ? "आद्यात्मिक महत्व" : "Spiritual Significance"}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-medium select-text">
                {details.significance}
              </p>
            </CardContent>
          </Card>

          {details.story && (
            <Card className="rounded-3xl border-border shadow-xs">
              <CardContent className="p-6 space-y-3">
                <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2 select-none">
                  <Sun size={16} className="text-primary" />
                  {isHindi ? "पौराणिक कथा और इतिहास" : "Scriptural Legend & Story"}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-medium select-text">
                  {details.story}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Rituals list */}
        <div className="space-y-6">
          {details.rituals.length > 0 && (
            <Card className="rounded-3xl border-border shadow-xs">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2 select-none">
                  <Moon size={16} className="text-primary" />
                  {isHindi ? "पूजन विधि और अनुष्ठान" : "Rituals to Observe"}
                </h3>
                <ul className="space-y-3">
                  {details.rituals.map((r: any, idx: number) => (
                    <li key={idx} className="flex gap-3 text-xs md:text-sm font-semibold text-muted-foreground leading-relaxed">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary text-[10px] font-extrabold shrink-0 mt-0.5 select-none">
                        {idx + 1}
                      </span>
                      <p className="select-text">{r[language] || r.en}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={details.title}
        subtitle={isHindi ? `${panchang.tithi.hindiName} • ${panchang.maas.hindiName}` : `${panchang.tithi.name} • ${panchang.maas.name}`}
        detailsText={details.description}
        urlPath={`/calendar/${date}`}
      />
    </div>
  );
}
