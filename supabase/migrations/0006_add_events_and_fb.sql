-- Adds Events & Banqueting and Food & Beverage.
-- Safe to run more than once.
insert into public.modules (id,course_id,slug,title,description,character_id,icon,color,sort_order,required_xp,status) values
('20000000-0000-0000-0000-000000000008','10000000-0000-0000-0000-000000000001','events','Events & Banqueting','Follow events from enquiry through delivery and billing.','olivia','CalendarDays','#c05a9d',8,1550,'published'),
('20000000-0000-0000-0000-000000000009','10000000-0000-0000-0000-000000000001','food-beverage','Food & Beverage','Understand outlets, service models and F&B economics.','alex','Utensils','#b56b32',9,1800,'published')
on conflict (course_id,slug) do update set title=excluded.title,description=excluded.description,required_xp=excluded.required_xp,status=excluded.status;

insert into public.lessons (id,module_id,slug,title,summary,estimated_minutes,xp_reward,sort_order,status) values
('30000000-0000-0000-0000-000000000013','20000000-0000-0000-0000-000000000008','event-lifecycle','The event lifecycle','From first enquiry to final follow-up.',9,125,1,'published'),
('30000000-0000-0000-0000-000000000014','20000000-0000-0000-0000-000000000008','beo-and-banquet-operations','BEO & banquet operations','Turn a sales promise into an executable event plan.',10,125,2,'published'),
('30000000-0000-0000-0000-000000000015','20000000-0000-0000-0000-000000000009','food-and-beverage-outlets','F&B outlets & service models','Breakfast, restaurants, bars, room service and banquets.',9,125,1,'published'),
('30000000-0000-0000-0000-000000000016','20000000-0000-0000-0000-000000000009','food-cost-and-fb-revenue','Food cost & F&B revenue','Read the commercial logic behind the menu.',10,125,2,'published')
on conflict (module_id,slug) do update set title=excluded.title,summary=excluded.summary,estimated_minutes=excluded.estimated_minutes,xp_reward=excluded.xp_reward,sort_order=excluded.sort_order,status=excluded.status;

notify pgrst, 'reload schema';

