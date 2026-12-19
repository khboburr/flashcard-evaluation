-- Update for: time per card, card sources, key points, end-of-set reviews, follow-up survey.
-- Safe to run more than once.

alter table public.ratings add column if not exists source_match smallint check (source_match between 0 and 5);
alter table public.ratings add column if not exists seconds integer check (seconds between 0 and 86400);
alter table public.cards add column if not exists quote text not null default '';

-- ---------------------------------------------------------------- key points and end-of-set reviews
-- The main ideas of a set's notes. `cards`: the flashcards that test the point, as an AI checked.
create table if not exists public.key_points (
  id         uuid primary key default gen_random_uuid(),
  set_id     text not null references public.sets (id) on delete cascade on update cascade,
  position   integer not null default 0,
  text       text not null check (length(text) between 1 and 1000),
  important  boolean not null default false,
  origin     text not null default 'ai' check (origin in ('ai', 'admin')),
  cards      text[] not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists key_points_set_idx on public.key_points (set_id, position);

-- An evaluator's review of a finished set: per point, how important it is and which groups of cards cover it.
-- Coverage is stored by AI model (or agent); evaluators only ever see letters.
create table if not exists public.point_reviews (
  participant_id text not null check (participant_id ~ '^[A-Z0-9_-]{4,24}$'),
  point_id       uuid not null references public.key_points (id) on delete cascade,
  set_id         text not null,
  importance     smallint check (importance between 0 and 5),
  coverage       jsonb not null default '{}'::jsonb,
  updated_at     timestamptz not null default now(),
  primary key (participant_id, point_id)
);
create table if not exists public.set_reviews (
  participant_id text not null check (participant_id ~ '^[A-Z0-9_-]{4,24}$'),
  set_id         text not null references public.sets (id) on delete cascade on update cascade,
  missing        text not null default '' check (length(missing) <= 4000),
  seconds        integer check (seconds between 0 and 86400),
  updated_at     timestamptz not null default now(),
  primary key (participant_id, set_id)
);

do $$
declare t text;
begin
  foreach t in array array['key_points', 'point_reviews', 'set_reviews'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists admin_all on public.%I', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
  end loop;
end $$;

/** The set's cards in blind groups, one per AI model, lettered A, B, … in an order that differs per evaluator. */
create or replace function public.review_groups(p_participant text, p_set text)
returns table (label text, gkey text) language sql stable security definer set search_path = public as $$
  select chr(64 + (row_number() over (order by md5(upper(trim(p_participant)) || '|' || p_set || '|' || g.gkey), g.gkey))::int), g.gkey
  from (select distinct coalesce(nullif(model, ''), agent) as gkey from cards where set_id = p_set) g;
$$;

/** What an evaluator sees after a set: its key points, its cards in groups, and their earlier answers. */
create or replace function public.get_review(p_participant text, p_set text)
returns jsonb language sql stable security definer set search_path = public as $$
  with g as (select * from review_groups(p_participant, p_set))
  select jsonb_build_object(
    'points', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'text', text) order by position, created_at) from key_points where set_id = p_set), '[]'::jsonb),
    'groups', coalesce((select jsonb_agg(jsonb_build_object('label', g.label,
        'cards', (select jsonb_agg(jsonb_build_object('id', c.id, 'front', c.front, 'back', c.back) order by c.created_at, c.id)
                  from cards c where c.set_id = p_set and coalesce(nullif(c.model, ''), c.agent) = g.gkey)) order by g.label) from g), '[]'::jsonb),
    'saved', (select case when count(*) = 0 and not exists (select 1 from set_reviews where participant_id = upper(trim(p_participant)) and set_id = p_set) then null else jsonb_build_object(
        'points', coalesce(jsonb_agg(jsonb_build_object('point_id', r.point_id, 'importance', r.importance,
                    'coverage', (select coalesce(jsonb_object_agg(g.label, r.coverage -> g.gkey), '{}'::jsonb) from g where r.coverage ? g.gkey))) filter (where r.point_id is not null), '[]'::jsonb),
        'missing', coalesce((select missing from set_reviews where participant_id = upper(trim(p_participant)) and set_id = p_set), '')) end
      from point_reviews r where r.participant_id = upper(trim(p_participant)) and r.set_id = p_set)
  )
  where coalesce((select value from settings where key = 'open'), 'yes') <> 'no';
$$;

/** Saves an evaluator's review. Letters are turned back into AI models here, on the server. */
create or replace function public.save_review(p_participant text, p_set text, p_review jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare
  pid text := upper(trim(p_participant));
  p jsonb;
  cov jsonb;
begin
  if pid !~ '^[A-Z0-9_-]{4,24}$' then raise exception 'Invalid participant ID'; end if;
  if coalesce((select value from settings where key = 'open'), 'yes') = 'no' then raise exception 'The study is closed'; end if;
  if jsonb_typeof(p_review -> 'points') <> 'array' or jsonb_array_length(p_review -> 'points') > 200 then raise exception 'Bad review'; end if;
  for p in select * from jsonb_array_elements(p_review -> 'points') loop
    if not exists (select 1 from key_points where id = (p ->> 'point_id')::uuid and set_id = p_set) then continue; end if;
    select coalesce(jsonb_object_agg(g.gkey, p -> 'coverage' -> g.label), '{}'::jsonb) into cov
      from review_groups(pid, p_set) g where (p -> 'coverage' ->> g.label) in ('yes', 'partly', 'no');
    insert into point_reviews (participant_id, point_id, set_id, importance, coverage, updated_at)
    values (pid, (p ->> 'point_id')::uuid, p_set, (p ->> 'importance')::smallint, cov, now())
    on conflict (participant_id, point_id) do update set importance = excluded.importance, coverage = excluded.coverage, updated_at = now();
  end loop;
  insert into set_reviews (participant_id, set_id, missing, seconds, updated_at)
  values (pid, p_set, left(coalesce(p_review ->> 'missing', ''), 4000),
          case when p_review ->> 'seconds' is null then null else least(greatest((p_review ->> 'seconds')::numeric, 0), 86400)::int end, now())
  on conflict (participant_id, set_id) do update set missing = excluded.missing, seconds = coalesce(excluded.seconds, set_reviews.seconds), updated_at = now();
end;
$$;

revoke execute on function public.review_groups(text, text), public.get_review(text, text), public.save_review(text, text, jsonb) from public;
grant execute on function public.get_review(text, text), public.save_review(text, text, jsonb) to anon, authenticated;

-- ---------------------------------------------------------------- follow-up survey
-- An optional email per evaluator, and a secret token for their survey link. Only admins can read these.
create table if not exists public.participants (
  participant_id text primary key check (participant_id ~ '^[A-Z0-9_-]{4,24}$'),
  email          text not null default '' check (email = '' or email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  token          uuid not null unique default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
-- Answers to the follow-up questions about one set (or {"skipped": true}).
create table if not exists public.followups (
  participant_id text not null check (participant_id ~ '^[A-Z0-9_-]{4,24}$'),
  set_id         text not null references public.sets (id) on delete cascade on update cascade,
  answers        jsonb not null default '{}'::jsonb,
  created_at     timestamptz not null default now(),
  primary key (participant_id, set_id)
);
do $$
declare t text;
begin
  foreach t in array array['participants', 'followups'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists admin_all on public.%I', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
  end loop;
end $$;

/** Saves (or with '' removes) an evaluator's email for the follow-up survey. */
create or replace function public.set_contact(p_participant text, p_email text)
returns void language plpgsql security definer set search_path = public as $$
declare pid text := upper(trim(p_participant)); e text := lower(trim(coalesce(p_email, '')));
begin
  if pid !~ '^[A-Z0-9_-]{4,24}$' then raise exception 'Invalid participant ID'; end if;
  if e <> '' and (e !~ '^[^\s@]+@[^\s@]+\.[^\s@]+$' or length(e) > 254) then raise exception 'That does not look like an email address.'; end if;
  insert into participants (participant_id, email) values (pid, e)
  on conflict (participant_id) do update set email = excluded.email, updated_at = now();
end;
$$;

create or replace function public.my_contact(p_participant text)
returns text language sql stable security definer set search_path = public as $$
  select email from participants where participant_id = upper(trim(p_participant));
$$;

/** Sets this evaluator first rated at least `followup_days` days ago (default 7) and was not asked about yet. */
create or replace function public.due_followups(p_participant text)
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', d.set_id, 'topic', s.topic) order by d.first_at), '[]'::jsonb)
  from (
    select c.set_id, min(coalesce(r.rated_at, r.received_at)) as first_at
    from ratings r join cards c on c.id = r.card_id
    where r.participant_id = upper(trim(p_participant))
    group by c.set_id
    having min(coalesce(r.rated_at, r.received_at)) <= now() - make_interval(days => coalesce(nullif((select value from settings where key = 'followup_days'), '')::int, 7))
    order by 2
    limit 5
  ) d
  join sets s on s.id = d.set_id
  where not exists (select 1 from followups f where f.participant_id = upper(trim(p_participant)) and f.set_id = d.set_id);
$$;

create or replace function public.save_followup(p_participant text, p_set text, p_answers jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare pid text := upper(trim(p_participant));
begin
  if pid !~ '^[A-Z0-9_-]{4,24}$' then raise exception 'Invalid participant ID'; end if;
  if jsonb_typeof(p_answers) <> 'object' or length(p_answers::text) > 6000 then raise exception 'Bad answers'; end if;
  if not exists (select 1 from ratings r join cards c on c.id = r.card_id where r.participant_id = pid and c.set_id = p_set) then
    raise exception 'No ratings for this set';
  end if;
  insert into followups (participant_id, set_id, answers) values (pid, p_set, p_answers)
  on conflict (participant_id, set_id) do update set answers = excluded.answers, created_at = now();
end;
$$;

/** Whose survey link this is. */
create or replace function public.followup_participant(p_token uuid)
returns text language sql stable security definer set search_path = public as $$
  select participant_id from participants where token = p_token;
$$;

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
        'points', (select count(*) from key_points k where k.set_id = s.id),
        'cards', (select jsonb_agg(jsonb_build_object('id', c.id, 'front', c.front, 'back', c.back, 'quote', nullif(c.quote, '')) order by c.created_at, c.id)
                  from cards c where c.set_id = s.id)
      ) order by s.position, s.id)
      from sets s
      where exists (select 1 from cards c where c.set_id = s.id)
    ), '[]'::jsonb) end
  );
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
    insert into ratings as x (participant_id, card_id, position, correctness, faithfulness, source_match, one_idea, clarity,
                              worth_learning, overall_quality, comment, rated_at, received_at, seconds)
    values (pid, r ->> 'card_id', (r ->> 'position')::int,
            (r ->> 'correctness')::smallint, (r ->> 'faithfulness')::smallint, (r ->> 'source_match')::smallint, (r ->> 'one_idea')::smallint,
            (r ->> 'clarity')::smallint, (r ->> 'worth_learning')::smallint, (r ->> 'overall_quality')::smallint,
            left(coalesce(r ->> 'comment', ''), 4000), coalesce((r ->> 'rated_at')::timestamptz, now()), now(),
            case when r ->> 'seconds' is null then null else least(greatest((r ->> 'seconds')::numeric, 0), 86400)::int end)
    on conflict (participant_id, card_id) do update set
      position = excluded.position, correctness = excluded.correctness, faithfulness = excluded.faithfulness,
      source_match = excluded.source_match, one_idea = excluded.one_idea, clarity = excluded.clarity,
      worth_learning = excluded.worth_learning, overall_quality = excluded.overall_quality, comment = excluded.comment,
      rated_at = excluded.rated_at, received_at = now(), seconds = coalesce(excluded.seconds, x.seconds);
    n := n + 1;
  end loop;
  return n;
end;
$$;

/** A student's own ratings, to continue on another device with the same ID. */
create or replace function public.my_ratings(p_participant text)
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'card_id', card_id, 'correctness', correctness, 'faithfulness', faithfulness, 'source_match', source_match,
    'one_idea', one_idea, 'clarity', clarity, 'worth_learning', worth_learning, 'overall_quality', overall_quality,
    'comment', comment, 'rated_at', rated_at, 'seconds', seconds)), '[]'::jsonb)
  from ratings where participant_id = upper(trim(p_participant));
$$;

grant execute on function public.get_study(), public.get_notes(text), public.save_ratings(text, jsonb), public.my_ratings(text),
  public.get_review(text, text), public.save_review(text, text, jsonb),
  public.set_contact(text, text), public.my_contact(text), public.due_followups(text), public.save_followup(text, text, jsonb),
  public.followup_participant(uuid) to anon, authenticated;
insert into public.settings (key, value) values ('followup_days', '7') on conflict (key) do nothing;
select 'done' as result;
