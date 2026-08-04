"use client";

import Link from "next/link";
import { Festival } from "@/types/panchang";
import { useApp } from "@/context/AppContext";
import { Calendar, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";

interface FestivalCardProps {
  festival: Festival;
}

export default function FestivalCard({ festival }: FestivalCardProps) {
  const { language } = useApp();

  const formattedDate = format(parseISO(festival.date), "dd MMM yyyy");

  const getHindiMonth = (mEn: string) => {
    const months: Record<string, string> = {
      Jan: "जन", Feb: "फर", Mar: "मार्च", Apr: "अप्रैल", May: "मई", Jun: "जून",
      Jul: "जुलाई", Aug: "अगस्त", Sep: "सित", Oct: "अक्टू", Nov: "नव", Dec: "दिस"
    };
    return months[mEn] || mEn;
  };

  const getBilingualDate = () => {
    if (language === "hi") {
      const day = format(parseISO(festival.date), "dd");
      const mEn = format(parseISO(festival.date), "MMM");
      const y = format(parseISO(festival.date), "yyyy");
      return `${day} ${getHindiMonth(mEn)} ${y}`;
    }
    return formattedDate;
  };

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

  const getTypeLabel = (type: string) => {
    if (language === "hi") {
      if (type === "vrat") return "व्रत";
      if (type === "holiday") return "अवकाश";
      return "त्योहार";
    }
    return type.toUpperCase();
  };

  return (
    <Link href={`/festivals/${festival.id}`} className="block group">
      <Card className="rounded-3xl border border-border/90 overflow-hidden transition-all duration-300 group-hover:border-primary/40 group-hover:-translate-y-1 shadow-paper hover:shadow-heritage bg-card">
        <CardContent className="p-5 flex items-center justify-between gap-4">
          <div className="space-y-2 flex-1">
            {/* Header info */}
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={cn(
                  "text-[10px] font-black px-2.5 py-0.5 rounded-full border tracking-wider",
                  getTypeStyles(festival.type)
                )}
              >
                {getTypeLabel(festival.type)}
              </span>
              <span className="flex items-center gap-1 text-[10px] md:text-xs text-muted-foreground font-semibold">
                <Calendar size={12} />
                {getBilingualDate()}
              </span>
            </div>

            {/* Festival Name */}
            <h3 className="text-base md:text-lg font-black text-foreground group-hover:text-primary transition-colors duration-300">
              {festival.name[language]}
            </h3>

            {/* Snippet Description */}
            <p className="text-xs text-muted-foreground line-clamp-1 font-semibold">
              {festival.description[language]}
            </p>
          </div>

          {/* Action indicator */}
          <div className="p-2.5 hover:bg-primary/10 group-hover:text-primary text-muted-foreground rounded-full transition-all duration-300 group-hover:scale-105 border border-border/80 group-hover:border-primary/30 shadow-2xs">
            <ChevronRight size={16} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
