"use client";

import { cn } from "@/lib/utils";

interface ConfidenceBadgeProps {
  confidence: number;
  size?: "sm" | "md";
}

export function ConfidenceBadge({
  confidence,
  size = "sm",
}: ConfidenceBadgeProps) {
  const percentage = Math.round(confidence * 100);

  const colorClasses =
    confidence >= 0.8
      ? "bg-green-100 text-green-800"
      : confidence >= 0.5
        ? "bg-yellow-100 text-yellow-800"
        : "bg-red-100 text-red-800";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-semibold",
        colorClasses,
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-0.5 text-sm",
      )}
    >
      {percentage}%
    </span>
  );
}
