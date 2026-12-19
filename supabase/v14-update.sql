-- v14: students' key points.
-- Each saved set keeps its key points and which cards cover them, and every AI request a
-- student makes is logged with its step, so the daily limits count saved sets and AI requests apart.
-- Safe to run more than once.

alter table public.student_decks add column if not exists points jsonb not null default '[]'::jsonb;

-- "save" for a saved set (and for every row logged before v14); "points", "cards", "check", "fill" for AI requests.
alter table public.student_generations add column if not exists step text not null default 'save';

/** One saved set with its notes, cards and key points, only for the student who made it. */
create or replace function public.my_deck(p_participant text, p_id uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', id, 'file_name', file_name, 'kind', kind, 'notes', notes, 'cards', cards, 'points', points, 'created_at', created_at)
  from student_decks where id = p_id and participant_id = upper(trim(p_participant));
$$;
revoke execute on function public.my_deck(text, uuid) from public;
grant execute on function public.my_deck(text, uuid) to anon, authenticated;
