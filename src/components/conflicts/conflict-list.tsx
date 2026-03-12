"use client";

import { CheckCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ConflictCard } from "@/components/conflicts/conflict-card";
import type { Conflict } from "@/lib/types";

interface ConflictListProps {
  conflicts: Conflict[];
  onResolve: (id: string) => void;
  onDismiss: (id: string) => void;
}

export function ConflictList({
  conflicts,
  onResolve,
  onDismiss,
}: ConflictListProps) {
  if (conflicts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle className="h-12 w-12 text-primary" />
        <p className="mt-4 text-lg font-medium text-foreground">
          No conflicts to review
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          All data sources are in sync.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <AnimatePresence mode="popLayout">
        {conflicts.map((conflict) => (
          <motion.div
            key={conflict.id}
            layout
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            transition={{ layout: { duration: 0.3 } }}
          >
            <ConflictCard
              conflict={conflict}
              onResolve={onResolve}
              onDismiss={onDismiss}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
