"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import { KnowledgeTree } from "@/components/knowledge/knowledge-tree";
import { EntityDetail } from "@/components/knowledge/entity-detail";
import { knowledgeTree, getKnowledgeDetail } from "@/lib/mock-data";
import type { Employee, Project, ContextEntry } from "@/lib/types";

export default function KnowledgePage() {
  const [selectedNode, setSelectedNode] = useState<{
    id: string;
    type: string;
  } | null>(null);

  const detail = selectedNode
    ? getKnowledgeDetail(selectedNode.id, selectedNode.type)
    : undefined;

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">
          Knowledge Base
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your company&apos;s living context, auto-updated from Slack &amp;
          Notion
        </p>
      </div>

      {/* Two-column layout */}
      <div className="flex min-h-0 flex-1 overflow-hidden rounded-xl border border-border bg-card">
        {/* Left panel: tree view */}
        <div className="w-80 shrink-0 overflow-y-auto border-r border-border px-3">
          <KnowledgeTree
            categories={knowledgeTree}
            selectedId={selectedNode?.id ?? null}
            onSelect={(id, type) => setSelectedNode({ id, type })}
          />
        </div>

        {/* Right panel: detail view */}
        <div className="flex-1 overflow-y-auto p-6">
          {detail ? (
            <EntityDetail
              item={detail as Employee | Project | ContextEntry}
              type={selectedNode?.type as "employee" | "project" | "context"}
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-muted-foreground">
              <BookOpen className="mb-3 h-10 w-10 opacity-40" />
              <p className="text-sm">Select an item to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
