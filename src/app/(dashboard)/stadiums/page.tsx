"use client";

import React from "react";
import Link from "next/link";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MapPin, Users, ShieldAlert, ArrowRight, ShieldCheck, Thermometer, Cloud } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StadiumVenue {
  id: string;
  name: string;
  location: string;
  capacity: string;
  occupancy: string;
  incidents: number;
  status: "nominal" | "degraded" | "critical";
  temp: string;
  weather: string;
}

export default function StadiumsList() {
  const stadiums: StadiumVenue[] = [
    {
      id: "sofi-la",
      name: "SoFi Stadium",
      location: "Los Angeles, USA",
      capacity: "70,240",
      occupancy: "64,800 (92%)",
      incidents: 2,
      status: "degraded",
      temp: "24°C",
      weather: "Clear Skies",
    },
    {
      id: "metlife-ny",
      name: "MetLife Stadium",
      location: "New York/New Jersey, USA",
      capacity: "82,500",
      occupancy: "80,100 (97%)",
      incidents: 0,
      status: "nominal",
      temp: "19°C",
      weather: "Muted Rain",
    },
    {
      id: "azteca-mx",
      name: "Estadio Azteca",
      location: "Mexico City, Mexico",
      capacity: "87,523",
      occupancy: "85,450 (98%)",
      incidents: 1,
      status: "nominal",
      temp: "21°C",
      weather: "Partly Cloudy",
    },
    {
      id: "bc-place-ca",
      name: "BC Place",
      location: "Vancouver, Canada",
      capacity: "54,500",
      occupancy: "41,200 (75%)",
      incidents: 0,
      status: "nominal",
      temp: "16°C",
      weather: "Clear Overcast",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Stadium Infrastructure
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          CONNECTED FIFA WORLD CUP 2026 VENUES // LIVE OCCUPANCY telemetry
        </p>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stadiums.map((stadium) => (
          <GlassPanel
            key={stadium.id}
            hoverEffect
            glow={stadium.status === "degraded" ? "amber" : "none"}
            className="flex flex-col justify-between gap-5 p-6"
          >
            {/* Top row Info */}
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[9px] font-mono font-bold tracking-widest text-slate-500 uppercase flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-aegis-cyan" />
                  {stadium.location}
                </span>
                <h3 className="text-lg font-bold text-slate-100">{stadium.name}</h3>
              </div>

              {/* Status Badge */}
              <div
                className={`rounded border px-2 py-0.5 font-mono text-[9px] font-bold uppercase ${
                  stadium.status === "nominal"
                    ? "text-aegis-emerald border-aegis-emerald/20 bg-aegis-emerald/10"
                    : stadium.status === "degraded"
                    ? "text-aegis-amber border-aegis-amber/20 bg-aegis-amber/10 animate-pulse"
                    : "text-aegis-red border-aegis-red/20 bg-aegis-red/10"
                }`}
              >
                {stadium.status}
              </div>
            </div>

            {/* Middle metrics row */}
            <div className="grid grid-cols-3 gap-4 border-t border-b border-white/5 py-4 font-mono text-[10px] text-slate-400">
              <div className="space-y-0.5">
                <span className="text-slate-600 block uppercase text-[8px]">Occupancy Load</span>
                <span className="text-slate-200 flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-slate-500" />
                  {stadium.occupancy}
                </span>
              </div>

              <div className="space-y-0.5">
                <span className="text-slate-600 block uppercase text-[8px]">Active Alarms</span>
                <span className="text-slate-200 flex items-center gap-1 font-bold">
                  <ShieldAlert className={`h-3.5 w-3.5 ${stadium.incidents > 0 ? "text-aegis-amber" : "text-slate-500"}`} />
                  {stadium.incidents} Incidents
                </span>
              </div>

              <div className="space-y-0.5">
                <span className="text-slate-600 block uppercase text-[8px]">Environmental</span>
                <span className="text-slate-200 flex items-center gap-1">
                  <Thermometer className="h-3.5 w-3.5 text-slate-500" />
                  {stadium.temp} ({stadium.weather})
                </span>
              </div>
            </div>

            {/* Bottom Actions button */}
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-mono text-slate-600 uppercase">
                ID Reference: SYS_V-{stadium.id.toUpperCase()}
              </span>
              <Button asChild variant="glass" size="sm">
                <Link href={`/stadiums/${stadium.id}`} className="flex items-center gap-1">
                  <span>Enter sector overlay</span>
                  <ArrowRight className="h-3 w-3 text-aegis-cyan" />
                </Link>
              </Button>
            </div>
          </GlassPanel>
        ))}
      </div>
    </div>
  );
}
