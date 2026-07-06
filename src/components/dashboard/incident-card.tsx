"use client";

import React from "react";
import { GlassPanel } from "../shared/glass-panel";
import { cn } from "@/lib/utils";
import { ShieldAlert, Users, Calendar, AlertTriangle, Send } from "lucide-react";

export interface Incident {
  id: string;
  title: string;
  location: string;
  severity: "nominal" | "low" | "medium" | "high" | "critical";
  status: "active" | "dispatched" | "resolving" | "resolved";
  timestamp: string;
  assignedTeam: string;
  description?: string;
}

interface IncidentCardProps {
  incident: Incident;
  onDispatch?: (id: string) => void;
  className?: string;
}

export function IncidentCard({
  incident,
  onDispatch,
  className,
}: IncidentCardProps) {
  const severityColors = {
    nominal: "text-aegis-emerald border-aegis-emerald/20 bg-aegis-emerald/10",
    low: "text-slate-400 border-white/10 bg-white/5",
    medium: "text-aegis-amber border-aegis-amber/20 bg-aegis-amber/10",
    high: "text-aegis-red border-aegis-red/20 bg-aegis-red/10",
    critical: "text-white border-aegis-red/40 bg-aegis-red animate-pulse",
  };

  const statusLabels = {
    active: "ACTIVE",
    dispatched: "DISPATCHED",
    resolving: "RESOLVING",
    resolved: "RESOLVED",
  };

  return (
    <GlassPanel
      hoverEffect
      glow={incident.severity === "critical" ? "red" : incident.severity === "high" ? "red" : "none"}
      className={cn("flex flex-col gap-3", className)}
    >
      {/* Header Info */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-slate-500">
            <span className="font-bold text-slate-400">{incident.id}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {incident.timestamp}
            </span>
          </div>
          <h4 className="text-sm font-bold text-slate-100 leading-snug">{incident.title}</h4>
          <p className="text-xs text-slate-400 font-medium font-mono">{incident.location}</p>
        </div>

        {/* Severity Badge */}
        <div
          className={cn(
            "rounded border px-2 py-0.5 font-mono text-[9px] font-bold uppercase shrink-0",
            severityColors[incident.severity]
          )}
        >
          {incident.severity}
        </div>
      </div>

      {/* Description */}
      {incident.description && (
        <p className="text-xs text-slate-400 leading-relaxed bg-white/5 border border-white/5 rounded p-2 italic">
          {incident.description}
        </p>
      )}

      <div className="h-[1px] bg-white/5 w-full" />

      {/* Action Footer */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
          <Users className="h-3.5 w-3.5 text-slate-500" />
          <span>Responder: <strong className="text-slate-300">{incident.assignedTeam}</strong></span>
        </div>

        {incident.status === "active" ? (
          <button
            onClick={() => onDispatch?.(incident.id)}
            className="flex items-center gap-1 bg-aegis-cyan text-black hover:bg-aegis-cyan/90 font-semibold rounded px-3 py-1 text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer shadow-md active:scale-95"
          >
            <Send className="h-3 w-3" />
            <span>DISPATCH UNIT</span>
          </button>
        ) : (
          <div className="rounded bg-white/5 border border-white/5 px-2 py-1 font-mono text-[9px] font-bold text-slate-400 uppercase tracking-widest">
            {statusLabels[incident.status]}
          </div>
        )}
      </div>
    </GlassPanel>
  );
}
