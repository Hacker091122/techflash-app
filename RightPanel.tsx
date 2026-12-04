"use client";

import { ShieldAlert, TrendingUp, MessageSquare, Sparkles } from "lucide-react";
import { useState } from "react";

export function RightPanel() {
  const [question, setQuestion] = useState("");

  return (
    <aside className="hidden xl:flex w-80 flex-col border-l border-border bg-surface/30 h-screen sticky top-0">
      {/* Security Alerts */}
      <div className="border-b border-border p-4">
        <div className="mb-3 flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-accent-cyber" />
          <h2 className="text-sm font-semibold text-white">Alert Sicurezza</h2>
        </div>
        <div className="space-y-2">
          <div className="rounded-lg border border-accent-cyber/20 bg-accent-cyber/5 p-3">
            <p className="text-xs font-medium text-accent-cyber mb-1">CRITICO · Windows</p>
            <p className="text-xs text-gray-300 leading-relaxed">
              Zero-day attivamente sfruttata. Patch di emergenza disponibile.
            </p>
          </div>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
            <p className="text-xs font-medium text-amber-400 mb-1">ALTO · Supply Chain</p>
            <p className="text-xs text-gray-300 leading-relaxed">
              ENISA segnala aumento attacchi verso infrastrutture critiche.
            </p>
          </div>
        </div>
      </div>

      {/* Trending */}
      <div className="border-b border-border p-4">
        <div className="mb-3 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold text-white">Trending ora</h2>
        </div>
        <div className="space-y-2">
          {["Snapdragon 8 Elite Gen 6", "Claude 4.5", "AI Act UE", "Windows zero-day"].map(
            (topic, i) => (
              <button
                key={topic}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs text-gray-300 hover:bg-white/5 transition-colors"
              >
                <span className="font-mono text-[10px] text-muted w-4">{i + 1}</span>
                <span className="truncate">{topic}</span>
              </button>
            )
          )}
        </div>
      </div>

      {/* AI Copilot */}
      <div className="flex-1 flex flex-col p-4">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-violet-400" />
          <h2 className="text-sm font-semibold text-white">TechFlash Copilot</h2>
        </div>

        <div className="flex-1 rounded-xl border border-border bg-black/20 p-3 mb-3 overflow-y-auto">
          <div className="space-y-3 text-xs text-gray-400">
            <p className="text-center py-6">
              Chiedimi qualsiasi cosa sulle notizie tech di oggi.
              <br />
              <span className="text-muted">Esempio: “Quali vulnerabilità critiche sono uscite?”</span>
            </p>
          </div>
        </div>

        <div className="relative">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Fai una domanda..."
            className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 pr-10 text-sm text-white placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted hover:text-primary transition-colors">
            <MessageSquare className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
