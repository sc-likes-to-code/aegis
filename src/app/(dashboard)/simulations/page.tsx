"use client";

import React, { useState, useEffect } from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MetricCard } from "@/components/dashboard/metric-card";
import { Cpu, Play, Square, RefreshCw, Activity, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Simulations() {
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [simPercent, setSimPercent] = useState(0);

  const scenarios = [
    { id: "S-1", name: "Category-2 Hurricane Storm Evacuation", time: "Approx 12m exit", difficulty: "High Complexity" },
    { id: "S-2", name: "Gate POS Terminal Power Outage", time: "Approx 4m resolution", difficulty: "Medium Complexity" },
    { id: "S-3", name: "Mass Ingress Backlog Gate 12", time: "Approx 8m dispatch", difficulty: "Low Complexity" },
  ];

  const handleStartSim = (id: string) => {
    setActiveScenario(id);
    setSimPercent(0);
  };

  const handleCancelSim = () => {
    setActiveScenario(null);
    setSimPercent(0);
  };

  // Simulating the simulation progress bar tick
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (activeScenario && simPercent < 100) {
      timer = setTimeout(() => {
        setSimPercent((prev) => prev + 5);
      }, 300);
    }
    return () => clearTimeout(timer);
  }, [activeScenario, simPercent]);

  return (
    <div className="space-y-6">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Scenario AI Simulations
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          EVACUATION ROUTE CALIBRATIONS // MOCK RESPONSE TIMELINES
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard title="Calibrated Scenarios" value="3 Pre-loaded" progress={100} progressColor="emerald" icon={Cpu} />
        <MetricCard title="Avg Evac Sim Time" value="12m 18s SLA" progress={80} progressColor="cyan" icon={Activity} />
        <MetricCard title="System Sim State" value={activeScenario ? "CALIBRATING..." : "NOMINAL"} progress={activeScenario ? simPercent : 0} progressColor="amber" icon={RefreshCw} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: scenario selection */}
        <div className="lg:col-span-2 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono block">
            Select Simulation Scenarios
          </span>
          <div className="grid grid-cols-1 gap-4">
            {scenarios.map((sc) => (
              <GlassPanel
                key={sc.id}
                hoverEffect
                className="flex items-center justify-between gap-4 p-5"
              >
                <div>
                  <span className="text-[9px] font-mono text-slate-500 uppercase">{sc.difficulty}</span>
                  <h4 className="text-sm font-bold text-slate-100 mt-0.5">{sc.name}</h4>
                  <p className="text-xs text-slate-400 font-mono mt-1">Est Solution Resolution: {sc.time}</p>
                </div>
                
                {activeScenario === sc.id ? (
                  <Button onClick={handleCancelSim} variant="destructive" size="sm" className="flex items-center gap-1">
                    <Square className="h-3.5 w-3.5" />
                    <span>STOP</span>
                  </Button>
                ) : (
                  <Button onClick={() => handleStartSim(sc.id)} variant="primary" size="sm" className="flex items-center gap-1">
                    <Play className="h-3.5 w-3.5" />
                    <span>LAUNCH</span>
                  </Button>
                )}
              </GlassPanel>
            ))}
          </div>
        </div>

        {/* Right column: live sim status telemetry */}
        <GlassPanel className="space-y-4 border-aegis-cyan/15">
          <div className="flex items-center justify-between border-b border-white/5 pb-2 text-xs font-mono font-bold text-slate-200">
            <span>LIVE SIMULATOR HUB</span>
            <span className="h-2 w-2 rounded-full bg-aegis-cyan animate-pulse" />
          </div>

          {activeScenario ? (
            <div className="space-y-4 font-mono text-xs text-slate-400">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Simulation Running</span>
                  <span className="text-aegis-cyan font-bold">{simPercent}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-aegis-cyan shadow-[0_0_8px_#00f2fe] transition-all duration-300"
                    style={{ width: `${simPercent}%` }}
                  />
                </div>
              </div>

              {simPercent >= 100 ? (
                <div className="rounded-lg bg-aegis-emerald/10 border border-aegis-emerald/20 p-3 space-y-1.5 text-[11px] text-aegis-emerald">
                  <div className="flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>CALIBRATION SEQUENCE SUCCESSFUL</span>
                  </div>
                  <p className="leading-snug">
                    Evacuation routing vectors completed and logged to stadium knowledge graph. Nominals align with linear parameters.
                  </p>
                </div>
              ) : (
                <div className="rounded-lg bg-white/5 border border-white/5 p-3 text-[11px] leading-relaxed">
                  Analyzing route exits, calculating crowd congestion bottlenecks, compiling medical evacuation dispatch paths...
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs text-slate-500 font-mono italic leading-relaxed py-4 text-center">
              Simulator standby. Select a scenario on the left panel to calibrate response pathways.
            </p>
          )}
        </GlassPanel>
      </div>
    </div>
  );
}
