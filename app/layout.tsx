import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AppProvider } from "@/context/AppContext";
import Sidebar from "@/components/navigation/Sidebar";
import BottomNavbar from "@/components/navigation/BottomNavbar";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import EcosystemIntegrations from "@/components/shared/EcosystemIntegrations";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Panchang - Modern Hindu & International Calendar",
  description: "A bilingual Hindu Panchang and Gregorian calendar application calculating Tithis, Nakshatras, Muhurtas, Rahu Kaal, and festivals.",
  metadataBase: new URL("https://panchang-amber.vercel.app"),
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: ["/icon.png"],
    apple: [
      { url: "/apple-icon.png", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Panchang - Modern Hindu & International Calendar",
    description: "A bilingual Hindu Panchang and Gregorian calendar application calculating Tithis, Nakshatras, Muhurtas, Rahu Kaal, and festivals.",
    images: [
      {
        url: "/logo.png",
        width: 1024,
        height: 1024,
        alt: "Panchang Official Logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Panchang - Modern Hindu & International Calendar",
    description: "A bilingual Hindu Panchang and Gregorian calendar application calculating Tithis, Nakshatras, Muhurtas, Rahu Kaal, and festivals.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Panchang",
    "operatingSystem": "All",
    "applicationCategory": "LifestyleApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": "A bilingual Hindu Panchang and Gregorian calendar application calculating Tithis, Nakshatras, Muhurtas, Rahu Kaal, and festivals."
  };

  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable
      )}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground flex flex-col md:flex-row transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AppProvider>
            {/* Automatic Route Interaction Analytics */}
            <AnalyticsTracker />
            {/* Global keyboard shortcuts and gesture swipes */}
            <EcosystemIntegrations />

            {/* Left Sidebar - Displayed on Tablet/Desktop, Hidden on Mobile */}
            <Sidebar />

            {/* Main Content Area - Full screen width with padding */}
            <div className="flex-1 flex flex-col min-h-screen relative w-full overflow-y-auto">
              {/* Margins: mobile gets max-w-lg (480px), tablet max-w-2xl (768px), desktop max-w-4xl (1024px) */}
              {/* Bottom padding is pb-28 on mobile to avoid layout overlap with bottom nav bar */}
              <main className="flex-1 flex flex-col w-full max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto px-4 md:px-8 py-6 pb-28 md:pb-6">
                {children}
              </main>
            </div>

            {/* Bottom Navigation Bar - Displayed on Mobile, Hidden on Tablet/Desktop */}
            <BottomNavbar />
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
