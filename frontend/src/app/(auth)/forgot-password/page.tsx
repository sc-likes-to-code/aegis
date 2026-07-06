"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GlassPanel } from "@/components/shared/glass-panel";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, RefreshCw } from "lucide-react";

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <GlassPanel className="p-8 space-y-6">
      <div className="space-y-1.5 text-center">
        <h2 className="text-lg font-bold text-slate-100 uppercase">Recover Access</h2>
        <p className="text-xs text-slate-500 font-mono">REQUEST RESET DECK OVERRIDES</p>
      </div>

      {submitted ? (
        <div className="space-y-4 py-2 font-mono text-xs text-center">
          <div className="rounded-lg border border-aegis-emerald/20 bg-aegis-emerald/5 p-4 text-aegis-emerald leading-relaxed">
            CRITICAL OVERRIDE ISSUED: <br />
            An access recovery code has been dispatched to <strong className="text-white">{email}</strong>.
          </div>
          <Button asChild variant="glass" className="w-full">
            <Link href="/login">Return to Terminal</Link>
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email Field */}
        <div className="space-y-1.5 font-mono text-xs">
          <label className="text-slate-400 block font-semibold">Registered Operator Email</label>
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

        {/* Action Button */}
        <Button type="submit" variant="primary" className="w-full h-10 font-bold uppercase tracking-widest text-xs">
          Request Override
        </Button>
      </form>
      )}

      <div className="text-center font-mono text-[10px] text-slate-500 border-t border-white/5 pt-4">
        <Link href="/login" className="text-aegis-cyan hover:underline">
          Return to login
        </Link>
      </div>
    </GlassPanel>
  );
}
