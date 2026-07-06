"use client";

import React from "react";
import { useAuthStore } from "@/store/use-auth-store";
import { useUserStore } from "@/store/use-user-store";
import { GlassPanel } from "@/components/shared/glass-panel";
import { Upload, ShieldAlert, Calendar } from "lucide-react";

export default function UserProfile() {
  const { user, fetchMe } = useAuthStore();
  const { profile, fetchProfile, uploadAvatar } = useUserStore();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!user) fetchMe();
    if (!profile) fetchProfile();
  }, [user, profile, fetchMe, fetchProfile]);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const success = await uploadAvatar(file);
      if (success) {
        alert("Avatar uploaded successfully.");
      } else {
        alert("Failed to upload avatar.");
      }
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const profileName = profile?.name || "System Operator";
  const userRole = user?.role || "Guest";
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL?.replace("/api/v1", "") || "http://localhost:8000";

  return (
    <div className="space-y-6 max-w-2xl mx-auto w-full">
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider text-slate-100">
          Executive Profile
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          USER TELEMETRY // SECURITY CLEARANCE MATRIX
        </p>
      </div>

      <GlassPanel className="flex flex-col items-center text-center p-8 space-y-4 border-aegis-cyan/15 relative">
        {/* Interactive Avatar Image Container */}
        <div 
          onClick={handleAvatarClick}
          className="relative h-24 w-24 rounded-full border-2 border-dashed border-aegis-cyan/40 bg-aegis-bg-deep flex items-center justify-center font-bold text-2xl text-slate-200 shadow-lg cursor-pointer group overflow-hidden"
        >
          {profile?.avatarUrl ? (
            <img 
              src={`${apiBaseUrl}${profile.avatarUrl}`} 
              alt="Avatar" 
              className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-40" 
            />
          ) : (
            <span className="group-hover:opacity-30 transition-opacity duration-300">
              {getInitials(profileName)}
            </span>
          )}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center text-aegis-cyan text-[10px] gap-1 font-mono">
            <Upload className="h-4.5 w-4.5" />
            <span>UPLOAD</span>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>

        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-100">{profileName}</h2>
          <span className="text-xs text-slate-500 font-mono">{userRole}</span>
        </div>

        <span className="px-2 py-0.5 rounded border border-aegis-cyan/30 bg-aegis-cyan/10 text-aegis-cyan font-mono text-[9px] font-bold uppercase tracking-widest">
          Clearance Level: {userRole}
        </span>
      </GlassPanel>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <GlassPanel className="flex items-center gap-3 p-4 font-mono">
          <ShieldAlert className="h-6 w-6 text-aegis-cyan shrink-0" />
          <div className="text-xs text-slate-400">
            <span className="text-slate-600 block text-[8px] uppercase">Access Privileges</span>
            <span className="text-slate-200 font-bold">
              {userRole === "Super Admin" || userRole === "Security Officer" 
                ? "Lockdown / Evac Overrides Active" 
                : "Nominal Sector Auditing Only"}
            </span>
          </div>
        </GlassPanel>

        <GlassPanel className="flex items-center gap-3 p-4 font-mono">
          <Calendar className="h-6 w-6 text-aegis-cyan shrink-0" />
          <div className="text-xs text-slate-400">
            <span className="text-slate-600 block text-[8px] uppercase">Environment Scope</span>
            <span className="text-slate-200 font-bold">FIFA World Cup 2026</span>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
