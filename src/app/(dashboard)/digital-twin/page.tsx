"use client";

import React, { useState } from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { Compass, Box, Layers, RefreshCw, ZoomIn, ZoomOut, Sliders, Database, Eye } from "lucide-react";

export default function DigitalTwin() {
  const [activeLayer, setActiveLayer] = useState("Structure");
  const [activeLevel, setActiveLevel] = useState("L2 Concourse");
  const [wireframeOn, setWireframeOn] = useState(true);

  const layers = ["Structure", "HVAC Grid", "Electrical", "Crowd Density", "Security CCTV"];
  const levels = ["L1 Ground", "L2 Concourse", "L3 VIP Suites", "L4 Upper Deck"];

  return (
    <div className="space-y-6 flex-1 flex flex-col h-full">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
            Interactive Digital Twin
          </h1>
          <p className="text-xs text-slate-500 font-mono">
            3D REAL-TIME CAD ENVIRONMENT // STADIUM SPATIAL TELEMETRY
          </p>
        </div>

        {/* Level Selector */}
        <div className="flex items-center gap-1 bg-white/5 border border-white/5 rounded-lg p-1 font-mono text-[10px]">
          {levels.map((level) => (
            <button
              key={level}
              onClick={() => setActiveLevel(level)}
              className={`px-2.5 py-1 rounded cursor-pointer transition-all ${
                activeLevel === level ? "bg-aegis-cyan text-black font-bold" : "text-slate-400 hover:text-white"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Main viewport and parameters layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 items-stretch">
        {/* Left column: layer selector and telemetry status */}
        <div className="flex flex-col gap-6">
          <GlassPanel className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono block">
              CAD Render Layers
            </span>
            <div className="space-y-1.5">
              {layers.map((layer) => (
                <button
                  key={layer}
                  onClick={() => setActiveLayer(layer)}
                  className={`w-full text-left rounded-lg px-3 py-2 text-xs font-mono transition-all flex items-center justify-between cursor-pointer border ${
                    activeLayer === layer
                      ? "bg-aegis-cyan/10 border-aegis-cyan/30 text-aegis-cyan font-bold"
                      : "border-transparent text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{layer}</span>
                  <Layers className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          </GlassPanel>

          <GlassPanel className="space-y-3 font-mono text-[10px] text-slate-400 border-aegis-cyan/10">
            <div className="flex items-center gap-1.5 text-slate-200 font-bold border-b border-white/5 pb-2">
              <Database className="h-4 w-4 text-aegis-cyan" />
              <span>POLYCOUNT RENDER STATISTICS</span>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span>VERTICES:</span>
                <span className="text-slate-200">1,824,490</span>
              </div>
              <div className="flex justify-between">
                <span>TRIANGLES:</span>
                <span className="text-slate-200">3,490,120</span>
              </div>
              <div className="flex justify-between">
                <span>RENDER SHADER:</span>
                <span className="text-slate-200">{wireframeOn ? "WIREFRAME_OCC" : "PBR_NOMINAL"}</span>
              </div>
              <div className="flex justify-between">
                <span>DRAW CALLS:</span>
                <span className="text-slate-200">412 fps / 60hz</span>
              </div>
            </div>
          </GlassPanel>
        </div>

        {/* Viewport (occupies 3 columns) */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="relative flex-1 rounded-xl bg-[#030405] border border-white/5 overflow-hidden flex flex-col justify-center items-center min-h-[300px]">
            {/* Fine grids and vectors */}
            <div className="absolute inset-0 tactical-grid tactical-grid-fine opacity-40 pointer-events-none" />

            {/* Wireframe simulated grid shapes */}
            <div className="absolute rounded-lg border border-aegis-cyan/10 h-72 w-96 flex items-center justify-center transform rotate-x-60 -rotate-z-12 opacity-60">
              <div className="absolute rounded-lg border border-aegis-cyan/10 h-56 w-80" />
              <div className="absolute rounded-lg border border-aegis-cyan/10 h-36 w-64" />
              <div className="absolute h-full w-[1px] bg-aegis-cyan/10 stroke-dasharray-2" />
              <div className="absolute w-full h-[1px] bg-aegis-cyan/10 stroke-dasharray-2" />
            </div>

            {/* Scanning Laser sweep overlay */}
            <div className="absolute top-1/4 bottom-1/4 left-0 right-0 bg-gradient-to-b from-transparent via-aegis-cyan/15 to-transparent h-6 w-full animate-bounce pointer-events-none" />

            {/* Render load simulation spinner overlay */}
            <div className="absolute top-6 left-6 font-mono text-[9px] text-slate-500 uppercase flex items-center gap-1.5 bg-black/60 border border-white/10 rounded px-2.5 py-1">
              <RefreshCw className="h-3 w-3 animate-spin text-aegis-cyan" />
              <span>Synthesizing structural mesh nodes...</span>
            </div>

            {/* Isometric viewport compass HUD */}
            <div className="absolute bottom-6 right-6 flex flex-col items-center gap-2">
              <button
                onClick={() => setWireframeOn(!wireframeOn)}
                className={`rounded border px-2 py-1 text-[9px] font-mono font-bold uppercase transition-all cursor-pointer ${
                  wireframeOn
                    ? "bg-aegis-cyan text-black border-aegis-cyan"
                    : "bg-white/5 text-slate-400 border-white/5 hover:text-white"
                }`}
              >
                WIREFRAME
              </button>
              <div className="rounded-lg bg-black/85 border border-white/10 p-2 flex items-center gap-1 text-slate-400">
                <button className="p-1 hover:text-white cursor-pointer"><ZoomIn className="h-4 w-4" /></button>
                <button className="p-1 hover:text-white cursor-pointer"><ZoomOut className="h-4 w-4" /></button>
                <span className="text-[10px] font-mono px-1">100%</span>
              </div>
            </div>

            {/* Monospace overlay HUD */}
            <div className="absolute bottom-6 left-6 font-mono text-[8px] text-slate-500 space-y-0.5">
              <div>ENGINE: WEBGL_2_R3F</div>
              <div>CAMERA: ISOMETRIC_PERSPECTIVE</div>
              <div>ROTATION: X: 45.0°, Y: 0.0°, Z: -15.2°</div>
              <div>FOCUS: STADIUM_CORE_CENTER</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
