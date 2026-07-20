"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, Sparkles, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";

export default function Navbar() {
  const pathname = usePathname();
  const { language } = useApp();

  const navItems = [
    {
      href: "/",
      label: { en: "Home", hi: "मुख्य" },
      icon: Home,
    },
    {
      href: "/calendar",
      label: { en: "Calendar", hi: "कैलेंडर" },
      icon: Calendar,
    },
    {
      href: "/festivals",
      label: { en: "Festivals", hi: "त्योहार" },
      icon: Sparkles,
    },
    {
      href: "/settings",
      label: { en: "Settings", hi: "सेटिंग्स" },
      icon: Settings,
    },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav className="flex items-center gap-1 md:gap-4 px-3 py-2 bg-white/70 dark:bg-card/70 backdrop-blur-xl border border-border/80 shadow-lg rounded-full pointer-events-auto transition-all duration-300 max-w-md w-full justify-around">
        {navItems.map((item) => {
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
                "flex flex-col items-center justify-center py-2 px-3 rounded-full transition-all duration-300 group",
                isActive
                  ? "text-primary scale-105"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 group-hover:bg-accent/40 group-active:scale-95">
                {isActive && (
                  <span className="absolute inset-0 bg-primary/10 rounded-full animate-fade-in" />
                )}
                <Icon
                  size={20}
                  className={cn(
                    "transition-transform duration-300 group-hover:scale-110",
                    isActive ? "stroke-[2.5px]" : "stroke-[1.8px]"
                  )}
                />
              </div>
              <span className="text-[10px] md:text-xs font-medium mt-0.5 tracking-wide">
                {item.label[language]}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
