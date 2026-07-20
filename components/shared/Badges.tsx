import React from "react";
import { cn } from "@/lib/utils";
import { Calendar } from "lucide-react";

interface FestivalBadgeProps {
  type: "vrat" | "festival" | "holiday" | string;
  className?: string;
}

const TYPE_STYLES: Record<string, string> = {
  vrat: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/15",
  holiday: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/15",
  festival: "bg-primary/8 text-primary border-primary/15",
};

export function FestivalBadge({ type, className }: FestivalBadgeProps) {
  const normType = type.toLowerCase();
  // Safe lookup with fallback
  const badgeStyle = TYPE_STYLES[normType] || TYPE_STYLES.festival;
  
  return (
    <span className={cn(
      "text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider whitespace-nowrap shrink-0",
      badgeStyle,
      className
    )}>
      {type}
    </span>
  );
}

interface DateBadgeProps {
  date: string;
  className?: string;
}

export function DateBadge({ date, className }: DateBadgeProps) {
  return (
    <div className={cn(
      "flex items-center gap-2 px-3.5 py-1.5 bg-white dark:bg-card border border-border rounded-full text-xs font-semibold text-foreground w-fit select-none shadow-subtle",
      className
    )}>
      <Calendar size={13} className="text-primary shrink-0" />
      <span>{date}</span>
    </div>
  );
}
