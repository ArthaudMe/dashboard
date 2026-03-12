"use client";

import { useState } from "react";
import {
  Building2,
  Users,
  FolderOpen,
  GitBranch,
  Scale,
  ChevronDown,
  ChevronRight,
  User,
  FileText,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { KnowledgeCategory } from "@/lib/types";

const categoryIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  building: Building2,
  users: Users,
  folder: FolderOpen,
  workflow: GitBranch,
  scale: Scale,
};

const nodeIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  employee: User,
  project: FolderOpen,
  context: FileText,
};

interface KnowledgeTreeProps {
  categories: KnowledgeCategory[];
  selectedId: string | null;
  onSelect: (id: string, type: string) => void;
}

export function KnowledgeTree({
  categories,
  selectedId,
  onSelect,
}: KnowledgeTreeProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(categories.map((cat) => [cat.id, true])),
  );

  function toggleCategory(categoryId: string) {
    setExpanded((prev) => ({ ...prev, [categoryId]: !prev[categoryId] }));
  }

  return (
    <div className="flex flex-col gap-1 py-2">
      {categories.map((category) => {
        const CategoryIcon = categoryIconMap[category.icon] ?? FolderOpen;
        const isExpanded = expanded[category.id] ?? true;

        return (
          <div key={category.id}>
            {/* Category header */}
            <button
              onClick={() => toggleCategory(category.id)}
              className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-semibold text-foreground hover:bg-muted/50 transition-colors"
            >
              {isExpanded ? (
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
              )}
              <CategoryIcon className="h-4 w-4 text-muted-foreground" />
              <span>{category.label}</span>
            </button>

            {/* Children */}
            {isExpanded && (
              <div className="ml-3 border-l border-border pl-1">
                {category.children.map((child) => {
                  const NodeIcon = nodeIconMap[child.type] ?? FileText;
                  const isSelected = selectedId === child.id;

                  return (
                    <button
                      key={child.id}
                      onClick={() => onSelect(child.id, child.type)}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors",
                        isSelected
                          ? "bg-accent border-l-2 border-l-primary text-foreground"
                          : "text-muted-foreground hover:bg-muted/50 border-l-2 border-l-transparent",
                      )}
                    >
                      <NodeIcon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{child.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
