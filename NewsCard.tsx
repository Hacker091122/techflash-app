"use client";

import { NewsItem } from "@/types/news";
import { formatTimeAgo, cn } from "@/lib/utils";
import { ExternalLink, ShieldCheck, Zap, ChevronRight } from "lucide-react";
import { useState } from "react";

interface NewsCardProps {
  item: NewsItem;
}

export function NewsCard({ item }: NewsCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className={cn(
        "group relative rounded-xl border border-border bg-surface p-4 transition-all duration-200",
        "hover:border-primary/40 hover:bg-surface-hover hover:shadow-card cursor-pointer",
        item.isBreaking && "ring-1 ring-accent-cyber/50"
      )}
    >
      {/* Invisible full-card link */}
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 z-0 rounded-xl"
        aria-label={`Leggi: ${item.titleIt || item.title}`}
      />

      {/* Content above the link */}
      <div className="relative z-10 pointer-events-none">
        {/* Header badges */}
        <div className="mb-2 flex flex-wrap items-center gap-2">
          {item.isBreaking && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent-cyber/15 px-2 py-0.5 text-[11px] font-semibold text-accent-cyber">
              <Zap className="h-3 w-3" />
              BREAKING
            </span>
          )}
          {item.isVerified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent-verified/15 px-2 py-0.5 text-[11px] font-medium text-accent-verified">
              <ShieldCheck className="h-3 w-3" />
              Verificata
            </span>
          )}
          <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] font-medium text-muted">
            {item.sourceName}
          </span>
          <span className="text-[11px] text-muted">
            {formatTimeAgo(item.publishedAt)}
          </span>
          {item.relatedSources && item.relatedSources > 1 && (
            <span className="ml-auto rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
              {item.relatedSources} fonti
            </span>
          )}
        </div>

        {/* Title - clearly clickable */}
        <h3 className="mb-2 text-[15px] font-semibold leading-snug text-white group-hover:text-primary transition-colors">
          {item.titleIt || item.title}
        </h3>

        {/* Summary points (TL;DR) - button is interactive */}
        {item.summaryPoints && item.summaryPoints.length > 0 && (
          <div className="mb-3 pointer-events-auto">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setExpanded(!expanded);
              }}
              className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              <ChevronRight
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  expanded && "rotate-90"
                )}
              />
              Riassunto rapido
            </button>

            {expanded && (
              <ul className="mt-2 space-y-1.5 rounded-lg bg-black/20 p-3 text-sm text-gray-300">
                {item.summaryPoints.map((point, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex gap-1.5">
            {item.category.slice(0, 3).map((cat) => (
              <span
                key={cat}
                className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-muted"
              >
                {cat}
              </span>
            ))}
          </div>

          <span className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-muted group-hover:text-primary transition-colors">
            Apri articolo
            <ExternalLink className="h-3 w-3" />
          </span>
        </div>
      </div>
    </article>
  );
}
