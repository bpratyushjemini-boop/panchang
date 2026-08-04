"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bell, Flame, Sparkles, Clock, CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export default function NotificationPreferencesCard() {
  const { notificationPreferences, setNotificationPreferences, language } = useApp();
  const isHindi = language === "hi";

  const handlePushToggle = () => {
    const nextVal = !notificationPreferences.enablePush;
    setNotificationPreferences({ enablePush: nextVal });

    if (nextVal && typeof window !== "undefined" && "Notification" in window) {
      Notification.requestPermission().then((permission) => {
        if (permission !== "granted") {
          setNotificationPreferences({ enablePush: false });
        }
      });
    }
  };

  const reminderTimes = ["06:00", "07:00", "08:00", "09:00"];

  return (
    <Card className="rounded-3xl border-border/90 shadow-paper bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-black text-foreground flex items-center gap-2">
          <Bell size={18} className="text-primary" />
          <span>{isHindi ? "सूचनाएं व अलर्ट (संरचना)" : "Notification Preferences"}</span>
        </CardTitle>
        <CardDescription className="text-xs">
          {isHindi ? "एकादशी व्रत, प्रमुख त्योहारों और दैनिक पंचांग रिमाइंडर की सूचनाएं प्रबंधित करें" : "Configure local alerts for Ekadashi fasts, major festivals, and daily reminders"}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 pt-0 space-y-5 select-none">
        {/* Enable Push Notifications */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-black text-foreground flex items-center gap-1.5">
              <Bell size={14} className="text-primary" />
              {isHindi ? "पुश नोटिफिकेशन सक्षम करें" : "Enable Push Notifications"}
            </span>
            <p className="text-[11px] text-muted-foreground font-semibold">
              {isHindi ? "ब्राउज़र/डिवाइस पर महत्वपूर्ण तिथियों की सूचनाएं प्राप्त करें" : "Receive background alerts for important religious dates"}
            </p>
          </div>

          <button
            onClick={handlePushToggle}
            className={cn(
              "w-11 h-6 rounded-full transition-colors relative duration-300 p-0.5 cursor-pointer shrink-0 shadow-2xs",
              notificationPreferences.enablePush ? "bg-primary" : "bg-muted-foreground/40"
            )}
          >
            <div
              className={cn(
                "w-5 h-5 bg-card rounded-full transition-transform duration-300 shadow-md",
                notificationPreferences.enablePush ? "translate-x-5" : "translate-x-0"
              )}
            />
          </button>
        </div>

        {/* Ekadashi Alert Toggle */}
        <div className="flex items-center justify-between pt-3 border-t border-border/80">
          <div className="space-y-0.5">
            <span className="text-xs font-black text-foreground flex items-center gap-1.5">
              <Flame size={14} className="text-amber-500" />
              {isHindi ? "एकादशी व्रत अलर्ट" : "Ekadashi Vrat Reminders"}
            </span>
            <p className="text-[11px] text-muted-foreground font-semibold">
              {isHindi ? "एकादशी से एक दिन पहले शाम को रिमाइंडर प्राप्त करें" : "Get notified 24 hours before every Ekadashi fast"}
            </p>
          </div>

          <button
            onClick={() => setNotificationPreferences({ ekadashiAlert: !notificationPreferences.ekadashiAlert })}
            className={cn(
              "w-11 h-6 rounded-full transition-colors relative duration-300 p-0.5 cursor-pointer shrink-0 shadow-2xs",
              notificationPreferences.ekadashiAlert ? "bg-primary" : "bg-muted-foreground/40"
            )}
          >
            <div
              className={cn(
                "w-5 h-5 bg-card rounded-full transition-transform duration-300 shadow-md",
                notificationPreferences.ekadashiAlert ? "translate-x-5" : "translate-x-0"
              )}
            />
          </button>
        </div>

        {/* Festival Alert Toggle */}
        <div className="flex items-center justify-between pt-3 border-t border-border/80">
          <div className="space-y-0.5">
            <span className="text-xs font-black text-foreground flex items-center gap-1.5">
              <Sparkles size={14} className="text-amber-500" />
              {isHindi ? "प्रमुख त्योहार अलर्ट" : "Major Festival Alerts"}
            </span>
            <p className="text-[11px] text-muted-foreground font-semibold">
              {isHindi ? "दीवाली, होली, महाशिवरात्रि जैसे प्रमुख पर्वों की सूचनाएं" : "Receive alerts for major yearly festivals and auspicious muhurtas"}
            </p>
          </div>

          <button
            onClick={() => setNotificationPreferences({ festivalAlert: !notificationPreferences.festivalAlert })}
            className={cn(
              "w-11 h-6 rounded-full transition-colors relative duration-300 p-0.5 cursor-pointer shrink-0 shadow-2xs",
              notificationPreferences.festivalAlert ? "bg-primary" : "bg-muted-foreground/40"
            )}
          >
            <div
              className={cn(
                "w-5 h-5 bg-card rounded-full transition-transform duration-300 shadow-md",
                notificationPreferences.festivalAlert ? "translate-x-5" : "translate-x-0"
              )}
            />
          </button>
        </div>

        {/* Daily Reminder Time */}
        <div className="space-y-2 pt-3 border-t border-border/80">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-foreground flex items-center gap-1.5">
              <Clock size={14} className="text-primary" />
              {isHindi ? "दैनिक पंचांग रिमाइंडर" : "Daily Morning Panchang Alert"}
            </span>

            <button
              onClick={() => setNotificationPreferences({ dailyReminder: !notificationPreferences.dailyReminder })}
              className={cn(
                "w-11 h-6 rounded-full transition-colors relative duration-300 p-0.5 cursor-pointer shrink-0 shadow-2xs",
                notificationPreferences.dailyReminder ? "bg-primary" : "bg-muted-foreground/40"
              )}
            >
              <div
                className={cn(
                  "w-5 h-5 bg-card rounded-full transition-transform duration-300 shadow-md",
                  notificationPreferences.dailyReminder ? "translate-x-5" : "translate-x-0"
                )}
              />
            </button>
          </div>

          {notificationPreferences.dailyReminder && (
            <div className="flex gap-2 pt-2 animate-fade-in">
              {reminderTimes.map((timeStr) => {
                const isSelected = notificationPreferences.dailyReminderTime === timeStr;
                return (
                  <button
                    key={timeStr}
                    onClick={() => setNotificationPreferences({ dailyReminderTime: timeStr })}
                    className={cn(
                      "flex-1 py-1.5 text-xs font-black border rounded-xl transition-all active:scale-95 cursor-pointer",
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border/80 hover:bg-muted text-muted-foreground"
                    )}
                  >
                    {timeStr}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
