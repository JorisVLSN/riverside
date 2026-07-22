-- Adds Croatian to existing Riverside Hotel Academy projects.
alter table public.profiles drop constraint if exists profiles_locale_check;
alter table public.profiles add constraint profiles_locale_check check (locale in ('en','nl','fr','de','hr'));
alter table public.translations drop constraint if exists translations_locale_check;
alter table public.translations add constraint translations_locale_check check (locale in ('en','nl','fr','de','hr'));
notify pgrst, 'reload schema';
