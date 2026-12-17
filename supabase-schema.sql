-- =====================================================================
-- Wordly Explorer — Zero-PII Supabase Schema (Multiple Saved Links)
-- Run this once in your Supabase Dashboard -> SQL Editor.
-- Stores ZERO student names, ZERO student emails, ZERO student tracking.
-- =====================================================================

-- 1. Teacher Classrooms (Class Code + salted 4-digit PIN hash only)
create table if not exists public.ww_classrooms (
  id uuid primary key default gen_random_uuid(),
  class_code text not null unique,
  pin_hash text not null,
  created_at timestamptz not null default now()
);

-- 2. Saved Assignment Links (many per classroom)
create table if not exists public.ww_assignments (
  id uuid primary key default gen_random_uuid(),
  classroom_id uuid not null references public.ww_classrooms(id) on delete cascade,
  slug text not null unique,
  title text not null,
  grade smallint not null check (grade between 2 and 8),
  lesson_id text not null,
  words jsonb not null,
  is_archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists ww_assignments_classroom_active_idx
  on public.ww_assignments (classroom_id, updated_at desc)
  where not is_archived;

-- 3. Enable Row Level Security (block all direct table access from anon)
alter table public.ww_classrooms enable row level security;
alter table public.ww_assignments enable row level security;

revoke all on public.ww_classrooms from anon, authenticated;
revoke all on public.ww_assignments from anon, authenticated;

-- 4. Teacher RPC: Create a new classroom (Class Code + hashed PIN)
create or replace function public.ww_register_classroom(
  p_class_code text,
  p_pin_hash text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_code text := upper(trim(p_class_code));
  v_id uuid;
begin
  if length(v_code) < 3 or length(v_code) > 24 then
    raise exception 'Invalid class code length';
  end if;
  if length(trim(p_pin_hash)) < 8 then
    raise exception 'Invalid PIN hash';
  end if;

  insert into public.ww_classrooms (class_code, pin_hash)
  values (v_code, trim(p_pin_hash))
  returning id into v_id;

  return jsonb_build_object('ok', true, 'class_code', v_code, 'id', v_id);
exception
  when unique_violation then
    return jsonb_build_object('ok', false, 'error', 'class_code_taken');
end;
$$;

-- 5. Teacher RPC: Verify existing classroom + PIN
create or replace function public.ww_verify_classroom(
  p_class_code text,
  p_pin_hash text
)
returns boolean
language sql
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.ww_classrooms
    where class_code = upper(trim(p_class_code))
      and pin_hash = trim(p_pin_hash)
  );
$$;

-- 6. Teacher RPC: Update PIN (verifies old PIN first)
create or replace function public.ww_update_pin(
  p_class_code text,
  p_old_pin_hash text,
  p_new_pin_hash text
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_updated int;
begin
  update public.ww_classrooms
  set pin_hash = trim(p_new_pin_hash)
  where class_code = upper(trim(p_class_code))
    and pin_hash = trim(p_old_pin_hash);

  get diagnostics v_updated = row_count;
  return v_updated > 0;
end;
$$;

-- 7. Teacher RPC: List all saved assignment links for a classroom
create or replace function public.ww_list_assignments(
  p_class_code text,
  p_pin_hash text
)
returns table (
  slug text,
  title text,
  grade smallint,
  lesson_id text,
  words jsonb,
  updated_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_classroom_id uuid;
begin
  select id into v_classroom_id
  from public.ww_classrooms
  where class_code = upper(trim(p_class_code))
    and pin_hash = trim(p_pin_hash);

  if v_classroom_id is null then
    raise exception 'Invalid class code or Teacher PIN';
  end if;

  return query
  select a.slug, a.title, a.grade, a.lesson_id, a.words, a.updated_at
  from public.ww_assignments a
  where a.classroom_id = v_classroom_id
    and not a.is_archived
  order by a.updated_at desc;
end;
$$;

-- 8. Teacher RPC: Create or update a saved assignment link
create or replace function public.ww_save_assignment(
  p_class_code text,
  p_pin_hash text,
  p_slug text,
  p_title text,
  p_grade smallint,
  p_lesson_id text,
  p_words jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_classroom_id uuid;
  v_slug text := lower(trim(p_slug));
  v_owner uuid;
begin
  select id into v_classroom_id
  from public.ww_classrooms
  where class_code = upper(trim(p_class_code))
    and pin_hash = trim(p_pin_hash);

  if v_classroom_id is null then
    raise exception 'Invalid class code or Teacher PIN';
  end if;

  -- Prevent overwriting another classroom's slug
  select classroom_id into v_owner
  from public.ww_assignments
  where slug = v_slug;

  if v_owner is not null and v_owner <> v_classroom_id then
    raise exception 'Slug already in use';
  end if;

  insert into public.ww_assignments (classroom_id, slug, title, grade, lesson_id, words, updated_at)
  values (v_classroom_id, v_slug, trim(p_title), p_grade, trim(p_lesson_id), p_words, now())
  on conflict (slug) do update
    set title = excluded.title,
        grade = excluded.grade,
        lesson_id = excluded.lesson_id,
        words = excluded.words,
        is_archived = false,
        updated_at = now();

  return jsonb_build_object('ok', true, 'slug', v_slug);
end;
$$;

-- 9. Teacher RPC: Delete a saved assignment link
create or replace function public.ww_delete_assignment(
  p_class_code text,
  p_pin_hash text,
  p_slug text
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_classroom_id uuid;
  v_deleted int;
begin
  select id into v_classroom_id
  from public.ww_classrooms
  where class_code = upper(trim(p_class_code))
    and pin_hash = trim(p_pin_hash);

  if v_classroom_id is null then
    raise exception 'Invalid class code or Teacher PIN';
  end if;

  delete from public.ww_assignments
  where classroom_id = v_classroom_id
    and slug = lower(trim(p_slug));

  get diagnostics v_deleted = row_count;
  return v_deleted > 0;
end;
$$;

-- 10. Student RPC: Read a single assignment by its short slug (no PIN/class_code exposed!)
create or replace function public.ww_get_assignment(
  p_slug text
)
returns table (
  slug text,
  title text,
  grade smallint,
  lesson_id text,
  words jsonb
)
language sql
security definer
set search_path = ''
as $$
  select a.slug, a.title, a.grade, a.lesson_id, a.words
  from public.ww_assignments a
  where a.slug = lower(trim(p_slug))
    and not a.is_archived
  limit 1;
$$;

-- Grant execute permissions to anon & authenticated roles for the RPC API
grant execute on function public.ww_register_classroom(text, text) to anon, authenticated;
grant execute on function public.ww_verify_classroom(text, text) to anon, authenticated;
grant execute on function public.ww_update_pin(text, text, text) to anon, authenticated;
grant execute on function public.ww_list_assignments(text, text) to anon, authenticated;
grant execute on function public.ww_save_assignment(text, text, text, text, smallint, text, jsonb) to anon, authenticated;
grant execute on function public.ww_delete_assignment(text, text, text) to anon, authenticated;
grant execute on function public.ww_get_assignment(text) to anon, authenticated;
