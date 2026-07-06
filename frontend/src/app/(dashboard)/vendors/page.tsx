"use client";

import React from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { Store, CreditCard, ShoppingBag, Database } from "lucide-react";

export default function VendorsOperations() {
  const vendors = [
    { name: "Sector A Burgers", transactions: "1,240", stock: "Nominal", status: "Online" },
    { name: "Gate 12 Refreshments", transactions: "3,490", stock: "Low Stock", status: "Online" },
    { name: "FIFA Official Store", transactions: "4,120", stock: "Nominal", status: "Online" },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Vendors & POS Control
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          TRANSACTION VOLUMES // POS NETWORK INTEGRITY INDICATORS
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard title="Total POS Sales volume" value="$148.4k" progress={75} progressColor="cyan" icon={CreditCard} />
        <MetricCard title="Transactions Processed" value="8,850" progress={88} progressColor="cyan" icon={ShoppingBag} />
        <MetricCard title="Vendor Terminal SLA" value="99.99%" progress={100} progressColor="emerald" icon={Store} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard title="Hourly Sales volumes" subtitle="POS aggregate metrics" type="bar" />
        </div>

        <GlassPanel className="space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2 text-slate-200 font-bold uppercase font-mono text-[10px]">
            <Database className="h-4.5 w-4.5 text-aegis-cyan" />
            <span>Connected Vendor Hubs</span>
          </div>

          <div className="space-y-3 font-mono text-xs text-slate-400">
            {vendors.map((vendor, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-2">
                <div>
                  <span className="text-slate-200 block font-bold">{vendor.name}</span>
                  <span className="text-[10px] text-slate-500">{vendor.transactions} orders</span>
                </div>
                <div className="text-right">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase block ${
                      vendor.stock === "Nominal" ? "text-aegis-emerald bg-aegis-emerald/10" : "text-aegis-amber bg-aegis-amber/10"
                    }`}
                  >
                    {vendor.stock}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
