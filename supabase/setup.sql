-- Flashcard Evaluation: database setup for Supabase.
-- Paste this whole file into Supabase > SQL Editor > New query and click Run.
-- Running it again is safe.
--
-- Who can do what
--   Students   open the website without an account. They can only call two functions:
--              get_study (notes and cards, without agents or sources) and
--              save_ratings / my_ratings (their own ratings, by their anonymous ID).
--   Admins     sign in with email and password. Only emails in the admins table can
--              read or change anything.

-- ---------------------------------------------------------------- tables

create table if not exists public.admins (
  email text primary key
);

create table if not exists public.settings (
  key   text primary key,
  value text not null default ''
);

create table if not exists public.agents (
  id         uuid primary key default gen_random_uuid(),
  name       text not null unique check (length(trim(name)) > 0),
  service    text not null default 'manual' check (service in ('anthropic', 'openai', 'gemini', 'openrouter', 'manual')),
  model      text not null default '',
  enabled    boolean not null default true,
  created_at timestamptz not null default now()
);

-- API keys for the AI services. Only admins can read them.
create table if not exists public.secrets (
  service text primary key check (service in ('anthropic', 'openai', 'gemini', 'openrouter')),
  api_key text not null
);

-- One row per set of notes.
create table if not exists public.sets (
  id         text primary key check (id ~ '^[A-Za-z0-9_-]{1,20}$'),
  topic      text not null default '',
  subject    text not null default '',
  source     text not null default '',      -- MIT, student notes, textbook... hidden from students
  notes      text not null default '',
  url        text not null default '',      -- where the notes came from, for attribution
  position   integer not null default 0,
  created_at timestamptz not null default now()
);
-- Word count of the notes, worked out once when the notes are saved.
alter table public.sets add column if not exists words integer
  generated always as (coalesce(array_length(regexp_split_to_array(trim(notes), '\s+'), 1), 0)) stored;

create table if not exists public.cards (
  id         text primary key,               -- random, e.g. R014: says nothing about the agent
  set_id     text not null references public.sets (id) on delete cascade on update cascade,
  agent      text not null default '',       -- hidden from students
  front      text not null check (length(trim(front)) > 0),
  back       text not null check (length(trim(back)) > 0),
  created_at timestamptz not null default now()
);
create index if not exists cards_set_idx on public.cards (set_id);

-- One row per student and card. A newer rating replaces the older one.
create table if not exists public.ratings (
  participant_id  text not null check (participant_id ~ '^[A-Z0-9_-]{4,24}$'),
  card_id         text not null references public.cards (id) on delete cascade on update cascade,
  position        integer,
  correctness     smallint check (correctness between 0 and 5),
  faithfulness    smallint check (faithfulness between 0 and 5),
  one_idea        smallint check (one_idea between 0 and 5),
  clarity         smallint check (clarity between 0 and 5),
  worth_learning  smallint check (worth_learning between 0 and 5),
  overall_quality smallint check (overall_quality between 0 and 5),
  comment         text not null default '' check (length(comment) <= 4000),
  rated_at        timestamptz,
  received_at     timestamptz not null default now(),
  primary key (participant_id, card_id)
);

create table if not exists public.generation_log (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  set_id     text not null,
  agent      text not null,
  service    text not null default '',
  model      text not null default '',
  cards      integer not null default 0,
  prompt     text not null default ''
);

-- Students making their own flashcards from uploaded notes. Written only by the
-- generate-cards server function; used for the daily limits and for your records.
create table if not exists public.student_generations (
  id             bigint generated always as identity primary key,
  created_at     timestamptz not null default now(),
  participant_id text not null,
  file_name      text not null default '',
  cards          integer not null default 0,
  ok             boolean not null default false,
  error          text not null default ''
);
create index if not exists student_generations_time_idx on public.student_generations (created_at);

-- ---------------------------------------------------------------- defaults

insert into public.settings (key, value) values
  ('title', 'Flashcard Evaluation'),
  ('heading', 'How good are these flashcards?'),
  ('intro', 'Read the study notes, turn each flashcard over to see its answer, then score it from 0 (very bad) to 5 (very good). There are no right or wrong answers.'),
  ('open', 'yes'),
  ('shuffle', 'yes'),
  ('cards_per_set', '10'),
  ('import_agent', 'Claude'),
  ('student_cards', 'yes'),
  ('student_agent', 'Claude'),
  ('student_cards_n', '10'),
  ('student_daily_limit', '5'),
  ('student_daily_total', '200'),
  ('prompt', E'You are writing flashcards for spaced-repetition study, based only on the notes below.\n\nWrite {n} flashcards about "{topic}".\nEach card tests one idea. The question makes sense on its own. The answer is short and supported by the notes.\nWrite maths in LaTeX between $ signs.\n\nReply with the cards only, in this format:\n<card><front>question</front><back>answer</back></card>\n\nNotes:\n{notes}')
on conflict (key) do nothing;

insert into public.agents (name, service, model, enabled) values
  ('Claude', 'anthropic', 'claude-sonnet-5-5', true)
on conflict (name) do nothing;

-- ---------------------------------------------------------------- access rules

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

alter table public.admins         enable row level security;
alter table public.settings       enable row level security;
alter table public.agents         enable row level security;
alter table public.secrets        enable row level security;
alter table public.sets           enable row level security;
alter table public.cards          enable row level security;
alter table public.ratings        enable row level security;
alter table public.generation_log enable row level security;
alter table public.student_generations enable row level security;

do $$
declare t text;
begin
  foreach t in array array['admins', 'settings', 'agents', 'secrets', 'sets', 'cards', 'ratings', 'generation_log', 'student_generations'] loop
    execute format('drop policy if exists admin_all on public.%I', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Permissions are set here explicitly, so this works whether or not the project
-- grants API access to new tables automatically.
grant usage on schema public to anon, authenticated, service_role;
revoke all on all tables in schema public from anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
-- The server functions (generate-cards) use the service role.
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;

-- ---------------------------------------------------------------- functions for students

/** What a student needs to start: settings, and the sets that have cards. No agents, sources or links.
    The notes themselves are loaded one set at a time with get_notes. */
create or replace function public.get_study()
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'title',   coalesce((select value from settings where key = 'title'), ''),
    'heading', coalesce((select value from settings where key = 'heading'), ''),
    'intro',   coalesce((select value from settings where key = 'intro'), ''),
    'open',    coalesce((select value from settings where key = 'open'), 'yes') <> 'no',
    'shuffle', coalesce((select value from settings where key = 'shuffle'), 'yes') <> 'no',
    'student_cards', coalesce((select value from settings where key = 'student_cards'), 'yes') = 'yes',
    'sets', case when coalesce((select value from settings where key = 'open'), 'yes') = 'no' then '[]'::jsonb else coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', s.id, 'topic', s.topic, 'subject', s.subject, 'words', s.words,
        'cards', (select jsonb_agg(jsonb_build_object('id', c.id, 'front', c.front, 'back', c.back) order by c.created_at, c.id)
                  from cards c where c.set_id = s.id)
      ) order by s.position, s.id)
      from sets s
      where exists (select 1 from cards c where c.set_id = s.id)
    ), '[]'::jsonb) end
  );
$$;

/** The notes of one set, if the study is open and the set has cards. */
create or replace function public.get_notes(p_set text)
returns text language sql stable security definer set search_path = public as $$
  select s.notes from sets s
  where s.id = p_set
    and coalesce((select value from settings where key = 'open'), 'yes') <> 'no'
    and exists (select 1 from cards c where c.set_id = s.id);
$$;

/** Saves a batch of one student's ratings. Newer ratings replace older ones. */
create or replace function public.save_ratings(p_participant text, p_rows jsonb)
returns integer language plpgsql security definer set search_path = public as $$
declare
  r jsonb;
  n integer := 0;
  pid text := upper(trim(p_participant));
begin
  if pid !~ '^[A-Z0-9_-]{4,24}$' then raise exception 'Invalid participant ID'; end if;
  if coalesce((select value from settings where key = 'open'), 'yes') = 'no' then raise exception 'The study is closed'; end if;
  if jsonb_typeof(p_rows) <> 'array' or jsonb_array_length(p_rows) > 500 then raise exception 'Send at most 500 ratings at once'; end if;
  for r in select * from jsonb_array_elements(p_rows) loop
    if not exists (select 1 from cards where id = r ->> 'card_id') then continue; end if;
    insert into ratings as x (participant_id, card_id, position, correctness, faithfulness, one_idea, clarity,
                              worth_learning, overall_quality, comment, rated_at, received_at)
    values (pid, r ->> 'card_id', (r ->> 'position')::int,
            (r ->> 'correctness')::smallint, (r ->> 'faithfulness')::smallint, (r ->> 'one_idea')::smallint,
            (r ->> 'clarity')::smallint, (r ->> 'worth_learning')::smallint, (r ->> 'overall_quality')::smallint,
            left(coalesce(r ->> 'comment', ''), 4000), coalesce((r ->> 'rated_at')::timestamptz, now()), now())
    on conflict (participant_id, card_id) do update set
      position = excluded.position, correctness = excluded.correctness, faithfulness = excluded.faithfulness,
      one_idea = excluded.one_idea, clarity = excluded.clarity, worth_learning = excluded.worth_learning,
      overall_quality = excluded.overall_quality, comment = excluded.comment,
      rated_at = excluded.rated_at, received_at = now();
    n := n + 1;
  end loop;
  return n;
end;
$$;

/** A student's own ratings, to continue on another device with the same ID. */
create or replace function public.my_ratings(p_participant text)
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'card_id', card_id, 'correctness', correctness, 'faithfulness', faithfulness, 'one_idea', one_idea,
    'clarity', clarity, 'worth_learning', worth_learning, 'overall_quality', overall_quality,
    'comment', comment, 'rated_at', rated_at)), '[]'::jsonb)
  from ratings where participant_id = upper(trim(p_participant));
$$;

/** A new random card ID such as R014. */
create or replace function public.new_card_id()
returns text language plpgsql volatile set search_path = public as $$
declare
  width int := case when (select count(*) from cards) > 3000 then 5 when (select count(*) from cards) > 300 then 4 else 3 end;
  candidate text;
begin
  loop
    candidate := 'R' || lpad(floor(random() * power(10, width))::int::text, width, '0');
    exit when not exists (select 1 from cards where id = candidate);
  end loop;
  return candidate;
end;
$$;
alter table public.cards alter column id set default public.new_card_id();

revoke execute on all functions in schema public from public, anon;
grant execute on function public.get_study(), public.get_notes(text), public.save_ratings(text, jsonb), public.my_ratings(text) to anon, authenticated;
grant execute on function public.is_admin(), public.new_card_id() to authenticated;

-- ---------------------------------------------------------------- the admin account
-- The website signs in with the username youradmin, which is the Supabase
-- user youradmin@example.com. Create it in Authentication > Users > Add user >
-- Create new user, with "Auto Confirm User" ticked (README step 1d).
insert into public.admins (email) values ('youradmin@example.com') on conflict do nothing;
