"use client";

import React from "react";
import Header from "@/components/home/Header";
import PanchangCard from "@/components/home/PanchangCard";
import TodayFestivalCard from "@/components/home/TodayFestivalCard";
import UpcomingFestivalCard from "@/components/home/UpcomingFestivalCard";
import QuickActions from "@/components/home/QuickActions";
import DailyQuoteCard from "@/components/home/DailyQuoteCard";
import ChoghadiyaList from "@/components/home/ChoghadiyaList";
import DashboardManager from "@/components/home/DashboardManager";
import FavoriteFestivalsWidget from "@/components/home/FavoriteFestivalsWidget";
import { useApp } from "@/context/AppContext";

export default function Home() {
  const { dashboardWidgets } = useApp();

  return (
    <div className="space-y-6 md:space-y-8 pb-10">
      {/* 1. App Header & Gregorian Date (with Bookmark) */}
      <Header />

      {/* 2. Personalization Customizer Center */}
      <DashboardManager />

      {/* 3. Daily Scripture Quote Widget */}
      {dashboardWidgets.quote !== false && <DailyQuoteCard />}

      {/* 4. Favorite Festivals & Vrats Shelf */}
      {dashboardWidgets.favorites !== false && <FavoriteFestivalsWidget />}

      {/* 5. Today's Panchang Overview Card (Hero Segment) */}
      {dashboardWidgets.panchang !== false && <PanchangCard />}

      {/* 6. Secondary Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* Left Column (wider): Today's Event + Choghadiya + Quick Actions */}
        <div className="lg:col-span-3 space-y-6">
          {dashboardWidgets.festivals !== false && <TodayFestivalCard />}
          
          {/* Dynamic Choghadiya Timings */}
          <ChoghadiyaList />

          {dashboardWidgets.quickActions !== false && <QuickActions />}
        </div>

        {/* Right Column (narrower): Upcoming Countdown */}
        <div className="lg:col-span-2">
          {dashboardWidgets.upcoming !== false && <UpcomingFestivalCard />}
        </div>
      </div>
    </div>
  );
}