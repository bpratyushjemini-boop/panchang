# Contributing to Panchang

Thank you for your interest in contributing to **Panchang**! We welcome contributions from developers, astronomers, translators, and designers.

---

## Code of Conduct

Please treat all community members with respect, kindness, and professionalism.

---

## How to Contribute

### 1. Reporting Bugs
- Search existing GitHub issues before creating a new report.
- Include your operating system, browser version, and clear steps to reproduce the bug.

### 2. Suggesting Features
- Open a Feature Request issue detailing the proposed functionality, motivation, and potential UI layout.

### 3. Submitting Pull Requests
1. **Fork the Repository**: Create your feature branch (`git checkout -b feature/amazing-feature`).
2. **Commit Changes**: Follow clear commit messages (`git commit -m 'Add new festival calculation rule'`).
3. **Verify Build**: Run `npm run build` locally to ensure zero TypeScript or Next.js Turbopack compiler errors.
4. **Open Pull Request**: Describe your changes and link any related issues.

---

## Development Setup

```bash
# Clone the repository
git clone https://github.com/pagalpan/Panchang.git
cd Panchang/panchang

# Install dependencies
npm install

# Start local development server
npm run dev
```

---

## Localization Guidelines

- Panchang is fully bilingual (`en` and `hi`).
- When adding new festivals or astronomical terms, update both `locales/en.json` and `locales/hi.json`.
- Ensure Sanskrit names retain proper Devanagari script diacritics.

---

## Project Structure

```text
panchang/
├── app/                  # Next.js App Router pages & API routes
├── components/           # UI components (home, settings, ai, navigation, shared)
├── context/              # AppContext for state and localStorage persistence
├── data/                 # JSON data files (festivals.json, quotes.json, knowledge-base.json)
├── hooks/                # Custom React hooks (useLanguage, useChat)
├── services/panchang/    # Extensible Panchang calculation engine services
├── utils/                # Astronomical formulas and helper algorithms
└── types/                # TypeScript interface definitions
```
