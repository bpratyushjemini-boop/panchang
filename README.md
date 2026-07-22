# 🪔 Panchang — Modern Hindu Vedic & International Calendar

[![Next.js](https://img.shields.io/badge/Next.js-16_App_Router-black?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x_/_Vanilla-38B2AC?logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**Panchang** is a modern, responsive, privacy-first bilingual (English & Hindi) Hindu Vedic calendar application built with Next.js 16 (App Router), TypeScript, and Tailwind CSS.

---

## ✨ Features

- 🌕 **Complete Vedic Panchang Computations**: Real-time astronomical calculation of **Tithi**, **Paksha**, **Maas**, **Nakshatra** (with Pada quarters), **Yoga**, **Karana**, **Rashi**, and **Samvat**.
- ⏳ **Auspicious & Inauspicious Muhurtas**: Daily time windows for **Rahu Kaal**, **Yamaganda**, **Gulika Kalam**, **Abhijit Muhurat**, **Brahma Muhurta**, and **Amrit Kaal**.
- ☀️ **Solar & Lunar Dynamics**: Accurate local **Sunrise**, **Sunset**, **Moonrise**, **Moonset**, **Lunar Phase Illumination**, and **Moon Age**.
- ⏱️ **Day & Night Choghadiya**: Complete 8-slot solar-aligned Choghadiya timings (*Amrit, Shubh, Labh, Char, Rog, Kaal, Udveg*).
- ⭐ **Personalization Experience**:
  - **Favorite Festivals & Vrats**: Star-tag festivals/vrats and track them on the home dashboard shelf.
  - **Date Bookmarks & Recently Viewed**: One-tap date bookmarking and recently viewed history.
  - **Custom Home Dashboard**: Toggle widget visibility (*Quote, Panchang, Favorites, Today Festival, Upcoming, Quick Actions, Recently Viewed, Bookmarks*).
- 🔍 **Global Search Modal (`⌘K` / `Ctrl+K`)**: Instant search across festivals, vrats, and tithis with recent search history chips.
- 🤖 **Bilingual AI Assistant**: Context-aware AI prompt recommendations based on active Tithi, upcoming festivals, and user favorites.
- ⚙️ **Modular Settings & Data Safety**:
  - **Theme**: Light, Dark, System.
  - **Font Size Scaling**: Small, Default, Large.
  - **Auto-Location**: Geolocation API integration for local solar calculations.
  - **Calendar Preferences**: Start of week, Rahu Kaal visibility toggle, Amanta vs Purnimanta system.
  - **Local Data Management**: Export settings JSON, import backup, and local storage data reset.
- 📱 **Progressive Web App (PWA)**: Full offline capability with service worker caching.
- 📲 **Home Screen Widget Payload Service**: Architecture-only JSON provider (`services/panchang/widgetDataProvider.ts`) for native iOS WidgetKit, Android AppWidgets, and PWA shortcuts.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org) (App Router + Turbopack)
- **Language**: [TypeScript](https://www.typescriptlang.org)
- **Styling**: Vanilla Tailwind CSS & CSS Variables
- **Icons**: [Lucide React](https://lucide.dev)
- **Date Handling**: [date-fns](https://date-fns.org)
- **State & Local Storage**: Custom React Context API (`AppContext.tsx`)

---

## 🚀 Getting Started

### Prerequisites
- Node.js `18.x` or higher
- npm `9.x` or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/pagalpan/Panchang.git
cd Panchang/panchang

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Architecture & Directory Structure

```text
panchang/
├── app/                      # Next.js App Router routes & layouts
│   ├── page.tsx              # Home Screen & Personalized Dashboard
│   ├── calendar/             # Calendar Grid & Day Detail routes
│   ├── festivals/            # Festival Catalog & Detail routes
│   ├── ai/                   # AI Assistant Chat interface
│   ├── knowledge/            # Knowledge Base catalog
│   ├── about/                # About page
│   ├── privacy/              # Privacy Policy page
│   ├── terms/                # Terms of Service page
│   ├── settings/             # Settings page
│   ├── sitemap.ts            # Dynamic XML Sitemap generator
│   └── robots.ts             # Robots.txt generator
├── components/               # UI components
│   ├── home/                 # Home widgets (PanchangCard, FavoriteFestivalsWidget, QuickActions, etc.)
│   ├── settings/             # Settings cards (UserPreferences, CalendarPreferences, etc.)
│   ├── shared/               # Shared modals (GlobalSearchModal, ShareModal, SectionHeader)
│   ├── navigation/           # Navigation bars (Sidebar, BottomNavbar, Navbar)
│   └── ai/                   # AI Chat components
├── context/                  # AppContext for state and localStorage persistence
├── services/panchang/        # Extensible Panchang calculation engine services
│   ├── astronomyService.ts   # Planetary coordinates & solar/lunar events
│   ├── nakshatraService.ts   # 27 Nakshatras metadata & quarter calculation
│   ├── yogaService.ts        # 27 Nitya Yogas computation
│   ├── karanaService.ts      # 11 Karanas across 60 half-tithis
│   ├── muhuratService.ts     # Rahu Kaal, Yamaganda, Gulika, Abhijit calculator
│   ├── choghadiyaService.ts  # Day/Night Choghadiya slot calculator
│   ├── panchangCalculatorService.ts # Unified master service facade
│   └── widgetDataProvider.ts # OS Home Screen Widget payload provider
└── data/                     # JSON datasets (festivals.json, quotes.json, knowledge-base.json)
```

---

## 🧪 Verification & Build Commands

```bash
# Run production build compilation and type-checking
npm run build

# Start production server locally
npm run start

# Run linter
npm run lint
```

---

## 📜 License

This project is open-source and licensed under the [MIT License](LICENSE).

---

## 🤝 Contributing

Contributions are welcome! Please read the [Contributing Guidelines](CONTRIBUTING.md) and [Changelog](CHANGELOG.md) before submitting pull requests.
