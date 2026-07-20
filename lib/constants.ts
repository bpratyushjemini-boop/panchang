/**
 * Panchang Design System Constants
 * Inspired by Apple's typography/glassmorphism, Google Material's elevation/clarity, and Notion's minimal spacing.
 */

export const DESIGN_SYSTEM = {
  // 1. Color Palette (Hex representations for JS usage, Canvas drawing, etc.)
  colors: {
    brand: {
      primary: "#F97316",    // Orange (represents Surya/Agni/Traditional energy)
      light: "#FFF7ED",      // Soft highlight orange (light mode bg)
      dark: "#7C2D12",       // Deep terracotta orange (dark mode badge border)
      accent: "#FFEDD5",     // Accent warning orange
    },
    neutral: {
      light: {
        background: "#FAFAFA",
        card: "#FFFFFF",
        border: "#F1F5F9",
        textPrimary: "#1E293B",
        textSecondary: "#64748B",
        textMuted: "#94A3B8",
      },
      dark: {
        background: "#0B0F19", // Premium slate dark
        card: "#111827",       // Lighter dark card
        border: "#1F2937",
        textPrimary: "#F1F5F9",
        textSecondary: "#94A3B8",
        textMuted: "#4B5563",
      },
    },
    semantic: {
      auspicious: "#10B981",   // Green (Abhijit, Brahma Muhurtas)
      inauspicious: "#EF4444", // Red (Rahu Kaal, Yamaganda)
      neutralVrat: "#8B5CF6",  // Purple (Ekadashi, Pradosh Vrats)
      holiday: "#3B82F6",      // Blue (National / Global Holidays)
    },
  },

  // 2. Spacing Scale (Notion-like high density & clean breathing space)
  spacing: {
    xxs: "0.25rem",  // 4px  - Extra tight (labels, indicators)
    xs: "0.5rem",    // 8px  - Tight (button padding, gap-2)
    sm: "0.75rem",   // 12px - Semi-compact (card inner gutters)
    md: "1rem",      // 16px - Standard (grid gaps, container gutters)
    lg: "1.5rem",    // 24px - Spacious (section margins, card gap)
    xl: "2rem",      // 32px - Extra spacious (dashboard headers)
    xxl: "3rem",     // 48px - Section breaks
  },

  // 3. Typography Scale (Apple-like proportion system)
  typography: {
    sizes: {
      caption: "text-[10px] tracking-wider uppercase font-bold", // Subtitles, mini tags
      subtext: "text-xs font-semibold leading-normal",            // Info grids, end times
      body: "text-sm font-medium leading-relaxed",               // Default descriptions, details
      bodyBold: "text-sm font-extrabold leading-relaxed",
      titleCompact: "text-base font-extrabold tracking-tight",   // Card header titles
      title: "text-lg md:text-xl font-black tracking-tight",     // Section titles
      hero: "text-2xl md:text-4xl font-black tracking-tight",    // Main page titles
    },
  },

  // 4. Border Radius (Notion cards & Google Calendar rounded styling)
  radius: {
    none: "0px",
    sm: "0.5rem",     // 8px   - Small elements (badge, inputs)
    md: "0.75rem",    // 12px  - Standard buttons
    lg: "1.25rem",    // 20px  - Inner grids
    xl: "1.5rem",     // 24px  - Standard cards (rounded-3xl mapped)
    full: "9999px",   // Floating headers, pill buttons
  },

  // 5. Shadow System (Google Material Elevation + Apple Glassmorphic Drop)
  shadows: {
    subtle: "shadow-[0_2px_8px_rgba(0,0,0,0.04)]", // Softest elevation for cards
    card: "shadow-[0_8px_24px_-4px_rgba(0,0,0,0.04),0_2px_8px_-2px_rgba(0,0,0,0.02)]", // Standard hoverable cards
    glass: "shadow-[0_8px_32px_0_rgba(0,0,0,0.08)]", // Glassmorphic navbars/dialogs
    premium: "shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]", // Floating dashboard widgets
  },

  // 6. Responsive Layout Breakpoints
  breakpoints: {
    mobile: "max-w-lg",      // Mobile width ceiling: 480px
    tablet: "max-w-2xl",     // Tablet view container: 768px
    desktop: "max-w-4xl",    // Desktop view container: 1024px
  },

  // 7. Motion & Transitions (Apple Smooth easing curves)
  transitions: {
    fast: "transition-all duration-150 ease-out",
    smooth: "transition-all duration-300 cubic-bezier(0.4, 0, 0.2, 1)",
    spring: "transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1)", // Apple smooth spring bounce
  },
};
