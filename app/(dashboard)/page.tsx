import Link from "next/link";
import { Building2, MapPin, Plus, ArrowRight, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { getWorkspaces } from "@/services/workspaces";
import { createClient } from "@/lib/supabase/server";
import { formatRelativeTime } from "@/lib/utils";
import { LOCATION_TYPE_LABELS } from "@/schemas/location";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard" };

async function getDashboardData() {
  const supabase = await createClient();
  const workspaces = await getWorkspaces();

  const workspaceIds = workspaces.map((w) => w.id);
  let locations: import("@/types/database").Location[] = [];

  if (workspaceIds.length > 0) {
    const { data } = await supabase
      .from("locations")
      .select("*")
      .in("workspace_id", workspaceIds)
      .order("created_at", { ascending: false });
    locations = data ?? [];
  }

  return { workspaces, locations };
}

export default async function DashboardPage() {
  const { workspaces, locations } = await getDashboardData();

  const recentLocations = locations.slice(0, 6);

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Overview of your workspaces and locations.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Workspaces
            </CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{workspaces.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {workspaces.length === 0
                ? "No workspaces created yet"
                : `${workspaces.length} active ${workspaces.length === 1 ? "workspace" : "workspaces"}`}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Locations
            </CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{locations.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {locations.length === 0
                ? "No locations added yet"
                : `Across ${workspaces.length} ${workspaces.length === 1 ? "workspace" : "workspaces"}`}
            </p>
          </CardContent>
        </Card>

        <Card className="sm:col-span-2 lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button asChild variant="outline" size="sm" className="w-full justify-start gap-2">
              <Link href="/workspaces">
                <Plus className="h-4 w-4" />
                New workspace
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="w-full justify-start gap-2">
              <Link href="/locations">
                <Plus className="h-4 w-4" />
                Add location
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Locations */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <h2 className="text-base font-semibold">Recent Locations</h2>
          </div>
          {locations.length > 0 && (
            <Button asChild variant="ghost" size="sm" className="gap-1 text-muted-foreground">
              <Link href="/locations">
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          )}
        </div>

        {recentLocations.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted mb-4">
                <MapPin className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-sm">No locations yet</h3>
              <p className="text-sm text-muted-foreground mt-1 max-w-xs">
                {workspaces.length === 0
                  ? "Create a workspace first, then add locations to it."
                  : "Start adding locations to your workspaces."}
              </p>
              <Button asChild size="sm" className="mt-4 gap-2">
                <Link href={workspaces.length === 0 ? "/workspaces" : "/locations"}>
                  <Plus className="h-4 w-4" />
                  {workspaces.length === 0 ? "Create workspace" : "Add location"}
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recentLocations.map((loc) => {
              const ws = workspaces.find((w) => w.id === loc.workspace_id);
              const addressParts = [loc.city, loc.state, loc.country].filter(Boolean);
              return (
                <Card key={loc.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-4 pb-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-medium text-sm leading-tight">{loc.name}</h3>
                      <Badge variant="secondary" className="text-[10px] h-4 px-1.5 shrink-0">
                        {LOCATION_TYPE_LABELS[loc.type]}
                      </Badge>
                    </div>
                    {addressParts.length > 0 && (
                      <p className="text-xs text-muted-foreground mb-1">
                        {addressParts.join(", ")}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-2 pt-2 border-t">
                      <span className="text-[11px] text-muted-foreground/70 truncate">
                        {ws?.name ?? "—"}
                      </span>
                      <span className="text-[11px] text-muted-foreground/70 shrink-0">
                        {formatRelativeTime(loc.created_at)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Getting started — only when empty */}
      {workspaces.length === 0 && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="pt-6 pb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
              <div>
                <h3 className="font-semibold">Get started with Homie</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Create your first workspace to start organizing locations and devices.
                </p>
              </div>
              <Button asChild className="gap-2 shrink-0">
                <Link href="/workspaces">
                  <Building2 className="h-4 w-4" />
                  Create workspace
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
