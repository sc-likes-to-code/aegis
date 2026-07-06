"use client";

import React, { useState } from "react";
import { GlassPanel } from "../shared/glass-panel";
import { cn } from "@/lib/utils";
import { AlertCircle, Eye } from "lucide-react";

interface HeatmapSector {
  id: string;
  name: string;
  load: number; // percentage
  status: "nominal" | "warning" | "critical";
}

interface HeatmapCardProps {
  title: string;
  sectors?: HeatmapSector[];
  className?: string;
}

export function HeatmapCard({
  title,
  sectors = [
    { id: "S-1", name: "North Stand A", load: 78, status: "nominal" },
    { id: "S-2", name: "North Stand B", load: 92, status: "warning" },
    { id: "S-3", name: "East Block 1", load: 55, status: "nominal" },
    { id: "S-4", name: "East Block 2", load: 68, status: "nominal" },
    { id: "S-5", name: "South Gate A", load: 97, status: "critical" },
    { id: "S-6", name: "South Gate B", load: 84, status: "warning" },
    { id: "S-7", name: "West Block 1", load: 42, status: "nominal" },
    { id: "S-8", name: "West Block 2", load: 63, status: "nominal" },
    { id: "S-9", name: "VIP Deck", load: 88, status: "warning" },
  ],
  className,
}: HeatmapCardProps) {
  const [activeSector, setActiveSector] = useState<HeatmapSector | null>(sectors[4]); // default to critical sector

  const statusColors = {
    nominal: "bg-aegis-emerald/30 border-aegis-emerald/60 hover:bg-aegis-emerald/50 text-aegis-emerald",
    warning: "bg-aegis-amber/30 border-aegis-amber/60 hover:bg-aegis-amber/50 text-aegis-amber",
    critical: "bg-aegis-red/30 border-aegis-red/60 hover:bg-aegis-red/50 text-aegis-red animate-pulse",
  };

  return (
    <GlassPanel hoverEffect className={cn("flex flex-col gap-4", className)}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 block">
            Telemetry Overlay
          </span>
          <h3 className="text-sm font-semibold text-slate-200">{title}</h3>
        </div>
        <Eye className="h-4 w-4 text-slate-400" />
      </div>

      <div className="grid grid-cols-3 gap-2 py-1">
        {sectors.map((sector) => (
          <button
            key={sector.id}
            onMouseEnter={() => setActiveSector(sector)}
            className={cn(
              "h-12 rounded-lg border text-center transition-all duration-200 flex flex-col justify-center items-center cursor-pointer",
              statusColors[sector.status],
              activeSector?.id === sector.id && "ring-2 ring-white/30 scale-102"
            )}
          >
            <span className="text-[10px] font-bold font-mono">{sector.id}</span>
            <span className="text-[9px] opacity-75 font-mono">{sector.load}%</span>
          </button>
        ))}
      </div>

      {activeSector && (
        <div className="rounded-lg bg-aegis-bg-deep/50 border border-white/5 p-2.5 space-y-1.5 transition-all duration-300">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-slate-100">{activeSector.name}</span>
            <span
              className={cn(
                "font-bold uppercase text-[9px] px-1.5 py-0.5 rounded",
                activeSector.status === "nominal"
                  ? "text-aegis-emerald bg-aegis-emerald/10"
                  : activeSector.status === "warning"
                  ? "text-aegis-amber bg-aegis-amber/10"
                  : "text-aegis-red bg-aegis-red/10"
              )}
            >
              {activeSector.status}
            </span>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>Zone Density Capacity</span>
            <span className="font-mono text-slate-200">{activeSector.load}% Occupied</span>
          </div>

          <div className="h-1 w-full rounded-full bg-white/5 overflow-hidden">
            <div
              className={cn(
                "h-full transition-all duration-300",
                activeSector.status === "nominal"
                  ? "bg-aegis-emerald"
                  : activeSector.status === "warning"
                  ? "bg-aegis-amber"
                  : "bg-aegis-red"
              )}
              style={{ width: `${activeSector.load}%` }}
            />
          </div>

          {activeSector.status === "critical" && (
            <div className="flex items-start gap-1.5 text-[9px] text-aegis-red font-mono pt-1">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>CROWD CAPACITY EXCEEDED: Deploy stewards to open emergency exits.</span>
            </div>
          )}
        </div>
      )}
    </GlassPanel>
  );
}
