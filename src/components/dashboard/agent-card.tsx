"use client";

import React from "react";
import { GlassPanel } from "../shared/glass-panel";
import { cn } from "@/lib/utils";
import { Brain, Settings, ToggleLeft, Activity, RefreshCw } from "lucide-react";

interface AgentCardProps {
  name: string;
  role: string;
  status: "idle" | "thinking" | "executing" | "offline";
  currentTask?: string;
  confidence: number;
  model: string;
  temperature: number;
  className?: string;
}

export function AgentCard({
  name,
  role,
  status,
  currentTask,
  confidence,
  model,
  temperature,
  className,
}: AgentCardProps) {
  const statusConfig = {
    idle: {
      color: "text-slate-400 bg-white/5 border-white/5",
      glow: "none" as const,
      label: "Idle Mode",
    },
    thinking: {
      color: "text-aegis-purple bg-aegis-purple/10 border-aegis-purple/20 animate-pulse",
      glow: "purple" as const,
      label: "Cognitive Pass",
    },
    executing: {
      color: "text-aegis-cyan bg-aegis-cyan/10 border-aegis-cyan/20",
      glow: "cyan" as const,
      label: "Active Exec",
    },
    offline: {
      color: "text-aegis-red bg-aegis-red/10 border-aegis-red/20",
      glow: "red" as const,
      label: "Deactivated",
    },
  };

  const current = statusConfig[status];

  return (
    <GlassPanel hoverEffect glow={current.glow} className={cn("flex flex-col gap-3", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="h-4.5 w-4.5 text-aegis-cyan" />
          <div>
            <h4 className="text-sm font-semibold text-slate-100">{name}</h4>
            <span className="text-[10px] text-slate-500 font-mono">{role}</span>
          </div>
        </div>

        <div
          className={cn(
            "rounded border px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase flex items-center gap-1",
            current.color
          )}
        >
          {status === "thinking" && <RefreshCw className="h-2.5 w-2.5 animate-spin" />}
          {status === "executing" && <Activity className="h-2.5 w-2.5 animate-pulse" />}
          <span>{current.label}</span>
        </div>
      </div>

      <div className="h-[1px] bg-white/5 w-full" />

      {/* Task Queue Detail */}
      <div className="text-xs space-y-1">
        <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500 font-mono">Current Task Queue</span>
        <p className="text-slate-300 font-mono bg-aegis-bg-deep/50 border border-white/5 rounded p-2 leading-relaxed truncate">
          {currentTask || "Queue empty. Monitoring telemetry logs."}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-2 font-mono text-[9px] text-slate-400 border-t border-white/5 pt-2">
        <div>
          <span className="text-slate-600 block uppercase">Context Mode</span>
          <span className="text-slate-200">{model}</span>
        </div>
        <div>
          <span className="text-slate-600 block uppercase">Cognitive Temp</span>
          <span className="text-slate-200">{temperature}</span>
        </div>
        <div>
          <span className="text-slate-600 block uppercase">Task Confidence</span>
          <span className="text-slate-200">{confidence}%</span>
        </div>
      </div>
    </GlassPanel>
  );
}
