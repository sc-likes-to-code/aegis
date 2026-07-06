"use client";

import React, { useState } from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MetricCard } from "@/components/dashboard/metric-card";
import { IncidentCard, Incident } from "@/components/dashboard/incident-card";
import { Shield, ShieldAlert, Key, Eye, EyeOff, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SecurityOperations() {
  const [incidents, setIncidents] = useState<Incident[]>([
    {
      id: "SEC-L1",
      title: "Perimeter Motion Warning",
      location: "Sector B Fence Line",
      severity: "medium",
      status: "active",
      timestamp: "18:52:12",
      assignedTeam: "Patrol Delta",
      description: "Sensor detection flag: potential climb over attempt in unlighted buffer zone.",
    },
  ]);

  const squads = [
    { name: "Patrol Alpha", status: "Nominal", sector: "Sector A", responders: 4 },
    { name: "Patrol Bravo", status: "Nominal", sector: "Sector B", responders: 4 },
    { name: "Patrol Delta", status: "Active Dispatch", sector: "Sector B", responders: 6 },
    { name: "QRF Alpha (Tactical)", status: "Standby", sector: "HQ Command", responders: 12 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Security Command Board
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          PERIMETER INTEGRITY OVERWATCH // INCIDENT MATRIX & DISPATCH
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Perimeter Shield Integrity" value="99.94%" progress={100} progressColor="emerald" icon={Shield} />
        <MetricCard title="Tactical Squads online" value="26 Responders" progress={80} progressColor="cyan" icon={Shield} />
        <MetricCard title="Active Breaches logged" value="0" progress={0} progressColor="emerald" icon={ShieldAlert} />
        <MetricCard title="System Lockdown Level" value="Level 4 (Muted)" progress={25} progressColor="amber" icon={Key} />
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left columns: Squad tracking lists */}
        <div className="lg:col-span-2 space-y-6">
          <GlassPanel className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono block">
              Active Security Patrol Squads
            </span>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono text-slate-400">
                <thead>
                  <tr className="border-b border-white/5 pb-2 text-[10px] text-slate-500 uppercase tracking-widest">
                    <th className="py-2">Squad Reference</th>
                    <th>Tactical Sector</th>
                    <th>Squad Count</th>
                    <th>Current Status</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {squads.map((sq, idx) => (
                    <tr key={idx} className="hover:bg-white/2 hover:text-white transition-colors">
                      <td className="py-3 font-semibold text-slate-200">{sq.name}</td>
                      <td>{sq.sector}</td>
                      <td>{sq.responders} operators</td>
                      <td>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                            sq.status === "Nominal"
                              ? "text-aegis-emerald bg-aegis-emerald/10"
                              : sq.status === "Standby"
                              ? "text-slate-400 bg-white/5"
                              : "text-aegis-amber bg-aegis-amber/10 animate-pulse"
                          }`}
                        >
                          {sq.status}
                        </span>
                      </td>
                      <td className="text-right">
                        <button
                          onClick={() => alert(`Opening audio channel to squad: ${sq.name} (Simulation)`)}
                          className="text-aegis-cyan hover:underline cursor-pointer"
                        >
                          Link radio
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassPanel>

          <GlassPanel className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono block">
              Global Sector Gates Lock status
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="bg-white/5 border border-white/5 rounded-lg p-3 flex justify-between items-center">
                <span>SECTOR A LOCKS:</span>
                <span className="text-aegis-emerald font-bold uppercase">NOMINAL</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-lg p-3 flex justify-between items-center">
                <span>SECTOR B LOCKS:</span>
                <span className="text-aegis-emerald font-bold uppercase">NOMINAL</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-lg p-3 flex justify-between items-center">
                <span>SECTOR C LOCKS:</span>
                <span className="text-aegis-emerald font-bold uppercase">NOMINAL</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-lg p-3 flex justify-between items-center">
                <span>SECTOR D LOCKS:</span>
                <span className="text-aegis-amber font-bold uppercase">MUTED</span>
              </div>
            </div>
          </GlassPanel>
        </div>

        {/* Right column: Incidents panel */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
              Local Threat Dispatch Queue
            </span>
            <span className="rounded bg-aegis-red/20 px-2 py-0.5 text-[9px] font-mono text-aegis-red font-bold">
              {incidents.length} IN PROGRESS
            </span>
          </div>

          {incidents.map((inc) => (
            <IncidentCard
              key={inc.id}
              incident={inc}
              onDispatch={(id) => alert(`Deploying squad unit to resolve: ${id} (Simulation)`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
