"use client";

import { useEffect, useState, useCallback } from "react";
import { Building2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LocationList, LocationListSkeleton } from "@/components/locations/location-list";
import { useWorkspace } from "@/hooks/use-workspace";
import { createClient } from "@/lib/supabase/client";
import type { Location, Workspace } from "@/types/database";

interface LocationsClientProps {
  workspaces: Workspace[];
}

export function LocationsClient({ workspaces }: LocationsClientProps) {
  const { activeWorkspace } = useWorkspace();
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLocations = useCallback(async () => {
    if (!activeWorkspace) {
      setLocations([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { data, error: fetchError } = await supabase
      .from("locations")
      .select("*")
      .eq("workspace_id", activeWorkspace.id)
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setLocations(data ?? []);
    }
    setLoading(false);
  }, [activeWorkspace]);

  useEffect(() => {
    fetchLocations();
  }, [fetchLocations]);

  // Re-fetch when route is refreshed via router.refresh()
  useEffect(() => {
    const supabase = createClient();
    if (!activeWorkspace) return;

    const channel = supabase
      .channel("locations-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "locations",
          filter: `workspace_id=eq.${activeWorkspace.id}`,
        },
        () => fetchLocations()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeWorkspace, fetchLocations]);

  if (workspaces.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-20 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted mb-4">
          <Building2 className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="font-semibold text-sm">No workspace selected</h3>
        <p className="text-sm text-muted-foreground mt-1 max-w-xs">
          Create a workspace first to start adding locations.
        </p>
        <Button asChild size="sm" className="mt-4" variant="outline">
          <a href="/workspaces">Go to Workspaces</a>
        </Button>
      </div>
    );
  }

  if (loading) return <LocationListSkeleton />;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-destructive/20 bg-destructive/5 py-16 text-center">
        <AlertCircle className="h-8 w-8 text-destructive mb-3" />
        <h3 className="font-semibold text-sm">Failed to load locations</h3>
        <p className="text-sm text-muted-foreground mt-1">{error}</p>
        <Button onClick={fetchLocations} size="sm" variant="outline" className="mt-4">
          Try again
        </Button>
      </div>
    );
  }

  return (
    <LocationList
      locations={locations}
      workspaceName={activeWorkspace?.name}
    />
  );
}
