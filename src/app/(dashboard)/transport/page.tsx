"use client";

import React from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { Bus, Train, Route, Users } from "lucide-react";

export default function TransportOperations() {
  const routes = [
    { line: "Metro Route A (Red)", activeTrains: 8, load: "84% Occupied", status: "Nominal" },
    { line: "Metro Route B (Blue)", activeTrains: 6, load: "92% Occupied", status: "Delays" },
    { line: "Stadium Shuttle East", activeTrains: 14, load: "45% Occupied", status: "Nominal" },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Transportation Telemetry
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          SHUTTLE FLEET LOGISTICS // METRO LINE CAPACITIES
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard title="Shuttles active" value="28 Fleets" progress={80} progressColor="cyan" icon={Bus} />
        <MetricCard title="Est Travel Delays" value="2m 45s" progress={15} progressColor="emerald" icon={Route} />
        <MetricCard title="Avg Transit Load" value="12.4k fans" progress={65} progressColor="cyan" icon={Users} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard title="Hourly transit flow volumes" subtitle="Aggregate metro & shuttle loads" type="line" />
        </div>

        <GlassPanel className="space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2 text-slate-200 font-bold uppercase font-mono text-[10px]">
            <Train className="h-4.5 w-4.5 text-aegis-cyan" />
            <span>Transit Channel Delays</span>
          </div>

          <div className="space-y-3 font-mono text-xs text-slate-400">
            {routes.map((route, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-2">
                <div>
                  <span className="text-slate-200 block font-bold">{route.line}</span>
                  <span className="text-[10px] text-slate-500">{route.activeTrains} active runs</span>
                </div>
                <div className="text-right">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase block ${
                      route.status === "Nominal" ? "text-aegis-emerald bg-aegis-emerald/10" : "text-aegis-amber bg-aegis-amber/10"
                    }`}
                  >
                    {route.status}
                  </span>
                  <span className="text-[9px] text-slate-500 block">{route.load}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
