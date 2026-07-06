"use client";

import React from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { BarChart3, TrendingUp, Sliders, Activity } from "lucide-react";

export default function ExecutiveAnalytics() {
  return (
    <div className="space-y-6">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Executive Analytics HUD
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          TOURNAMENT WIDE PERFORMANCE INDICES // SYSTEM LATENCY METRICS
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard title="System Performance Index" value="98.8%" progress={98} progressColor="emerald" icon={BarChart3} />
        <MetricCard title="Total Platform Hits" value="1.4M / hour" progress={80} progressColor="cyan" icon={Activity} />
        <MetricCard title="Response Rate Average" value="142ms Avg" progress={92} progressColor="emerald" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Platform Ingress load timelines" subtitle="Analytics comparison over match day" type="area" />
        <ChartCard title="POS transaction velocity averages" subtitle="Financial system throughput" type="bar" />
      </div>

      <GlassPanel className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/5 pb-2 text-slate-200 font-bold uppercase font-mono text-[10px]">
          <Sliders className="h-4.5 w-4.5 text-aegis-cyan" />
          <span>Long-Term System Telemetry Logs</span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono text-slate-400">
          <div className="bg-white/5 border border-white/5 rounded p-3">
            <span className="text-slate-500 block text-[8px] uppercase">Database Sync Efficiency</span>
            <span className="text-slate-200 font-bold block mt-1">99.98% SLA</span>
          </div>
          <div className="bg-white/5 border border-white/5 rounded p-3">
            <span className="text-slate-500 block text-[8px] uppercase">Telemetry Message Delay</span>
            <span className="text-slate-200 font-bold block mt-1">&lt; 14ms Latency</span>
          </div>
          <div className="bg-white/5 border border-white/5 rounded p-3">
            <span className="text-slate-500 block text-[8px] uppercase">Memory Cache Allocation</span>
            <span className="text-slate-200 font-bold block mt-1">12.4 GB / 32 GB</span>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
