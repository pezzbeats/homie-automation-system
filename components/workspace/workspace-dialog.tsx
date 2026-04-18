"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { workspaceSchema, type WorkspaceFormValues } from "@/schemas/workspace";
import { createWorkspace, updateWorkspace } from "@/services/workspaces";
import { useToast } from "@/hooks/use-toast";
import { useWorkspace } from "@/hooks/use-workspace";
import type { Workspace } from "@/types/database";

interface WorkspaceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  workspace?: Workspace;
}

export function WorkspaceDialog({ open, onOpenChange, workspace }: WorkspaceDialogProps) {
  const { toast } = useToast();
  const { setActiveWorkspace } = useWorkspace();
  const router = useRouter();
  const isEditing = !!workspace;

  const form = useForm<WorkspaceFormValues>({
    resolver: zodResolver(workspaceSchema),
    defaultValues: { name: "", description: "" },
  });

  useEffect(() => {
    if (workspace) {
      form.reset({ name: workspace.name, description: workspace.description ?? "" });
    } else {
      form.reset({ name: "", description: "" });
    }
  }, [workspace, form]);

  async function onSubmit(values: WorkspaceFormValues) {
    const result = isEditing
      ? await updateWorkspace(workspace!.id, values)
      : await createWorkspace(values);

    if (result.error) {
      toast({ variant: "destructive", title: "Error", description: result.error });
      return;
    }

    if (result.data && !isEditing) {
      setActiveWorkspace(result.data);
    }

    toast({
      variant: "success",
      title: isEditing ? "Workspace updated" : "Workspace created",
      description: isEditing
        ? `"${values.name}" has been updated.`
        : `"${values.name}" is ready to use.`,
    });

    onOpenChange(false);
    router.refresh();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit workspace" : "New workspace"}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update the workspace details below."
              : "Create a workspace to group your locations and devices."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="My Home" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description <span className="text-muted-foreground text-xs">(optional)</span></FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="A brief description of this workspace..."
                      rows={3}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting
                  ? isEditing ? "Saving..." : "Creating..."
                  : isEditing ? "Save changes" : "Create workspace"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
