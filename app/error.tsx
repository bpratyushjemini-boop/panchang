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
      <Card className="max-w-md w-full rounded-3xl border-destructive/20 bg-white dark:bg-card/45 p-6 shadow-subtle space-y-5">
        <div className="mx-auto w-12 h-12 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center shrink-0">
          <AlertCircle size={24} />
        </div>
        <div className="space-y-2">
          <h2 className="text-base font-extrabold text-foreground leading-none">
            Something went wrong
          </h2>
          <p className="text-xs text-muted-foreground font-semibold leading-relaxed">
            The application encountered an unexpected error. You can try refreshing the page segment to resolve this.
          </p>
        </div>
        <button
          onClick={() => reset()}
          className="w-full py-3 px-4 bg-primary text-primary-foreground font-bold text-xs rounded-xl hover:shadow-md transition-all duration-300 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
        >
          <RefreshCw size={14} className="animate-spin-slow" />
          <span>Retry Connection</span>
        </button>
      </Card>
    </div>
  );
}
