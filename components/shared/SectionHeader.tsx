import React from "react";
import { cn } from "@/lib/utils";
import { Translation } from "@/types/panchang";

interface SectionHeaderProps {
  title: string | Translation;
  subtitle?: string | Translation;
  category?: string | Translation;
  language?: "en" | "hi";
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  category,
  language = "en",
  className,
}: SectionHeaderProps) {
  const getVal = (field: string | Translation | undefined) => {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[language] || field.en || "";
  };

  const titleVal = getVal(title);
  const subtitleVal = getVal(subtitle);
  const categoryVal = getVal(category);

  return (
    <div className={cn("space-y-1.5 select-none", className)}>
      {categoryVal && (
        <span className="text-[10px] md:text-xs font-bold text-primary uppercase tracking-[0.14em] block">
          {categoryVal}
        </span>
      )}
      <h2 className="text-2xl md:text-3xl font-black text-foreground tracking-tight leading-none">
        {titleVal}
      </h2>
      {subtitleVal && (
        <p className="text-[10px] md:text-xs font-semibold text-muted-foreground uppercase tracking-[0.08em]">
          {subtitleVal}
        </p>
      )}
    </div>
  );
}
