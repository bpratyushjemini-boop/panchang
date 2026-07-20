import React from "react";
import { Sparkles, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  className?: string;
}

export default function EmptyState({
  title = "No results found",
  description = "Try adjusting your query or filter preferences.",
  icon: Icon = Sparkles,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn(
      "flex flex-col items-center justify-center p-12 bg-white dark:bg-card/45 border border-dashed border-border rounded-3xl text-center select-none animate-fade-in",
      className
    )}>
      <div className="p-3 bg-muted/60 text-muted-foreground/80 border border-border rounded-2xl mb-3 shrink-0">
        <Icon size={32} strokeWidth={1.5} />
      </div>
      <h3 className="text-sm font-extrabold text-foreground leading-none">
        {title}
      </h3>
      <p className="text-xs text-muted-foreground font-semibold leading-relaxed mt-2 max-w-xs">
        {description}
      </p>
    </div>
  );
}
