"use client";

import React, { useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function EcosystemIntegrations() {
  const router = useRouter();
  const pathname = usePathname();
  const { selectedDate, setSelectedDate, toggleLanguage } = useApp();

  // Ref tracking swipe coordinates
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    // 1. Keyboard Shortcuts Listener
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid firing when typing inside inputs or fields
      const activeTag = document.activeElement?.tagName;
      if (activeTag === "INPUT" || activeTag === "TEXTAREA" || document.activeElement?.getAttribute("contenteditable") === "true") {
        return;
      }

      // Check if Command/Control keys are pressed to avoid overriding default browser actions
      if (e.metaKey || e.ctrlKey) return;

      switch (e.key.toLowerCase()) {
        case "c":
          e.preventDefault();
          router.push("/calendar");
          break;
        case "f":
          e.preventDefault();
          router.push("/festivals");
          break;
        case "a":
          e.preventDefault();
          router.push("/ai");
          break;
        case "s":
          e.preventDefault();
          router.push("/settings");
          break;
        case "h":
          e.preventDefault();
          router.push("/");
          break;
        case "l":
          e.preventDefault();
          toggleLanguage();
          break;
        case "arrowleft":
          // Subtract 1 day
          e.preventDefault();
          const prev = new Date(selectedDate);
          prev.setDate(prev.getDate() - 1);
          setSelectedDate(prev);
          break;
        case "arrowright":
          // Add 1 day
          e.preventDefault();
          const next = new Date(selectedDate);
          next.setDate(next.getDate() + 1);
          setSelectedDate(next);
          break;
        default:
          break;
      }
    };

    // 2. Mobile Swiping Gestures Listener
    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchStartRef.current) return;

      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - touchStartRef.current.x;
      const deltaY = touch.clientY - touchStartRef.current.y;

      touchStartRef.current = null;

      // Ignore swipes that are mostly vertical or small drifts
      if (Math.abs(deltaY) > 80 || Math.abs(deltaX) < 120) return;

      // Prevent swipes inside scrolls or calendar date grids to avoid confusing swipe maps
      const target = e.target as HTMLElement;
      if (
        target.closest(".rdp") || // Daypicker grid class
        target.closest(".no-swipe") ||
        target.closest("input") ||
        target.closest("textarea")
      ) {
        return;
      }

      const prev = new Date(selectedDate);
      if (deltaX > 0) {
        // Swipe Right -> Go to previous day
        prev.setDate(prev.getDate() - 1);
        setSelectedDate(prev);
      } else {
        // Swipe Left -> Go to next day
        prev.setDate(prev.getDate() + 1);
        setSelectedDate(prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [selectedDate, setSelectedDate, toggleLanguage, router]);

  return null;
}
