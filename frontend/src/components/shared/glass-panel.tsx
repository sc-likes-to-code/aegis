"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
  glow?: "none" | "cyan" | "emerald" | "amber" | "red" | "purple";
  className?: string;
  animate?: boolean;
}

export function GlassPanel({
  children,
  hoverEffect = false,
  glow = "none",
  className,
  animate = false,
  ...props
}: GlassPanelProps) {
  const glowClasses = {
    none: "border-white/5",
    cyan: "border-aegis-cyan/35 shadow-[0_0_15px_rgba(0,242,254,0.05)]",
    emerald: "border-aegis-emerald/35 shadow-[0_0_15px_rgba(16,185,129,0.05)]",
    amber: "border-aegis-amber/35 shadow-[0_0_15px_rgba(245,158,11,0.05)]",
    red: "border-aegis-red/35 shadow-[0_0_15px_rgba(239,68,68,0.05)]",
    purple: "border-aegis-purple/35 shadow-[0_0_15px_rgba(139,92,246,0.05)]",
  };

  const Component = animate ? motion.div : "div";
  const animationProps = animate
    ? {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
      }
    : {};

  return (
    // @ts-ignore
    <Component
      className={cn(
        "relative rounded-xl bg-aegis-bg-glass/80 backdrop-blur-md border border-white/5 p-5 shadow-2xl transition-all duration-300",
        glowClasses[glow],
        hoverEffect && "hover:border-white/10 hover:bg-aegis-bg-glass/95 hover:shadow-[0_8px_32px_rgba(0,0,0,0.5)] hover:-translate-y-0.5",
        className
      )}
      {...animationProps}
      {...props}
    >
      {/* Tactical subtle top border glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent rounded-t-xl" />
      {children}
    </Component>
  );
}
