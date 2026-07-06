"use client";

import React from "react";
import { GlassPanel } from "../shared/glass-panel";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeType?: "increase" | "decrease" | "neutral";
  changeLabel?: string;
  icon?: React.ComponentType<{ className?: string }>;
  progress?: number;
  progressColor?: "cyan" | "emerald" | "amber" | "red";
  description?: string;
  className?: string;
}

export function MetricCard({
  title,
  value,
  change,
  changeType = "neutral",
  changeLabel,
  icon: Icon,
  progress,
  progressColor = "cyan",
  description,
  className,
}: MetricCardProps) {
  const progressColors = {
    cyan: "bg-aegis-cyan shadow-[0_0_10px_rgba(0,242,254,0.4)]",
    emerald: "bg-aegis-emerald shadow-[0_0_10px_rgba(16,185,129,0.4)]",
    amber: "bg-aegis-amber shadow-[0_0_10px_rgba(245,158,11,0.4)]",
    red: "bg-aegis-red shadow-[0_0_10px_rgba(239,68,68,0.4)]",
  };

  return (
    <GlassPanel hoverEffect className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
          {title}
        </span>
        {Icon && (
          <div className="rounded-lg bg-white/5 p-2 border border-white/5 text-slate-400">
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>

      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold tracking-tight text-white font-mono">
          {value}
        </span>
        {change !== undefined && (
          <div
            className={cn(
              "flex items-center text-xs font-semibold font-mono",
              changeType === "increase"
                ? "text-aegis-emerald"
                : changeType === "decrease"
                ? "text-aegis-red"
                : "text-slate-400"
            )}
          >
            {changeType === "increase" ? (
              <ArrowUpRight className="h-3 w-3 mr-0.5 shrink-0" />
            ) : changeType === "decrease" ? (
              <ArrowDownRight className="h-3 w-3 mr-0.5 shrink-0" />
            ) : null}
            <span>
              {changeType === "increase" ? "+" : ""}
              {change}%
            </span>
          </div>
        )}
      </div>

      {progress !== undefined && (
        <div className="space-y-1">
          <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className={cn("h-full transition-all duration-500", progressColors[progressColor])}
              style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[9px] text-slate-500 font-mono">
            <span>Utilization</span>
            <span>{progress}%</span>
          </div>
        </div>
      )}

      {description && (
        <p className="text-xs text-slate-400 leading-snug">
          {description}
        </p>
      )}

      {changeLabel && !description && (
        <p className="text-[10px] text-slate-500 font-mono">
          {changeLabel}
        </p>
      )}
    </GlassPanel>
  );
}
