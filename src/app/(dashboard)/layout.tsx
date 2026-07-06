"use client";

import React from "react";
import { Sidebar } from "@/components/shared/sidebar";
import { TopNav } from "@/components/shared/top-nav";
import { useUiStore } from "@/store/use-ui-store";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { sidebarCollapsed } = useUiStore();
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-aegis-bg-deep flex flex-col">
      <Sidebar />
      <TopNav />
      <main
        className={cn(
          "flex-1 pt-16 transition-all duration-300 min-h-screen flex flex-col",
          sidebarCollapsed ? "md:pl-16" : "md:pl-64"
        )}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="flex-1 p-6 md:p-8 flex flex-col"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
