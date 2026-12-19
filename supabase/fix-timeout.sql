-- Fix "canceling statement due to statement timeout" on the study page.
-- Word counts are now worked out once, when notes are saved.
alter table public.sets add column if not exists words integer
  generated always as (coalesce(array_length(regexp_split_to_array(trim(notes), '\s+'), 1), 0)) stored;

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
