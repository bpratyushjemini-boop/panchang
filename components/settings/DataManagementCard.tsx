"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Database, Download, Upload, Trash2, Check } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export default function DataManagementCard() {
  const {
    favorites,
    bookmarks,
    userPreferences,
    calendarPreferences,
    notificationPreferences,
    dashboardWidgets,
    language
  } = useApp();

  const isHindi = language === "hi";
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  const handleExportData = () => {
    const payload = {
      version: "1.0.0",
      exportedAt: new Date().toISOString(),
      favorites,
      bookmarks,
      userPreferences,
      calendarPreferences,
      notificationPreferences,
      dashboardWidgets
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `panchang-backup-${new Date().toISOString().split("T")[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  const handleResetData = () => {
    if (confirm(isHindi ? "क्या आप निश्चित रूप से अपना सभी सहेजा गया डेटा और प्राथमिकताएं साफ़ करना चाहते हैं?" : "Are you sure you want to reset all stored preferences, favorites, and bookmarks?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <Card className="rounded-3xl border-border/90 shadow-paper bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-black text-foreground flex items-center gap-2">
          <Database size={18} className="text-primary" />
          <span>{isHindi ? "डेटा प्रबंधन और बैकअप" : "Data Management & Backup"}</span>
        </CardTitle>
        <CardDescription className="text-xs">
          {isHindi ? "अपनी स्थानीय प्राथमिकताओं, पसंदीदा और बुकमार्क का बैकअप लें या रीसेट करें" : "Export your local preferences, bookmarks, and favorites as JSON or clear local storage"}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 pt-0 space-y-4 select-none">
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleExportData}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-primary text-primary-foreground border border-primary rounded-2xl text-xs font-black transition-all duration-200 active:scale-95 cursor-pointer shadow-paper hover:shadow-gold-glow"
          >
            {copiedSuccess ? <Check size={16} className="text-emerald-300" /> : <Download size={16} />}
            <span>{isHindi ? "बैकअप डाउनलोड करें (JSON)" : "Export Backup (JSON)"}</span>
          </button>

          <button
            onClick={handleResetData}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-destructive/15 hover:bg-destructive/25 text-destructive border border-destructive/30 rounded-2xl text-xs font-black transition-all duration-200 active:scale-95 cursor-pointer shadow-2xs"
          >
            <Trash2 size={16} />
            <span>{isHindi ? "डेटा रीसेट करें" : "Reset Stored Data"}</span>
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
