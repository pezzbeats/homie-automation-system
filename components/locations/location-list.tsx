"use client";

import { useState, useMemo } from "react";
import { Plus, Search, Filter, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LocationCard } from "./location-card";
import { LocationDialog } from "./location-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { LOCATION_TYPES, LOCATION_TYPE_LABELS } from "@/schemas/location";
import type { Location } from "@/types/database";

interface LocationListProps {
  locations: Location[];
  workspaceName?: string;
}

export function LocationList({ locations, workspaceName }: LocationListProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return locations.filter((loc) => {
      const matchesSearch =
        !search ||
        loc.name.toLowerCase().includes(search.toLowerCase()) ||
        (loc.city ?? "").toLowerCase().includes(search.toLowerCase()) ||
        (loc.country ?? "").toLowerCase().includes(search.toLowerCase());
      const matchesType = typeFilter === "all" || loc.type === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [locations, search, typeFilter]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Locations</h1>
          {workspaceName && (
            <p className="text-sm text-muted-foreground mt-0.5">
              {locations.length} {locations.length === 1 ? "location" : "locations"} in{" "}
              <span className="font-medium text-foreground">{workspaceName}</span>
            </p>
          )}
        </div>
        <Button onClick={() => setDialogOpen(true)} className="gap-2 shrink-0">
          <Plus className="h-4 w-4" />
          Add location
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            {LOCATION_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {LOCATION_TYPE_LABELS[type]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted mb-4">
            <MapPin className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-sm">
            {locations.length === 0 ? "No locations yet" : "No results"}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-xs">
            {locations.length === 0
              ? "Add your first location to start managing devices and automations."
              : "Try adjusting your search or filter criteria."}
          </p>
          {locations.length === 0 && (
            <Button onClick={() => setDialogOpen(true)} className="mt-4 gap-2" size="sm">
              <Plus className="h-4 w-4" /> Add first location
            </Button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((location) => (
            <LocationCard key={location.id} location={location} />
          ))}
        </div>
      )}

      <LocationDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}

export function LocationListSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-10 w-36" />
      </div>
      <div className="flex gap-3">
        <Skeleton className="h-10 flex-1" />
        <Skeleton className="h-10 w-40" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-40 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
