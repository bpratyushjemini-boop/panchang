import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Sun, Moon, Compass, Star, BookOpen, ShieldAlert } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { calculatePanchang } from "@/utils/panchang";
import { getFestivalsForDate } from "@/utils/festivals";
import festivalsData from "@/data/festivals.json";
import { parseISO, format } from "date-fns";

interface PageProps {
  params: Promise<{ date: string }>;
}

export default async function DayDetailPage({ params }: PageProps) {
  const { date } = await params;
  let parsedDate: Date;

  try {
    parsedDate = parseISO(date);
  } catch (e) {
    parsedDate = new Date();
  }

  // Location configuration default (New Delhi)
  const defaultLocation = {
    name: "New Delhi",
    latitude: 28.6139,
    longitude: 77.2090,
    timezone: "Asia/Kolkata",
  };

  // Perform Panchang calculations
  const panchang = calculatePanchang(parsedDate, defaultLocation);
  
  // Find if there is a primary festival in our JSON database for this date
  const dayFestival = festivalsData.find((f) => f.date === date);

  // Fallback description, significance, and stories for specific Tithis
  const getFallbackDetails = () => {
    const tVal = panchang.tithi.value || 1;
    if (tVal === 11 || tVal === 26) {
      return {
        description: "Today is Ekadashi, a highly sacred day in the Hindu calendar dedicated to Lord Vishnu. Fasting on this day is believed to cleanse the mind, body, and spirit.",
        significance: "Fasting on Ekadashi helps control the senses and clean the digestive tract. It is believed to bring mental peace and liberate one from past karmic baggage.",
        story: "According to scripture, the deity of Ekadashi emerged from Lord Vishnu to slay the demon Mura. Pleased with her victory, Lord Vishnu blessed that whoever observes a fast on this day will be granted spiritual liberation."
      };
    }
    if (tVal === 13 || tVal === 28) {
      return {
        description: "Today is Trayodashi, celebrated as Pradosh Vrat, a bi-weekly twilight fast dedicated to Lord Shiva and Goddess Parvati.",
        significance: "Observing this fast with devotion during the Pradosh Kaal (sunset twilight hour) is believed to fulfill desires and remove all sins.",
        story: "It is believed that on this day, the gods and demons churned the ocean, revealing the toxic poison Halahal. Lord Shiva swallowed the poison to protect the universe, and the gods celebrated Shiva's grace during twilight."
      };
    }
    if (tVal === 15) {
      return {
        description: "Today is Purnima (Full Moon), a highly auspicious day for spiritual practices, meditation, and Satyanarayan Puja.",
        significance: "The full moon energy amplifies mental clarity and positive vibes. It is considered highly beneficial for starting new holy ventures.",
        story: "Purnima is historically celebrated as a day of divine illumination. Many spiritual gurus choose this day to transmit wisdom, notably Guru Purnima, honoring the birth of sage Ved Vyasa."
      };
    }
    if (tVal === 30) {
      return {
        description: "Today is Amavasya (New Moon), a solemn day dedicated to ancestral remembrance, Pitru Tarpan, and charitable works.",
        significance: "It is a day of low outer energy, making it ideal for inner meditation, prayer, expressing gratitude to ancestors, and offering food to the needy.",
        story: "Scriptures state that on Amavasya, the sun and moon are in conjunction, allowing ancestral spirits to easily visit earth to receive offerings of gratitude (Shraddha) from their descendants."
      };
    }
    return {
      description: `A peaceful day in the month of ${panchang.maas.name}. This lunar day invites self-reflection, mindfulness, and gratitude for nature's seasonal transition.`,
      significance: "A standard day in the Hindu calendar to perform daily duties (Nitya Karma) with detachment, offering the fruits of labor to the divine.",
      story: "Every day in the Vedic calendar is governed by specific deities. This day encourages us to align our actions with our dharma and connect with the cosmic rhythm."
    };
  };

  const fallback = getFallbackDetails();

  const details = {
    title: dayFestival ? dayFestival.name.en : (panchang.tithi.value === 11 || panchang.tithi.value === 26 ? "Ekadashi Vrat" : panchang.tithi.name),
    titleHindi: dayFestival ? dayFestival.name.hi : (panchang.tithi.value === 11 || panchang.tithi.value === 26 ? "एकादशी व्रत" : panchang.tithi.hindiName),
    description: dayFestival ? dayFestival.description.en : fallback.description,
    descriptionHi: dayFestival ? dayFestival.description.hi : "",
    significance: dayFestival ? dayFestival.significance.en : fallback.significance,
    significanceHi: dayFestival ? dayFestival.significance.hi : "",
    story: dayFestival ? (dayFestival.story?.en || "") : fallback.story,
    storyHi: dayFestival ? (dayFestival.story?.hi || "") : "",
    rituals: dayFestival ? dayFestival.rituals : [],
    type: dayFestival ? dayFestival.type : (panchang.tithi.value === 11 || panchang.tithi.value === 13 || panchang.tithi.value === 26 || panchang.tithi.value === 28 ? "vrat" : "day"),
  };

  const formattedGregorian = format(parsedDate, "EEEE, MMMM dd, yyyy");

  return (
    <div className="space-y-8 pb-20 animate-fade-in">
      {/* Back Button */}
      <div>
        <Link
          href="/calendar"
          className="inline-flex items-center gap-1.5 px-4 py-2 hover:bg-muted active:scale-95 text-xs font-bold text-muted-foreground hover:text-foreground rounded-full transition-all duration-300 border border-border"
        >
          <ArrowLeft size={14} />
          <span>Back to Calendar</span>
        </Link>
      </div>

      {/* Hero Header Card */}
      <Card className="rounded-3xl border-primary/20 bg-linear-to-b from-primary/5 to-transparent dark:from-primary/10 dark:to-transparent shadow-xs overflow-hidden">
        <CardContent className="p-6 md:p-8 space-y-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <span className="text-xs font-bold bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20 tracking-wider uppercase">
              {details.type}
            </span>
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight leading-tight">
            {details.title}
          </h1>
          <p className="text-sm font-semibold text-primary">{details.titleHindi}</p>

          <div className="flex flex-col md:flex-row md:items-center gap-4 text-sm font-semibold text-muted-foreground pt-3 border-t border-border/40">
            <span className="flex items-center gap-1.5">
              <Calendar size={16} className="text-primary" />
              {formattedGregorian}
            </span>
            {dayFestival?.muhurta && (
              <span className="flex items-center gap-1.5">
                <Compass size={16} className="text-primary" />
                Puja Muhurta: {dayFestival.muhurta}
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Astro Grid Info */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white dark:bg-card/40 border border-border rounded-2xl">
          <span className="text-[10px] font-bold text-muted-foreground uppercase">Tithi</span>
          <p className="text-sm font-extrabold text-foreground mt-1 truncate">{panchang.tithi.name}</p>
        </div>
        <div className="p-4 bg-white dark:bg-card/40 border border-border rounded-2xl">
          <span className="text-[10px] font-bold text-muted-foreground uppercase">Paksha</span>
          <p className="text-sm font-extrabold text-foreground mt-1 truncate">{panchang.paksha.name} Paksha</p>
        </div>
        <div className="p-4 bg-white dark:bg-card/40 border border-border rounded-2xl">
          <span className="text-[10px] font-bold text-muted-foreground uppercase">Hindu Month</span>
          <p className="text-sm font-extrabold text-foreground mt-1 truncate">{panchang.maas.name} Maas</p>
        </div>
        <div className="p-4 bg-white dark:bg-card/40 border border-border rounded-2xl">
          <span className="text-[10px] font-bold text-muted-foreground uppercase">Rashi</span>
          <p className="text-sm font-extrabold text-foreground mt-1 truncate">{panchang.moonSign.name} ({panchang.moonSign.symbol})</p>
        </div>
      </div>

      {/* Detailed Content Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Description & Significance */}
        <div className="md:col-span-2 space-y-6">
          <Card className="rounded-3xl border-border shadow-xs">
            <CardContent className="p-6 space-y-3">
              <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2">
                <BookOpen size={16} className="text-primary" />
                Description & Rituals
              </h3>
              <div className="text-sm text-muted-foreground leading-relaxed font-medium space-y-4">
                <p>{details.description}</p>
                {details.descriptionHi && (
                  <p className="italic text-xs text-muted-foreground/80">{details.descriptionHi}</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-border shadow-xs">
            <CardContent className="p-6 space-y-3">
              <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2">
                <Star size={16} className="text-primary" />
                Spiritual Significance
              </h3>
              <div className="text-sm text-muted-foreground leading-relaxed font-medium space-y-4">
                <p>{details.significance}</p>
                {details.significanceHi && (
                  <p className="italic text-xs text-muted-foreground/80">{details.significanceHi}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {details.story && (
            <Card className="rounded-3xl border-border shadow-xs">
              <CardContent className="p-6 space-y-3">
                <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2">
                  <Sun size={16} className="text-primary" />
                  Scriptural Story
                </h3>
                <div className="text-sm text-muted-foreground leading-relaxed font-medium space-y-4">
                  <p>{details.story}</p>
                  {details.storyHi && (
                    <p className="italic text-xs text-muted-foreground/80">{details.storyHi}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Rituals & Puja Vidhi */}
        <div className="space-y-6">
          {details.rituals.length > 0 && (
            <Card className="rounded-3xl border-border shadow-xs">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2">
                  <Moon size={16} className="text-primary" />
                  Key Rituals to Observe
                </h3>
                <ul className="space-y-3">
                  {details.rituals.map((r: any, idx: number) => (
                    <li key={idx} className="flex gap-3 text-xs md:text-sm font-semibold text-muted-foreground leading-relaxed">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary text-[10px] font-extrabold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div>
                        <p>{r.en}</p>
                        <p className="text-[10px] text-muted-foreground/80 font-medium mt-0.5">{r.hi}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
