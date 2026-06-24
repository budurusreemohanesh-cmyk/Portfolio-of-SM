"use client";

import React from "react";
import { cn } from "@/utils/cn";

interface PulseBeamsProps {
  children?: React.ReactNode;
  className?: string;
  background?: React.ReactNode;
  beams?: any[];
  width?: number;
  height?: number;
  baseColor?: string;
  accentColor?: string;
  gradientColors?: any;
}

export const PulseBeams = ({
  children,
  className,
  background,
}: PulseBeamsProps) => {
  return (
    <div
      className={cn(
        "w-full h-full relative flex items-center justify-center antialiased overflow-hidden",
        className
      )}
    >
      {background}
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
};

