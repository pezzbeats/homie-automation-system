"use server";

import { createClient } from "@/lib/supabase/server";
import type { Location } from "@/types/database";
import type { LocationFormValues } from "@/schemas/location";
import type { ActionResult } from "@/types";

export async function getLocations(workspaceId: string): Promise<Location[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("locations")
    .select("*")
    .eq("workspace_id", workspaceId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []) as Location[];
}

export async function getLocationById(id: string): Promise<Location | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("locations")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data as Location;
}

export async function createLocation(
  workspaceId: string,
  values: LocationFormValues
): Promise<ActionResult<Location>> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("locations")
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .insert({
      workspace_id: workspaceId,
      name: values.name,
      type: values.type,
      address: values.address || null,
      city: values.city || null,
      state: values.state || null,
      country: values.country || null,
      timezone: values.timezone || null,
      notes: values.notes || null,
    } as any)
    .select()
    .single();

  if (error) return { error: error.message };
  return { data: data as Location };
}

export async function updateLocation(
  id: string,
  values: LocationFormValues
): Promise<ActionResult<Location>> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("locations")
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .update({
      name: values.name,
      type: values.type,
      address: values.address || null,
      city: values.city || null,
      state: values.state || null,
      country: values.country || null,
      timezone: values.timezone || null,
      notes: values.notes || null,
    } as any)
    .eq("id", id)
    .select()
    .single();

  if (error) return { error: error.message };
  return { data: data as Location };
}

export async function deleteLocation(id: string): Promise<ActionResult> {
  const supabase = await createClient();

  const { error } = await supabase.from("locations").delete().eq("id", id);

  if (error) return { error: error.message };
  return {};
}

export async function getLocationCountByWorkspace(
  workspaceId: string
): Promise<number> {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from("locations")
    .select("*", { count: "exact", head: true })
    .eq("workspace_id", workspaceId);

  if (error) return 0;
  return count ?? 0;
}
