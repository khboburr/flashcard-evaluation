-- v15: students rate the flashcards made from their own notes ("My flashcards").
-- Same 0 to 5 criteria as the main study, plus a comment and the active seconds spent on the card.
-- Students write only through rate_my_card, which checks the set is theirs; admins can read everything.
-- Safe to run more than once.

create table if not exists public.student_card_ratings (
  participant_id  text not null check (participant_id ~ '^[A-Z0-9_-]{4,24}$'),
  deck_id         uuid not null references public.student_decks (id) on delete cascade,
  card_index      integer not null check (card_index between 0 and 500),
  file_name       text not null default '',
  front           text not null default '',
  back            text not null default '',
  correctness     smallint check (correctness between 0 and 5),
  faithfulness    smallint check (faithfulness between 0 and 5),
  source_match    smallint check (source_match between 0 and 5),
  one_idea        smallint check (one_idea between 0 and 5),
  clarity         smallint check (clarity between 0 and 5),
  worth_learning  smallint check (worth_learning between 0 and 5),
  overall_quality smallint check (overall_quality between 0 and 5),
  comment         text not null default '',
  seconds         integer check (seconds between 0 and 86400),
  rated_at        timestamptz not null default now(),
  primary key (participant_id, deck_id, card_index)
);
alter table public.student_card_ratings enable row level security;
drop policy if exists admin_all on public.student_card_ratings;
create policy admin_all on public.student_card_ratings for all to authenticated using (public.is_admin()) with check (public.is_admin());

/** Saves a student's scores for one card of their own set. Scores outside 0 to 5 are clamped; missing ones stay empty. */
create or replace function public.rate_my_card(p_participant text, p_deck uuid, p_index integer, p_rating jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare
  pid text := upper(trim(p_participant));
  d record;
  card jsonb;
  score jsonb;
begin
  select id, file_name, cards into d from student_decks where id = p_deck and participant_id = pid;
  if d.id is null then raise exception 'This set was not found.'; end if;
  card := d.cards -> p_index;
  if card is null then raise exception 'This card was not found.'; end if;
  insert into student_card_ratings as x (participant_id, deck_id, card_index, file_name, front, back,
      correctness, faithfulness, source_match, one_idea, clarity, worth_learning, overall_quality, comment, seconds, rated_at)
  values (pid, p_deck, p_index, left(d.file_name, 200), left(coalesce(card ->> 'front', ''), 4000), left(coalesce(card ->> 'back', ''), 4000),
      (select case when jsonb_typeof(p_rating -> 'correctness') = 'number' then least(greatest(round((p_rating ->> 'correctness')::numeric), 0), 5)::smallint end),
      (select case when jsonb_typeof(p_rating -> 'faithfulness') = 'number' then least(greatest(round((p_rating ->> 'faithfulness')::numeric), 0), 5)::smallint end),
      (select case when jsonb_typeof(p_rating -> 'source_match') = 'number' then least(greatest(round((p_rating ->> 'source_match')::numeric), 0), 5)::smallint end),
      (select case when jsonb_typeof(p_rating -> 'one_idea') = 'number' then least(greatest(round((p_rating ->> 'one_idea')::numeric), 0), 5)::smallint end),
      (select case when jsonb_typeof(p_rating -> 'clarity') = 'number' then least(greatest(round((p_rating ->> 'clarity')::numeric), 0), 5)::smallint end),
      (select case when jsonb_typeof(p_rating -> 'worth_learning') = 'number' then least(greatest(round((p_rating ->> 'worth_learning')::numeric), 0), 5)::smallint end),
      (select case when jsonb_typeof(p_rating -> 'overall_quality') = 'number' then least(greatest(round((p_rating ->> 'overall_quality')::numeric), 0), 5)::smallint end),
      left(coalesce(p_rating ->> 'comment', ''), 2000),
      case when jsonb_typeof(p_rating -> 'seconds') = 'number' then least(greatest((p_rating ->> 'seconds')::numeric, 0), 86400)::int end,
      now())
  on conflict (participant_id, deck_id, card_index) do update set
    correctness = excluded.correctness, faithfulness = excluded.faithfulness, source_match = excluded.source_match,
    one_idea = excluded.one_idea, clarity = excluded.clarity, worth_learning = excluded.worth_learning,
    overall_quality = excluded.overall_quality, comment = excluded.comment,
    seconds = coalesce(excluded.seconds, x.seconds), rated_at = now();
end;
$$;
revoke execute on function public.rate_my_card(text, uuid, integer, jsonb) from public;
grant execute on function public.rate_my_card(text, uuid, integer, jsonb) to anon, authenticated;

/** A student's own scores for one of their sets. */
create or replace function public.my_card_ratings(p_participant text, p_deck uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(to_jsonb(r) - 'participant_id' - 'front' - 'back' order by card_index), '[]'::jsonb)
  from student_card_ratings r where r.participant_id = upper(trim(p_participant)) and r.deck_id = p_deck;
$$;
revoke execute on function public.my_card_ratings(text, uuid) from public;
grant execute on function public.my_card_ratings(text, uuid) to anon, authenticated;
