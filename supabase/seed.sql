insert into public.courses(id,slug,title,description,status) values ('10000000-0000-0000-0000-000000000001','hotel-operations-fundamentals','Hotel Operations Fundamentals','Understanding how hotels work through decisions and scenarios.','published');
insert into public.modules(id,course_id,slug,title,description,character_id,icon,color,sort_order,required_xp,status) values
('20000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','lobby','The Lobby','Meet the team and see the hotel as one business.','emma','Bell','#ed7b49',1,0,'published'),
('20000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001','rooms','Rooms Division','Decode the hotel room product.','emma','BedDouble','#4ba3c7',2,100,'published'),
('20000000-0000-0000-0000-000000000003','10000000-0000-0000-0000-000000000001','revenue','Revenue Office','Understand how and why rates move.','david','TrendingUp','#8667d8',3,240,'published');
insert into public.lessons(id,module_id,slug,title,summary,estimated_minutes,xp_reward,sort_order,status) values
('30000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','welcome-to-riverside','Welcome to Riverside','Your first shift starts now.',6,100,1,'published'),
('30000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000002','room-products','What are we selling?','One room can become many products.',8,140,1,'published'),
('30000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000003','bar-and-derived-rates','BAR & derived rates','Why the same room has several prices.',9,180,1,'published'),
('30000000-0000-0000-0000-000000000004','20000000-0000-0000-0000-000000000003','rate-fences','Rate fences & restrictions','Protect value without confusing the guest.',8,160,2,'published');
insert into public.badges(slug,name,description,icon,rule,xp_bonus) values
('first-shift','First Shift','Complete your first lesson','Bell','{"completed_lessons":1}',25),
('rate-reader','Rate Reader','Finish BAR & derived rates','BadgeEuro','{"lesson_slug":"bar-and-derived-rates"}',50),
('perfect-stay','Perfect Stay','Complete a lesson without mistakes','Sparkles','{"minimum_score":100}',50);
