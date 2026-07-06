"use client";

import React from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MetricCard } from "@/components/dashboard/metric-card";
import { HeatmapCard } from "@/components/dashboard/heatmap-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { Users, Timer, Activity, Footprints } from "lucide-react";

export default function CrowdIntelligence() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Crowd Intelligence & Flow
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          REAL-TIME INGRESS OVERWATCH // SECTOR DENSITY HEATMAPS
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Fans In-Venue" value="82,450" progress={92} progressColor="cyan" icon={Users} />
        <MetricCard title="Ingress Rate Limit" value="480 / min" progress={65} progressColor="emerald" icon={Activity} />
        <MetricCard title="Avg Gate Wait Time" value="4m 12s" progress={22} progressColor="emerald" icon={Timer} />
        <MetricCard title="Flow Index rating" value="98.2%" progress={98} progressColor="emerald" icon={Footprints} />
      </div>

      {/* Grid splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* Heatmap */}
          <HeatmapCard title="Sector-by-Sector Density Matrix" />
        </div>

        <div className="space-y-6">
          {/* Local Ingress charts */}
          <ChartCard
            title="Gate Ingress Flow rates"
            subtitle="Hourly traffic breakdown"
            type="line"
          />

          <GlassPanel className="space-y-3 font-mono text-[10px] text-slate-400">
            <span className="text-slate-200 font-bold uppercase block border-b border-white/5 pb-2">
              Queue Telemetry Status
            </span>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>GATE 12 LINE RATE:</span>
                <span className="text-aegis-red font-bold animate-pulse">CRITICAL [92%]</span>
              </div>
              <div className="flex justify-between">
                <span>GATE 14 LINE RATE:</span>
                <span className="text-aegis-emerald font-bold">NOMINAL [45%]</span>
              </div>
              <div className="flex justify-between">
                <span>VIP GATE LINE RATE:</span>
                <span className="text-aegis-emerald font-bold">NOMINAL [18%]</span>
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}
