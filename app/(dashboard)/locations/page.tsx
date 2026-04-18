import { Suspense } from "react";
import { redirect } from "next/navigation";
import { LocationList, LocationListSkeleton } from "@/components/locations/location-list";
import { LocationsClient } from "./locations-client";
import { createClient } from "@/lib/supabase/server";
import { getWorkspaces } from "@/services/workspaces";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Locations" };

export default async function LocationsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const workspaces = await getWorkspaces();

  return (
    <Suspense fallback={<LocationListSkeleton />}>
      <LocationsClient workspaces={workspaces} />
    </Suspense>
  );
}
