# Riverside Hotel Academy

A production-oriented, story-driven hotel operations learning platform built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui conventions, Framer Motion and Supabase.

## Product surfaces

- Interactive hotel map with XP-gated department progression
- Character-led, scenario-based lesson player with immediate feedback
- Learner dashboard, streaks, ranks, badges and certificate path
- Admin course studio scaffold for modular block-based authoring
- Supabase Auth, row-level security, learner progress and certificate models
- English, Dutch, French and German translation scaffold
- Guarded AI scenario endpoint with deterministic fallback

## Local setup

1. Copy `.env.example` to `.env.local` and add Supabase credentials. Without them the product runs in demo mode.
2. Apply `supabase/migrations/0001_initial_schema.sql`, then `supabase/seed.sql` in a Supabase project.
3. Run `npm run dev`.

## Deployment

Import the repository into Vercel, add the variables from `.env.example`, and deploy. The application is configured for the Frankfurt region. Supabase email authentication must allow the production `/auth/callback` URL.

## Architecture

Course content implements typed `LessonBlock` discriminated unions. This keeps the lesson player independent from the storage source and makes new block types (sorting, matching, branching scenarios) additive. Repositories isolate Supabase from UI code. AI generation is treated as an authoring/service adapter—not a runtime dependency—and should only persist instructor-approved output.
