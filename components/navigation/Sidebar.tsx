"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION_ITEMS } from "./config";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";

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
      className="hidden md:flex flex-col w-[260px] h-screen sticky top-0 border-r border-border bg-background px-5 py-8 justify-between select-none shrink-0"
      role="navigation"
      aria-label="Main Navigation"
    >
      {/* Brand Header */}
      <div className="space-y-10">
        <Link href="/" className="flex items-center gap-3 px-2 group">
          <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-xl shadow-subtle transition-transform duration-300 group-hover:scale-105">
            🕉️
          </div>
          <div>
            <h1 className="text-[17px] font-extrabold text-foreground tracking-tight leading-none">
              Panchang
            </h1>
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-[0.12em] block mt-1">
              {language === "en" ? "Vedic Calendar" : "वैदिक कैलेंडर"}
            </span>
          </div>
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
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                  isActive
                    ? "text-primary bg-primary/8"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <span className="absolute left-0 top-2 bottom-2 w-[3px] bg-primary rounded-full" />
                )}
                <Icon
                  size={18}
                  className={cn(
                    "shrink-0 transition-colors duration-200",
                    isActive ? "stroke-[2.2px]" : "stroke-[1.6px]"
                  )}
                />
                <div className="flex flex-col text-left min-w-0">
                  <span className={cn(
                    "text-[13px] leading-tight",
                    isActive ? "font-bold" : "font-semibold"
                  )}>
                    {item.label[language]}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-medium leading-tight mt-0.5 truncate">
                    {item.description[language]}
                  </span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Area: Theme Selector */}
      <div className="space-y-3 pt-5 border-t border-border">
        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.12em] px-1 block">
          {language === "en" ? "Appearance" : "रंग-रूप"}
        </span>
        <div className="grid grid-cols-3 gap-1 p-1 bg-muted/50 rounded-xl">
          {themeOptions.map((opt) => {
            const Icon = opt.icon;
            const isSelected = theme === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setTheme(opt.id)}
                className={cn(
                  "flex flex-col items-center justify-center py-2 rounded-lg transition-all duration-200 text-[10px] gap-1.5 cursor-pointer font-semibold",
                  isSelected
                    ? "bg-white dark:bg-card text-primary shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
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
