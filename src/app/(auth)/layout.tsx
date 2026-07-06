"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Hexagon } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-aegis-bg-deep flex flex-col justify-center items-center p-6 relative">
      {/* Background grids */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      
      {/* Glow overlays */}
      <div className="absolute top-[-10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-aegis-cyan/5 blur-[120px] pointer-events-none" />

      {/* Brand Header */}
      <div className="mb-8 z-10 flex flex-col items-center gap-2">
        <Link href="/" className="flex items-center gap-2">
          <Hexagon className="h-10 w-10 text-aegis-cyan animate-[glow-pulse_3s_infinite] fill-aegis-cyan/10" />
          <span className="text-2xl font-bold tracking-widest text-white uppercase">AEGIS</span>
        </Link>
        <span className="text-[9px] font-mono font-bold tracking-widest text-slate-500 uppercase">
          Autonomous Stadium Governance System
        </span>
      </div>

      <motion.div
        className="max-w-md w-full relative z-10"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
