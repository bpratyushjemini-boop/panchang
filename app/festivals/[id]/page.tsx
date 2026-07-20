import React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Sparkles, BookOpen, Heart, CheckSquare, Sun } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import festivalsData from "@/data/festivals.json";
import { parseISO, format } from "date-fns";
import { cn } from "@/lib/utils";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function FestivalDetailPage({ params }: PageProps) {
  const { id } = await params;

  // Retrieve matching festival from JSON
  const festival = festivalsData.find((f) => f.id === id);

  if (!festival) {
    return (
      <div className="flex flex-col items-center justify-center p-16 text-center space-y-4">
        <p className="text-sm font-bold text-muted-foreground">
          Festival profile not found.
        </p>
        <Link 
          href="/festivals" 
          className="inline-flex items-center gap-1.5 px-4 py-2 hover:bg-muted active:scale-95 text-xs font-bold text-muted-foreground hover:text-foreground rounded-full transition-all duration-300 border border-border"
        >
          <ArrowLeft size={16} />
          <span>Back to Catalog</span>
        </Link>
      </div>
    );
  }

  const parsedDate = parseISO(festival.date);
  const formattedDate = format(parsedDate, "EEEE, MMMM dd, yyyy");

  const getTypeStyles = (type: string) => {
    switch (type) {
      case "vrat":
        return "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20";
      case "holiday":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
      default:
        return "bg-primary/10 text-primary border-primary/20";
    }
  };

  return (
    <div className="space-y-8 pb-20 animate-fade-in">
      {/* Back Button */}
      <div>
        <Link
          href="/festivals"
          className="inline-flex items-center gap-1.5 px-4 py-2 hover:bg-muted active:scale-95 text-xs font-bold text-muted-foreground hover:text-foreground rounded-full transition-all duration-300 border border-border"
        >
          <ArrowLeft size={14} />
          <span>Back to Catalog</span>
        </Link>
      </div>

      {/* Hero Header Card */}
      <Card className="rounded-3xl border-primary/20 bg-linear-to-b from-primary/5 to-transparent dark:from-primary/10 dark:to-transparent shadow-xs overflow-hidden">
        <CardContent className="p-6 md:p-8 space-y-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <span
              className={cn(
                "text-xs font-bold px-3 py-1 rounded-full border tracking-wider uppercase",
                getTypeStyles(festival.type)
              )}
            >
              {festival.type}
            </span>
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight leading-tight">
            {festival.name.en}
          </h1>
          <p className="text-sm font-semibold text-primary">{festival.name.hi}</p>

          <div className="flex flex-col md:flex-row md:items-center gap-4 text-sm font-semibold text-muted-foreground pt-3 border-t border-border/40">
            <span className="flex items-center gap-1.5">
              <Calendar size={16} className="text-primary" />
              {formattedDate}
            </span>
            {festival.muhurta && (
              <span className="flex items-center gap-1.5">
                <Clock size={16} className="text-primary" />
                Puja Muhurta: {festival.muhurta}
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Grid Layout containing Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Description & Significance */}
        <div className="md:col-span-2 space-y-6">
          {/* Description */}
          <Card className="rounded-3xl border-border shadow-xs">
            <CardContent className="p-6 space-y-3">
              <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2">
                <BookOpen size={16} className="text-primary" />
                Overview & History
              </h3>
              <div className="text-sm text-muted-foreground leading-relaxed font-medium space-y-4">
                <p>{festival.description.en}</p>
                <p className="italic text-xs text-muted-foreground/80">{festival.description.hi}</p>
              </div>
            </CardContent>
          </Card>

          {/* Significance */}
          <Card className="rounded-3xl border-border shadow-xs">
            <CardContent className="p-6 space-y-3">
              <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2">
                <Heart size={16} className="text-primary" />
                Spiritual Significance
              </h3>
              <div className="text-sm text-muted-foreground leading-relaxed font-medium space-y-4">
                <p>{festival.significance.en}</p>
                <p className="italic text-xs text-muted-foreground/80">{festival.significance.hi}</p>
              </div>
            </CardContent>
          </Card>

          {/* Scriptural Story */}
          {festival.story && (
            <Card className="rounded-3xl border-border shadow-xs">
              <CardContent className="p-6 space-y-3">
                <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2">
                  <Sun size={16} className="text-primary" />
                  Scriptural Legend & Story
                </h3>
                <div className="text-sm text-muted-foreground leading-relaxed font-medium space-y-4">
                  <p>{festival.story.en}</p>
                  <p className="italic text-xs text-muted-foreground/80">{festival.story.hi}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Rituals list */}
        <div className="space-y-6">
          {festival.rituals.length > 0 && (
            <Card className="rounded-3xl border-border shadow-xs">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-base font-extrabold text-foreground flex items-center gap-2 border-b border-border/60 pb-2">
                  <CheckSquare size={16} className="text-primary" />
                  Rituals to Observe
                </h3>
                <ul className="space-y-3">
                  {festival.rituals.map((r: any, idx: number) => (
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
