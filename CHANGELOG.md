# Changelog

All notable changes to the **Panchang** application will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-07-22 (Production Release)

### Added
- **About, Privacy, and Terms Pages**: `/about`, `/privacy`, and `/terms` routes with complete legal disclosure, zero data collection policy, and calculation disclaimers.
- **SEO & Metadata Optimization**: Injected JSON-LD structured data (`SoftwareApplication` and `WebSite` schema), production sitemap (`sitemap.xml`), and robots configuration (`robots.txt`).
- **Open Source Documentation Suite**: Formal `LICENSE` (MIT), `CHANGELOG.md`, `CONTRIBUTING.md`, `CREDITS.md`, and upgraded `README.md`.

---

## [0.8.0] - 2026-07-22

### Added
- **Extensible Panchang Services Engine**:
  - `astronomyService.ts`: Precision solar/lunar longitude math and lunar phase illumination percentage.
  - `nakshatraService.ts`: Metadata lookup & quarter (pada 1-4) calculation for all 27 Nakshatras.
  - `yogaService.ts`: Metadata lookup & auspiciousness rating for all 27 Nitya Yogas.
  - `karanaService.ts`: Classification & calculation for 11 Karana types across 60 half-tithis.
  - `muhuratService.ts`: Calculation engine for Rahu Kaal, Yamaganda, Gulika Kalam, Abhijit Muhurat, and Brahma Muhurta.
  - `choghadiyaService.ts`: Solar-aligned Day & Night Choghadiya slot computation engine.
  - `panchangCalculatorService.ts`: Unified master facade API for multi-location calculations.

---

## [0.6.0] - 2026-07-22

### Added
- **Favorite Festivals & Vrats**: Star toggle tracking for festivals and vrats persisted in LocalStorage.
- **Favorite Festivals Shelf**: Dynamic home dashboard widget displaying saved favorites with countdowns.
- **Bookmarks & Recently Viewed**: Calendar day bookmarking and recently viewed history.
- **Global Search Experience**: Modal dialog (`⌘K` / `Ctrl+K`) with search history chips and category filtering.
- **Smart AI Suggestions**: Dynamic AI prompt recommendations based on active Tithi, upcoming festivals, and user favorites.
- **Modular Settings Cards**: Theme selector, font scaling, auto-location, start of week, Rahu Kaal visibility, and JSON data export/reset.
- **Home Widget Data Provider**: Architecture-only JSON payload service for iOS WidgetKit, Android AppWidgets, and PWA shortcuts.

---

## [0.5.0] - 2026-07-21

### Added
- Initial core bilingual Hindu Panchang and Gregorian calendar application.
- Daily Tithi, Paksha, Maas, Nakshatra, Yoga, Karana, Choghadiya, and Festival catalog.
