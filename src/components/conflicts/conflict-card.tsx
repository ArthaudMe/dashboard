"use client";

import { ArrowRight, Check, X, Hash, FileText, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Conflict, Source } from "@/lib/types";

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60_000);
  const diffHr = Math.floor(diffMs / 3_600_000);
  const diffDay = Math.floor(diffMs / 86_400_000);

  if (diffMin < 1) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 30) return `${diffDay}d ago`;
  return `${Math.floor(diffDay / 30)}mo ago`;
}

function entityLabel(type: Conflict["entity_type"]): string {
  switch (type) {
    case "project":
      return "Project";
    case "employee":
      return "Employee";
    case "context":
      return "Context";
  }
}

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

function ConfidenceBadge({ confidence }: { confidence: number }) {
  const pct = Math.round(confidence * 100);
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold",
        confidence >= 0.8 && "bg-green-100 text-green-700",
        confidence >= 0.5 && confidence < 0.8 && "bg-yellow-100 text-yellow-700",
        confidence < 0.5 && "bg-red-100 text-red-700",
      )}
    >
      {pct}% confidence
    </span>
  );
}

interface ConflictCardProps {
  conflict: Conflict;
  onResolve: (id: string) => void;
  onDismiss: (id: string) => void;
}

export function ConflictCard({
  conflict,
  onResolve,
  onDismiss,
}: ConflictCardProps) {
  const isPending = conflict.status === "pending";

  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card text-card-foreground shadow-sm",
        !isPending && "opacity-75",
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 p-5 pb-0">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium text-muted-foreground">
            {entityLabel(conflict.entity_type)}
          </span>
          <span className="text-muted-foreground">&rsaquo;</span>
          <span className="font-semibold text-foreground">
            {conflict.field}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <ConfidenceBadge confidence={conflict.confidence} />
          {!isPending && (
            <Badge
              variant={conflict.status === "resolved" ? "default" : "secondary"}
              className={cn(
                conflict.status === "resolved" &&
                  "bg-primary text-white",
              )}
            >
              {conflict.status === "resolved" ? "Resolved" : "Dismissed"}
            </Badge>
          )}
        </div>
      </div>

      {/* Comparison */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-3 p-5">
        {/* Current value */}
        <div className="rounded-lg border border-border bg-muted/50 p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Current
          </p>
          <SourceBadge source={conflict.current_source.source} />
          <p className="mt-3 text-sm font-medium text-foreground">
            {conflict.current_value}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {conflict.current_source.title}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {formatTimeAgo(conflict.current_source.timestamp)}
          </p>
        </div>

        {/* Arrow */}
        <div className="flex items-center justify-center">
          <ArrowRight className="h-5 w-5 text-muted-foreground" />
        </div>

        {/* New value */}
        <div className="rounded-lg border border-border bg-muted/50 p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            New
          </p>
          <SourceBadge source={conflict.new_source.source} />
          <p className="mt-3 text-sm font-medium text-foreground">
            {conflict.new_value}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {conflict.new_source.title}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {formatTimeAgo(conflict.new_source.timestamp)}
          </p>
        </div>
      </div>

      {/* AI Suggested Resolution */}
      <div className="px-5 pb-5">
        <div className="rounded-lg bg-muted p-4">
          <p className="mb-1.5 text-xs font-semibold text-muted-foreground">
            AI Suggested Resolution
          </p>
          <p className="text-sm text-foreground">
            {conflict.suggested_resolution}
          </p>
        </div>
      </div>

      {/* Actions */}
      {isPending && (
        <div className="flex items-center gap-2 border-t border-border px-5 py-4">
          <Button size="sm" onClick={() => onResolve(conflict.id)}>
            <Check className="h-4 w-4" />
            Accept Update
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDismiss(conflict.id)}
          >
            <X className="h-4 w-4" />
            Keep Current
          </Button>
          <Button variant="ghost" size="sm" disabled>
            <Pencil className="h-4 w-4" />
            Edit Manually
          </Button>
        </div>
      )}
    </div>
  );
}
