"use client";

import React, { useState } from "react";
import { GlassPanel } from "../shared/glass-panel";
import { cn } from "@/lib/utils";
import { Sparkles, Terminal, ShieldCheck, ChevronRight, Cpu } from "lucide-react";

interface AiResponseCardProps {
  query: string;
  response: string;
  reasoningSteps?: string[];
  confidenceScore?: number;
  tokensUsed?: number;
  modelUsed?: string;
  className?: string;
}

export function AiResponseCard({
  query,
  response,
  reasoningSteps = [
    "Retrieved context vector for: 'Stadium Exit Flow Sector 4'",
    "Loaded crowd density metrics for Gate 12 & Gate 14",
    "Estimated evacuation rates based on nominal exit sizing",
    "Drafted recommended queue distribution protocol",
  ],
  confidenceScore = 98.4,
  tokensUsed = 1240,
  modelUsed = "AEGIS-Command-v2",
  className,
}: AiResponseCardProps) {
  const [showReasoning, setShowReasoning] = useState(true);

  return (
    <GlassPanel hoverEffect className={cn("flex flex-col gap-4 border-aegis-cyan/15", className)}>
      {/* Header bar showing AI Metadata */}
      <div className="flex items-center justify-between border-b border-white/5 pb-2">
        <div className="flex items-center gap-1.5 text-xs text-aegis-cyan font-semibold">
          <Sparkles className="h-4 w-4 animate-pulse" />
          <span>AEGIS Operations Brain</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[9px] text-slate-500">
          <span>Model: <strong className="text-slate-400">{modelUsed}</strong></span>
          <span>•</span>
          <span>Tokens: <strong className="text-slate-400">{tokensUsed}</strong></span>
        </div>
      </div>

      {/* Query */}
      <div className="text-xs space-y-1">
        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 font-mono">User Query</span>
        <p className="text-slate-300 font-mono italic bg-white/5 border border-white/5 rounded px-2.5 py-1.5">
          &ldquo;{query}&rdquo;
        </p>
      </div>

      {/* Reasoning Collapse Trigger */}
      {reasoningSteps && reasoningSteps.length > 0 && (
        <div className="space-y-1.5">
          <button
            onClick={() => setShowReasoning(!showReasoning)}
            className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-slate-500 hover:text-slate-300 transition-colors uppercase cursor-pointer"
          >
            <ChevronRight className={cn("h-3.5 w-3.5 transition-transform duration-200", showReasoning && "rotate-90 text-aegis-cyan")} />
            <span>Trace Reasoning Steps</span>
          </button>
          
          {showReasoning && (
            <div className="rounded-lg bg-aegis-bg-deep/80 border border-white/5 p-2.5 font-mono text-[10px] text-slate-400 space-y-1">
              {reasoningSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-1.5">
                  <Terminal className="h-3.5 w-3.5 text-aegis-cyan shrink-0 mt-0.5" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Response Box */}
      <div className="text-xs space-y-1">
        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 font-mono">Formulated Action Plan</span>
        <div className="rounded-lg bg-aegis-bg-deep border border-aegis-cyan/15 p-3.5 text-slate-200 leading-relaxed font-sans shadow-inner">
          {response}
        </div>
      </div>

      {/* Trust Confidence Meter Footer */}
      <div className="flex items-center justify-between border-t border-white/5 pt-3 font-mono text-[10px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <Cpu className="h-3.5 w-3.5 text-slate-400" />
          <span>Execution Latency: <strong className="text-slate-300">182ms</strong></span>
        </div>
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-aegis-emerald" />
          <span>Alignment Score: <strong className="text-aegis-emerald">{confidenceScore}%</strong></span>
        </div>
      </div>
    </GlassPanel>
  );
}
