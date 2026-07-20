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

interface AppContextProps {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  selectedLocation: Location;
  setSelectedLocation: (location: Location) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date(2026, 6, 21)); // Start on July 21, 2026
  const [selectedLocation, setSelectedLocation] = useState<Location>(CITIES[0]);
  const [language, setLanguage] = useState<Language>("en");

  // Keep date at midnight local time to avoid timezone transitions changing the date
  const setNormalizedDate = (date: Date) => {
    const norm = new Date(date);
    norm.setHours(12, 0, 0, 0); // Noon to prevent day slippage in timezone math
    setSelectedDate(norm);
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
  };

  // Safe client hydration for state persistence (if any)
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
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("panchang-lang", lang);
  };

  const handleSetLocation = (loc: Location) => {
    setSelectedLocation(loc);
    localStorage.setItem("panchang-loc-name", loc.name);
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
