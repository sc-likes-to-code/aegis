"use client";

import React from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MetricCard } from "@/components/dashboard/metric-card";
import { HeartPulse, Clock, ShieldAlert, Crosshair } from "lucide-react";

export default function MedicalOperations() {
  const cases = [
    { id: "MED-1", location: "Sector 3 Row 12", incident: "Heat Exhaustion", team: "Medic Squad 4", status: "Active" },
    { id: "MED-2", location: "Gate 4 Concourse", incident: "Minor Scrape", team: "Medic Squad 2", status: "Resolved" },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Medical Dispatch Center
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          RESPONDER LATENCY // MEDICAL BAY OCCUPANCY OVERVIEWS
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard title="Medical Bay Occupancy" value="12% Load" progress={12} progressColor="emerald" icon={HeartPulse} />
        <MetricCard title="Avg Incident SLA Response" value="4m 12s" progress={80} progressColor="cyan" icon={Clock} />
        <MetricCard title="Active Medic Squads" value="6 Squads online" progress={75} progressColor="cyan" icon={Crosshair} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GlassPanel className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono block">
              Active Medical Cases Log
            </span>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono text-slate-400">
                <thead>
                  <tr className="border-b border-white/5 pb-2 text-[10px] text-slate-500 uppercase tracking-widest">
                    <th className="py-2">Case ID</th>
                    <th>Incident Location</th>
                    <th>Report Type</th>
                    <th>Assigned Responder</th>
                    <th className="text-right">Case Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {cases.map((cs) => (
                    <tr key={cs.id} className="hover:bg-white/2 hover:text-white transition-colors">
                      <td className="py-3 font-semibold text-slate-200">{cs.id}</td>
                      <td>{cs.location}</td>
                      <td>{cs.incident}</td>
                      <td>{cs.team}</td>
                      <td className="text-right">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                            cs.status === "Active"
                              ? "text-aegis-amber bg-aegis-amber/10 animate-pulse"
                              : "text-aegis-emerald bg-aegis-emerald/10"
                          }`}
                        >
                          {cs.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassPanel>
        </div>

        <GlassPanel className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono block">
            Medic Squad Status
          </span>
          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span>Medic Squad 1</span>
              <span className="text-aegis-emerald font-bold uppercase">Online</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span>Medic Squad 2</span>
              <span className="text-aegis-emerald font-bold uppercase">Online</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span>Medic Squad 4</span>
              <span className="text-aegis-amber font-bold uppercase animate-pulse">Dispatched</span>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
