"use client";

import React from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { User, ShieldAlert, Award, Calendar } from "lucide-react";

export default function UserProfile() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto w-full">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Executive Profile
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          USER TELEMETRY // SECURITY CLEARANCE MATRIX
        </p>
      </div>

      <GlassPanel className="flex flex-col items-center text-center p-8 space-y-4 border-aegis-cyan/15 relative">
        <div className="h-20 w-20 rounded-full bg-gradient-to-r from-aegis-cyan to-aegis-blue flex items-center justify-center font-bold text-2xl text-black shadow-lg">
          JO
        </div>

        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-100">Gianni Infantino</h2>
          <span className="text-xs text-slate-500 font-mono">Tournament Executive Director</span>
        </div>

        <span className="px-2 py-0.5 rounded border border-aegis-cyan/30 bg-aegis-cyan/10 text-aegis-cyan font-mono text-[9px] font-bold uppercase tracking-widest">
          Clearance Level: L4-Admin
        </span>
      </GlassPanel>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <GlassPanel className="flex items-center gap-3 p-4">
          <ShieldAlert className="h-6 w-6 text-aegis-cyan shrink-0" />
          <div className="font-mono text-xs text-slate-400">
            <span className="text-slate-600 block text-[8px] uppercase">Access Privileges</span>
            <span className="text-slate-200 font-bold">Lockdown / Evac override</span>
          </div>
        </GlassPanel>

        <GlassPanel className="flex items-center gap-3 p-4">
          <Calendar className="h-6 w-6 text-aegis-cyan shrink-0" />
          <div className="font-mono text-xs text-slate-400">
            <span className="text-slate-600 block text-[8px] uppercase">Contract Scope</span>
            <span className="text-slate-200 font-bold">FIFA World Cup 2026</span>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
