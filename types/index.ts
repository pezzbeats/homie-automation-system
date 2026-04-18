export type { Database, Workspace, WorkspaceUser, Location, UserProfile, UserRole, LocationType } from "./database";

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page: number;
  pageSize: number;
}

export interface ActionResult<T = void> {
  data?: T;
  error?: string;
}
