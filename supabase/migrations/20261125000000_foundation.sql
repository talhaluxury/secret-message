-- Phase 1 foundation migration.
-- Creates the configuration table used for admin-adjustable limits (upload size, text length, ...).
-- All message/profile tables arrive in Phase 3 migrations.

create table public.app_configuration (
  id            uuid        primary key default gen_random_uuid(),
  setting_key   text        not null unique check (char_length(setting_key) between 1 and 100),
  setting_value jsonb       not null,
  updated_at    timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger app_configuration_set_updated_at
  before update on public.app_configuration
  for each row execute function public.set_updated_at();

-- Lock the table down: RLS on, no policies, no grants for client roles.
-- Only server-side code using the service role (Edge Functions) can read or change it.
alter table public.app_configuration enable row level security;
revoke all on public.app_configuration from anon, authenticated;

insert into public.app_configuration (setting_key, setting_value) values
  ('max_text_length',        '10000'::jsonb),
  ('max_file_bytes',         '104857600'::jsonb),
  ('max_files_per_message',  '20'::jsonb),
  ('reading_timer_seconds',  '15'::jsonb);
