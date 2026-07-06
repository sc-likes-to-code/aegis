"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUiStore } from "@/store/use-ui-store";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Activity,
  MapPin,
  Box,
  Users,
  Sparkles,
  Radar,
  Shield,
  HeartPulse,
  Store,
  ClipboardList,
  Bus,
  Leaf,
  Network,
  Cpu,
  BarChart3,
  FileText,
  Settings,
  User,
  Lock,
  ChevronLeft,
  ChevronRight,
  Hexagon
} from "lucide-react";

interface SidebarItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface SidebarGroup {
  title: string;
  items: SidebarItem[];
}

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUiStore();

  // Exclude auth and landing routes from having sidebar display (handled in layout or route check)
  const isAuthRoute =
    pathname === "/" ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/register") ||
    pathname.startsWith("/forgot-password") ||
    pathname.startsWith("/maintenance");

  if (isAuthRoute) return null;

  const navigationGroups: SidebarGroup[] = [
    {
      title: "Core Command",
      items: [
        { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
        { name: "Mission Control", href: "/mission-control", icon: Activity },
        { name: "Digital Twin", href: "/digital-twin", icon: Box },
        { name: "Knowledge Graph", href: "/knowledge-graph", icon: Network },
        { name: "Simulations", href: "/simulations", icon: Cpu },
      ],
    },
    {
      title: "Domain Verticals",
      items: [
        { name: "Stadiums", href: "/stadiums", icon: MapPin },
        { name: "Security Operations", href: "/security", icon: Shield },
        { name: "Medical Dispatch", href: "/medical", icon: HeartPulse },
        { name: "Crowd Intelligence", href: "/crowd-intelligence", icon: Radar },
        { name: "Transportation", href: "/transport", icon: Bus },
        { name: "Fan Hub", href: "/fan-hub", icon: Users },
        { name: "Vendors & POS", href: "/vendors", icon: Store },
      ],
    },
    {
      title: "Core Services",
      items: [
        { name: "Operations", href: "/operations", icon: ClipboardList },
        { name: "Sustainability", href: "/sustainability", icon: Leaf },
        { name: "AI Assistant", href: "/ai-assistant", icon: Sparkles },
      ],
    },
    {
      title: "Management",
      items: [
        { name: "Executive Analytics", href: "/analytics", icon: BarChart3 },
        { name: "System Reports", href: "/reports", icon: FileText },
        { name: "User Profile", href: "/profile", icon: User },
        { name: "Admin Dashboard", href: "/admin", icon: Lock },
        { name: "Settings", href: "/settings", icon: Settings },
      ],
    },
  ];

  return (
    <motion.aside
      className={cn(
        "fixed top-0 left-0 z-30 h-screen border-r border-white/5 bg-aegis-bg-deep/80 backdrop-blur-xl flex flex-col transition-all duration-300",
        sidebarCollapsed ? "w-16" : "w-64"
      )}
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-white/5">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Hexagon className="h-7 w-7 text-aegis-cyan animate-[glow-pulse_3s_infinite] fill-aegis-cyan/10" />
          {!sidebarCollapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="text-lg font-bold tracking-wider text-slate-100 uppercase bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-400"
            >
              AEGIS
            </motion.span>
          )}
        </Link>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto px-2 py-4 space-y-6">
        {navigationGroups.map((group, groupIdx) => (
          <div key={groupIdx} className="space-y-1">
            {!sidebarCollapsed && (
              <h3 className="px-3 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                {group.title}
              </h3>
            )}
            <ul className="space-y-1">
              {group.items.map((item, itemIdx) => {
                const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                const Icon = item.icon;
                return (
                  <li key={itemIdx}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all group relative",
                        isActive
                          ? "bg-aegis-cyan/10 text-aegis-cyan border-l-2 border-aegis-cyan"
                          : "text-slate-400 hover:bg-white/5 hover:text-slate-100 border-l-2 border-transparent"
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110",
                          isActive ? "text-aegis-cyan" : "text-slate-400 group-hover:text-slate-100"
                        )}
                      />
                      {!sidebarCollapsed ? (
                        <span className="truncate">{item.name}</span>
                      ) : (
                        // Hover Tooltip for collapsed sidebar
                        <span className="absolute left-14 z-50 rounded bg-aegis-bg-panel border border-white/10 px-2 py-1 text-xs text-white opacity-0 transition-opacity pointer-events-none group-hover:opacity-100 whitespace-nowrap shadow-xl">
                          {item.name}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Collapse Toggle Footer Button */}
      <div className="p-2 border-t border-white/5 bg-aegis-bg-deep/40">
        <button
          onClick={toggleSidebar}
          className="flex w-full items-center justify-center rounded-lg py-2 text-slate-400 hover:bg-white/5 hover:text-slate-100 transition-all cursor-pointer"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-5 w-5 text-aegis-cyan" />
          ) : (
            <div className="flex items-center gap-2">
              <ChevronLeft className="h-5 w-5 text-aegis-cyan" />
              <span className="text-xs font-semibold uppercase tracking-wider">COLLAPSE</span>
            </div>
          )}
        </button>
      </div>
    </motion.aside>
  );
}
