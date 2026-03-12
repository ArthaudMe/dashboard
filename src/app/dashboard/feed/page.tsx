"use client";

import { useMemo, useState } from "react";
import { feedItems, initialConflicts } from "@/lib/mock-data";
import { FeedItemCard } from "@/components/feed/feed-item";
import { FeedFilters, type FilterKey } from "@/components/feed/feed-filters";
import { ConflictBanner } from "@/components/feed/conflict-banner";
import type { FeedItem, Conflict } from "@/lib/types";

function filterItems(items: FeedItem[], filter: FilterKey): FeedItem[] {
  switch (filter) {
    case "all":
      return items;
    case "slack":
      return items.filter(
        (i) =>
          i.source === "slack" &&
          i.type !== "context_updated" &&
          i.type !== "conflict_detected",
      );
    case "notion":
      return items.filter(
        (i) =>
          i.source === "notion" &&
          i.type !== "context_updated" &&
          i.type !== "conflict_detected",
      );
    case "context":
      return items.filter((i) => i.type === "context_updated");
    case "conflicts":
      return items.filter((i) => i.type === "conflict_detected");
  }
}

export default function FeedPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [conflicts, setConflicts] = useState<Conflict[]>(() => [...initialConflicts]);

  const counts = useMemo<Record<FilterKey, number>>(
    () => ({
      all: feedItems.length,
      slack: filterItems(feedItems, "slack").length,
      notion: filterItems(feedItems, "notion").length,
      context: filterItems(feedItems, "context").length,
      conflicts: filterItems(feedItems, "conflicts").length,
    }),
    [],
  );

  const filteredItems = useMemo(
    () => filterItems(feedItems, activeFilter),
    [activeFilter],
  );

  function handleResolve(id: string) {
    setConflicts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "resolved" as const } : c))
    );
  }

  function handleDismiss(id: string) {
    setConflicts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "dismissed" as const } : c))
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Activity Feed
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Real-time updates from your connected sources
        </p>
      </div>

      {/* Conflict resolution banner */}
      <ConflictBanner
        conflicts={conflicts}
        onResolve={handleResolve}
        onDismiss={handleDismiss}
      />

      {/* Filter tabs */}
      <FeedFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        counts={counts}
      />

      {/* Feed list */}
      <div className="space-y-3">
        {filteredItems.map((item) => (
          <FeedItemCard key={item.id} item={item} />
        ))}

        {filteredItems.length === 0 && (
          <div className="py-12 text-center text-sm text-muted-foreground">
            No items match this filter.
          </div>
        )}
      </div>
    </div>
  );
}
