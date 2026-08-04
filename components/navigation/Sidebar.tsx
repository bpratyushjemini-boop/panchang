"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION_ITEMS } from "./config";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";
import Logo from "@/components/Logo";

export default function Sidebar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { language } = useApp();

  const themeOptions = [
    { id: "light", icon: Sun, label: { en: "Light", hi: "लाइट" } },
    { id: "dark", icon: Moon, label: { en: "Dark", hi: "डार्क" } },
    { id: "system", icon: Monitor, label: { en: "Auto", hi: "ऑटो" } },
  ];

  return (
    <aside
      className="hidden md:flex flex-col w-[264px] h-screen sticky top-0 border-r border-sidebar-border bg-sidebar px-5 py-7 justify-between select-none shrink-0"
      role="navigation"
      aria-label="Main Navigation"
    >
      {/* Brand Header */}
      <div className="space-y-8">
        <Link href="/" className="px-2.5 group block">
          <Logo
            size={40}
            variant="full"
            subTitle={language === "en" ? "Vedic Calendar" : "वैदिक कैलेंडर"}
            className="transition-all duration-500 group-hover:scale-[1.03]"
            priority
          />
        </Link>

        {/* Navigation List */}
        <nav className="flex flex-col gap-1" aria-label="Page Navigation">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-all duration-300 group relative cursor-pointer",
                  isActive
                    ? "text-primary bg-primary/8 font-bold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50 font-medium"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <span className="absolute left-0 top-2 bottom-2 w-[3px] bg-primary rounded-r-full" />
                )}
                <div className={cn(
                  "p-1.5 rounded-xl transition-all duration-300",
                  isActive
                    ? "bg-primary/12 text-primary"
                    : "text-muted-foreground group-hover:text-foreground group-hover:bg-muted/40"
                )}>
                  <Icon
                    size={17}
                    className={cn(
                      "transition-all duration-300",
                      isActive ? "stroke-[2.2px]" : "stroke-[1.6px]"
                    )}
                  />
                </div>
                <div className="flex flex-col text-left min-w-0">
                  <span className={cn(
                    "text-[13px] leading-tight tracking-[-0.01em]",
                    isActive ? "font-bold text-foreground" : "font-semibold"
                  )}>
                    {item.label[language]}
                  </span>
                  <span className="text-[10px] text-muted-foreground/80 font-medium leading-tight mt-0.5 truncate">
                    {item.description[language]}
                  </span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Area: Theme Selector */}
      <div className="space-y-3 pt-4 border-t border-sidebar-border/80">
        <span className="text-[9px] font-bold text-muted-foreground/70 uppercase tracking-[0.16em] px-1 block">
          {language === "en" ? "Appearance" : "रंग-रूप"}
        </span>
        <div className="grid grid-cols-3 gap-1 p-1 bg-muted/40 border border-border/50 rounded-2xl">
          {themeOptions.map((opt) => {
            const Icon = opt.icon;
            const isSelected = theme === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setTheme(opt.id)}
                className={cn(
                  "flex flex-col items-center justify-center py-2 rounded-xl transition-all duration-300 text-[10px] gap-1 cursor-pointer font-semibold",
                  isSelected
                    ? "bg-card text-primary shadow-sm border border-border/70 font-bold"
                    : "text-muted-foreground hover:text-foreground hover:bg-card/50"
                )}
                aria-label={`Set theme to ${opt.label.en}`}
                aria-pressed={isSelected}
              >
                <Icon size={14} strokeWidth={isSelected ? 2.2 : 1.6} />
                <span>{opt.label[language]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
