"use client";

import { useState } from "react";
import { MoreHorizontal, Pencil, Trash2, MapPin } from "lucide-react";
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
import { LocationDialog } from "./location-dialog";
import { deleteLocation } from "@/services/locations";
import { useToast } from "@/hooks/use-toast";
import { formatRelativeTime } from "@/lib/utils";
import { LOCATION_TYPE_LABELS } from "@/schemas/location";
import type { Location } from "@/types/database";

const TYPE_COLORS: Record<string, string> = {
  home: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  office: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  hotel: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  school: "bg-green-500/10 text-green-600 dark:text-green-400",
  construction_site: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  farm: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  other: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
};

interface LocationCardProps {
  location: Location;
}

export function LocationCard({ location }: LocationCardProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const addressParts = [location.city, location.state, location.country].filter(Boolean);

  async function handleDelete() {
    setDeleting(true);
    const result = await deleteLocation(location.id);
    if (result.error) {
      toast({ variant: "destructive", title: "Error", description: result.error });
    } else {
      toast({ title: "Location deleted" });
      router.refresh();
    }
    setDeleting(false);
    setDeleteOpen(false);
  }

  return (
    <>
      <Card className="group transition-all hover:shadow-md">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                <MapPin className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-sm leading-tight">{location.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Updated {formatRelativeTime(location.updated_at)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${
                  TYPE_COLORS[location.type] ?? TYPE_COLORS.other
                }`}
              >
                {LOCATION_TYPE_LABELS[location.type]}
              </span>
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

        <CardContent className="pt-0 space-y-2">
          {addressParts.length > 0 && (
            <p className="text-sm text-muted-foreground">{addressParts.join(", ")}</p>
          )}
          {location.address && (
            <p className="text-xs text-muted-foreground/70 truncate">{location.address}</p>
          )}
          {location.timezone && (
            <Badge variant="outline" className="text-[10px] h-4 px-1.5">
              {location.timezone}
            </Badge>
          )}
          {location.notes && (
            <p className="text-xs text-muted-foreground line-clamp-2 pt-1 border-t">
              {location.notes}
            </p>
          )}
        </CardContent>
      </Card>

      <LocationDialog open={editOpen} onOpenChange={setEditOpen} location={location} />

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete location?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete <strong>{location.name}</strong>.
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
