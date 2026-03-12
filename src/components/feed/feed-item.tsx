"use client";

import { Hash, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FeedItem } from "@/lib/types";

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

function getInitials(name: string): string {
  const parts = name.split(" ").filter(Boolean);
  if (parts.length === 0) return "??";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function avatarColor(name: string): string {
  const colors = [
    "bg-blue-500",
    "bg-violet-500",
    "bg-emerald-500",
    "bg-amber-500",
    "bg-rose-500",
    "bg-cyan-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-teal-500",
    "bg-orange-500",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

interface FeedItemCardProps {
  item: FeedItem;
}

export function FeedItemCard({ item }: FeedItemCardProps) {
  const isConflict = item.type === "conflict_detected";
  const isContextUpdate = item.type === "context_updated";

  return (
    <div
      className={cn(
        "flex items-start gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted/50",
        isConflict && "border-l-4 border-l-amber-400",
        isContextUpdate && "border-l-4 border-l-primary",
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white",
          avatarColor(item.actor.name),
        )}
      >
        {getInitials(item.actor.name)}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-1.5">
          <span className="text-sm font-medium text-foreground">
            {item.actor.name}
          </span>
          <span className="text-sm text-muted-foreground">
            {item.title}
          </span>
        </div>

        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {item.summary}
        </p>

        {/* Source badge */}
        <div className="mt-2">
          {item.source === "slack" ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2 py-0.5 text-xs font-medium text-purple-700">
              <Hash className="h-3 w-3" />
              Slack
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700">
              <FileText className="h-3 w-3" />
              Notion
            </span>
          )}
        </div>
      </div>

      {/* Timestamp */}
      <span className="shrink-0 text-xs text-muted-foreground">
        {formatTimeAgo(item.timestamp)}
      </span>
    </div>
  );
}
