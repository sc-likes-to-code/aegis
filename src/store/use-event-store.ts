import { create } from "zustand";

export interface Incident {
  id: string;
  title: string;
  location: string;
  severity: "nominal" | "low" | "medium" | "high" | "critical";
  status: "active" | "dispatched" | "resolving" | "resolved";
  timestamp: string;
  assignedTeam: string;
}

interface EventState {
  incidents: Incident[];
  activeSeverityLevel: "nominal" | "warning" | "emergency";
  setIncidents: (incidents: Incident[]) => void;
  setActiveSeverityLevel: (level: "nominal" | "warning" | "emergency") => void;
}

export const useEventStore = create<EventState>((set) => ({
  incidents: [],
  activeSeverityLevel: "nominal",
  setIncidents: (incidents) => set({ incidents }),
  setActiveSeverityLevel: (level) => set({ activeSeverityLevel: level }),
}));
