"use client";

import { useState } from "react";
import { AlertTriangle, Check, X, ChevronRight, Hash, FileText, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { Conflict, Source } from "@/lib/types";
import { motion, AnimatePresence } from "framer-motion";

function SourceBadge({ source }: { source: Source }) {
  if (source === "slack") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2 py-0.5 text-xs font-medium text-purple-700">
        <Hash className="h-3 w-3" />
        Slack
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700">
      <FileText className="h-3 w-3" />
      Notion
    </span>
  );
}

interface ConflictBannerProps {
  conflicts: Conflict[];
  onResolve: (id: string) => void;
  onDismiss: (id: string) => void;
}

export function ConflictBanner({ conflicts, onResolve, onDismiss }: ConflictBannerProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const pending = conflicts.filter((c) => c.status === "pending");

  if (pending.length === 0) return null;

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/50 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-3.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-amber-900">
            {pending.length} conflict{pending.length !== 1 ? "s" : ""} need your review
          </p>
          <p className="text-xs text-amber-700/70">
            Mio found conflicting information between your sources
          </p>
        </div>
      </div>

      {/* Conflict items */}
      <div className="border-t border-amber-200/60">
        <AnimatePresence initial={false}>
          {pending.map((conflict) => {
            const isExpanded = expandedId === conflict.id;

            return (
              <motion.div
                key={conflict.id}
                layout
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="border-b border-amber-200/40 last:border-b-0"
              >
                {/* Summary row */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : conflict.id)}
                  className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-amber-50"
                >
                  <ChevronRight
                    className={cn(
                      "h-4 w-4 shrink-0 text-amber-500 transition-transform duration-200",
                      isExpanded && "rotate-90"
                    )}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {conflict.field}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {conflict.current_value}
                      <ArrowRight className="mx-1 inline h-3 w-3" />
                      {conflict.new_value}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <SourceBadge source={conflict.new_source.source} />
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-xs font-semibold",
                        conflict.confidence >= 0.8 && "bg-green-100 text-green-700",
                        conflict.confidence >= 0.5 && conflict.confidence < 0.8 && "bg-yellow-100 text-yellow-700",
                        conflict.confidence < 0.5 && "bg-red-100 text-red-700",
                      )}
                    >
                      {Math.round(conflict.confidence * 100)}%
                    </span>
                  </div>
                </button>

                {/* Expanded detail */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 pt-1">
                        {/* AI resolution */}
                        <div className="rounded-lg bg-white/80 border border-amber-200/40 p-3 mb-3">
                          <p className="text-xs font-semibold text-muted-foreground mb-1">
                            Mio&apos;s suggestion
                          </p>
                          <p className="text-sm text-foreground leading-relaxed">
                            {conflict.suggested_resolution}
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            className="h-8"
                            onClick={(e) => {
                              e.stopPropagation();
                              onResolve(conflict.id);
                            }}
                          >
                            <Check className="mr-1.5 h-3.5 w-3.5" />
                            Accept
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDismiss(conflict.id);
                            }}
                          >
                            <X className="mr-1.5 h-3.5 w-3.5" />
                            Dismiss
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
