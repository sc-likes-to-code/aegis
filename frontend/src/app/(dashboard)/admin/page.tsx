"use client";

import React from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { ShieldAlert, Database, Lock, UserCheck } from "lucide-react";

export default function AdminPage() {
  const users = [
    { name: "Gianni Infantino", role: "Executive Director", level: "L4-Admin", status: "Online" },
    { name: "Shourjya Roy", role: "Security Commander", level: "L3-Response", status: "Online" },
    { name: "Operator Alpha", role: "Gate Controller", level: "L1-Basic", status: "Offline" },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Administration Portal
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          USER CREDENTIAL AUDIT // ENVIRONMENT ROLES MANAGEMENT
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <GlassPanel className="flex items-center gap-3 p-4">
          <Lock className="h-6 w-6 text-aegis-cyan shrink-0" />
          <div className="font-mono text-xs text-slate-400">
            <span className="text-slate-600 block text-[8px] uppercase">Enforce Auth SSL</span>
            <span className="text-slate-200 font-bold">Enabled (AES-256)</span>
          </div>
        </GlassPanel>

        <GlassPanel className="flex items-center gap-3 p-4">
          <Database className="h-6 w-6 text-aegis-cyan shrink-0" />
          <div className="font-mono text-xs text-slate-400">
            <span className="text-slate-600 block text-[8px] uppercase">Database Sync state</span>
            <span className="text-slate-200 font-bold">Synchronized (Replicated)</span>
          </div>
        </GlassPanel>

        <GlassPanel className="flex items-center gap-3 p-4">
          <UserCheck className="h-6 w-6 text-aegis-cyan shrink-0" />
          <div className="font-mono text-xs text-slate-400">
            <span className="text-slate-600 block text-[8px] uppercase">Connected Sessions</span>
            <span className="text-slate-200 font-bold">2 active operators</span>
          </div>
        </GlassPanel>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GlassPanel className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono block">
              Active Environment User Directory
            </span>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono text-slate-400">
                <thead>
                  <tr className="border-b border-white/5 pb-2 text-[10px] text-slate-500 uppercase tracking-widest">
                    <th className="py-2">User Full Name</th>
                    <th>Clearance Role</th>
                    <th>Access Level</th>
                    <th className="text-right">Session Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map((us, idx) => (
                    <tr key={idx} className="hover:bg-white/2 hover:text-white transition-colors">
                      <td className="py-3 font-semibold text-slate-200">{us.name}</td>
                      <td>{us.role}</td>
                      <td>{us.level}</td>
                      <td className="text-right">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                            us.status === "Online"
                              ? "text-aegis-emerald bg-aegis-emerald/10"
                              : "text-slate-500 bg-white/5"
                          }`}
                        >
                          {us.status}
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
            System Security Log Audit
          </span>
          <div className="space-y-2 font-mono text-[9px] text-slate-500 leading-snug">
            <div>[18:54:02] ADMIN: Gianni Infantino logged in from IP 192.168.1.1</div>
            <div>[18:52:12] TELEMETRY: Connection to SoFi gate scanner re-established.</div>
            <div>[18:49:10] DISPATCH: Medic Squad 4 dispatched. Case MED-1.</div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
