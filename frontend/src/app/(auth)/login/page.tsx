"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GlassPanel } from "@/components/shared/glass-panel";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lock, Mail, Eye, EyeOff } from "lucide-react";

import { useAuthStore } from "@/store/use-auth-store";
import { AlertCircle } from "lucide-react";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const { login, error, isLoading, clearError } = useAuthStore();

  React.useEffect(() => {
    clearError();
  }, [clearError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      router.push("/dashboard");
    }
  };

  return (
    <GlassPanel className="p-8 space-y-6">
      <div className="space-y-1.5 text-center">
        <h2 className="text-lg font-bold text-slate-100 uppercase">Access Terminal</h2>
        <p className="text-xs text-slate-500 font-mono">ENTER L4-ADMIN OR DISPATCH CREDENTIALS</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-aegis-red/20 bg-aegis-red/5 p-3 text-xs text-aegis-red font-mono flex items-start gap-2">
            <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <p className="leading-snug">{error}</p>
          </div>
        )}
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

        {/* Password Field */}
        <div className="space-y-1.5 font-mono text-xs">
          <div className="flex justify-between items-center">
            <label className="text-slate-400 font-semibold">Security Password</label>
            <Link href="/forgot-password" className="text-[10px] text-aegis-cyan hover:underline">
              Recover access?
            </Link>
          </div>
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
          {isLoading ? "Signing In..." : "Sign In"}
        </Button>
      </form>

      <div className="text-center font-mono text-[10px] text-slate-500 border-t border-white/5 pt-4">
        <span>Request environment keys? </span>
        <Link href="/register" className="text-aegis-cyan hover:underline">
          Initialize profile
        </Link>
      </div>
    </GlassPanel>
  );
}
