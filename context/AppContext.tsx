"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Location, Language } from "../types/panchang";

export const CITIES: Location[] = [
  { name: "New Delhi (IST)", latitude: 28.6139, longitude: 77.2090, timezone: "Asia/Kolkata" },
  { name: "Mumbai (IST)", latitude: 19.0760, longitude: 72.8777, timezone: "Asia/Kolkata" },
  { name: "Bengaluru (IST)", latitude: 12.9716, longitude: 77.5946, timezone: "Asia/Kolkata" },
  { name: "Kolkata (IST)", latitude: 22.5726, longitude: 88.3639, timezone: "Asia/Kolkata" },
  { name: "London (GMT/BST)", latitude: 51.5074, longitude: -0.1278, timezone: "Europe/London" },
  { name: "New York (EST/EDT)", latitude: 40.7128, longitude: -74.0060, timezone: "America/New_York" },
  { name: "San Francisco (PST/PDT)", latitude: 37.7749, longitude: -122.4194, timezone: "America/Los_Angeles" },
  { name: "Sydney (AEST/AEDT)", latitude: -33.8688, longitude: 151.2093, timezone: "Australia/Sydney" },
];

interface UserPreferences {
  theme: "light" | "dark" | "system";
  fontSize: "sm" | "base" | "lg";
  autoLocation: boolean;
}

interface CalendarPreferences {
  startOfWeek: 0 | 1 | 6; // Sunday, Monday, Saturday
  showInauspiciousTimings: boolean;
  useLunarMonths: boolean;
}

interface NotificationPreferences {
  enablePush: boolean;
  ekadashiAlert: boolean;
  festivalAlert: boolean;
  dailyReminder: boolean;
  dailyReminderTime: string;
}

interface AppContextProps {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  selectedLocation: Location;
  setSelectedLocation: (location: Location) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  // Personalization
  favorites: string[];
  toggleFavorite: (id: string) => void;
  bookmarks: string[];
  toggleBookmark: (dateStr: string) => void;
  recentlyViewed: string[];
  addRecentlyViewed: (id: string) => void;
  searchHistory: string[];
  addSearchQuery: (query: string) => void;
  clearSearchHistory: () => void;
  recentlyAskedAI: string[];
  addAIQuestion: (question: string) => void;
  clearAIQuestions: () => void;
  userPreferences: UserPreferences;
  setUserPreferences: (prefs: Partial<UserPreferences>) => void;
  calendarPreferences: CalendarPreferences;
  setCalendarPreferences: (prefs: Partial<CalendarPreferences>) => void;
  notificationPreferences: NotificationPreferences;
  setNotificationPreferences: (prefs: Partial<NotificationPreferences>) => void;
  // Custom dashboard widget visibility states
  dashboardWidgets: Record<string, boolean>;
  toggleDashboardWidget: (widgetId: string) => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date(2026, 6, 21)); // Start on July 21, 2026
  const [selectedLocation, setSelectedLocation] = useState<Location>(CITIES[0]);
  const [language, setLanguage] = useState<Language>("en");

  // Personalization State
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [recentlyAskedAI, setRecentlyAskedAI] = useState<string[]>([]);
  
  const [userPreferences, setUserPreferencesState] = useState<UserPreferences>({
    theme: "system",
    fontSize: "base",
    autoLocation: false
  });

  const [calendarPreferences, setCalendarPreferencesState] = useState<CalendarPreferences>({
    startOfWeek: 0,
    showInauspiciousTimings: true,
    useLunarMonths: true
  });

  const [notificationPreferences, setNotificationPreferencesState] = useState<NotificationPreferences>({
    enablePush: false,
    ekadashiAlert: true,
    festivalAlert: true,
    dailyReminder: false,
    dailyReminderTime: "07:00"
  });

  const [dashboardWidgets, setDashboardWidgets] = useState<Record<string, boolean>>({
    quote: true,
    panchang: true,
    festivals: true,
    upcoming: true,
    quickActions: true,
    recentlyViewed: true,
    bookmarks: true
  });

  // Keep date at midnight local time to avoid timezone transitions changing the date
  const setNormalizedDate = (date: Date) => {
    const norm = new Date(date);
    norm.setHours(12, 0, 0, 0); // Noon to prevent day slippage in timezone math
    setSelectedDate(norm);
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
  };

  // Hydrate states from localStorage on client mount
  useEffect(() => {
    const savedLang = localStorage.getItem("panchang-lang") as Language;
    if (savedLang === "en" || savedLang === "hi") {
      setLanguage(savedLang);
    }
    const savedLocName = localStorage.getItem("panchang-loc-name");
    if (savedLocName) {
      const found = CITIES.find((c) => c.name === savedLocName);
      if (found) {
        setSelectedLocation(found);
      }
    }

    try {
      const savedFavorites = localStorage.getItem("panchang-favorites");
      if (savedFavorites) setFavorites(JSON.parse(savedFavorites));

      const savedBookmarks = localStorage.getItem("panchang-bookmarks");
      if (savedBookmarks) setBookmarks(JSON.parse(savedBookmarks));

      const savedRecent = localStorage.getItem("panchang-recently-viewed");
      if (savedRecent) setRecentlyViewed(JSON.parse(savedRecent));

      const savedSearch = localStorage.getItem("panchang-search-history");
      if (savedSearch) setSearchHistory(JSON.parse(savedSearch));

      const savedAIQuestions = localStorage.getItem("panchang-ai-questions");
      if (savedAIQuestions) setRecentlyAskedAI(JSON.parse(savedAIQuestions));

      const savedUserPref = localStorage.getItem("panchang-user-pref");
      if (savedUserPref) setUserPreferencesState(JSON.parse(savedUserPref));

      const savedCalPref = localStorage.getItem("panchang-cal-pref");
      if (savedCalPref) setCalendarPreferencesState(JSON.parse(savedCalPref));

      const savedNotifPref = localStorage.getItem("panchang-notif-pref");
      if (savedNotifPref) setNotificationPreferencesState(JSON.parse(savedNotifPref));

      const savedWidgets = localStorage.getItem("panchang-widgets-pref");
      if (savedWidgets) setDashboardWidgets(JSON.parse(savedWidgets));
    } catch (e) {
      console.error("Failed to parse local preferences", e);
    }

    // Register PWA Service Worker
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js").then(
          (reg) => console.log("Service Worker registered on scope:", reg.scope),
          (err) => console.error("Service Worker registration failed:", err)
        );
      });
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("panchang-lang", lang);
  };

  const handleSetLocation = (loc: Location) => {
    setSelectedLocation(loc);
    localStorage.setItem("panchang-loc-name", loc.name);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem("panchang-favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const toggleBookmark = (dateStr: string) => {
    setBookmarks((prev) => {
      const updated = prev.includes(dateStr) ? prev.filter((d) => d !== dateStr) : [...prev, dateStr];
      localStorage.setItem("panchang-bookmarks", JSON.stringify(updated));
      return updated;
    });
  };

  const addRecentlyViewed = (id: string) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((item) => item !== id);
      const updated = [id, ...filtered].slice(0, 10); // Keep last 10
      localStorage.setItem("panchang-recently-viewed", JSON.stringify(updated));
      return updated;
    });
  };

  const addSearchQuery = (query: string) => {
    if (!query.trim()) return;
    setSearchHistory((prev) => {
      const filtered = prev.filter((q) => q.toLowerCase() !== query.toLowerCase());
      const updated = [query, ...filtered].slice(0, 8); // Keep last 8
      localStorage.setItem("panchang-search-history", JSON.stringify(updated));
      return updated;
    });
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem("panchang-search-history");
  };

  const addAIQuestion = (question: string) => {
    if (!question.trim()) return;
    setRecentlyAskedAI((prev) => {
      const filtered = prev.filter((q) => q.toLowerCase() !== question.toLowerCase());
      const updated = [question, ...filtered].slice(0, 5); // Keep last 5
      localStorage.setItem("panchang-ai-questions", JSON.stringify(updated));
      return updated;
    });
  };

  const clearAIQuestions = () => {
    setRecentlyAskedAI([]);
    localStorage.removeItem("panchang-ai-questions");
  };

  const setUserPreferences = (prefs: Partial<UserPreferences>) => {
    setUserPreferencesState((prev) => {
      const updated = { ...prev, ...prefs };
      localStorage.setItem("panchang-user-pref", JSON.stringify(updated));
      return updated;
    });
  };

  const setCalendarPreferences = (prefs: Partial<CalendarPreferences>) => {
    setCalendarPreferencesState((prev) => {
      const updated = { ...prev, ...prefs };
      localStorage.setItem("panchang-cal-pref", JSON.stringify(updated));
      return updated;
    });
  };

  const setNotificationPreferences = (prefs: Partial<NotificationPreferences>) => {
    setNotificationPreferencesState((prev) => {
      const updated = { ...prev, ...prefs };
      localStorage.setItem("panchang-notif-pref", JSON.stringify(updated));
      return updated;
    });
  };

  const toggleDashboardWidget = (widgetId: string) => {
    setDashboardWidgets((prev) => {
      const updated = { ...prev, [widgetId]: !prev[widgetId] };
      localStorage.setItem("panchang-widgets-pref", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AppContext.Provider
      value={{
        selectedDate,
        setSelectedDate: setNormalizedDate,
        selectedLocation,
        setSelectedLocation: handleSetLocation,
        language,
        setLanguage: handleSetLanguage,
        toggleLanguage,
        favorites,
        toggleFavorite,
        bookmarks,
        toggleBookmark,
        recentlyViewed,
        addRecentlyViewed,
        searchHistory,
        addSearchQuery,
        clearSearchHistory,
        recentlyAskedAI,
        addAIQuestion,
        clearAIQuestions,
        userPreferences,
        setUserPreferences,
        calendarPreferences,
        setCalendarPreferences,
        notificationPreferences,
        setNotificationPreferences,
        dashboardWidgets,
        toggleDashboardWidget
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
