"use client";

import React, { useState } from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ClipboardList, Users, CheckSquare, Clock } from "lucide-react";

export default function GeneralOperations() {
  const [tasks, setTasks] = useState([
    { id: "T-1", label: "Perform gate terminal checks", done: true },
    { id: "T-2", label: "Arm perimeter sensor matrix", done: true },
    { id: "T-3", label: "Pre-load stadium knowledge graph indices", done: false },
    { id: "T-4", label: "Calibrate evacuation simulation paths", done: false },
  ]);

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          General Operations HUD
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          DAILY OPERATIONS CHECKLIST // ACTIVE CREW ROSTER STATUS
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard title="Staff Members Checked-in" value="284 Operators" progress={92} progressColor="cyan" icon={Users} />
        <MetricCard title="Operational Checklists" value={`${tasks.filter((t) => t.done).length}/${tasks.length} Completed`} progress={50} progressColor="amber" icon={CheckSquare} />
        <MetricCard title="Hours to Kick-off" value="04h 32m" progress={80} progressColor="emerald" icon={Clock} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GlassPanel className="space-y-4">
            <div className="flex items-center gap-2 border-b border-white/5 pb-2">
              <ClipboardList className="h-4.5 w-4.5 text-aegis-cyan" />
              <span className="text-xs font-bold uppercase tracking-widest text-slate-200">
                Shift Checklist Tasks
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs text-slate-300">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-lg p-3 hover:bg-white/10 transition-all cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={task.done}
                    readOnly
                    className="h-4 w-4 rounded border-white/15 bg-transparent text-aegis-cyan focus:ring-0 cursor-pointer"
                  />
                  <span className={task.done ? "line-through text-slate-500" : ""}>{task.label}</span>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>

        <GlassPanel className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono block">
            Shift Managers
          </span>
          <div className="space-y-3 text-xs font-mono text-slate-400">
            <div className="border-b border-white/5 pb-2">
              <span className="text-slate-200 block font-bold">Gianni Infantino</span>
              <span className="text-[9px] text-slate-500">Global Executive Director</span>
            </div>
            <div className="border-b border-white/5 pb-2">
              <span className="text-slate-200 block font-bold">Shourjya Roy</span>
              <span className="text-[9px] text-slate-500">Security Dispatch Commander</span>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
