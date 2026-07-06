"use client";

import React from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { FileText, Download, Filter, Search } from "lucide-react";

export default function SystemReports() {
  const reports = [
    { name: "Match Day 4 General Security Audit", date: "2026-07-05", size: "2.4 MB", type: "PDF" },
    { name: "POS Transaction Flow Log", date: "2026-07-05", size: "14.8 MB", type: "CSV" },
    { name: "Evacuation Simulation Telemetry Result", date: "2026-07-04", size: "840 KB", type: "JSON" },
    { name: "Transport Fleet Route Load Metrics", date: "2026-07-04", size: "4.1 MB", type: "PDF" },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-white/5 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
            System Reports Manager
          </h1>
          <p className="text-xs text-slate-500 font-mono">
            OPERATIONAL LOG STORAGE // DOWNLOAD MANAGER & EXPORT
          </p>
        </div>
      </div>

      <GlassPanel className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-3">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono block">
            Generated System Logs
          </span>
          
          <div className="flex gap-2">
            <button className="flex items-center gap-1 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 rounded px-2.5 py-1.5 text-xs transition-all cursor-pointer">
              <Filter className="h-3 w-3" />
              <span>Filter logs</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono text-slate-400">
            <thead>
              <tr className="border-b border-white/5 pb-2 text-[10px] text-slate-500 uppercase tracking-widest">
                <th className="py-2">Report Document Name</th>
                <th>Creation Date</th>
                <th>File Size</th>
                <th>File Format</th>
                <th className="text-right">Export File</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {reports.map((rep, idx) => (
                <tr key={idx} className="hover:bg-white/2 hover:text-white transition-colors">
                  <td className="py-3 font-semibold text-slate-200 flex items-center gap-2">
                    <FileText className="h-4 w-4 text-slate-500 shrink-0" />
                    <span>{rep.name}</span>
                  </td>
                  <td>{rep.date}</td>
                  <td>{rep.size}</td>
                  <td>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-white/5 text-slate-300">
                      {rep.type}
                    </span>
                  </td>
                  <td className="text-right">
                    <button
                      onClick={() => alert(`Downloading file: ${rep.name}.${rep.type.toLowerCase()} (Simulation)`)}
                      className="inline-flex items-center gap-1 text-aegis-cyan hover:underline cursor-pointer"
                    >
                      <Download className="h-3 w-3" />
                      <span>Download</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassPanel>
    </div>
  );
}
