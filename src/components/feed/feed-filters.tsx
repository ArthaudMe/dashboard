"use client";

import { cn } from "@/lib/utils";

export type FilterKey = "all" | "slack" | "notion" | "context" | "conflicts";

interface FeedFiltersProps {
  activeFilter: FilterKey;
  onFilterChange: (filter: FilterKey) => void;
  counts: Record<FilterKey, number>;
}

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "slack", label: "Slack" },
  { key: "notion", label: "Notion" },
  { key: "context", label: "Context Updates" },
  { key: "conflicts", label: "Conflicts" },
];

export function FeedFilters({
  activeFilter,
  onFilterChange,
  counts,
}: FeedFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onFilterChange(key)}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
            activeFilter === key
              ? "bg-primary text-white"
              : "bg-secondary text-foreground hover:bg-muted",
          )}
        >
          {label}
          <span
            className={cn(
              "ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-semibold",
              activeFilter === key
                ? "bg-white/20 text-white"
                : "bg-border text-muted-foreground",
            )}
          >
            {counts[key]}
          </span>
        </button>
      ))}
    </div>
  );
}
