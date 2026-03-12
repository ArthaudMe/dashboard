export type Source = "slack" | "notion";

export type SourceRef = {
  source: Source;
  url: string;
  title: string;
  timestamp: Date;
};

export type Employee = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  department: string;
  slack_handle: string;
  active_projects: string[];
  last_active: Date;
};

export type Project = {
  id: string;
  name: string;
  status: "active" | "planned" | "paused" | "completed";
  description: string;
  members: string[];
  sources: SourceRef[];
  confidence: number;
  last_updated: Date;
};

export type ContextEntry = {
  id: string;
  category: "company" | "team" | "process" | "product" | "decision";
  title: string;
  content: string;
  sources: SourceRef[];
  confidence: number;
  last_updated: Date;
};

export type FeedItem = {
  id: string;
  type:
    | "slack_message"
    | "notion_page_created"
    | "notion_page_updated"
    | "context_updated"
    | "conflict_detected";
  source: Source;
  actor: { name: string; avatar: string };
  title: string;
  summary: string;
  timestamp: Date;
  metadata?: Record<string, string>;
};

export type Conflict = {
  id: string;
  status: "pending" | "resolved" | "dismissed";
  entity_type: "project" | "employee" | "context";
  entity_id: string;
  field: string;
  current_value: string;
  current_source: SourceRef;
  new_value: string;
  new_source: SourceRef;
  confidence: number;
  suggested_resolution: string;
  detected_at: Date;
};

export type KnowledgeCategory = {
  id: string;
  label: string;
  icon: string;
  children: KnowledgeNode[];
};

export type KnowledgeNode = {
  id: string;
  type: "employee" | "project" | "context";
  label: string;
};
