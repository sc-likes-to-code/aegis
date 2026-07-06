"use client";

import React from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { Leaf, Flame, Droplet, Wind } from "lucide-react";

export default function SustainabilityOperations() {
  return (
    <div className="space-y-6">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Sustainability Intelligence
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          CARBON FOOTPRINT METRICS // POWER GRID LOAD COEFFICIENTS
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard title="Grid Power load" value="412 kW/h" progress={65} progressColor="cyan" icon={Flame} />
        <MetricCard title="Recycled Water usage" value="14,800 Gal" progress={80} progressColor="emerald" icon={Droplet} />
        <MetricCard title="Total Carbon Offsets" value="8.4 tons" progress={92} progressColor="emerald" icon={Leaf} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard title="Daily carbon footprints" subtitle="Landfill vs recycling logs" type="area" />
        </div>

        <GlassPanel className="space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2 text-slate-200 font-bold uppercase font-mono text-[10px]">
            <Wind className="h-4.5 w-4.5 text-aegis-cyan animate-[glow-pulse_3s_infinite]" />
            <span>Resource Offsets Goals</span>
          </div>

          <div className="space-y-3 font-mono text-xs text-slate-400">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Solar Array Generation</span>
                <span className="text-slate-200">12% offset</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-aegis-emerald w-[12%]" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Waste Compost Divert</span>
                <span className="text-slate-200">68% offset</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-aegis-emerald w-[68%]" />
              </div>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
