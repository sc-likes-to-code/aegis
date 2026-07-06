"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Hexagon, RefreshCw, Terminal, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to monitoring services in production
    console.error("System Core Error Boundary: ", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-aegis-bg-deep flex flex-col justify-center items-center p-6 relative">
      {/* Background grids */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />

      <motion.div
        className="max-w-md w-full bg-aegis-bg-glass/80 border border-aegis-red/25 rounded-xl p-8 shadow-2xl backdrop-blur-md relative z-10 flex flex-col items-center text-center space-y-6"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Glowing Warning Emblem */}
        <div className="relative">
          <Hexagon className="h-20 w-20 text-aegis-red animate-[glow-pulse_3s_infinite] fill-aegis-red/5" />
          <AlertTriangle className="absolute inset-0 m-auto h-8 w-8 text-aegis-red" />
        </div>

        <div className="space-y-2">
          <h1 className="font-mono text-3xl font-bold tracking-tight text-white">500</h1>
          <span className="text-[10px] font-mono font-bold tracking-widest text-aegis-red uppercase">
            SYSTEM CORE PANIC
          </span>
          <p className="text-sm text-slate-400 leading-relaxed max-w-xs mx-auto">
            A critical memory dump or service failure occurred in the AEGIS telemetry compiler. The system has paused active loops to protect database sanity.
          </p>
        </div>

        {/* Diagnostics trace display */}
        <div className="w-full text-left font-mono text-[9px] bg-black/80 rounded border border-white/5 p-3 text-slate-400 space-y-1 overflow-x-auto select-all max-h-24">
          <div className="text-aegis-red font-bold flex items-center gap-1">
            <Terminal className="h-3 w-3 shrink-0" />
            <span>CRITICAL_STACK_TRACE:</span>
          </div>
          <div>Digest: {error.digest || "SYS_BOUND_FAILURE"}</div>
          <div className="text-slate-500 whitespace-nowrap">{error.message || "Unknown compile/hydration error"}</div>
        </div>

        <div className="w-full">
          <Button
            onClick={() => reset()}
            className="w-full flex items-center justify-center gap-2"
            variant="destructive"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Recalibrate System Core</span>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
