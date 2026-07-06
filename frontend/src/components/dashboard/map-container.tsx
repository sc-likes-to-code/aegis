"use client";

import React, { useState, useEffect } from "react";
import { GlassPanel } from "../shared/glass-panel";
import { cn } from "@/lib/utils";
import { Crosshair, Navigation, Maximize2, Compass, Layers, Shield, Radio, Activity } from "lucide-react";

interface MapTarget {
  id: string;
  name: string;
  type: "security" | "medical" | "crowd" | "vip";
  coords: string;
  status: "nominal" | "alert" | "active";
}

interface MapContainerProps {
  title: string;
  targets?: MapTarget[];
  className?: string;
}

export function MapContainer({
  title,
  targets = [
    { id: "SEC-1", name: "Patrol Alpha", type: "security", coords: "34°4.12'N, 118°26.90'W", status: "nominal" },
    { id: "MED-4", name: "Ambulance Unit 4", type: "medical", coords: "34°4.15'N, 118°26.85'W", status: "active" },
    { id: "CWD-X", name: "Density Alert Sector C", type: "crowd", coords: "34°4.08'N, 118°26.98'W", status: "alert" },
    { id: "VIP-1", name: "FIFA Delegate Convoy", type: "vip", coords: "34°4.19'N, 118°26.79'W", status: "nominal" },
  ],
  className,
}: MapContainerProps) {
  const [selectedTarget, setSelectedTarget] = useState<MapTarget | null>(targets[1]);
  const [radarRotation, setRadarRotation] = useState(0);

  // Animate the radar scanning sweep rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarRotation((prev) => (prev + 2) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <GlassPanel className={cn("flex flex-col gap-4 p-4 h-full min-h-[350px]", className)}>
      {/* Map Control Bar Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Navigation className="h-4.5 w-4.5 text-aegis-cyan animate-pulse rotate-45" />
          <div>
            <h3 className="text-sm font-semibold text-slate-200">{title}</h3>
            <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">
              Live Satellite Overlay: Sector 4 Alpha
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button className="rounded bg-white/5 border border-white/5 p-1.5 text-slate-400 hover:text-white transition-all cursor-pointer">
            <Layers className="h-3.5 w-3.5" />
          </button>
          <button className="rounded bg-white/5 border border-white/5 p-1.5 text-slate-400 hover:text-white transition-all cursor-pointer">
            <Compass className="h-3.5 w-3.5" />
          </button>
          <button className="rounded bg-white/5 border border-white/5 p-1.5 text-slate-400 hover:text-white transition-all cursor-pointer">
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Map View Area */}
      <div className="relative flex-1 rounded-lg bg-aegis-bg-deep border border-white/5 overflow-hidden flex items-center justify-center min-h-[220px]">
        {/* Fine Tactical Grid lines */}
        <div className="absolute inset-0 tactical-grid tactical-grid-fine opacity-60" />

        {/* Circular Radar Scope lines */}
        <div className="absolute rounded-full border border-aegis-cyan/10 h-64 w-64 flex items-center justify-center">
          <div className="absolute rounded-full border border-aegis-cyan/5 h-44 w-44" />
          <div className="absolute rounded-full border border-aegis-cyan/5 h-24 w-24" />
          <div className="absolute h-full w-[1px] bg-aegis-cyan/10" />
          <div className="absolute w-full h-[1px] bg-aegis-cyan/10" />
        </div>

        {/* Radar Scanner Sweep Effect */}
        <div
          className="absolute h-64 w-64 rounded-full pointer-events-none"
          style={{
            transform: `rotate(${radarRotation}deg)`,
            background: "conic-gradient(from 0deg, rgba(0, 242, 254, 0.12) 0deg, rgba(0, 242, 254, 0) 90deg)",
          }}
        />

        {/* Target Dots on Map */}
        <div className="absolute inset-0 p-8 flex items-center justify-center">
          <div className="relative w-full h-full">
            {/* Target 1: Security Patrol */}
            <button
              onClick={() => setSelectedTarget(targets[0])}
              className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center p-2 cursor-pointer group"
            >
              <span className="absolute h-5 w-5 rounded-full border border-aegis-cyan/40 bg-aegis-cyan/10 scale-0 group-hover:scale-100 transition-all duration-300" />
              <Crosshair className="h-4 w-4 text-aegis-cyan drop-shadow-[0_0_4px_#00f2fe]" />
              <span className="hidden group-hover:inline-block absolute left-6 text-[8px] font-mono text-slate-300 bg-aegis-bg-panel border border-white/10 px-1 rounded whitespace-nowrap">
                {targets[0].id}
              </span>
            </button>

            {/* Target 2: Ambulance */}
            <button
              onClick={() => setSelectedTarget(targets[1])}
              className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center p-2 cursor-pointer group"
            >
              <span className="absolute h-6 w-6 rounded-full border border-aegis-purple/40 bg-aegis-purple/10 animate-pulse" />
              <Crosshair className="h-4.5 w-4.5 text-aegis-purple drop-shadow-[0_0_4px_#8b5cf6]" />
              <span className="hidden group-hover:inline-block absolute left-6 text-[8px] font-mono text-slate-300 bg-aegis-bg-panel border border-white/10 px-1 rounded whitespace-nowrap">
                {targets[1].id}
              </span>
            </button>

            {/* Target 3: Crowd Density Zone */}
            <button
              onClick={() => setSelectedTarget(targets[2])}
              className="absolute top-2/3 left-1/4 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center p-2 cursor-pointer group"
            >
              <span className="absolute h-8 w-8 rounded-full border border-aegis-amber/30 bg-aegis-amber/15 animate-ping duration-3000" />
              <Crosshair className="h-4 w-4 text-aegis-amber drop-shadow-[0_0_4px_#f59e0b]" />
              <span className="hidden group-hover:inline-block absolute left-6 text-[8px] font-mono text-slate-300 bg-aegis-bg-panel border border-white/10 px-1 rounded whitespace-nowrap">
                {targets[2].id}
              </span>
            </button>

            {/* Target 4: VIP Convoy */}
            <button
              onClick={() => setSelectedTarget(targets[3])}
              className="absolute top-1/3 left-3/4 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center p-2 cursor-pointer group"
            >
              <span className="absolute h-5 w-5 rounded-full border border-aegis-emerald/40 bg-aegis-emerald/10 scale-0 group-hover:scale-100 transition-all duration-300" />
              <Crosshair className="h-4 w-4 text-aegis-emerald drop-shadow-[0_0_4px_#10b981]" />
              <span className="hidden group-hover:inline-block absolute left-6 text-[8px] font-mono text-slate-300 bg-aegis-bg-panel border border-white/10 px-1 rounded whitespace-nowrap">
                {targets[3].id}
              </span>
            </button>
          </div>
        </div>

        {/* Dynamic Telemetry Feed Overlay (Monospace HUD overlay) */}
        <div className="absolute bottom-2 left-2 rounded bg-black/75 border border-white/10 p-2 font-mono text-[8px] text-slate-400 space-y-0.5 pointer-events-none">
          <div>LAT: 34° 04&apos; 12.18&quot; N</div>
          <div>LNG: 118° 26&apos; 54.42&quot; W</div>
          <div>ALT: 218m ASL</div>
          <div>HDOP: 0.81 SF</div>
        </div>
      </div>

      {/* Selected Target HUD Metadata */}
      {selectedTarget && (
        <div className="rounded-lg bg-aegis-bg-panel border border-white/5 p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono transition-all duration-300">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  selectedTarget.status === "nominal"
                    ? "bg-aegis-emerald"
                    : selectedTarget.status === "alert"
                    ? "bg-aegis-amber"
                    : "bg-aegis-red animate-pulse"
                )}
              />
              <span className="font-bold text-slate-200">{selectedTarget.name}</span>
              <span className="text-[9px] text-slate-500 font-semibold border border-white/5 px-1 rounded">
                {selectedTarget.id}
              </span>
            </div>
            <div className="text-[10px] text-slate-400">Position GPS: {selectedTarget.coords}</div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-500 uppercase">Target Stream:</span>
            <button
              onClick={() => alert(`Connecting live drone camera feed to stream target: ${selectedTarget.id} (Simulation)`)}
              className="flex items-center gap-1 bg-white/5 hover:bg-white/10 text-slate-200 rounded px-2.5 py-1 transition-all cursor-pointer border border-white/5"
            >
              <Radio className="h-3.5 w-3.5 text-aegis-cyan animate-pulse" />
              <span>Link Video Stream</span>
            </button>
          </div>
        </div>
      )}
    </GlassPanel>
  );
}
