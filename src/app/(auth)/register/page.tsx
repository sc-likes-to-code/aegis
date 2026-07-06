"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GlassPanel } from "@/components/shared/glass-panel";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { User, Mail, ShieldAlert } from "lucide-react";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/login");
  };

  return (
    <GlassPanel className="p-8 space-y-6">
      <div className="space-y-1.5 text-center">
        <h2 className="text-lg font-bold text-slate-100 uppercase">Initialize Profile</h2>
        <p className="text-xs text-slate-500 font-mono">REQUEST OPERATOR WORKSPACE KEYS</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Field */}
        <div className="space-y-1.5 font-mono text-xs">
          <label className="text-slate-400 block font-semibold">Operator Full Name</label>
          <div className="relative">
            <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <Input
              type="text"
              placeholder="Gianni Infantino"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="pl-10"
              required
            />
          </div>
        </div>

        {/* Email Field */}
        <div className="space-y-1.5 font-mono text-xs">
          <label className="text-slate-400 block font-semibold">System Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <Input
              type="email"
              placeholder="operator@aegis.fifa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10"
              required
            />
          </div>
        </div>

        {/* Activation Token Field */}
        <div className="space-y-1.5 font-mono text-xs">
          <label className="text-slate-400 block font-semibold">FIFA Activation Token</label>
          <div className="relative">
            <ShieldAlert className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <Input
              type="text"
              placeholder="SYS-2026-F1FA-XXXX"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="pl-10"
              required
            />
          </div>
        </div>

        {/* Action Button */}
        <Button type="submit" variant="primary" className="w-full h-10 font-bold uppercase tracking-widest text-xs">
          Initialize Profile
        </Button>
      </form>

      <div className="text-center font-mono text-[10px] text-slate-500 border-t border-white/5 pt-4">
        <span>Already have an active key? </span>
        <Link href="/login" className="text-aegis-cyan hover:underline">
          Access terminal
        </Link>
      </div>
    </GlassPanel>
  );
}
