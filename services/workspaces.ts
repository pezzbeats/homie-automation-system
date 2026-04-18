"use server";

import { createClient } from "@/lib/supabase/server";
import type { Workspace } from "@/types/database";
import type { WorkspaceFormValues } from "@/schemas/workspace";
import type { ActionResult } from "@/types";

export async function getWorkspaces(): Promise<Workspace[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("workspaces")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []) as Workspace[];
}

export async function getWorkspaceById(id: string): Promise<Workspace | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("workspaces")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as Workspace;
}

export async function createWorkspace(
  values: WorkspaceFormValues
): Promise<ActionResult<Workspace>> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "You must be logged in to create a workspace" };

  const { data, error } = await supabase
    .from("workspaces")
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .insert({ name: values.name, description: values.description || null, created_by: user.id } as any)
    .select()
    .single();

  if (error) return { error: error.message };
  return { data: data as Workspace };
}

export async function updateWorkspace(
  id: string,
  values: WorkspaceFormValues
): Promise<ActionResult<Workspace>> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("workspaces")
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .update({ name: values.name, description: values.description || null } as any)
    .eq("id", id)
    .select()
    .single();

  if (error) return { error: error.message };
  return { data: data as Workspace };
}

export async function deleteWorkspace(id: string): Promise<ActionResult> {
  const supabase = await createClient();

  const { error } = await supabase.from("workspaces").delete().eq("id", id);

  if (error) return { error: error.message };
  return {};
}
