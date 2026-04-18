import { z } from "zod";

export const workspaceSchema = z.object({
  name: z
    .string()
    .min(2, "Workspace name must be at least 2 characters")
    .max(80, "Workspace name must be under 80 characters"),
  description: z.string().max(500, "Description must be under 500 characters").optional().or(z.literal("")),
});

export type WorkspaceFormValues = z.infer<typeof workspaceSchema>;
