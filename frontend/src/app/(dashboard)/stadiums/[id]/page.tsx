import React from "react";
import Link from "next/link";
import { GlassPanel } from "@/components/shared/glass-panel";
import { HeatmapCard } from "@/components/dashboard/heatmap-card";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { ArrowLeft, MapPin, Users, Activity, ShieldAlert, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function StadiumDetail({ params }: PageProps) {
  const resolvedParams = await params;
  const id = resolvedParams.id;

  const stadiumNames: Record<string, { name: string; location: string; totalLoad: string }> = {
    "sofi-la": { name: "SoFi Stadium", location: "Los Angeles, USA", totalLoad: "64,800 / 70,240 (92%)" },
    "metlife-ny": { name: "MetLife Stadium", location: "New York/New Jersey, USA", totalLoad: "80,100 / 82,500 (97%)" },
    "azteca-mx": { name: "Estadio Azteca", location: "Mexico City, Mexico", totalLoad: "85,450 / 87,523 (98%)" },
    "bc-place-ca": { name: "BC Place", location: "Vancouver, Canada", totalLoad: "41,200 / 54,500 (75%)" },
  };

  const currentStadium = stadiumNames[id] || {
    name: "Standard FIFA Arena",
    location: "Global Location",
    totalLoad: "45,000 / 60,000 (75%)",
  };

  return (
    <div className="space-y-6">
      {/* Header back button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <Button asChild variant="glass" size="icon" className="h-8 w-8 shrink-0">
            <Link href="/stadiums">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <span className="text-[9px] font-mono font-bold tracking-widest text-slate-500 uppercase flex items-center gap-1">
              <MapPin className="h-3 w-3 text-aegis-cyan" />
              {currentStadium.location}
            </span>
            <h1 className="text-xl font-bold uppercase tracking-wider text-slate-100">
              {currentStadium.name} Telemetry
            </h1>
          </div>
        </div>

        <div className="font-mono text-xs bg-white/5 border border-white/5 rounded-lg px-3 py-1 text-slate-400">
          STADIUM_REF: <span className="text-aegis-cyan font-bold">SYS_V_{id.toUpperCase()}</span>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          title="Telemetry Occupancy"
          value={currentStadium.totalLoad}
          progress={90}
          progressColor="cyan"
          icon={Users}
        />
        <MetricCard
          title="Core Ingress Rate"
          value="480 fans/min"
          progress={65}
          progressColor="emerald"
          icon={Activity}
        />
        <MetricCard
          title="Perimeter Alert State"
          value="Nominal"
          progress={0}
          progressColor="emerald"
          icon={ShieldAlert}
          description="All entry lines checking secure RFID credentials."
        />
      </div>

      {/* Main Grid: Heatmap + Ingress analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* Seating thermal grid */}
          <HeatmapCard title="Stadium Seating sector Loading Matrix" />
        </div>

        <div className="space-y-6">
          {/* Local Ingress charts */}
          <ChartCard
            title="Local Gate Ingress load"
            subtitle="Hourly counts by gate"
            type="bar"
          />

          {/* Quick status information */}
          <GlassPanel className="space-y-3 font-mono text-[10px] text-slate-400 border-aegis-cyan/10">
            <div className="flex items-center gap-1 text-slate-200 font-bold border-b border-white/5 pb-2">
              <Cpu className="h-4 w-4 text-aegis-cyan" />
              <span>STADIUM CONTROLLER OVERRIDES</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>GATE_ACCESS_STATION:</span>
                <span className="text-aegis-emerald font-bold">ONLINE</span>
              </div>
              <div className="flex justify-between">
                <span>SECTOR_FIRE_ALARM:</span>
                <span className="text-aegis-emerald font-bold">ARMED</span>
              </div>
              <div className="flex justify-between">
                <span>VENDORS_POS_SANITY:</span>
                <span className="text-aegis-emerald font-bold">99.98% SLA</span>
              </div>
              <div className="flex justify-between">
                <span>MED_BAY_OCCUPANCY:</span>
                <span className="text-aegis-amber font-bold">12% LOAD</span>
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}
