-- Run this in your Supabase SQL Editor to create the DeckVault tables

create table if not exists public.folders (
  id text primary key,
  name text not null,
  subject text not null default 'General',
  description text not null default '',
  color text not null default '#1967d2',
  created_at timestamptz not null default now()
);

create table if not exists public.files (
  id text primary key,
  folder_id text not null references public.folders(id) on delete cascade,
  name text not null,
  type text not null check (type in ('pdf', 'ppt')),
  size text not null,
  updated_at timestamptz not null default now(),
  data_url text,
  slides jsonb,
  notes text not null default ''
);

create table if not exists public.todos (
  id text primary key,
  title text not null,
  completed boolean not null default false,
  created_at timestamptz not null default now(),
  reminder_at timestamptz,
  reminder_triggered boolean not null default false
);

-- Allow read/write access with the publishable (anon) key for this personal app
alter table public.folders disable row level security;
alter table public.files disable row level security;
alter table public.todos disable row level security;
