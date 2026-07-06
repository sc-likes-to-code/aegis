import { create } from "zustand";

export interface Agent {
  id: string;
  name: string;
  role: string;
  status: "idle" | "thinking" | "executing" | "offline";
  currentTask?: string;
  confidence: number;
}

interface AgentState {
  agents: Agent[];
  activeAgentId: string | null;
  setAgents: (agents: Agent[]) => void;
  setActiveAgentId: (id: string | null) => void;
}

export const useAgentStore = create<AgentState>((set) => ({
  agents: [],
  activeAgentId: null,
  setAgents: (agents) => set({ agents }),
  setActiveAgentId: (id) => set({ activeAgentId: id }),
}));
