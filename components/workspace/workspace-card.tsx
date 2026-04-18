"use client";

import { useState } from "react";
import { MoreHorizontal, Pencil, Trash2, Building2, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { WorkspaceDialog } from "./workspace-dialog";
import { deleteWorkspace } from "@/services/workspaces";
import { useToast } from "@/hooks/use-toast";
import { useWorkspace } from "@/hooks/use-workspace";
import { formatRelativeTime } from "@/lib/utils";
import type { Workspace } from "@/types/database";

interface WorkspaceCardProps {
  workspace: Workspace;
  locationCount?: number;
}

export function WorkspaceCard({ workspace, locationCount = 0 }: WorkspaceCardProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { toast } = useToast();
  const { activeWorkspace, setActiveWorkspace, workspaces } = useWorkspace();
  const router = useRouter();
  const isActive = activeWorkspace?.id === workspace.id;

  async function handleDelete() {
    setDeleting(true);
    const result = await deleteWorkspace(workspace.id);
    if (result.error) {
      toast({ variant: "destructive", title: "Error", description: result.error });
    } else {
      if (isActive) {
        const next = workspaces.find((w) => w.id !== workspace.id) ?? null;
        setActiveWorkspace(next!);
      }
      toast({ title: "Workspace deleted" });
      router.refresh();
    }
    setDeleting(false);
    setDeleteOpen(false);
  }

  return (
    <>
      <Card
        className={`group transition-all hover:shadow-md cursor-pointer ${
          isActive ? "ring-2 ring-primary" : ""
        }`}
        onClick={() => setActiveWorkspace(workspace)}
      >
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Building2 className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm leading-tight">{workspace.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Added {formatRelativeTime(workspace.created_at)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
              {isActive && (
                <Badge variant="default" className="h-5 px-1.5 text-[10px] gap-1">
                  <Check className="h-2.5 w-2.5" /> Active
                </Badge>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 opacity-0 group-hover:opacity-100"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onSelect={() => setEditOpen(true)}>
                    <Pencil className="mr-2 h-4 w-4" /> Edit
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onSelect={() => setDeleteOpen(true)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          {workspace.description && (
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {workspace.description}
            </p>
          )}
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>{locationCount}</span>
            <span>{locationCount === 1 ? "location" : "locations"}</span>
          </div>
        </CardContent>
      </Card>

      <WorkspaceDialog open={editOpen} onOpenChange={setEditOpen} workspace={workspace} />

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete workspace?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete <strong>{workspace.name}</strong> and all its locations.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
