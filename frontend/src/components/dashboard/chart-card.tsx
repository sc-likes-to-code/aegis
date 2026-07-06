"use client";

import React, { useState } from "react";
import { GlassPanel } from "../shared/glass-panel";
import { cn } from "@/lib/utils";
import { TrendingUp, RefreshCw, BarChart } from "lucide-react";

interface ChartDataPoint {
  label: string;
  value: number;
  value2?: number;
}

interface ChartCardProps {
  title: string;
  subtitle?: string;
  data?: ChartDataPoint[];
  type?: "line" | "bar" | "area";
  className?: string;
}

export function ChartCard({
  title,
  subtitle,
  data = [
    { label: "12:00", value: 45, value2: 30 },
    { label: "13:00", value: 65, value2: 40 },
    { label: "14:00", value: 50, value2: 55 },
    { label: "15:00", value: 85, value2: 70 },
    { label: "16:00", value: 70, value2: 60 },
    { label: "17:00", value: 95, value2: 80 },
    { label: "18:00", value: 110, value2: 90 },
  ],
  type = "area",
  className,
}: ChartCardProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(data.length - 1);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const triggerRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  // SVG parameters
  const height = 120;
  const width = 500;
  const paddingX = 40;
  const paddingY = 20;

  const maxVal = Math.max(...data.map((d) => Math.max(d.value, d.value2 || 0))) * 1.15;
  const minVal = 0;

  const points1 = data.map((d, i) => {
    const x = paddingX + (i / (data.length - 1)) * (width - paddingX * 2);
    const y = height - paddingY - ((d.value - minVal) / (maxVal - minVal)) * (height - paddingY * 2);
    return { x, y };
  });

  const points2 = data.map((d, i) => {
    const x = paddingX + (i / (data.length - 1)) * (width - paddingX * 2);
    const y = height - paddingY - (((d.value2 || 0) - minVal) / (maxVal - minVal)) * (height - paddingY * 2);
    return { x, y };
  });

  const pathD1 = points1.reduce(
    (acc, p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`),
    ""
  );

  const pathD2 = points2.reduce(
    (acc, p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`),
    ""
  );

  const areaD1 = `${pathD1} L ${points1[points1.length - 1].x} ${height - paddingY} L ${points1[0].x} ${height - paddingY} Z`;
  const areaD2 = `${pathD2} L ${points2[points2.length - 1].x} ${height - paddingY} L ${points2[0].x} ${height - paddingY} Z`;

  return (
    <GlassPanel hoverEffect className={cn("flex flex-col gap-4 overflow-hidden", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block">
            {subtitle || "Platform Telemetry"}
          </span>
          <h3 className="text-sm font-semibold text-slate-200">{title}</h3>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={triggerRefresh}
            className="rounded p-1 hover:bg-white/5 text-slate-500 hover:text-slate-300 transition-all cursor-pointer"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", isRefreshing && "animate-spin text-aegis-cyan")} />
          </button>
        </div>
      </div>

      {/* SVG Drawing for high performance and zero hydration failures */}
      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className={cn("w-full h-auto overflow-visible transition-opacity duration-300", isRefreshing ? "opacity-30" : "opacity-100")}
        >
          {/* Horizontal Grid lines */}
          <line x1={paddingX} y1={paddingY} x2={width - paddingX} y2={paddingY} stroke="rgba(255,255,255,0.05)" strokeDasharray="3" />
          <line x1={paddingX} y1={height / 2} x2={width - paddingX} y2={height / 2} stroke="rgba(255,255,255,0.03)" strokeDasharray="3" />
          <line x1={paddingX} y1={height - paddingY} x2={width - paddingX} y2={height - paddingY} stroke="rgba(255,255,255,0.08)" />

          {/* Area Gradients */}
          {type === "area" && (
            <>
              <defs>
                <linearGradient id="gradient1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#00f2fe" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="gradient2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path d={areaD1} fill="url(#gradient1)" />
              <path d={areaD2} fill="url(#gradient2)" />
            </>
          )}

          {/* Lines */}
          <path d={pathD1} fill="none" stroke="#00f2fe" strokeWidth="2.5" strokeLinecap="round" className="drop-shadow-[0_0_8px_rgba(0,242,254,0.4)]" />
          <path d={pathD2} fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeDasharray="1" className="opacity-70" />

          {/* Dots on Hover/Select */}
          {points1.map((p, i) => {
            const isActive = activeIdx === i;
            return (
              <g key={i} className="cursor-pointer" onMouseEnter={() => setActiveIdx(i)}>
                {/* Invisible hover helper */}
                <rect x={p.x - 20} y={0} width={40} height={height} fill="transparent" />
                
                {/* Marker point */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isActive ? 5 : 3}
                  className={cn(
                    "transition-all duration-150",
                    isActive ? "fill-aegis-cyan stroke-white stroke-2" : "fill-aegis-bg-panel stroke-aegis-cyan stroke-1.5"
                  )}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Legend/Status */}
      <div className="flex items-center justify-between border-t border-white/5 pt-3">
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-aegis-cyan" />
            <span>Primary Sector</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-aegis-purple" />
            <span>Control Baseline</span>
          </div>
        </div>

        {activeIdx !== null && data[activeIdx] && (
          <div className="flex items-center gap-3 font-mono text-[10px] text-slate-400">
            <span>Time: <strong className="text-slate-200">{data[activeIdx].label}</strong></span>
            <span>Load: <strong className="text-aegis-cyan">{data[activeIdx].value}k</strong></span>
            {data[activeIdx].value2 && (
              <span>Base: <strong className="text-aegis-purple">{data[activeIdx].value2}k</strong></span>
            )}
          </div>
        )}
      </div>
    </GlassPanel>
  );
}
