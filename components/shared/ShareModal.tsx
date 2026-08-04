"use client";

import React, { useRef, useState } from "react";
import { X, Copy, Share2, Download, QrCode, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/useLanguage";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  detailsText: string;
  urlPath: string; // e.g. "/festivals/diwali-2026"
}

export default function ShareModal({
  isOpen,
  onClose,
  title,
  subtitle,
  detailsText,
  urlPath,
}: ShareModalProps) {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [exporting, setExporting] = useState(false);

  // Exposing dynamic absolute deep link
  const deepLink = typeof window !== "undefined"
    ? `${window.location.origin}${urlPath}`
    : `https://panchang.dev${urlPath}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${title}\n${subtitle ? subtitle + "\n" : ""}${detailsText}\n\nRead more at: ${deepLink}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error("Failed to copy text", e);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: detailsText,
          url: deepLink,
        });
      } catch (e) {
        console.error("Failed to trigger native share", e);
      }
    } else {
      handleCopy();
    }
  };

  const handleExportCard = () => {
    setExporting(true);
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 400;
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      setExporting(false);
      return;
    }

    // 1. Draw premium background gradient
    const grad = ctx.createLinearGradient(0, 0, 600, 400);
    grad.addColorStop(0, "#ff7e5f");
    grad.addColorStop(1, "#feb47b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 600, 400);

    // 2. Draw white inner card container with shadow
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0, 0, 0, 0.1)";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 10;
    ctx.beginPath();
    ctx.roundRect(40, 40, 520, 320, 24);
    ctx.fill();

    // Reset shadow for text drawing
    ctx.shadowColor = "transparent";

    // 3. Draw Branding header
    ctx.fillStyle = "#F97316";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("PANCHANG CALENDAR", 70, 85);

    // 4. Draw Title
    ctx.fillStyle = "#1E293B";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText(title, 70, 130);

    // 5. Draw Subtitle
    if (subtitle) {
      ctx.fillStyle = "#64748B";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(subtitle, 70, 160);
    }

    // 6. Draw Details description (multiline wrap)
    ctx.fillStyle = "#475569";
    ctx.font = "14px sans-serif";
    const words = detailsText.split(" ");
    let line = "";
    let y = 200;
    const maxWidth = 460;
    const lineHeight = 20;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + " ";
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, 70, y);
        line = words[n] + " ";
        y += lineHeight;
      } else {
        line = testLine;
      }
      if (y > 290) break; // Avoid drawing overflow
    }
    ctx.fillText(line, 70, y);

    // 7. Draw brand footer
    ctx.fillStyle = "#94A3B8";
    ctx.font = "semibold 11px sans-serif";
    ctx.fillText("panchang.dev • live astronomical calculations", 70, 325);

    // Trigger image download
    try {
      const imgUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-card.png`;
      a.href = imgUrl;
      a.click();
    } catch (e) {
      console.error("Failed to generate image export", e);
    }
    setExporting(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 dark:bg-slate-950/65 backdrop-blur-xs animate-fade-in no-print">
      <Card className="w-full max-w-sm rounded-3xl border-border/90 bg-card shadow-paper relative overflow-hidden animate-slide-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-muted-foreground/60 hover:text-foreground rounded-full hover:bg-muted transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>

        <CardContent className="p-6 space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-base font-black text-foreground">{isHindi ? "साझा करें" : "Share Details"}</h3>
            <p className="text-xs text-muted-foreground font-semibold truncate px-6">{title}</p>
          </div>

          {/* QR Code Container */}
          {showQR ? (
            <div className="flex flex-col items-center justify-center p-4 bg-muted/40 rounded-2xl border border-border/60 animate-fade-in space-y-3">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(deepLink)}`}
                alt="QR Code link"
                width={150}
                height={150}
                className="rounded-lg shadow-xs border border-border"
              />
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest text-center select-text">
                {isHindi ? "स्कैन करके मोबाइल पर खोलें" : "Scan to open on mobile"}
              </span>
            </div>
          ) : (
            <div className="p-4 border border-border/80 bg-muted/40 rounded-2xl text-xs text-muted-foreground font-semibold max-h-24 overflow-y-auto leading-relaxed select-text shadow-2xs">
              {detailsText}
            </div>
          )}

          {/* Actions grid */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center justify-center gap-2 p-3 bg-card border border-border/80 rounded-xl text-xs font-black text-foreground hover:bg-muted active:scale-95 transition-all cursor-pointer shadow-2xs"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-500" />
                  <span className="text-emerald-500">{isHindi ? "कॉपी हो गया" : "Copied"}</span>
                </>
              ) : (
                <>
                  <Copy size={14} className="text-primary" />
                  <span>{isHindi ? "कॉपी लिंक" : "Copy Info"}</span>
                </>
              )}
            </button>

            <button
              onClick={handleNativeShare}
              className="flex items-center justify-center gap-2 p-3 bg-card border border-border/80 rounded-xl text-xs font-black text-foreground hover:bg-muted active:scale-95 transition-all cursor-pointer shadow-2xs"
            >
              <Share2 size={14} className="text-primary" />
              <span>{isHindi ? "भेजें" : "Native Share"}</span>
            </button>

            <button
              onClick={() => setShowQR(!showQR)}
              className={`flex items-center justify-center gap-2 p-3 border rounded-xl text-xs font-black active:scale-95 transition-all cursor-pointer shadow-2xs ${
                showQR
                  ? "bg-primary/10 text-primary border-primary/30"
                  : "bg-card border-border/80 text-foreground hover:bg-muted"
              }`}
            >
              <QrCode size={14} className="text-primary" />
              <span>{isHindi ? "क्यूआर कोड" : "QR Code"}</span>
            </button>

            <button
              onClick={handleExportCard}
              disabled={exporting}
              className="flex items-center justify-center gap-2 p-3 bg-card border border-border/80 rounded-xl text-xs font-black text-foreground hover:bg-muted active:scale-95 transition-all cursor-pointer disabled:opacity-50 shadow-2xs"
            >
              <Download size={14} className="text-primary" />
              <span>{exporting ? (isHindi ? "निर्यात..." : "Exporting...") : (isHindi ? "इमेज डाउनलोड" : "Export Image")}</span>
            </button>
          </div>

          {/* Deep link info */}
          <div className="text-center pt-2 border-t border-border/60">
            <span className="text-[10px] font-semibold text-muted-foreground/60 block select-text truncate">
              {deepLink}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
