"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION_ITEMS } from "./config";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";

export default function BottomNavbar() {
  const pathname = usePathname();
  const { language } = useApp();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none md:hidden pb-[env(safe-area-inset-bottom,8px)]">
      <nav
        className="flex items-center justify-around w-full max-w-md mx-4 mb-3 px-2 py-1.5 bg-white/80 dark:bg-card/80 backdrop-blur-2xl backdrop-saturate-150 border border-border/60 shadow-glass rounded-[28px] pointer-events-auto"
        role="navigation"
        aria-label="Mobile Navigation"
      >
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
                "relative flex flex-col items-center justify-center min-w-[56px] py-2 px-2 rounded-2xl transition-all duration-300 ease-out group",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground active:text-foreground"
              )}
              aria-current={isActive ? "page" : undefined}
              aria-label={item.label.en}
            >
              {/* Active background indicator */}
              {isActive && (
                <span className="absolute inset-1 bg-primary/8 rounded-xl animate-fade-in" />
              )}
              <Icon
                size={22}
                className={cn(
                  "relative z-10 transition-all duration-300",
                  isActive ? "stroke-[2.4px]" : "stroke-[1.6px]"
                )}
              />
              <span
                className={cn(
                  "relative z-10 text-[10px] mt-1 tracking-wide leading-none",
                  isActive ? "font-bold" : "font-medium"
                )}
              >
                {item.label[language]}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
