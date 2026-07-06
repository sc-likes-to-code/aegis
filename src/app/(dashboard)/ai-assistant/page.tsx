"use client";

import React, { useState } from "react";
import { GlassPanel } from "@/components/shared/glass-panel";
import { AiResponseCard } from "@/components/dashboard/ai-response-card";
import { Sparkles, Send, BrainCircuit, Terminal, MessageSquare, Plus, ArrowUpRight, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  id: string;
  sender: "user" | "ai";
  query?: string; // only for AI sender
  text: string;
  reasoningSteps?: string[];
  confidenceScore?: number;
  modelUsed?: string;
  tokensUsed?: number;
}

export default function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m-1",
      sender: "ai",
      query: "Analyze current traffic rates at SoFi Stadium Gate 12",
      text: "The crowd flow telemetry shows 92% occupancy load at Sector 12 with ingress backing up into public pathways. Dispatch recommendation issued for Tactical Squad C to release ticket barriers. Crowd flow is expected to recover to nominal rates within 8 minutes.",
      reasoningSteps: [
        "Identified target venue: SoFi Stadium (LA)",
        "Pulled ingress metrics for Gate 12 (occupancy load: 92%)",
        "Assessed queue decay rate vs nominal exit sizes",
        "Formulated dispatch override protocol",
      ],
      confidenceScore: 98.6,
      modelUsed: "AEGIS-Command-v2",
      tokensUsed: 1420,
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [selectedModel, setSelectedModel] = useState("AEGIS-Command-v2");

  const models = ["AEGIS-Command-v2", "AEGIS-Reasoning-v1", "AEGIS-Broad-v1"];

  const suggestions = [
    "Run extreme weather evacuation simulation",
    "List security squads dispatched in East Sector",
    "Check POS vendor connection SLA status",
  ];

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsgId = `m-u-${Date.now()}`;
    const userMsg: Message = {
      id: userMsgId,
      sender: "user",
      text: chatInput,
    };

    setMessages((prev) => [...prev, userMsg]);
    const input = chatInput;
    setChatInput("");

    // Simulate AI thinking and response
    setTimeout(() => {
      const aiMsg: Message = {
        id: `m-a-${Date.now()}`,
        sender: "ai",
        query: input,
        text: `MOCK RESPONSE: The system compiled user instructions for query "${input}". Cognitive planners have successfully aligned security networks and verified telemetry parameters. No nominal discrepancies detected.`,
        reasoningSteps: [
          "Parsed query context tags",
          "Indexed relational telemetry parameters",
          "Generated alignment scoring vectors",
        ],
        confidenceScore: 95.4,
        modelUsed: selectedModel,
        tokensUsed: 840,
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1000);
  };

  return (
    <div className="space-y-6 flex-1 flex flex-col h-full max-w-5xl mx-auto w-full">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-aegis-cyan/10 border border-aegis-cyan/15 w-10 h-10 flex items-center justify-center text-aegis-cyan shadow-sm animate-pulse">
            <BrainCircuit className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold uppercase tracking-wider text-slate-100">
              AI Command Assistant
            </h1>
            <p className="text-xs text-slate-500 font-mono">
              DIRECT ACCESS TO COGNITIVE WORKSPACE PLANNER
            </p>
          </div>
        </div>

        {/* Model dropdown indicator */}
        <div className="flex items-center gap-1.5 font-mono text-[10px] bg-white/5 border border-white/5 rounded-lg p-1">
          {models.map((mod) => (
            <button
              key={mod}
              onClick={() => setSelectedModel(mod)}
              className={`px-2.5 py-1 rounded cursor-pointer transition-all ${
                selectedModel === mod ? "bg-aegis-cyan text-black font-bold" : "text-slate-400 hover:text-white"
              }`}
            >
              {mod}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Display Box */}
      <div className="flex-1 min-h-[300px] overflow-y-auto space-y-6 p-2">
        {messages.map((msg) =>
          msg.sender === "user" ? (
            <div key={msg.id} className="flex justify-end">
              <div className="max-w-[80%] rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs text-slate-200 font-sans shadow-inner">
                {msg.text}
              </div>
            </div>
          ) : (
            <AiResponseCard
              key={msg.id}
              query={msg.query || ""}
              response={msg.text}
              reasoningSteps={msg.reasoningSteps}
              confidenceScore={msg.confidenceScore}
              modelUsed={msg.modelUsed}
              tokensUsed={msg.tokensUsed}
            />
          )
        )}
      </div>

      {/* Suggested prompts area */}
      <div className="space-y-2">
        <span className="text-[9px] font-mono font-bold tracking-widest text-slate-500 uppercase block">
          Suggested Operator Queries
        </span>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((sug, idx) => (
            <button
              key={idx}
              onClick={() => setChatInput(sug)}
              className="flex items-center gap-1 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 rounded-full px-3 py-1.5 text-[10px] font-mono transition-all cursor-pointer"
            >
              <span>{sug}</span>
              <ArrowUpRight className="h-3 w-3 text-slate-500" />
            </button>
          ))}
        </div>
      </div>

      {/* Form Chat Input */}
      <form onSubmit={handleSendChat} className="flex gap-3 border-t border-white/5 pt-4">
        <input
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          placeholder="Query stadium status, dispatch actions, trigger simulations..."
          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-aegis-cyan/60 focus:ring-1 focus:ring-aegis-cyan/35"
        />
        <Button type="submit" variant="primary" className="h-10 px-5 flex items-center gap-1.5">
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">Send Query</span>
        </Button>
      </form>
    </div>
  );
}
