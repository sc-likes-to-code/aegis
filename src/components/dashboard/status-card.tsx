"use client";

import React from "react";
import { GlassPanel } from "../shared/glass-panel";
import { cn } from "@/lib/utils";
import { CheckCircle2, AlertTriangle, AlertOctagon, RefreshCw } from "lucide-react";

interface StatusCardProps {
  systemName: string;
  status: "nominal" | "degraded" | "critical" | "syncing";
  uptime: string;
  latency?: string;
  details?: string;
  className?: string;
}

export function StatusCard({
  systemName,
  status,
  uptime,
  latency,
  details,
  className,
}: StatusCardProps) {
  const statusConfig = {
    nominal: {
      color: "text-aegis-emerald bg-aegis-emerald/10 border-aegis-emerald/20",
      icon: CheckCircle2,
      label: "Nominal",
      glow: "emerald" as const,
    },
    degraded: {
      color: "text-aegis-amber bg-aegis-amber/10 border-aegis-amber/20",
      icon: AlertTriangle,
      label: "Degraded",
      glow: "amber" as const,
    },
    critical: {
      color: "text-aegis-red bg-aegis-red/10 border-aegis-red/20",
      icon: AlertOctagon,
      label: "Critical",
      glow: "red" as const,
    },
    syncing: {
      color: "text-aegis-cyan bg-aegis-cyan/10 border-aegis-cyan/20",
      icon: RefreshCw,
      label: "Syncing",
      glow: "cyan" as const,
    },
  };

  const current = statusConfig[status];
  const Icon = current.icon;

  return (
    <GlassPanel hoverEffect glow={current.glow} className={cn("flex flex-col gap-2.5", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-100 truncate">{systemName}</span>
        <div
          className={cn(
            "flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase",
            current.color
          )}
        >
          <Icon className={cn("h-3 w-3", status === "syncing" && "animate-spin")} />
          <span>{current.label}</span>
        </div>
      </div>

      <div className="h-[1px] bg-white/5 w-full" />

      <div className="grid grid-cols-2 gap-2 font-mono text-[10px] text-slate-400">
        <div>
          <span className="text-slate-600 block uppercase text-[9px]">Uptime</span>
          <span className="text-slate-200">{uptime}</span>
        </div>
        {latency && (
          <div>
            <span className="text-slate-600 block uppercase text-[9px]">Latency</span>
            <span className="text-slate-200">{latency}</span>
          </div>
        )}
      </div>

      {details && (
        <p className="text-[11px] text-slate-400 leading-snug mt-1 italic border-l border-white/10 pl-2">
          {details}
        </p>
      )}
    </GlassPanel>
  );
}
