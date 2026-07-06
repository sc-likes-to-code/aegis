"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Hexagon, Wrench, Shield, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Maintenance() {
  const [percentComplete, setPercentComplete] = useState(82);

  // Tick the mock calibration percent up slowly
  useEffect(() => {
    const interval = setInterval(() => {
      setPercentComplete((prev) => {
        if (prev >= 99) return 82;
        return prev + 1;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-aegis-bg-deep flex flex-col justify-center items-center p-6 relative">
      {/* Background grids */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />

      <motion.div
        className="max-w-md w-full bg-aegis-bg-glass/80 border border-white/5 rounded-xl p-8 shadow-2xl backdrop-blur-md relative z-10 flex flex-col items-center text-center space-y-6"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Glowing Emblem */}
        <div className="relative">
          <Hexagon className="h-20 w-20 text-aegis-cyan animate-[glow-pulse_3s_infinite] fill-aegis-cyan/5" />
          <Wrench className="absolute inset-0 m-auto h-8 w-8 text-aegis-cyan" />
        </div>

        <div className="space-y-2">
          <h1 className="font-mono text-2xl font-bold tracking-tight text-white uppercase">Maintenance Mode</h1>
          <span className="text-[10px] font-mono font-bold tracking-widest text-aegis-cyan uppercase">
            CALIBRATION CYCLE ACTIVE
          </span>
          <p className="text-sm text-slate-400 leading-relaxed max-w-xs mx-auto">
            The AEGIS operating system is running scheduled system defragmentation and AI training alignment checks prior to the upcoming match day.
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-full space-y-1 bg-white/5 border border-white/5 rounded-lg p-3">
          <div className="flex justify-between font-mono text-[9px] text-slate-500 uppercase font-bold">
            <span>Subsystem Syncing</span>
            <span className="text-aegis-cyan">{percentComplete}% Complete</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-aegis-cyan shadow-[0_0_10px_rgba(0,242,254,0.4)] transition-all duration-500"
              style={{ width: `${percentComplete}%` }}
            />
          </div>
        </div>

        <div className="h-[1px] bg-white/5 w-full font-mono text-[9px] text-slate-600">
          <span>Target Sync Completion: Match Day -1</span>
        </div>

        <div className="w-full">
          <Button asChild className="w-full" variant="glass">
            <Link href="/" className="flex items-center justify-center gap-2">
              <Home className="h-4 w-4" />
              <span>Return to Launch Hub</span>
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
