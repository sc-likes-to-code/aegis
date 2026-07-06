"use client";

import React, { useState } from "react";
import { MetricCard } from "@/components/dashboard/metric-card";
import { StatusCard } from "@/components/dashboard/status-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { MapContainer } from "@/components/dashboard/map-container";
import { IncidentCard, Incident } from "@/components/dashboard/incident-card";
import {
  Users,
  Activity,
  ShieldAlert,
  HeartPulse,
  Filter,
  RefreshCw,
  Search,
  BellRing
} from "lucide-react";

export default function OverviewDashboard() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [incidents, setIncidents] = useState<Incident[]>([
    {
      id: "INC-394",
      title: "Gate 12 Crowd Density Surge",
      location: "South Sector Entrance Zone",
      severity: "high",
      status: "active",
      timestamp: "18:54:02",
      assignedTeam: "Crowd Control Group C",
      description: "Queue accumulation exceeds threshold due to ticket scanning terminal latency. Fans backing up into public highway.",
    },
    {
      id: "INC-391",
      title: "Medical Assist Requested",
      location: "East Stand Sector 3, Row 12",
      severity: "medium",
      status: "dispatched",
      timestamp: "18:49:12",
      assignedTeam: "Medical Squad 4",
      description: "Heat exhaustion report. First-responders dispatched with vital telemetry monitors.",
    },
  ]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  const handleDispatch = (id: string) => {
    setIncidents((prev) =>
      prev.map((inc) => (inc.id === id ? { ...inc, status: "dispatched", assignedTeam: "Tactical Response Unit 2" } : inc))
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header Command Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
            AEGIS Command Center
          </h1>
          <p className="text-xs text-slate-500 font-mono">
            OPERATIONAL PULSE // TOURNAMENT WIDE OVERVIEW
          </p>
        </div>

        {/* Toolbar Controls */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
            <input
              placeholder="Filter telemetry..."
              className="bg-white/5 border border-white/5 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-aegis-cyan/40 focus:ring-1 focus:ring-aegis-cyan/30"
            />
          </div>
          <button className="flex items-center gap-1 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 rounded-lg px-3 py-2 text-xs transition-all cursor-pointer">
            <Filter className="h-3.5 w-3.5" />
            <span>Filter</span>
          </button>
          <button
            onClick={handleRefresh}
            className="flex items-center justify-center bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 rounded-lg p-2 transition-all cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing && "animate-spin text-aegis-cyan"}`} />
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Stadium Occupancy"
          value="82,450"
          change={4.8}
          changeType="increase"
          icon={Users}
          progress={92}
          progressColor="cyan"
        />
        <MetricCard
          title="Nominal Exit Rate"
          value="1,490/m"
          change={1.2}
          changeType="decrease"
          icon={Activity}
          progress={78}
          progressColor="emerald"
        />
        <MetricCard
          title="Active Alarms"
          value={incidents.filter((i) => i.status === "active").length}
          change={0}
          changeType="neutral"
          icon={ShieldAlert}
          progress={15}
          progressColor="amber"
          description="Pending dispatcher squad assignments."
        />
        <MetricCard
          title="Medical Dispatch"
          value="1 Active"
          change={100}
          changeType="increase"
          icon={HeartPulse}
          progress={33}
          progressColor="emerald"
          description="SLA response time is currently 4m 12s."
        />
      </div>

      {/* Main Grid: Telemetry map & charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 columns: Map and Analytics */}
        <div className="lg:col-span-2 space-y-6">
          <MapContainer title="Tactical Zone Map Overlay" />
          <ChartCard
            title="Stadium Ingress Load vs Baseline"
            subtitle="Hourly traffic analytics"
            type="area"
          />
        </div>

        {/* Right column: Incidents & Subsystem status */}
        <div className="space-y-6">
          {/* Active Incidents Container */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <BellRing className="h-4 w-4 text-aegis-red animate-pulse" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Critical Dispatch Queue
                </h3>
              </div>
              <span className="rounded-full bg-aegis-red/20 px-2 py-0.5 font-mono text-[9px] font-bold text-aegis-red">
                {incidents.length} EVENTS
              </span>
            </div>

            <div className="space-y-3">
              {incidents.map((inc) => (
                <IncidentCard
                  key={inc.id}
                  incident={inc}
                  onDispatch={handleDispatch}
                />
              ))}
            </div>
          </div>

          {/* Subsystems Health Grid */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Subsystem Integrity
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <StatusCard
                systemName="Access Gates Control"
                status="nominal"
                uptime="99.98%"
                latency="12ms"
              />
              <StatusCard
                systemName="CCTV Threat Scan"
                status="degraded"
                uptime="99.82%"
                latency="142ms"
                details="Node 4 Camera offline."
              />
              <StatusCard
                systemName="Autonomous Dispatch"
                status="nominal"
                uptime="100.00%"
                latency="4ms"
              />
              <StatusCard
                systemName="POS Vendor Terminals"
                status="nominal"
                uptime="99.99%"
                latency="18ms"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
