import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson-player";
import { getLesson } from "@/lib/content/course";
import { getLearnerProgress } from "@/lib/progress/repository";

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const profile = await getLearnerProgress(); const result = getLesson(slug, profile.locale); if (!result) notFound();
  return <LessonPlayer lesson={result.lesson} locale={profile.locale}/>;
}
