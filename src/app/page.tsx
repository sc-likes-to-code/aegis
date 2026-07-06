"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Hexagon,
  Shield,
  Activity,
  Cpu,
  ArrowRight,
  Database,
  Globe,
  Radio,
  Clock,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  const systemStats = [
    { label: "Connected Stadiums", value: "16" },
    { label: "Operations Audited", value: "24/7" },
    { label: "Max System SLA", value: "99.98%" },
    { label: "Event Capacity", value: "4.8M" },
  ];

  const features = [
    {
      icon: Activity,
      title: "Real-time Telemetry Engine",
      description: "Aggregating millions of events per second across security gates, vendors, medical squads, and transport networks.",
    },
    {
      icon: Shield,
      title: "Autonomous Threat Matrix",
      description: "Automated perimeter integrity checks and intelligent dispatch pathways for crowd dynamics and security incidents.",
    },
    {
      icon: Cpu,
      title: "Cognitive AI Assistant",
      description: "Multi-agent planning structures that formulate action recommendations and resolve logic discrepancies.",
    },
  ];

  return (
    <div className="min-h-screen bg-aegis-bg-deep text-slate-100 flex flex-col relative overflow-hidden font-sans">
      {/* Dynamic Background Grids and Telemetry overlays */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#050608]/80 to-[#050608] pointer-events-none" />
      
      {/* Decorative tactical glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-aegis-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-aegis-purple/5 blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <header className="relative z-10 flex h-20 w-full items-center justify-between px-6 md:px-12 border-b border-white/5 bg-aegis-bg-deep/40 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Hexagon className="h-8 w-8 text-aegis-cyan animate-[glow-pulse_3s_infinite] fill-aegis-cyan/10" />
          <span className="text-xl font-bold tracking-widest text-white uppercase">AEGIS</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors">
            Access System
          </Link>
          <Button asChild variant="primary">
            <Link href="/dashboard" className="flex items-center gap-2">
              <span>Launch HUD</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-20 flex flex-col lg:flex-row items-center justify-between gap-16">
        <motion.div
          className="flex-1 space-y-8 text-left"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 rounded-full border border-aegis-cyan/30 bg-aegis-cyan/5 px-3 py-1 text-xs text-aegis-cyan font-mono uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Next-Generation Tournament OS</span>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-white uppercase">
              One Intelligence. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-aegis-cyan via-aegis-blue to-aegis-purple drop-shadow-[0_2px_20px_rgba(0,242,254,0.15)]">
                Every Stadium. Every Second.
              </span>
            </h1>
            <p className="text-slate-400 text-sm md:text-base max-w-lg leading-relaxed">
              AEGIS is the autonomous operating system engineered for the FIFA World Cup 2026. Managing security dispatch, crowd intelligence, vendor supply chains, and emergency response in one unified command matrix.
            </p>
          </motion.div>

          {/* CTA Actions */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <Button asChild variant="primary" size="lg">
              <Link href="/dashboard" className="flex items-center gap-2">
                <span>Enter Operations Control</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="lg">
              <Link href="/register">Initialize Account</Link>
            </Button>
          </motion.div>

          {/* Statistics Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/5 pt-8">
            {systemStats.map((stat, idx) => (
              <div key={idx} className="space-y-1 font-mono">
                <span className="text-slate-500 text-[10px] uppercase block tracking-wider">{stat.label}</span>
                <span className="text-2xl font-bold text-white tracking-tight">{stat.value}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right side: Futuristic UI Isometric Telemetry Panel */}
        <motion.div
          className="flex-1 w-full max-w-md"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="rounded-xl border border-white/10 bg-aegis-bg-panel/90 p-6 shadow-2xl relative backdrop-blur-md overflow-hidden space-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-aegis-cyan/30 to-transparent" />
            
            {/* Simulation overlay header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <Clock className="h-4 w-4 text-aegis-cyan animate-pulse" />
                <span>CY-2026 OPERATIONS BOOT</span>
              </div>
              <span className="h-2 w-2 rounded-full bg-aegis-emerald animate-pulse" />
            </div>

            {/* Mock Telemetry Data list */}
            <div className="space-y-3 font-mono text-[10px] text-slate-400">
              <div className="bg-white/5 border border-white/5 rounded p-2.5 space-y-1">
                <div className="flex justify-between text-slate-200">
                  <span>SEC_SECTOR_LOCKS:</span>
                  <span className="text-aegis-emerald font-bold">NOMINAL [100%]</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded overflow-hidden">
                  <div className="h-full bg-aegis-emerald w-full" />
                </div>
              </div>

              <div className="bg-white/5 border border-white/5 rounded p-2.5 space-y-1">
                <div className="flex justify-between text-slate-200">
                  <span>CWD_GATE_DENSITIES:</span>
                  <span className="text-aegis-amber font-bold">ALERT [Gate 12]</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded overflow-hidden">
                  <div className="h-full bg-aegis-amber w-[82%]" />
                </div>
              </div>

              <div className="bg-white/5 border border-white/5 rounded p-2.5 space-y-1">
                <div className="flex justify-between text-slate-200">
                  <span>AI_SYNAPSE_ALLOCATION:</span>
                  <span className="text-aegis-cyan font-bold">COMPLETING</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded overflow-hidden">
                  <div className="h-full bg-aegis-cyan w-[91%]" />
                </div>
              </div>
            </div>

            {/* Diagnostic system terminal box */}
            <div className="bg-black/90 border border-white/5 rounded p-3 font-mono text-[9px] text-slate-500 space-y-1">
              <div className="text-aegis-cyan font-bold flex items-center gap-1">
                <Database className="h-3 w-3" />
                <span>AEGIS INITIALIZATION DECK:</span>
              </div>
              <div>&gt; Loading global stadium knowledge base... [OK]</div>
              <div>&gt; Spawning multi-agent cognitive structures... [OK]</div>
              <div>&gt; Locking system ports: secure telemetry established.</div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Feature section */}
      <section className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-20 border-t border-white/5">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wider text-white">Platform Core Framework</h2>
          <p className="text-xs md:text-sm text-slate-500 uppercase tracking-widest font-mono">
            Modular architecture designed for stadium resilience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="rounded-xl border border-white/5 bg-aegis-bg-panel/40 p-6 backdrop-blur-sm space-y-4 hover:border-aegis-cyan/25 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="rounded-lg bg-aegis-cyan/10 border border-aegis-cyan/15 w-10 h-10 flex items-center justify-center text-aegis-cyan shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white">{feature.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Platform timeline */}
      <section className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-20 border-t border-white/5">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wider text-white">System Evolution & Phases</h2>
          <p className="text-xs md:text-sm text-slate-500 uppercase tracking-widest font-mono">
            Deploy timelines towards global kick-off
          </p>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-32 space-y-10 max-w-3xl">
          {/* Phase 1 */}
          <div className="relative pl-6 md:pl-10">
            <span className="absolute left-[-5px] top-1.5 h-2.5 w-2.5 rounded-full bg-aegis-cyan shadow-[0_0_8px_#00f2fe]" />
            <div className="font-mono text-[9px] font-bold text-aegis-cyan uppercase tracking-widest">
              Phase 1 (Active)
            </div>
            <h4 className="text-sm font-bold text-slate-100 mt-1">Telemetry Foundations & OS Shell</h4>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Complete layout designs, UI frameworks, client state structures, and routing components ready for operations.
            </p>
          </div>

          {/* Phase 2 */}
          <div className="relative pl-6 md:pl-10">
            <span className="absolute left-[-5px] top-1.5 h-2.5 w-2.5 rounded-full bg-white/20" />
            <div className="font-mono text-[9px] font-bold text-slate-500 uppercase tracking-widest">
              Phase 2 (Q4 2026)
            </div>
            <h4 className="text-sm font-bold text-slate-300 mt-1">Multi-Agent AI Integration</h4>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Plugging in RAG knowledge pools, deploying security analysis agent workflows, and launching simulation scenarios.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-aegis-bg-deep/80 px-6 py-8 text-center text-xs text-slate-500 font-mono">
        <p>© 2026 AEGIS Command Operations. All rights reserved. Classed classified level-4 security.</p>
      </footer>
    </div>
  );
}
