create extension if not exists "pgcrypto";

create type public.app_role as enum ('learner','instructor','admin');
create type public.content_status as enum ('draft','published','archived');
create type public.progress_status as enum ('not_started','in_progress','completed');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  locale text not null default 'en' check (locale in ('en','nl','fr','de','hr')),
  role public.app_role not null default 'learner',
  xp integer not null default 0 check (xp >= 0),
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_activity_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.courses (
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  title text not null, description text, default_locale text not null default 'en',
  status public.content_status not null default 'draft', version integer not null default 1,
  created_by uuid references public.profiles(id), created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.modules (
  id uuid primary key default gen_random_uuid(), course_id uuid not null references public.courses(id) on delete cascade,
  slug text not null, title text not null, description text, character_id text, icon text, color text,
  sort_order integer not null, required_xp integer not null default 0, status public.content_status not null default 'draft',
  unique(course_id,slug), unique(course_id,sort_order)
);
create table public.lessons (
  id uuid primary key default gen_random_uuid(), module_id uuid not null references public.modules(id) on delete cascade,
  slug text not null, title text not null, summary text, estimated_minutes integer not null default 5,
  xp_reward integer not null default 100, sort_order integer not null, status public.content_status not null default 'draft',
  ai_generation_config jsonb not null default '{}'::jsonb, unique(module_id,slug), unique(module_id,sort_order)
);
create table public.lesson_blocks (
  id uuid primary key default gen_random_uuid(), lesson_id uuid not null references public.lessons(id) on delete cascade,
  block_type text not null check (block_type in ('dialogue','concept','question','scenario','sort','match')),
  content jsonb not null, sort_order integer not null, unique(lesson_id,sort_order)
);
create table public.translations (
  id uuid primary key default gen_random_uuid(), entity_type text not null, entity_id uuid not null,
  locale text not null check (locale in ('en','nl','fr','de','hr')), payload jsonb not null,
  status public.content_status not null default 'draft', unique(entity_type,entity_id,locale)
);
create table public.lesson_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  status public.progress_status not null default 'not_started', score integer, attempts integer not null default 0,
  xp_earned integer not null default 0, started_at timestamptz, completed_at timestamptz, updated_at timestamptz not null default now(),
  primary key(user_id,lesson_id)
);
create table public.badges (
  id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null, description text,
  icon text not null, rule jsonb not null default '{}'::jsonb, xp_bonus integer not null default 0
);
create table public.user_badges (
  user_id uuid not null references public.profiles(id) on delete cascade,
  badge_id uuid not null references public.badges(id) on delete cascade,
  earned_at timestamptz not null default now(), primary key(user_id,badge_id)
);
create table public.certificates (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id),
  course_id uuid not null references public.courses(id), verification_code text unique not null default encode(gen_random_bytes(9),'hex'),
  score integer, issued_at timestamptz not null default now(), metadata jsonb not null default '{}'::jsonb,
  unique(user_id,course_id)
);

alter table public.profiles enable row level security;
alter table public.courses enable row level security; alter table public.modules enable row level security;
alter table public.lessons enable row level security; alter table public.lesson_blocks enable row level security;
alter table public.translations enable row level security; alter table public.lesson_progress enable row level security;
alter table public.badges enable row level security; alter table public.user_badges enable row level security; alter table public.certificates enable row level security;

create policy "profiles_read_self" on public.profiles for select using (auth.uid()=id);
create policy "profiles_update_self" on public.profiles for update using (auth.uid()=id) with check (auth.uid()=id);
create policy "published_courses_read" on public.courses for select using (status='published' or exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('instructor','admin')));
create policy "published_modules_read" on public.modules for select using (status='published' or exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('instructor','admin')));
create policy "published_lessons_read" on public.lessons for select using (status='published' or exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('instructor','admin')));
create policy "lesson_blocks_read" on public.lesson_blocks for select using (exists(select 1 from public.lessons l where l.id=lesson_id and (l.status='published' or exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('instructor','admin')))));
create policy "translations_read" on public.translations for select using (status='published' or exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('instructor','admin')));
create policy "progress_own_all" on public.lesson_progress for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "badges_read" on public.badges for select using (true);
create policy "user_badges_own_read" on public.user_badges for select using (auth.uid()=user_id);
create policy "certificates_own_read" on public.certificates for select using (auth.uid()=user_id);

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into public.profiles(id,display_name) values(new.id,coalesce(new.raw_user_meta_data->>'full_name',split_part(new.email,'@',1))); return new; end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

create or replace function public.complete_lesson(p_lesson_slug text, p_score integer)
returns jsonb language plpgsql security definer set search_path=public as $$
declare v_user uuid := auth.uid(); v_lesson public.lessons%rowtype; v_previous public.lesson_progress%rowtype; v_award integer := 0;
begin
  if v_user is null then raise exception 'Unauthorised'; end if;
  select * into v_lesson from public.lessons where slug=p_lesson_slug and status='published' limit 1;
  if v_lesson.id is null then raise exception 'Lesson not found'; end if;
  select * into v_previous from public.lesson_progress where user_id=v_user and lesson_id=v_lesson.id;
  if v_previous.status is distinct from 'completed' then v_award := v_lesson.xp_reward; end if;
  insert into public.lesson_progress(user_id,lesson_id,status,score,attempts,xp_earned,started_at,completed_at)
  values(v_user,v_lesson.id,'completed',p_score,1,v_award,now(),now())
  on conflict(user_id,lesson_id) do update set status='completed',score=greatest(public.lesson_progress.score,excluded.score),attempts=public.lesson_progress.attempts+1,completed_at=now(),updated_at=now();
  update public.profiles set xp=xp+v_award,last_activity_date=current_date,updated_at=now() where id=v_user;
  return jsonb_build_object('xpAwarded',v_award,'score',p_score);
end; $$;
grant execute on function public.complete_lesson(text,integer) to authenticated;
