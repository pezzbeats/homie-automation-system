-- ============================================================
-- Homie Automation System — Initial Schema
-- ============================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ─── ENUMS ───────────────────────────────────────────────────
create type user_role as enum (
  'super_admin',
  'owner',
  'location_admin',
  'family_member',
  'staff',
  'viewer',
  'security',
  'maintenance_operator'
);

create type location_type as enum (
  'home',
  'office',
  'hotel',
  'school',
  'construction_site',
  'farm',
  'other'
);

-- ─── PROFILES ────────────────────────────────────────────────
-- Mirrors auth.users with public-facing fields
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text,
  email       text not null,
  avatar_url  text,
  created_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── WORKSPACES ───────────────────────────────────────────────
create table public.workspaces (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  description  text,
  created_by   uuid not null references auth.users(id) on delete restrict,
  created_at   timestamptz not null default now()
);

alter table public.workspaces enable row level security;

create index idx_workspaces_created_by on public.workspaces (created_by);

-- ─── WORKSPACE USERS ──────────────────────────────────────────
create table public.workspace_users (
  id            uuid primary key default gen_random_uuid(),
  workspace_id  uuid not null references public.workspaces(id) on delete cascade,
  user_id       uuid not null references auth.users(id) on delete cascade,
  role          user_role not null default 'owner',
  created_at    timestamptz not null default now(),
  unique (workspace_id, user_id)
);

alter table public.workspace_users enable row level security;

create index idx_workspace_users_workspace_id on public.workspace_users (workspace_id);
create index idx_workspace_users_user_id on public.workspace_users (user_id);

-- RLS: workspace visibility — members only
create policy "Workspace members can view workspace"
  on public.workspaces for select
  using (
    exists (
      select 1 from public.workspace_users wu
      where wu.workspace_id = workspaces.id
        and wu.user_id = auth.uid()
    )
  );

create policy "Authenticated users can create workspaces"
  on public.workspaces for insert
  with check (auth.uid() = created_by);

create policy "Owners can update workspaces"
  on public.workspaces for update
  using (
    exists (
      select 1 from public.workspace_users wu
      where wu.workspace_id = workspaces.id
        and wu.user_id = auth.uid()
        and wu.role in ('owner', 'super_admin')
    )
  );

create policy "Owners can delete workspaces"
  on public.workspaces for delete
  using (
    exists (
      select 1 from public.workspace_users wu
      where wu.workspace_id = workspaces.id
        and wu.user_id = auth.uid()
        and wu.role in ('owner', 'super_admin')
    )
  );

-- workspace_users RLS
create policy "Users can view workspace membership"
  on public.workspace_users for select
  using (
    user_id = auth.uid() or
    exists (
      select 1 from public.workspace_users wu2
      where wu2.workspace_id = workspace_users.workspace_id
        and wu2.user_id = auth.uid()
    )
  );

create policy "Owners can manage workspace members"
  on public.workspace_users for insert
  with check (
    auth.uid() = user_id or
    exists (
      select 1 from public.workspace_users wu
      where wu.workspace_id = workspace_users.workspace_id
        and wu.user_id = auth.uid()
        and wu.role in ('owner', 'super_admin')
    )
  );

create policy "Owners can remove workspace members"
  on public.workspace_users for delete
  using (
    user_id = auth.uid() or
    exists (
      select 1 from public.workspace_users wu
      where wu.workspace_id = workspace_users.workspace_id
        and wu.user_id = auth.uid()
        and wu.role in ('owner', 'super_admin')
    )
  );

-- Auto-add creator as owner when workspace is created
create or replace function public.handle_new_workspace()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.workspace_users (workspace_id, user_id, role)
  values (new.id, new.created_by, 'owner');
  return new;
end;
$$;

create trigger on_workspace_created
  after insert on public.workspaces
  for each row execute procedure public.handle_new_workspace();

-- ─── LOCATIONS ────────────────────────────────────────────────
create table public.locations (
  id            uuid primary key default gen_random_uuid(),
  workspace_id  uuid not null references public.workspaces(id) on delete cascade,
  name          text not null,
  type          location_type not null default 'home',
  address       text,
  city          text,
  state         text,
  country       text,
  timezone      text,
  notes         text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

alter table public.locations enable row level security;

create index idx_locations_workspace_id on public.locations (workspace_id);
create index idx_locations_type on public.locations (type);
create index idx_locations_name on public.locations using gin (to_tsvector('english', name));

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_locations_updated_at
  before update on public.locations
  for each row execute procedure public.set_updated_at();

-- RLS for locations
create policy "Workspace members can view locations"
  on public.locations for select
  using (
    exists (
      select 1 from public.workspace_users wu
      where wu.workspace_id = locations.workspace_id
        and wu.user_id = auth.uid()
    )
  );

create policy "Workspace members can create locations"
  on public.locations for insert
  with check (
    exists (
      select 1 from public.workspace_users wu
      where wu.workspace_id = locations.workspace_id
        and wu.user_id = auth.uid()
    )
  );

create policy "Workspace admins can update locations"
  on public.locations for update
  using (
    exists (
      select 1 from public.workspace_users wu
      where wu.workspace_id = locations.workspace_id
        and wu.user_id = auth.uid()
        and wu.role in ('owner', 'super_admin', 'location_admin')
    )
  );

create policy "Workspace admins can delete locations"
  on public.locations for delete
  using (
    exists (
      select 1 from public.workspace_users wu
      where wu.workspace_id = locations.workspace_id
        and wu.user_id = auth.uid()
        and wu.role in ('owner', 'super_admin', 'location_admin')
    )
  );
