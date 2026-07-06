"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useUiStore } from "@/store/use-ui-store";
import { Dialog, DialogContent, DialogOverlay, DialogTitle } from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Terminal, Play, ShieldAlert, FileText, ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface CommandItem {
  category: string;
  items: {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    description: string;
    shortcut?: string;
    action: () => void;
  }[];
}

export function CommandBar() {
  const router = useRouter();
  const { commandPaletteOpen, setCommandPaletteOpen } = useUiStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcut listener for Ctrl+K and /
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      } else if (e.key === "/" && !commandPaletteOpen && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        e.preventDefault();
        setCommandPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  const commandGroups: CommandItem[] = [
    {
      category: "Navigation Commands",
      items: [
        {
          icon: Terminal,
          label: "Go to Mission Control",
          description: "Open active threat streams and real-time overlays",
          shortcut: "G M",
          action: () => {
            router.push("/mission-control");
            setCommandPaletteOpen(false);
          },
        },
        {
          icon: Search,
          label: "View Stadium Telemetry",
          description: "Check capacity, loading states and zones",
          shortcut: "G S",
          action: () => {
            router.push("/stadiums");
            setCommandPaletteOpen(false);
          },
        },
        {
          icon: FileText,
          label: "Access Knowledge Graph",
          description: "Query entities, zones, and relational telemetry",
          shortcut: "G K",
          action: () => {
            router.push("/knowledge-graph");
            setCommandPaletteOpen(false);
          },
        },
      ],
    },
    {
      category: "System Actions",
      items: [
        {
          icon: Play,
          label: "Run Simulation: Extreme Weather",
          description: "Simulate category-2 storm evacuation scenarios",
          shortcut: "R S 1",
          action: () => {
            router.push("/simulations");
            setCommandPaletteOpen(false);
          },
        },
        {
          icon: ShieldAlert,
          label: "Trigger Red-Alert Lockdown",
          description: "MOCK ACTION: Lock all stadium sectors & dispatch squads",
          shortcut: "SYS LOCK",
          action: () => {
            alert("EMERGENCY COMMAND ISSUED: Initiating sector lock down protocol (Simulation only).");
            setCommandPaletteOpen(false);
          },
        },
      ],
    },
  ];

  // Filter items based on search query
  const filteredGroups = commandGroups
    .map((group) => {
      const matchedItems = group.items.filter(
        (item) =>
          item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { ...group, items: matchedItems };
    })
    .filter((group) => group.items.length > 0);

  const flatItems = filteredGroups.flatMap((group) => group.items);

  // Handle key navigation inside the open command palette
  const handleDialogKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % flatItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (flatItems[selectedIndex]) {
        flatItems[selectedIndex].action();
      }
    } else if (e.key === "Escape") {
      setCommandPaletteOpen(false);
    }
  };

  // Reset selection index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery]);

  // Scroll active item into view
  useEffect(() => {
    const activeEl = scrollContainerRef.current?.querySelector("[data-active='true']");
    if (activeEl) {
      activeEl.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex]);

  return (
    <Dialog open={commandPaletteOpen} onOpenChange={setCommandPaletteOpen}>
      <AnimatePresence>
        {commandPaletteOpen && (
          <>
            <DialogOverlay asChild>
              <motion.div
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            </DialogOverlay>

            <DialogContent asChild>
              <motion.div
                className="fixed top-[20%] left-1/2 z-50 w-full max-w-xl -translate-x-1/2 rounded-xl border border-white/10 bg-aegis-bg-panel/95 shadow-2xl backdrop-blur-xl focus:outline-none overflow-hidden font-sans"
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                onKeyDown={handleDialogKeyDown}
              >
                <DialogTitle className="sr-only">System Command Palette</DialogTitle>
                
                {/* Search Bar */}
                <div className="flex items-center gap-3 border-b border-white/5 px-4 py-3">
                  <Search className="h-5 w-5 text-slate-400 shrink-0" />
                  <input
                    autoFocus
                    placeholder="Search systems, trigger simulations, or navigate..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
                  />
                  <button
                    onClick={() => setCommandPaletteOpen(false)}
                    className="text-slate-500 hover:text-slate-300 rounded cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Command Items List */}
                <div
                  ref={scrollContainerRef}
                  className="max-h-[350px] overflow-y-auto p-2 space-y-4"
                >
                  {flatItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-8 text-slate-500">
                      <Terminal className="h-8 w-8 mb-2 opacity-30 text-aegis-cyan" />
                      <span className="text-sm">No command matches found</span>
                    </div>
                  ) : (
                    filteredGroups.map((group, groupIdx) => (
                      <div key={groupIdx} className="space-y-1">
                        <div className="px-3 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                          {group.category}
                        </div>
                        <div className="space-y-0.5">
                          {group.items.map((item, itemIdx) => {
                            // Calculate global index in flat list
                            const globalIdx =
                              filteredGroups
                                .slice(0, groupIdx)
                                .reduce((acc, g) => acc + g.items.length, 0) + itemIdx;
                            const isActive = globalIdx === selectedIndex;
                            const Icon = item.icon;

                            return (
                              <div
                                key={itemIdx}
                                data-active={isActive}
                                onClick={() => {
                                  setSelectedIndex(globalIdx);
                                  item.action();
                                }}
                                className={cn(
                                  "flex items-center justify-between rounded-lg px-3 py-2 cursor-pointer transition-all",
                                  isActive
                                    ? "bg-aegis-cyan/10 text-aegis-cyan border border-aegis-cyan/20"
                                    : "text-slate-300 hover:bg-white/5 border border-transparent"
                                )}
                              >
                                <div className="flex items-center gap-3">
                                  <div
                                    className={cn(
                                      "rounded p-1.5",
                                      isActive ? "bg-aegis-cyan/20 text-aegis-cyan" : "bg-white/5 text-slate-400"
                                    )}
                                  >
                                    <Icon className="h-4 w-4" />
                                  </div>
                                  <div>
                                    <div className="text-sm font-semibold">{item.label}</div>
                                    <div className="text-xs text-slate-400">{item.description}</div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  {item.shortcut && (
                                    <kbd className="hidden sm:inline-block rounded bg-white/5 border border-white/10 px-1.5 py-0.5 text-[9px] font-mono text-slate-400">
                                      {item.shortcut}
                                    </kbd>
                                  )}
                                  {isActive && (
                                    <ArrowRight className="h-4 w-4 text-aegis-cyan animate-pulse" />
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer status bar */}
                <div className="flex items-center justify-between border-t border-white/5 bg-aegis-bg-deep/40 px-4 py-2 text-[10px] text-slate-500 font-mono">
                  <div className="flex items-center gap-3">
                    <span>↑↓ to navigate</span>
                    <span>↵ to select</span>
                    <span>esc to close</span>
                  </div>
                  <div>AEGIS System OS v1.0</div>
                </div>
              </motion.div>
            </DialogContent>
          </>
        )}
      </AnimatePresence>
    </Dialog>
  );
}
