"use client";

import { useState } from "react";
import { Check, ChevronsUpDown, Plus, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/hooks/use-workspace";
import { WorkspaceDialog } from "./workspace-dialog";

export function WorkspaceSwitcher() {
  const { workspaces, activeWorkspace, setActiveWorkspace } = useWorkspace();
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            role="combobox"
            className="flex w-[220px] items-center justify-between gap-2 px-3 font-normal"
          >
            <div className="flex items-center gap-2 truncate">
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary/10">
                <Building2 className="h-3 w-3 text-primary" />
              </div>
              <span className="truncate text-sm">
                {activeWorkspace?.name ?? "Select workspace"}
              </span>
            </div>
            <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-[220px]">
          <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">
            Workspaces
          </DropdownMenuLabel>
          {workspaces.length === 0 ? (
            <div className="px-2 py-3 text-center text-sm text-muted-foreground">
              No workspaces yet
            </div>
          ) : (
            workspaces.map((ws) => (
              <DropdownMenuItem
                key={ws.id}
                onSelect={() => setActiveWorkspace(ws)}
                className="gap-2"
              >
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-muted">
                  <Building2 className="h-3 w-3" />
                </div>
                <span className="flex-1 truncate">{ws.name}</span>
                {activeWorkspace?.id === ws.id && <Check className="h-4 w-4" />}
              </DropdownMenuItem>
            ))
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setDialogOpen(true)} className="gap-2 text-primary">
            <Plus className="h-4 w-4" />
            New workspace
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <WorkspaceDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
}
