-- Enables verified certificate issuance at 100% course completion.
-- Safe to run more than once.
create or replace function public.issue_certificate()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_course uuid;
  v_total integer;
  v_completed integer;
  v_certificate public.certificates%rowtype;
begin
  if v_user is null then raise exception 'Unauthorised'; end if;

  select id into v_course from public.courses
  where slug = 'hotel-operations-fundamentals' and status = 'published'
  limit 1;
  if v_course is null then raise exception 'Published course not found'; end if;

  select count(*) into v_total
  from public.lessons l join public.modules m on m.id = l.module_id
  where m.course_id = v_course and l.status = 'published' and m.status = 'published';

  select count(distinct lp.lesson_id) into v_completed
  from public.lesson_progress lp
  join public.lessons l on l.id = lp.lesson_id
  join public.modules m on m.id = l.module_id
  where lp.user_id = v_user and lp.status = 'completed'
    and m.course_id = v_course and l.status = 'published' and m.status = 'published';

  if v_total = 0 or v_completed < v_total then
    raise exception 'Complete all % published lessons before requesting a certificate. Current completion: %/%', v_total, v_completed, v_total;
  end if;

  insert into public.certificates (user_id, course_id, score, metadata)
  values (v_user, v_course, 100, jsonb_build_object('completedLessons', v_completed, 'totalLessons', v_total))
  on conflict (user_id, course_id) do update
    set score = excluded.score,
        metadata = excluded.metadata
  returning * into v_certificate;

  return jsonb_build_object(
    'verificationCode', v_certificate.verification_code,
    'issuedAt', v_certificate.issued_at
  );
end;
$$;
revoke all on function public.issue_certificate() from public;
grant execute on function public.issue_certificate() to authenticated;
notify pgrst, 'reload schema';

