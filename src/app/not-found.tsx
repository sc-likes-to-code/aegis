"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Hexagon, AlertCircle, Home, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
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
        {/* Glowing Warning Emblem */}
        <div className="relative">
          <Hexagon className="h-20 w-20 text-aegis-red animate-[glow-pulse_3s_infinite] fill-aegis-red/5" />
          <AlertCircle className="absolute inset-0 m-auto h-8 w-8 text-aegis-red" />
        </div>

        <div className="space-y-2">
          <h1 className="font-mono text-5xl font-bold tracking-tight text-white">404</h1>
          <span className="text-[10px] font-mono font-bold tracking-widest text-aegis-red uppercase">
            GEOLOCATION INDEX FAILURE
          </span>
          <p className="text-sm text-slate-400 leading-relaxed max-w-xs mx-auto">
            The coordinates you requested do not map to any active stadium sector, drone telemetry feed, or operational system endpoint.
          </p>
        </div>

        <div className="h-[1px] bg-white/5 w-full font-mono text-[9px] text-slate-600">
          <span>IP: MOCK_SYS_FAIL // ADDR: ERR_ROUTE_NOT_FOUND</span>
        </div>

        <div className="flex gap-3 w-full">
          <Button asChild className="w-full" variant="glass">
            <Link href="/" className="flex items-center justify-center gap-2">
              <Home className="h-4 w-4" />
              <span>Landing Hub</span>
            </Link>
          </Button>
          <Button asChild className="w-full" variant="primary">
            <Link href="/dashboard" className="flex items-center justify-center gap-2">
              <Navigation className="h-4 w-4" />
              <span>Overview HUD</span>
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
