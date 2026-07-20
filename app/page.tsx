import React from "react";
import Header from "@/components/home/Header";
import PanchangCard from "@/components/home/PanchangCard";
import TodayFestivalCard from "@/components/home/TodayFestivalCard";
import UpcomingFestivalCard from "@/components/home/UpcomingFestivalCard";
import QuickActions from "@/components/home/QuickActions";

export default function Home() {
  return (
    <div className="space-y-6 md:space-y-8">
      {/* 1. App Header & Gregorian Date */}
      <Header />

      {/* 2. Today's Panchang Overview Card (Hero Segment) */}
      <PanchangCard />

      {/* 3. Secondary Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* Left Column (wider): Today's Event + Quick Actions */}
        <div className="lg:col-span-3 space-y-6">
          <TodayFestivalCard />
          <QuickActions />
        </div>

        {/* Right Column (narrower): Upcoming Countdown */}
        <div className="lg:col-span-2">
          <UpcomingFestivalCard />
        </div>
      </div>
    </div>
  );
}