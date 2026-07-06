"use client";

import React, { useState } from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { Network, Database, Info, GitFork, Share2 } from "lucide-react";

interface GraphNode {
  id: string;
  label: string;
  type: "core" | "squad" | "sensor" | "venue";
  details: string;
}

export default function KnowledgeGraph() {
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>({
    id: "N-CORE",
    label: "AEGIS Operations Brain",
    type: "core",
    details: "Central cognitive decision and multi-agent coordination compiler.",
  });

  const nodes: GraphNode[] = [
    { id: "N-CORE", label: "AEGIS Core Brain", type: "core", details: "Core coordination hub planning response steps." },
    { id: "N-SQ-1", label: "Tactical Squad C", type: "squad", details: "Security responders assigned to perimeter fence Sector B." },
    { id: "N-SE-12", label: "Gate 12 Sensor Array", type: "sensor", details: "Access control scan terminal recording ingress volumes." },
    { id: "N-VN-SOFI", label: "SoFi Stadium LA", type: "venue", details: "Connected venue infrastructure sending telemetry." },
  ];

  return (
    <div className="space-y-6 flex-1 flex flex-col h-full">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Stadium Knowledge Graph
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          ENTITY RELATIONSHIP GRAPH // CONNECTING VENUES, SQUADS, AND ASSETS
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 items-stretch">
        {/* Left side: Node viewer info */}
        <div className="flex flex-col gap-6">
          <GlassPanel className="space-y-4">
            <div className="flex items-center gap-1.5 text-xs text-aegis-cyan font-bold uppercase font-mono border-b border-white/5 pb-2">
              <Share2 className="h-4 w-4" />
              <span>Entity Node Inspector</span>
            </div>

            {selectedNode ? (
              <div className="space-y-3 font-mono text-xs text-slate-400">
                <div>
                  <span className="text-slate-600 block text-[9px] uppercase">Node Label</span>
                  <span className="text-slate-200 font-bold text-sm block">{selectedNode.label}</span>
                </div>
                <div>
                  <span className="text-slate-600 block text-[9px] uppercase">Entity Type</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase inline-block mt-0.5 ${
                      selectedNode.type === "core"
                        ? "text-aegis-cyan bg-aegis-cyan/10"
                        : selectedNode.type === "squad"
                        ? "text-aegis-purple bg-aegis-purple/10"
                        : selectedNode.type === "sensor"
                        ? "text-aegis-amber bg-aegis-amber/10"
                        : "text-aegis-emerald bg-aegis-emerald/10"
                    }`}
                  >
                    {selectedNode.type}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block text-[9px] uppercase">System Details</span>
                  <p className="text-[11px] text-slate-300 leading-relaxed italic border-l border-white/10 pl-2 mt-1">
                    {selectedNode.details}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 font-mono">Select a graph node to audit relations.</p>
            )}
          </GlassPanel>

          <GlassPanel className="space-y-3 font-mono text-[10px] text-slate-400">
            <div className="flex items-center gap-1 text-slate-200 font-bold border-b border-white/5 pb-2 uppercase">
              <Database className="h-4 w-4 text-aegis-cyan" />
              <span>Graph Index Stats</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>TOTAL ENTITIES:</span>
                <span>1,248</span>
              </div>
              <div className="flex justify-between">
                <span>RELATIONAL EDGES:</span>
                <span>4,890</span>
              </div>
              <div className="flex justify-between">
                <span>SPARQL INDEX LATENCY:</span>
                <span>8ms</span>
              </div>
            </div>
          </GlassPanel>
        </div>

        {/* Right side: Graph viewer (occupies 3 columns) */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="relative flex-1 rounded-xl bg-[#030405] border border-white/5 overflow-hidden flex flex-col justify-center items-center min-h-[300px]">
            <div className="absolute inset-0 tactical-grid tactical-grid-fine opacity-40 pointer-events-none" />

            {/* Glowing SVG Schema diagram */}
            <svg viewBox="0 0 600 300" className="w-full h-auto max-w-2xl overflow-visible select-none z-10">
              {/* Connector Lines */}
              <line x1="300" y1="150" x2="150" y2="80" stroke="rgba(0, 242, 254, 0.4)" strokeWidth="1.5" className="animate-pulse" />
              <line x1="300" y1="150" x2="450" y2="80" stroke="rgba(0, 242, 254, 0.4)" strokeWidth="1.5" />
              <line x1="300" y1="150" x2="300" y2="230" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="1.5" strokeDasharray="3" />

              {/* Node 1: Core Brain */}
              <g className="cursor-pointer" onClick={() => setSelectedNode(nodes[0])}>
                <circle cx="300" cy="150" r="16" fill="#030405" stroke="#00f2fe" strokeWidth="2.5" className="drop-shadow-[0_0_8px_rgba(0,242,254,0.6)]" />
                <text x="300" y="125" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  AEGIS CORE
                </text>
              </g>

              {/* Node 2: SoFi Stadium */}
              <g className="cursor-pointer" onClick={() => setSelectedNode(nodes[3])}>
                <circle cx="150" cy="80" r="12" fill="#030405" stroke="#10b981" strokeWidth="2" />
                <text x="150" y="55" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
                  SOFI STADIUM
                </text>
              </g>

              {/* Node 3: Sensor Array */}
              <g className="cursor-pointer" onClick={() => setSelectedNode(nodes[2])}>
                <circle cx="450" cy="80" r="10" fill="#030405" stroke="#f59e0b" strokeWidth="2" />
                <text x="450" y="55" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
                  GATE 12 SCANNER
                </text>
              </g>

              {/* Node 4: Tactical Squad */}
              <g className="cursor-pointer" onClick={() => setSelectedNode(nodes[1])}>
                <circle cx="300" cy="230" r="12" fill="#030405" stroke="#8b5cf6" strokeWidth="2" className="drop-shadow-[0_0_6px_rgba(139,92,246,0.4)]" />
                <text x="300" y="255" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
                  TACTICAL SQUAD C
                </text>
              </g>
            </svg>

            {/* Instruction tooltip overlay */}
            <div className="absolute top-6 right-6 font-mono text-[9px] text-slate-500 uppercase flex items-center gap-1.5 bg-black/60 border border-white/10 rounded px-2.5 py-1">
              <GitFork className="h-3.5 w-3.5 text-aegis-cyan animate-pulse" />
              <span>Click node anchors to inspect connections</span>
            </div>

            <div className="absolute bottom-6 left-6 font-mono text-[8px] text-slate-500">
              <div>GRAPH_ENGINE: SPARQL_NODE_MATRIX</div>
              <div>COORDINATION: NOMINAL</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
