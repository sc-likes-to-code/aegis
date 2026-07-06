"use client";

import React from "react";
import { Hexagon, RefreshCw, AlertTriangle } from "lucide-react";
import "@/app/globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark h-full">
      <body className="bg-[#050608] text-[#f1f5f9] min-h-full font-sans flex flex-col justify-center items-center p-6 relative">
        <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
        
        <div className="max-w-md w-full bg-slate-950/80 border border-red-500/25 rounded-xl p-8 shadow-2xl backdrop-blur-md relative z-10 flex flex-col items-center text-center space-y-6">
          <div className="relative">
            <Hexagon className="h-20 w-20 text-red-500 fill-red-500/5" />
            <AlertTriangle className="absolute inset-0 m-auto h-8 w-8 text-red-500" />
          </div>

          <div className="space-y-2">
            <h1 className="font-mono text-3xl font-bold tracking-tight text-white">SYSTEM CRASH</h1>
            <span className="text-[10px] font-mono font-bold tracking-widest text-red-500 uppercase">
              ROOT HYDRATION PANIC
            </span>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs mx-auto">
              A root-level layout error occurred. The main HTML tree could not load.
            </p>
          </div>

          <button
            onClick={() => reset()}
            className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white rounded-lg h-10 text-sm font-semibold transition-all cursor-pointer shadow-lg shadow-red-500/10"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Reset Application Layout</span>
          </button>
        </div>
      </body>
    </html>
  );
}
