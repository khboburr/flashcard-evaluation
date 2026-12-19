-- ---------------------------------------------------------------- students' own flashcards
-- Each set of flashcards a student makes is kept with its notes, so they can come back to it.
-- Text notes are stored here. PDFs go to the "student-notes" file bucket, under a random name.
create table if not exists public.student_decks (
  id             uuid primary key default gen_random_uuid(),
  participant_id text not null check (participant_id ~ '^[A-Z0-9_-]{4,24}$'),
  created_at     timestamptz not null default now(),
  file_name      text not null default '',
  kind           text not null default 'text' check (kind in ('text', 'pdf')),
  notes          text not null default '',   -- the notes text, or the PDF's file path
  cards          jsonb not null default '[]'::jsonb
);
create index if not exists student_decks_participant_idx on public.student_decks (participant_id, created_at desc);

alter table public.student_decks enable row level security;
drop policy if exists admin_all on public.student_decks;
create policy admin_all on public.student_decks for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.student_decks from anon;
grant select, insert, update, delete on public.student_decks to authenticated;
grant all on public.student_decks to service_role;

/** A student's saved sets, newest first (without notes or cards). */
create or replace function public.my_decks(p_participant text)
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', id, 'file_name', file_name, 'kind', kind, 'created_at', created_at, 'count', jsonb_array_length(cards)
  ) order by created_at desc), '[]'::jsonb)
  from student_decks where participant_id = upper(trim(p_participant));
$$;

/** One saved set with its notes and cards, only for the student who made it. */
create or replace function public.my_deck(p_participant text, p_id uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', id, 'file_name', file_name, 'kind', kind, 'notes', notes, 'cards', cards, 'created_at', created_at)
  from student_decks where id = p_id and participant_id = upper(trim(p_participant));
$$;

revoke execute on function public.my_decks(text), public.my_deck(text, uuid) from public;
grant execute on function public.my_decks(text), public.my_deck(text, uuid) to anon, authenticated;

-- The file bucket for uploaded PDFs. Files have random names, so a link cannot be guessed.
do $$
begin
  if exists (select 1 from information_schema.tables where table_schema = 'storage' and table_name = 'buckets') then
    insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    values ('student-notes', 'student-notes', true, 4194304, array['application/pdf'])
    on conflict (id) do nothing;
  end if;
end $$;
