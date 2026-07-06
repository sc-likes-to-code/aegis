"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumbs() {
  const pathname = usePathname();

  // Exclude auth routes and landing
  const isAuthRoute =
    pathname === "/" ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/register") ||
    pathname.startsWith("/forgot-password") ||
    pathname.startsWith("/maintenance");

  if (isAuthRoute) return null;

  const paths = pathname.split("/").filter(Boolean);

  return (
    <nav className="flex items-center space-x-1.5 text-xs text-slate-500 font-mono">
      <Link
        href="/dashboard"
        className="flex items-center gap-1.5 hover:text-aegis-cyan transition-colors"
      >
        <Home className="h-3.5 w-3.5" />
        <span>AEGIS</span>
      </Link>

      {paths.map((path, idx) => {
        const routeTo = `/${paths.slice(0, idx + 1).join("/")}`;
        const isLast = idx === paths.length - 1;

        // Clean up text representation (e.g. "crowd-intelligence" -> "Crowd Intelligence")
        const label = path
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");

        return (
          <React.Fragment key={idx}>
            <ChevronRight className="h-3.5 w-3.5 text-slate-700 shrink-0" />
            {isLast ? (
              <span className="text-aegis-cyan glow-text-cyan font-semibold">
                {label}
              </span>
            ) : (
              <Link
                href={routeTo}
                className="hover:text-slate-300 transition-colors"
              >
                {label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
