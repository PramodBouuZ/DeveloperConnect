-- Users handled by Supabase Auth

create table profiles (
  id uuid primary key,
  role text,
  name text,
  skills text[],
  rate int,
  availability int
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  title text,
  description text,
  budget int,
  type text,
  created_by uuid
);

create table applications (
  id uuid primary key default gen_random_uuid(),
  project_id uuid,
  developer_id uuid,
  status text
);
