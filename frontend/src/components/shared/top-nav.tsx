"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUiStore } from "@/store/use-ui-store";
import { useNotificationStore } from "@/store/use-notification-store";
import { useAuthStore } from "@/store/use-auth-store";
import { useUserStore } from "@/store/use-user-store";
import { Breadcrumbs } from "./breadcrumbs";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Search,
  Activity,
  User,
  Settings,
  ShieldAlert,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Hexagon,
  Sparkles,
  Info,
  Sliders,
  Database,
  MapPin
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";

export function TopNav() {
  const router = useRouter();
  const { sidebarCollapsed, toggleSidebar, setCommandPaletteOpen, notificationsOpen, setNotificationsOpen } = useUiStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { notifications, unreadCount, fetchNotifications, markAsRead, markAllAsRead } = useNotificationStore();
  const { user, logout } = useAuthStore();
  const { profile, fetchProfile } = useUserStore();

  React.useEffect(() => {
    fetchNotifications();
    fetchProfile();
  }, [fetchNotifications, fetchProfile]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="fixed top-0 right-0 z-20 flex h-16 w-full items-center justify-between border-b border-white/5 bg-aegis-bg-deep/50 backdrop-blur-md px-6 transition-all duration-300">
      {/* Left side: Spaced offset to prevent overlaying the sidebar, plus navigation indicators */}
      <div
        className={cn(
          "flex items-center gap-4 transition-all duration-300",
          sidebarCollapsed ? "pl-16" : "pl-64"
        )}
      >
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex md:hidden text-slate-400 hover:text-white cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden md:block">
          <Breadcrumbs />
        </div>
      </div>

      {/* Right side: Global status indicators, system search, and alerts */}
      <div className="flex items-center gap-4">
        {/* System Pulse Indicator */}
        <div className="hidden lg:flex items-center gap-2 rounded-full border border-white/5 bg-white/5 px-3 py-1 font-mono text-[10px] text-slate-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-aegis-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-aegis-cyan"></span>
          </span>
          <span className="uppercase text-slate-300 font-semibold tracking-wider">AEGIS CORE: NOMINAL</span>
          <span className="text-slate-600">|</span>
          <span>99.98% SLA</span>
        </div>

        {/* Command Search Trigger Button */}
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="flex h-9 items-center gap-2 rounded-lg border border-white/5 bg-white/5 px-3 py-1 text-slate-400 hover:bg-white/10 hover:text-white transition-all cursor-pointer text-xs"
        >
          <Search className="h-4 w-4" />
          <span className="hidden sm:inline">Search system...</span>
          <kbd className="hidden sm:inline-block rounded bg-white/10 px-1.5 py-0.5 text-[9px] font-mono text-slate-400">
            Ctrl+K
          </kbd>
        </button>

        {/* Custom Notifications Bell with Dropdown Drawer */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className={cn(
              "relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/5 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white transition-all cursor-pointer",
              notificationsOpen && "bg-aegis-cyan/10 border-aegis-cyan/30 text-aegis-cyan"
            )}
          >
            <Bell className="h-4.5 w-4.5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-aegis-red opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-aegis-red"></span>
              </span>
            )}
          </button>

          {/* Notifications Dropdown Drawer */}
          <AnimatePresence>
            {notificationsOpen && (
              <>
                <div
                  className="fixed inset-0 z-40 cursor-default"
                  onClick={() => setNotificationsOpen(false)}
                />
                <motion.div
                  className="absolute right-0 mt-2 z-50 w-80 rounded-xl border border-white/10 bg-aegis-bg-panel/95 shadow-2xl backdrop-blur-xl p-4 space-y-4"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-200">System Incidents</span>
                    <span className="text-[10px] font-semibold text-aegis-cyan hover:underline cursor-pointer" onClick={() => router.push("/security")}>
                      View security board
                    </span>
                  </div>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="text-[10px] text-slate-500 font-mono text-center py-4">NO ACTIVE INCIDENTS</p>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markAsRead(notif.id)}
                          className={cn(
                            "rounded-lg border p-2.5 space-y-1.5 text-xs transition-colors cursor-pointer hover:bg-white/5",
                            notif.is_read ? "opacity-40" : "",
                            notif.severity === "critical"
                              ? "border-aegis-red/20 bg-aegis-red/5"
                              : notif.severity === "warning"
                              ? "border-aegis-amber/20 bg-aegis-amber/5"
                              : notif.severity === "success"
                              ? "border-aegis-emerald/20 bg-aegis-emerald/5"
                              : "border-white/5 bg-white/5"
                          )}
                        >
                          <div className="flex items-center justify-between font-mono text-[9px] font-bold">
                            <span
                              className={cn(
                                notif.severity === "critical"
                                  ? "text-aegis-red uppercase"
                                  : notif.severity === "warning"
                                  ? "text-aegis-amber uppercase"
                                  : notif.severity === "success"
                                  ? "text-aegis-emerald uppercase"
                                  : "text-slate-400 uppercase"
                              )}
                            >
                              {notif.title}
                            </span>
                            <span className="text-slate-500">
                              {new Date(notif.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </span>
                          </div>
                          <p className="text-slate-300 leading-snug">{notif.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* User Account / Profile Dropdown Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/5 px-3 py-1 text-slate-400 hover:bg-white/10 hover:text-white transition-all cursor-pointer">
              <div className="h-6 w-6 rounded-full bg-gradient-to-r from-aegis-cyan to-aegis-blue flex items-center justify-center font-bold text-[10px] text-black">
                {profile?.name ? profile.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "OP"}
              </div>
              <span className="hidden sm:inline text-xs font-semibold text-slate-200">{profile?.name || user?.email || "Operator"}</span>
              <ChevronDown className="h-3 w-3 text-slate-500" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="z-50 w-56 rounded-xl border border-white/10 bg-aegis-bg-panel/95 p-1 shadow-2xl backdrop-blur-xl text-slate-300 animate-in fade-in-80 slide-in-from-top-1"
          >
            <div className="px-3 py-2 text-xs">
              <p className="font-semibold text-slate-100">{profile?.name || "System Operator"}</p>
              <p className="font-mono text-[9px] text-slate-500">{user?.role || "Guest"}</p>
            </div>
            <div className="h-[1px] bg-white/5 my-1" />
            
            <DropdownMenuItem
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-white/5 hover:text-white outline-none cursor-pointer"
              onClick={() => router.push("/profile")}
            >
              <User className="h-3.5 w-3.5 text-slate-400" />
              <span>Profile Information</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-white/5 hover:text-white outline-none cursor-pointer"
              onClick={() => router.push("/settings")}
            >
              <Settings className="h-3.5 w-3.5 text-slate-400" />
              <span>System Settings</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-white/5 hover:text-white outline-none cursor-pointer"
              onClick={() => router.push("/admin")}
            >
              <ShieldAlert className="h-3.5 w-3.5 text-slate-400" />
              <span>Administration Portal</span>
            </DropdownMenuItem>
            
            <div className="h-[1px] bg-white/5 my-1" />
            <DropdownMenuItem
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-aegis-red/20 hover:text-white text-aegis-red outline-none cursor-pointer"
              onClick={handleLogout}
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Log out session</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Mobile Sidebar overlay for responsive display */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="fixed top-0 left-0 z-50 h-screen w-64 border-r border-white/10 bg-aegis-bg-panel p-4 flex flex-col space-y-6"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Hexagon className="h-6 w-6 text-aegis-cyan fill-aegis-cyan/10 animate-[glow-pulse_3s_infinite]" />
                  <span className="text-md font-bold tracking-wider text-white">AEGIS MOBILE</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Basic Mobile Navigation List */}
              <nav className="flex-1 space-y-2 overflow-y-auto">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5"
                >
                  <Activity className="h-5 w-5 text-aegis-cyan" />
                  <span>Command Center</span>
                </Link>
                <Link
                  href="/mission-control"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5"
                >
                  <Database className="h-5 w-5 text-aegis-cyan" />
                  <span>Mission Control</span>
                </Link>
                <Link
                  href="/stadiums"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5"
                >
                  <MapPin className="h-5 w-5 text-aegis-cyan" />
                  <span>Stadium Telemetry</span>
                </Link>
                <Link
                  href="/security"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5"
                >
                  <ShieldAlert className="h-5 w-5 text-aegis-cyan" />
                  <span>Security dispatch</span>
                </Link>
                <Link
                  href="/ai-assistant"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5"
                >
                  <Sparkles className="h-5 w-5 text-aegis-cyan" />
                  <span>AI Assistant</span>
                </Link>
                <Link
                  href="/settings"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5"
                >
                  <Sliders className="h-5 w-5 text-aegis-cyan" />
                  <span>Settings Panel</span>
                </Link>
              </nav>
              <div className="border-t border-white/5 pt-4">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-aegis-red hover:bg-aegis-red/10 cursor-pointer"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Sign out</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
