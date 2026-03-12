"use client";

import { useState } from "react";
import { initialConflicts } from "@/lib/mock-data";
import { ConflictList } from "@/components/conflicts/conflict-list";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Conflict } from "@/lib/types";

export default function ConflictsPage() {
  const [conflicts, setConflicts] = useState<Conflict[]>(
    () => structuredClone(initialConflicts) as Conflict[],
  );

  const pendingConflicts = conflicts.filter((c) => c.status === "pending");
  const resolvedConflicts = conflicts.filter(
    (c) => c.status === "resolved" || c.status === "dismissed",
  );

  function handleResolve(id: string) {
    setConflicts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "resolved" } : c)),
    );
  }

  function handleDismiss(id: string) {
    setConflicts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "dismissed" } : c)),
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">
          Conflicts
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review and resolve conflicting information between sources
        </p>
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            Pending ({pendingConflicts.length})
          </TabsTrigger>
          <TabsTrigger value="resolved">
            Resolved ({resolvedConflicts.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          <ConflictList
            conflicts={pendingConflicts}
            onResolve={handleResolve}
            onDismiss={handleDismiss}
          />
        </TabsContent>

        <TabsContent value="resolved">
          <ConflictList
            conflicts={resolvedConflicts}
            onResolve={handleResolve}
            onDismiss={handleDismiss}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
