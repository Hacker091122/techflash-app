"use client";

import { SOURCES } from "@/lib/sources";
import { cn } from "@/lib/utils";
import {
  Cpu,
  Shield,
  Globe,
  Smartphone,
  Code,
  Building2,
  Zap,
  Filter,
} from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "Tutte", icon: Zap },
  { id: "AI", label: "Intelligenza Artificiale", icon: Cpu },
  { id: "Cybersecurity", label: "Cybersecurity", icon: Shield },
  { id: "Hardware", label: "Hardware", icon: Cpu },
  { id: "Mobile", label: "Mobile", icon: Smartphone },
  { id: "Dev", label: "Sviluppo", icon: Code },
  { id: "Normative", label: "Normative / EU", icon: Building2 },
];

const REGIONS = [
  { id: "all", label: "Tutto il mondo", icon: Globe },
  { id: "IT", label: "Italia", icon: null },
  { id: "EU", label: "Europa", icon: null },
  { id: "GLOBAL", label: "Internazionale", icon: null },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-border bg-surface/50 h-screen sticky top-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-border">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <Zap className="h-4 w-4 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight text-white">TechFlash</h1>
          <p className="text-[10px] font-medium text-muted">4.0 · Verified Tech News</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Categories */}
        <div>
          <div className="mb-2 flex items-center gap-2 px-2">
            <Filter className="h-3.5 w-3.5 text-muted" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Categorie
            </span>
          </div>
          <nav className="space-y-0.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
                  cat.id === "all"
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <cat.icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{cat.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Regions */}
        <div>
          <div className="mb-2 px-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Area geografica
            </span>
          </div>
          <div className="space-y-0.5">
            {REGIONS.map((region) => (
              <button
                key={region.id}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
                  region.id === "all"
                    ? "bg-white/5 text-white font-medium"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                )}
              >
                {region.icon && <region.icon className="h-4 w-4" />}
                <span>{region.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sources status */}
        <div>
          <div className="mb-2 px-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Fonti attive
            </span>
          </div>
          <div className="space-y-1 px-1">
            {SOURCES.slice(0, 6).map((source) => (
              <div
                key={source.id}
                className="flex items-center justify-between rounded-md px-2 py-1.5 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-verified" />
                  <span className="text-gray-400 truncate max-w-[120px]">{source.name}</span>
                </div>
                <span className="font-mono text-[10px] text-muted">{source.trustScore}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <p className="text-[10px] text-muted text-center">
          Aggiornamento automatico ogni 10 min
        </p>
      </div>
    </aside>
  );
}
