alter table if exists public.summaries
add column if not exists transcript text;

alter table if exists public.summaries
add column if not exists key_pathologies jsonb default '[]'::jsonb;

alter table if exists public.summaries
add column if not exists quiz_questions jsonb default '[]'::jsonb;

alter table if exists public.summaries
add column if not exists source_mime_type text;

alter table if exists public.summaries
add column if not exists model text;
