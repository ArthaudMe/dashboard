"use client";

import {
  Clock,
  Hash,
  ExternalLink,
  FileText,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ConfidenceBadge } from "@/components/knowledge/confidence-badge";
import { getProject, getEmployee } from "@/lib/mock-data";
import type { Employee, Project, ContextEntry, SourceRef } from "@/lib/types";

interface EntityDetailProps {
  item: Employee | Project | ContextEntry;
  type: "employee" | "project" | "context";
}

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "1 day ago";
  return `${diffDays} days ago`;
}

function SourcesList({ sources }: { sources: SourceRef[] }) {
  return (
    <div className="space-y-2">
      <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Sources
      </h4>
      <div className="space-y-1.5">
        {sources.map((source, index) => (
          <a
            key={index}
            href={source.url}
            className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
          >
            {source.source === "slack" ? (
              <MessageSquare className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <FileText className="h-3.5 w-3.5 shrink-0" />
            )}
            <span className="truncate">{source.title}</span>
            <ExternalLink className="ml-auto h-3 w-3 shrink-0 opacity-50" />
          </a>
        ))}
      </div>
    </div>
  );
}

const statusColorMap: Record<string, string> = {
  active: "bg-green-100 text-green-800",
  planned: "bg-blue-100 text-blue-800",
  paused: "bg-yellow-100 text-yellow-800",
  completed: "bg-gray-100 text-gray-800",
};

function EmployeeDetail({ item }: { item: Employee }) {
  const projectDetails = item.active_projects
    .map((id) => getProject(id))
    .filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground">
          {item.avatar}
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            {item.name}
          </h2>
          <p className="text-sm text-muted-foreground">{item.role}</p>
          <p className="text-sm text-muted-foreground">
            {item.department}
          </p>
        </div>
      </div>

      {/* Slack handle */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Hash className="h-3.5 w-3.5" />
        <span>Slack: {item.slack_handle}</span>
      </div>

      {/* Active projects */}
      {projectDetails.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Active Projects
          </h4>
          <div className="flex flex-wrap gap-2">
            {projectDetails.map(
              (project) =>
                project && (
                  <span
                    key={project.id}
                    className="inline-flex items-center rounded-md bg-accent px-2.5 py-1 text-sm font-medium text-foreground"
                  >
                    {project.name}
                  </span>
                ),
            )}
          </div>
        </div>
      )}

      {/* Last active */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Clock className="h-3.5 w-3.5" />
        <span>Last active {formatRelativeTime(item.last_active)}</span>
      </div>
    </div>
  );
}

function ProjectDetail({ item }: { item: Project }) {
  const memberDetails = item.members
    .map((id) => getEmployee(id))
    .filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            {item.name}
          </h2>
          <div className="mt-2 flex items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
                statusColorMap[item.status] ?? "bg-gray-100 text-gray-800",
              )}
            >
              {item.status}
            </span>
            <ConfidenceBadge confidence={item.confidence} />
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed text-muted-foreground">
        {item.description}
      </p>

      {/* Team members */}
      {memberDetails.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Team Members
          </h4>
          <div className="flex flex-wrap gap-2">
            {memberDetails.map(
              (member) =>
                member && (
                  <div
                    key={member.id}
                    className="flex items-center gap-2 rounded-md bg-accent px-2.5 py-1"
                  >
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[9px] font-semibold text-primary-foreground">
                      {member.avatar}
                    </div>
                    <span className="text-sm text-foreground">
                      {member.name}
                    </span>
                  </div>
                ),
            )}
          </div>
        </div>
      )}

      {/* Sources */}
      <SourcesList sources={item.sources} />

      {/* Last updated */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Clock className="h-3.5 w-3.5" />
        <span>Last updated {formatRelativeTime(item.last_updated)}</span>
      </div>
    </div>
  );
}

function ContextDetail({ item }: { item: ContextEntry }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-foreground">
          {item.title}
        </h2>
        <div className="mt-2 flex items-center gap-2">
          <Badge variant="secondary" className="capitalize">
            {item.category}
          </Badge>
          <ConfidenceBadge confidence={item.confidence} />
        </div>
      </div>

      {/* Content */}
      <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
        {item.content}
      </p>

      {/* Sources */}
      <SourcesList sources={item.sources} />

      {/* Last updated */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Clock className="h-3.5 w-3.5" />
        <span>Last updated {formatRelativeTime(item.last_updated)}</span>
      </div>
    </div>
  );
}

export function EntityDetail({ item, type }: EntityDetailProps) {
  switch (type) {
    case "employee":
      return <EmployeeDetail item={item as Employee} />;
    case "project":
      return <ProjectDetail item={item as Project} />;
    case "context":
      return <ContextDetail item={item as ContextEntry} />;
    default:
      return null;
  }
}
