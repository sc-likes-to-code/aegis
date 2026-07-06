"use client";

import React, { useState } from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Settings, Shield, Sliders, Database, Key } from "lucide-react";

import { useSettingsStore } from "@/store/use-settings-store";

export default function SettingsPage() {
  const { settings, fetchSettings, updateSettings } = useSettingsStore();
  const [apiKey, setApiKey] = useState("AEGIS_SK_L4_********************");
  const [activeTab, setActiveTab] = useState<"params" | "keys">("params");

  React.useEffect(() => {
    if (!settings) {
      fetchSettings();
    }
  }, [settings, fetchSettings]);

  const handleToggleDarkMode = async () => {
    if (settings) {
      await updateSettings({ darkMode: !settings.darkMode });
    }
  };

  const handleToggleShortcuts = async () => {
    if (settings) {
      await updateSettings({ keyboardShortcutsEnabled: !settings.keyboardShortcutsEnabled });
    }
  };

  const handleUnitsChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (settings) {
      await updateSettings({ units: e.target.value as "metric" | "imperial" });
    }
  };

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
        {/* Left side tabs */}
        <div className="space-y-2">
          <button 
            onClick={() => setActiveTab("params")}
            className={`w-full text-left rounded-lg px-3 py-2 text-xs font-mono flex items-center gap-2 cursor-pointer border transition-all ${
              activeTab === "params"
                ? "bg-aegis-cyan/10 border-aegis-cyan/20 text-aegis-cyan font-bold"
                : "border-transparent text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Sliders className="h-4 w-4" />
            <span>Agent Parameters</span>
          </button>
          <button 
            onClick={() => setActiveTab("keys")}
            className={`w-full text-left rounded-lg px-3 py-2 text-xs font-mono flex items-center gap-2 cursor-pointer border transition-all ${
              activeTab === "keys"
                ? "bg-aegis-cyan/10 border-aegis-cyan/20 text-aegis-cyan font-bold"
                : "border-transparent text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Key className="h-4 w-4" />
            <span>API Credentials</span>
          </button>
        </div>

        {/* Right side form */}
        <div className="md:col-span-2 space-y-6">
          {activeTab === "params" ? (
            <GlassPanel className="space-y-6">
              <div className="flex items-center gap-1.5 text-xs text-slate-200 font-bold uppercase font-mono border-b border-white/5 pb-2">
                <Sliders className="h-4 w-4 text-aegis-cyan" />
                <span>Cognitive Planning Thresholds</span>
              </div>

              <div className="space-y-4 font-mono text-xs text-slate-300">
                {/* Dark Mode Toggle */}
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div className="space-y-0.5">
                    <span className="block font-semibold">Dark Mode Styling</span>
                    <span className="text-[10px] text-slate-500">Frosted glass backdrop overlays</span>
                  </div>
                  <button
                    onClick={handleToggleDarkMode}
                    className={`h-5 w-10 rounded-full transition-colors relative cursor-pointer ${
                      settings?.darkMode ?? true ? "bg-aegis-cyan" : "bg-white/10"
                    }`}
                  >
                    <span 
                      className={`absolute top-0.5 h-4 w-4 rounded-full bg-black transition-all ${
                        settings?.darkMode ?? true ? "right-0.5" : "left-0.5"
                      }`} 
                    />
                  </button>
                </div>

                {/* Keyboard Shortcuts Toggle */}
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div className="space-y-0.5">
                    <span className="block font-semibold">Command Bar Shortcuts</span>
                    <span className="text-[10px] text-slate-500">Ctrl+K and slash (/) trigger keydown</span>
                  </div>
                  <button
                    onClick={handleToggleShortcuts}
                    className={`h-5 w-10 rounded-full transition-colors relative cursor-pointer ${
                      settings?.keyboardShortcutsEnabled ?? true ? "bg-aegis-cyan" : "bg-white/10"
                    }`}
                  >
                    <span 
                      className={`absolute top-0.5 h-4 w-4 rounded-full bg-black transition-all ${
                        settings?.keyboardShortcutsEnabled ?? true ? "right-0.5" : "left-0.5"
                      }`} 
                    />
                  </button>
                </div>

                {/* Units Select Dropdown */}
                <div className="flex items-center justify-between pb-2">
                  <div className="space-y-0.5">
                    <span className="block font-semibold">Telemetry Units</span>
                    <span className="text-[10px] text-slate-500">Environmental & shuttle loads formatting</span>
                  </div>
                  <select
                    value={settings?.units ?? "metric"}
                    onChange={handleUnitsChange}
                    className="bg-[#030405] border border-white/10 rounded px-2.5 py-1 text-slate-200 focus:outline-none focus:border-aegis-cyan cursor-pointer text-xs"
                  >
                    <option value="metric">Metric (Celsius, Meters)</option>
                    <option value="imperial">Imperial (Fahrenheit, Feet)</option>
                  </select>
                </div>
              </div>
            </GlassPanel>
          ) : (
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
          )}
        </div>
      </div>
    </div>
  );
}
