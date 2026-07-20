import React from "react";
import Link from "next/link";
import { HelpCircle, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center select-none animate-fade-in">
      <Card className="max-w-md w-full rounded-3xl border-border bg-white dark:bg-card/45 p-6 shadow-subtle space-y-5">
        <div className="mx-auto w-12 h-12 rounded-2xl bg-muted text-muted-foreground flex items-center justify-center shrink-0">
          <HelpCircle size={24} />
        </div>
        <div className="space-y-2">
          <h2 className="text-base font-extrabold text-foreground leading-none">
            Page not found
          </h2>
          <p className="text-xs text-muted-foreground font-semibold leading-relaxed">
            The link you followed may be broken or the page has been moved. Check the URL and try again.
          </p>
        </div>
        <Link
          href="/"
          className="w-full py-3 px-4 bg-primary text-primary-foreground font-bold text-xs rounded-xl hover:shadow-md transition-all duration-300 flex items-center justify-center gap-1.5 active:scale-95 text-center"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
      </Card>
    </div>
  );
}
