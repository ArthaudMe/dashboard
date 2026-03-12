"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, BookOpen, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface AppSidebarProps {
  pendingConflicts: number;
}

const navItems = [
  {
    label: "Activity Feed",
    icon: Activity,
    href: "/dashboard/feed",
  },
  {
    label: "Knowledge Base",
    icon: BookOpen,
    href: "/dashboard/knowledge",
  },
  {
    label: "Conflicts",
    icon: AlertTriangle,
    href: "/dashboard/conflicts",
    showBadge: true,
  },
];

export function AppSidebar({ pendingConflicts }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-64 flex-col border-r border-border bg-sidebar">
      {/* Wordmark */}
      <div className="px-5 pt-6 pb-2">
        <span className="text-xl font-bold text-primary">mio</span>
        <span className="ml-2 text-xs text-muted-foreground">
          for Arcline
        </span>
      </div>

      {/* Navigation */}
      <nav className="mt-4 flex-1 px-3">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-accent text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="flex-1">{item.label}</span>
                  {item.showBadge && pendingConflicts > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-xs font-semibold text-destructive-foreground">
                      {pendingConflicts}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom section: connected integrations */}
      <div className="border-t border-border px-5 py-4">
        <p className="mb-3 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          Integrations
        </p>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-xs text-muted-foreground">
              Slack
            </span>
            <span className="ml-auto text-[10px] text-muted-foreground">
              Connected
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-xs text-muted-foreground">
              Notion
            </span>
            <span className="ml-auto text-[10px] text-muted-foreground">
              Connected
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
