"use client";

import React, { useState } from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Settings, Shield, Sliders, Database, Key } from "lucide-react";

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("AEGIS_SK_L4_********************");
  const [modelTemp, setModelTemp] = useState(0.2);

  return (
    <div className="space-y-6 max-w-4xl mx-auto w-full">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          System Configuration
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          API INTEGRATIONS // COGNITIVE AGENT PARAMETERS
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left side links */}
        <div className="space-y-2">
          <button className="w-full text-left rounded-lg px-3 py-2 text-xs font-mono bg-aegis-cyan/10 border border-aegis-cyan/20 text-aegis-cyan font-bold flex items-center gap-2 cursor-pointer">
            <Sliders className="h-4 w-4" />
            <span>Agent Parameters</span>
          </button>
          <button className="w-full text-left rounded-lg px-3 py-2 text-xs font-mono text-slate-400 hover:bg-white/5 hover:text-white flex items-center gap-2 border border-transparent cursor-pointer">
            <Key className="h-4 w-4" />
            <span>API Credentials</span>
          </button>
        </div>

        {/* Right side form */}
        <div className="md:col-span-2 space-y-6">
          <GlassPanel className="space-y-4">
            <div className="flex items-center gap-1.5 text-xs text-slate-200 font-bold uppercase font-mono border-b border-white/5 pb-2">
              <Sliders className="h-4 w-4 text-aegis-cyan" />
              <span>Cognitive Planning Thresholds</span>
            </div>

            <div className="space-y-4 font-mono text-xs text-slate-400">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Operations Brain temperature:</span>
                  <span className="text-aegis-cyan font-bold">{modelTemp}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={modelTemp}
                  onChange={(e) => setModelTemp(parseFloat(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-aegis-cyan"
                />
                <span className="text-[9px] text-slate-600 block">Lower temperature values result in nominal, risk-averse paths.</span>
              </div>
            </div>
          </GlassPanel>

          <GlassPanel className="space-y-4">
            <div className="flex items-center gap-1.5 text-xs text-slate-200 font-bold uppercase font-mono border-b border-white/5 pb-2">
              <Key className="h-4 w-4 text-aegis-cyan" />
              <span>System Integration API Keys</span>
            </div>

            <div className="space-y-3 font-mono text-xs text-slate-400">
              <div className="space-y-1.5">
                <span>Secret API Credentials:</span>
                <Input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button onClick={() => alert("Credentials saved (Simulation)")} variant="primary" size="sm">
                  Save Changes
                </Button>
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}
