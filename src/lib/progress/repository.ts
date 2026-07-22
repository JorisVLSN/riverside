import { createClient } from "@/lib/supabase/server";

export type LearnerProgress = {
  id: string;
  email: string;
  displayName: string;
  initials: string;
  locale: "en" | "nl" | "fr" | "de" | "hr";
  role: "learner" | "instructor" | "admin";
  xp: number;
  streak: number;
  completedLessonIds: string[];
  completedLessonSlugs: string[];
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? `${parts[0][0]}${parts.at(-1)?.[0]}` : name.slice(0, 2)).toUpperCase();
}

export async function getLearnerProgress(): Promise<LearnerProgress> {
  const supabase = await createClient();
  if (!supabase) throw new Error("Supabase is not configured");
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorised");
  const { data } = await supabase.from("profiles").select("display_name,locale,role,xp,current_streak").eq("id", user.id).single();
  const { data: lessons } = await supabase.from("lesson_progress").select("lesson_id").eq("user_id", user.id).eq("status", "completed");
  const lessonIds = lessons?.map(x => x.lesson_id) ?? [];
  const { data: completedLessons } = lessonIds.length
    ? await supabase.from("lessons").select("slug").in("id", lessonIds)
    : { data: [] as Array<{ slug: string }> };
  const fallback = user.email?.split("@")[0] ?? "Learner";
  const displayName = data?.display_name?.trim() || fallback;
  return {
    id: user.id,
    email: user.email ?? "",
    displayName,
    initials: initials(displayName),
    locale: data?.locale ?? "en",
    role: data?.role ?? "learner",
    xp: data?.xp ?? 0,
    streak: data?.current_streak ?? 0,
    completedLessonIds: lessonIds,
    completedLessonSlugs: completedLessons?.map(x => x.slug) ?? [],
  };
}
