"use client";

import React, { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("ErrorBoundary intercepted crash:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] p-4 text-center select-none animate-fade-in">
      <Card className="max-w-md w-full rounded-3xl border-destructive/30 bg-card p-6 shadow-paper space-y-5">
        <div className="mx-auto w-12 h-12 rounded-2xl bg-destructive/15 text-destructive flex items-center justify-center shrink-0 shadow-2xs">
          <AlertCircle size={24} />
        </div>
        <div className="space-y-2">
          <h2 className="text-base font-black text-foreground leading-none">
            Something went wrong
          </h2>
          <p className="text-xs text-muted-foreground font-semibold leading-relaxed">
            The application encountered an unexpected error. You can try refreshing the page segment to resolve this.
          </p>
        </div>
        <button
          onClick={() => reset()}
          className="w-full py-3 px-4 bg-primary text-primary-foreground font-black text-xs rounded-xl hover:shadow-gold-glow transition-all duration-300 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer shadow-paper"
        >
          <RefreshCw size={14} className="animate-spin-slow" />
          <span>Retry Connection</span>
        </button>
      </Card>
    </div>
  );
}
