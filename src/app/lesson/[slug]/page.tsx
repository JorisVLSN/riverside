import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson-player";
import { getLesson } from "@/lib/content/course";

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const result = getLesson(slug); if (!result) notFound();
  return <LessonPlayer lesson={result.lesson}/>;
}
