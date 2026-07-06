"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GlassPanel } from "@/components/shared/glass-panel";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { User, Mail, ShieldAlert, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuthStore } from "@/store/use-auth-store";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { register, error, isLoading, clearError } = useAuthStore();

  React.useEffect(() => {
    clearError();
  }, [clearError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await register(name, email, token, password);
    if (success) {
      alert("Profile initialized successfully. Proceeding to access terminal.");
      router.push("/login");
    }
  };

  return (
    <GlassPanel className="p-8 space-y-6">
      <div className="space-y-1.5 text-center">
        <h2 className="text-lg font-bold text-slate-100 uppercase">Initialize Profile</h2>
        <p className="text-xs text-slate-500 font-mono">REQUEST OPERATOR WORKSPACE KEYS</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-aegis-red/20 bg-aegis-red/5 p-3 text-xs text-aegis-red font-mono flex items-start gap-2">
            <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <p className="leading-snug">{error}</p>
          </div>
        )}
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

        {/* Security Password Field */}
        <div className="space-y-1.5 font-mono text-xs">
          <label className="text-slate-400 block font-semibold">Security Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300 cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Action Button */}
        <Button
          type="submit"
          variant="primary"
          className="w-full h-10 font-bold uppercase tracking-widest text-xs"
          disabled={isLoading}
        >
          {isLoading ? "Initializing..." : "Initialize Profile"}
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
