-- Adds the published Rate Fences lesson required by progress completion.
-- Safe to run more than once.
insert into public.lessons (
  id, module_id, slug, title, summary,
  estimated_minutes, xp_reward, sort_order, status
)
values (
  '30000000-0000-0000-0000-000000000004',
  '20000000-0000-0000-0000-000000000003',
  'rate-fences',
  'Rate fences & restrictions',
  'Protect value without confusing the guest.',
  8, 160, 2, 'published'
)
on conflict (module_id, slug) do update set
  title = excluded.title,
  summary = excluded.summary,
  estimated_minutes = excluded.estimated_minutes,
  xp_reward = excluded.xp_reward,
  sort_order = excluded.sort_order,
  status = excluded.status;

notify pgrst, 'reload schema';
