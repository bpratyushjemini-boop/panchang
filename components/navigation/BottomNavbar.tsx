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
        className="flex items-center justify-around w-full max-w-md mx-3 mb-2.5 px-2 py-1.5 bg-card/85 backdrop-blur-2xl backdrop-saturate-150 border border-border/60 shadow-paper rounded-[26px] pointer-events-auto"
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
                "relative flex flex-col items-center justify-center min-w-[52px] py-1.5 px-2 rounded-2xl transition-all duration-300 ease-out group cursor-pointer",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground active:text-foreground"
              )}
              aria-current={isActive ? "page" : undefined}
              aria-label={item.label.en}
            >
              {/* Active background pill */}
              {isActive && (
                <span className="absolute inset-0 bg-primary/10 border border-primary/15 rounded-2xl animate-fade-in" />
              )}
              <Icon
                size={20}
                className={cn(
                  "relative z-10 transition-all duration-300",
                  isActive ? "stroke-[2.2px] text-primary" : "stroke-[1.6px]"
                )}
              />
              <span
                className={cn(
                  "relative z-10 text-[9.5px] mt-0.5 tracking-wide leading-none",
                  isActive ? "font-bold text-primary" : "font-semibold"
                )}
              >
                {item.label[language]}
              </span>
              {/* Active dot indicator */}
              {isActive && (
                <span className="relative z-10 w-1 h-1 rounded-full bg-primary mt-0.5 animate-fade-in" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
