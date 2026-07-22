-- Adds the remaining playable departments and lessons.
-- Safe to run more than once.
insert into public.modules (id,course_id,slug,title,description,character_id,icon,color,sort_order,required_xp,status) values
('20000000-0000-0000-0000-000000000004','10000000-0000-0000-0000-000000000001','sales','Sales Lounge','Balance market segments and business mix.','olivia','Users','#e45d79',4,580,'published'),
('20000000-0000-0000-0000-000000000005','10000000-0000-0000-0000-000000000001','distribution','Distribution Hub','Understand hotel systems and distribution.','david','Network','#1f9d8a',5,800,'published'),
('20000000-0000-0000-0000-000000000006','10000000-0000-0000-0000-000000000001','housekeeping','Housekeeping','Coordinate room readiness and priorities.','sofia','Sparkles','#36a874',6,1050,'published'),
('20000000-0000-0000-0000-000000000007','10000000-0000-0000-0000-000000000001','finance','Finance Suite','Understand hotel accounting fundamentals.','michael','Landmark','#d7952a',7,1300,'published')
on conflict (course_id,slug) do update set title=excluded.title,description=excluded.description,required_xp=excluded.required_xp,status=excluded.status;

insert into public.lessons (id,module_id,slug,title,summary,estimated_minutes,xp_reward,sort_order,status) values
('30000000-0000-0000-0000-000000000005','20000000-0000-0000-0000-000000000004','market-segments','Meet the market segments','Learn why hotels group guests by booking behaviour and purpose.',8,110,1,'published'),
('30000000-0000-0000-0000-000000000006','20000000-0000-0000-0000-000000000004','healthy-business-mix','Build a healthy business mix','Why the highest occupancy is not always the best result.',8,110,2,'published'),
('30000000-0000-0000-0000-000000000007','20000000-0000-0000-0000-000000000005','channel-manager','The channel manager','Follow availability, rates and bookings between hotel and channels.',9,130,1,'published'),
('30000000-0000-0000-0000-000000000008','20000000-0000-0000-0000-000000000005','hotel-systems-stack','PMS, CRS & booking engine','Understand the responsibilities of the core hotel systems.',9,120,2,'published'),
('30000000-0000-0000-0000-000000000009','20000000-0000-0000-0000-000000000006','room-status','Read the room status','Dirty, clean, inspected, OOO and OOS explained.',8,130,1,'published'),
('30000000-0000-0000-0000-000000000010','20000000-0000-0000-0000-000000000006','housekeeping-priorities','Set daily priorities','Coordinate arrivals, departures and stay-over service.',8,120,2,'published'),
('30000000-0000-0000-0000-000000000011','20000000-0000-0000-0000-000000000007','folios-and-ledgers','Folios & ledgers','See where guest charges and company balances live.',9,130,1,'published'),
('30000000-0000-0000-0000-000000000012','20000000-0000-0000-0000-000000000007','revenue-versus-cash','Revenue is not cash','Understand deposits, settlement and night audit.',9,120,2,'published')
on conflict (module_id,slug) do update set title=excluded.title,summary=excluded.summary,estimated_minutes=excluded.estimated_minutes,xp_reward=excluded.xp_reward,sort_order=excluded.sort_order,status=excluded.status;

notify pgrst, 'reload schema';

