"use client";

import { useState } from "react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { WorkspaceContext } from "@/hooks/use-workspace";
import type { Workspace, UserProfile } from "@/types/database";

interface DashboardLayoutProps {
  children: React.ReactNode;
  workspaces: Workspace[];
  initialWorkspace: Workspace | null;
  profile: UserProfile | null;
}

export function DashboardLayout({
  children,
  workspaces,
  initialWorkspace,
  profile,
}: DashboardLayoutProps) {
  const [activeWorkspace, setActiveWorkspace] = useState<Workspace | null>(initialWorkspace);

  return (
    <WorkspaceContext.Provider value={{ workspaces, activeWorkspace, setActiveWorkspace }}>
      <div className="flex min-h-screen bg-background">
        <Sidebar />
        <div className="flex flex-1 flex-col pl-64">
          <Topbar profile={profile} />
          <main className="flex-1 pt-16">
            <div className="container mx-auto max-w-7xl p-6 animate-fade-in">
              {children}
            </div>
          </main>
        </div>
      </div>
    </WorkspaceContext.Provider>
  );
}
