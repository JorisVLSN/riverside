import { createClient } from "@/lib/supabase/server";

export type LearnerProgress = { xp: number; streak: number; completedLessonIds: string[] };

export async function getLearnerProgress(): Promise<LearnerProgress> {
  const supabase = await createClient();
  if (!supabase) throw new Error("Supabase is not configured");
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { xp: 0, streak: 0, completedLessonIds: [] };
  const { data } = await supabase.from("profiles").select("xp,current_streak").eq("id", user.id).single();
  const { data: lessons } = await supabase.from("lesson_progress").select("lesson_id").eq("user_id", user.id).eq("status", "completed");
  return { xp: data?.xp ?? 0, streak: data?.current_streak ?? 0, completedLessonIds: lessons?.map(x => x.lesson_id) ?? [] };
}
