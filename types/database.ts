export type UserRole =
  | "super_admin"
  | "owner"
  | "location_admin"
  | "family_member"
  | "staff"
  | "viewer"
  | "security"
  | "maintenance_operator";

export type LocationType =
  | "home"
  | "office"
  | "hotel"
  | "school"
  | "construction_site"
  | "farm"
  | "other";

export interface Workspace {
  id: string;
  name: string;
  description: string | null;
  created_by: string;
  created_at: string;
}

export interface WorkspaceUser {
  id: string;
  workspace_id: string;
  user_id: string;
  role: UserRole;
  created_at: string;
}

export interface Location {
  id: string;
  workspace_id: string;
  name: string;
  type: LocationType;
  address: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  timezone: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  id: string;
  full_name: string | null;
  email: string;
  avatar_url: string | null;
  created_at: string;
}

// Supabase v2 compatible Database type — each table must include Relationships
export type Database = {
  public: {
    Tables: {
      workspaces: {
        Row: Workspace;
        Insert: Omit<Workspace, "id" | "created_at">;
        Update: Partial<Omit<Workspace, "id" | "created_at">>;
        Relationships: [];
      };
      workspace_users: {
        Row: WorkspaceUser;
        Insert: Omit<WorkspaceUser, "id" | "created_at">;
        Update: Partial<Omit<WorkspaceUser, "id" | "created_at">>;
        Relationships: [];
      };
      locations: {
        Row: Location;
        Insert: Omit<Location, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Location, "id" | "created_at" | "updated_at">>;
        Relationships: [];
      };
      profiles: {
        Row: UserProfile;
        Insert: Omit<UserProfile, "created_at">;
        Update: Partial<Omit<UserProfile, "id" | "created_at">>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      location_type: LocationType;
    };
    CompositeTypes: Record<string, never>;
  };
};
