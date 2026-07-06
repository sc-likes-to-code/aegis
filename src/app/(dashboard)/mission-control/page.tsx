"use client";

import React, { useState, useEffect } from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MapContainer } from "@/components/dashboard/map-container";
import { Terminal, Send, Radio, MessageSquare, AlertTriangle, Shield, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MissionControl() {
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "SYS_BOOT: Secure telemetry established on all ports.",
    "SCANNER: Crowd load Gate 12 reached critical threshold. Escalating to Operations Brain.",
    "COGNITION: Multi-agent planner formulated recommended dispatch path: Tactical Squad 12.",
    "DISPATCH: Tactical Squad 12 moving towards East Zone exit corridor.",
  ]);
  const [terminalInput, setTerminalInput] = useState("");
  const [activeFrequency, setActiveFrequency] = useState("142.80 MHz");

  const frequencies = ["142.80 MHz", "148.15 MHz", "154.50 MHz", "162.20 MHz"];

  const handleSendTerminal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    setTerminalLogs((prev) => [...prev, `OPERATOR: ${terminalInput}`, `SYSTEM: Executing command sequence...`]);
    setTerminalInput("");
  };

  return (
    <div className="space-y-6 flex-1 flex flex-col h-full">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
            Operations Mission Control
          </h1>
          <p className="text-xs text-slate-500 font-mono">
            SECURE TELEMETRY FREQUENCY // DISPATCH & SURVEILLANCE
          </p>
        </div>

        {/* Radio Channel Ticker */}
        <div className="flex items-center gap-1.5 font-mono text-xs bg-white/5 border border-white/5 rounded-lg p-1">
          {frequencies.map((freq) => (
            <button
              key={freq}
              onClick={() => setActiveFrequency(freq)}
              className={`px-2.5 py-1 rounded cursor-pointer transition-all ${
                activeFrequency === freq
                  ? "bg-aegis-cyan text-black font-bold shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {freq}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid split: Map + Terminal logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 items-stretch">
        {/* Sat Map Overlay (occupies 2 columns) */}
        <div className="lg:col-span-2 h-full flex flex-col justify-between">
          <MapContainer title="Primary Surveillance Matrix" className="flex-1" />
        </div>

        {/* Tactical Terminal Command Interface (1 column) */}
        <div className="flex flex-col gap-6 h-full justify-between">
          {/* Terminal Console Panel */}
          <GlassPanel className="flex-1 flex flex-col gap-4 border-aegis-cyan/10">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 font-mono">
                <Terminal className="h-4 w-4 text-aegis-cyan" />
                COMMAND TELEMETRY FEED
              </span>
              <span className="h-2 w-2 rounded-full bg-aegis-cyan animate-pulse" />
            </div>

            {/* Logs area */}
            <div className="flex-1 bg-black/80 rounded border border-white/5 p-3 font-mono text-[10px] text-slate-400 space-y-2 overflow-y-auto min-h-[220px] max-h-[350px]">
              {terminalLogs.map((log, idx) => (
                <div key={idx} className="leading-relaxed">
                  <span className="text-slate-600 mr-1.5">[{new Date().toLocaleTimeString()}]</span>
                  <span
                    className={
                      log.startsWith("SYS_BOOT")
                        ? "text-slate-500"
                        : log.startsWith("CRITICAL") || log.startsWith("SCANNER")
                        ? "text-aegis-red"
                        : log.startsWith("COGNITION")
                        ? "text-aegis-purple"
                        : log.startsWith("OPERATOR")
                        ? "text-aegis-cyan"
                        : "text-slate-300"
                    }
                  >
                    {log}
                  </span>
                </div>
              ))}
            </div>

            {/* Input prompt */}
            <form onSubmit={handleSendTerminal} className="flex gap-2">
              <input
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Issue manual override command..."
                className="flex-1 bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-aegis-cyan/50 focus:ring-1 focus:ring-aegis-cyan/20"
              />
              <Button type="submit" variant="primary" size="icon" className="shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </GlassPanel>

          {/* Quick Actions Panel */}
          <GlassPanel className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block">
              Emergency Directives
            </span>

            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
              <button
                onClick={() => alert("EMERGENCY DIRECTIVE: Triggering Sector evacuation protocols...")}
                className="flex items-center justify-between border border-aegis-red/20 hover:border-aegis-red/50 bg-aegis-red/5 hover:bg-aegis-red/10 text-aegis-red p-2 rounded transition-all cursor-pointer"
              >
                <span>EVAC SECTOR 4</span>
                <AlertTriangle className="h-3.5 w-3.5" />
              </button>

              <button
                onClick={() => alert("DIRECTIVE: Securing all stadium entrance gates...")}
                className="flex items-center justify-between border border-white/15 hover:border-white/30 bg-white/5 p-2 rounded transition-all cursor-pointer text-slate-300"
              >
                <span>LOCK ENTRY GATES</span>
                <Shield className="h-3.5 w-3.5" />
              </button>
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}
