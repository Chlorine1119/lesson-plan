-- Lesson Plan AI initial schema (MVP)
create extension if not exists vector;

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text not null,
  avatar_url text,
  school_name text,
  school_type text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.teacher_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  preferred_language text default 'zh',
  style_description jsonb default '{}'::jsonb,
  style_analyzed_at timestamptz
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  subject text not null,
  grade_level text not null,
  curriculum_type text not null,
  syllabus_data jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.cohort_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  class_name text not null,
  academic_year text not null,
  student_count integer default 0,
  preference_tags jsonb default '[]'::jsonb,
  adjustment_history jsonb default '[]'::jsonb,
  notes text,
  inherited_from uuid,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  description text,
  type text not null,
  file_url text,
  original_filename text,
  parse_status text default 'pending',
  created_at timestamptz default now()
);

create table if not exists public.material_chunks (
  id uuid primary key default gen_random_uuid(),
  material_id uuid not null references public.materials(id) on delete cascade,
  content text not null,
  chunk_index integer not null,
  embedding vector(1536),
  knowledge_tags jsonb default '[]'::jsonb,
  content_type text,
  difficulty_level text,
  source_page integer,
  source_position text,
  created_at timestamptz default now()
);

create table if not exists public.lesson_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  cohort_id uuid references public.cohort_profiles(id) on delete set null,
  title text not null,
  unit text,
  chapter text,
  mode text not null,
  skeleton jsonb not null,
  status text default 'draft',
  version integer default 1,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.lesson_plan_sections (
  id uuid primary key default gen_random_uuid(),
  lesson_plan_id uuid not null references public.lesson_plans(id) on delete cascade,
  section_index integer not null,
  title text not null,
  content text not null,
  source_type text not null,
  source_refs jsonb default '[]'::jsonb,
  knowledge_tags jsonb default '[]'::jsonb,
  mode text not null,
  teacher_edited boolean default false,
  edit_history jsonb default '[]'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.export_records (
  id uuid primary key default gen_random_uuid(),
  lesson_plan_id uuid not null references public.lesson_plans(id) on delete cascade,
  output_type text not null,
  format text not null,
  file_url text,
  created_at timestamptz default now()
);

create index if not exists idx_material_chunks_embedding on public.material_chunks using hnsw (embedding vector_cosine_ops);
create index if not exists idx_material_chunks_knowledge_tags on public.material_chunks using gin (knowledge_tags);
create index if not exists idx_lesson_plans_user_course on public.lesson_plans(user_id, course_id);
create index if not exists idx_lesson_plan_sections_lesson_plan_id on public.lesson_plan_sections(lesson_plan_id);

alter table public.users enable row level security;
alter table public.teacher_profiles enable row level security;
alter table public.courses enable row level security;
alter table public.cohort_profiles enable row level security;
alter table public.materials enable row level security;
alter table public.material_chunks enable row level security;
alter table public.lesson_plans enable row level security;
alter table public.lesson_plan_sections enable row level security;
alter table public.export_records enable row level security;

-- TODO: create policies with auth.uid() mapping based on your Supabase auth user table.
