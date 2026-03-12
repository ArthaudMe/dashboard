"use client";

import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { initialConflicts } from "@/lib/mock-data";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pendingConflicts = initialConflicts.filter(
    (c) => c.status === "pending"
  ).length;

  return (
    <div className="flex min-h-screen">
      <AppSidebar pendingConflicts={pendingConflicts} />
      <main className="ml-64 flex-1 p-8">{children}</main>
    </div>
  );
}
