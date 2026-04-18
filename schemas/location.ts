import { z } from "zod";

export const LOCATION_TYPES = [
  "home",
  "office",
  "hotel",
  "school",
  "construction_site",
  "farm",
  "other",
] as const;

export const LOCATION_TYPE_LABELS: Record<(typeof LOCATION_TYPES)[number], string> = {
  home: "Home",
  office: "Office",
  hotel: "Hotel",
  school: "School",
  construction_site: "Construction Site",
  farm: "Farm",
  other: "Other",
};

export const locationSchema = z.object({
  name: z
    .string()
    .min(2, "Location name must be at least 2 characters")
    .max(100, "Location name must be under 100 characters"),
  type: z.enum(LOCATION_TYPES, { required_error: "Please select a location type" }),
  address: z.string().max(200).optional().or(z.literal("")),
  city: z.string().max(100).optional().or(z.literal("")),
  state: z.string().max(100).optional().or(z.literal("")),
  country: z.string().max(100).optional().or(z.literal("")),
  timezone: z.string().max(60).optional().or(z.literal("")),
  notes: z.string().max(1000, "Notes must be under 1000 characters").optional().or(z.literal("")),
});

export type LocationFormValues = z.infer<typeof locationSchema>;
