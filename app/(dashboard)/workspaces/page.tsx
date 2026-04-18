"use client";

import { useState } from "react";
import { Plus, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WorkspaceCard } from "@/components/workspace/workspace-card";
import { WorkspaceDialog } from "@/components/workspace/workspace-dialog";
import { useWorkspace } from "@/hooks/use-workspace";

export default function WorkspacesPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { workspaces } = useWorkspace();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Workspaces</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {workspaces.length} {workspaces.length === 1 ? "workspace" : "workspaces"}
          </p>
        </div>
        <Button onClick={() => setDialogOpen(true)} className="gap-2 shrink-0">
          <Plus className="h-4 w-4" />
          New workspace
        </Button>
      </div>

      {workspaces.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-20 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted mb-4">
            <Building2 className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-sm">No workspaces yet</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-xs">
            Create a workspace to group your locations and manage devices within them.
          </p>
          <Button onClick={() => setDialogOpen(true)} className="mt-4 gap-2" size="sm">
            <Plus className="h-4 w-4" /> Create workspace
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workspaces.map((workspace) => (
            <WorkspaceCard key={workspace.id} workspace={workspace} />
          ))}
        </div>
      )}

      <WorkspaceDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
