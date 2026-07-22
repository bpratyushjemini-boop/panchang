import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface LogoProps {
  size?: number;
  className?: string;
  priority?: boolean;
  variant?: "icon" | "full";
  subTitle?: string;
}

export default function Logo({
  size = 40,
  className,
  priority = false,
  variant = "icon",
  subTitle,
}: LogoProps) {
  if (variant === "full") {
    return (
      <div className={cn("flex items-center gap-3 select-none shrink-0", className)}>
        <div
          className="relative flex items-center justify-center shrink-0"
          style={{ width: size, height: size }}
        >
          <Image
            src="/logo.png"
            alt="Panchang Official Logo"
            width={size}
            height={size}
            priority={priority}
            className="object-contain"
          />
        </div>
        <div>
          <h1 className="text-[17px] font-extrabold text-foreground tracking-tight leading-none">
            Panchang
          </h1>
          {subTitle && (
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-[0.12em] block mt-1">
              {subTitle}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn("relative flex items-center justify-center shrink-0 select-none", className)}
      style={{ width: size, height: size }}
    >
      <Image
        src="/logo.png"
        alt="Panchang Official Logo"
        width={size}
        height={size}
        priority={priority}
        className="object-contain"
      />
    </div>
  );
}
