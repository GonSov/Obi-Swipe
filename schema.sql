-- Supabase schema for WizzAlt
-- Run this in Supabase SQL editor

-- Profiles table (linked to auth.users if you use Supabase Auth)
create table profiles (
  id uuid primary key default gen_random_uuid(),
  auth_uid uuid, -- if using Supabase Auth, store auth.uid()
  username text unique,
  display_name text,
  bio text,
  age int,
  gender text,
  location text,
  photo_url text,
  face_verified boolean default false,
  created_at timestamptz default now()
);

create table photos (
  id bigserial primary key,
  user_id uuid references profiles(id) on delete cascade,
  path text not null,
  is_primary boolean default false,
  uploaded_at timestamptz default now()
);

create table likes (
  id bigserial primary key,
  liker_id uuid references profiles(id) on delete cascade,
  liked_id uuid references profiles(id) on delete cascade,
  created_at timestamptz default now(),
  unique(liker_id, liked_id)
);

create table matches (
  id bigserial primary key,
  user_a uuid references profiles(id) on delete cascade,
  user_b uuid references profiles(id) on delete cascade,
  created_at timestamptz default now(),
  unique(least(user_a,user_b), greatest(user_a,user_b))
);

create table messages (
  id bigserial primary key,
  match_id bigint references matches(id) on delete cascade,
  sender uuid references profiles(id) on delete cascade,
  content text,
  created_at timestamptz default now()
);

create table reports (
  id bigserial primary key,
  reporter uuid references profiles(id),
  reported_user uuid references profiles(id),
  reason text,
  data jsonb,
  created_at timestamptz default now()
);
