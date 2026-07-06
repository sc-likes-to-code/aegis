"use client";

import React from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { Users, Ticket, ParkingCircle, Smile } from "lucide-react";

export default function FanHub() {
  return (
    <div className="space-y-6">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Fan Hub Telemetry
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          TICKETING VALIDATION STATISTICS // PARKING ZONE CAPACITIES
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <MetricCard title="Total Tickets Checked" value="64,280" progress={91} progressColor="cyan" icon={Ticket} />
        <MetricCard title="Active Fans in Bowl" value="61,400" progress={87} progressColor="cyan" icon={Users} />
        <MetricCard title="Parking Deck Load" value="78%" progress={78} progressColor="amber" icon={ParkingCircle} />
        <MetricCard title="Sentiment Rating" value="94.2%" progress={94} progressColor="emerald" icon={Smile} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard title="Hourly ticket validation rates" subtitle="Ingress velocity graphs" type="area" />
        </div>

        <GlassPanel className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono block">
            Parking Lot Density
          </span>
          <div className="space-y-3 font-mono text-xs text-slate-400">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span>Lot A (VIP Deck)</span>
              <span className="text-aegis-red font-bold animate-pulse">98% FULL</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span>Lot B (Public)</span>
              <span className="text-aegis-amber font-bold">82% FULL</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span>Lot C (Overflow)</span>
              <span className="text-aegis-emerald font-bold">45% FULL</span>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
