import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

export default function Logo({ size = 40, className, priority = false }: LogoProps) {
  return (
    <div 
      className={cn("relative flex items-center justify-center shrink-0 select-none", className)}
      style={{ width: size, height: size }}
    >
      <Image
        src="/logo.png"
        alt="Panchang Logo"
        width={size}
        height={size}
        priority={priority}
        className="object-contain"
      />
    </div>
  );
}
