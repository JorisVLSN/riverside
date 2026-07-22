import { HotelMap } from "@/components/hotel-map";
import { getLearnerProgress } from "@/lib/progress/repository";
import { getDepartments } from "@/lib/content/course";
import { ui } from "@/lib/i18n/ui";
import { rankFromXp } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function Home() {
  const progress = await getLearnerProgress();
  const copy = ui(progress.locale);
  const localizedDepartments = getDepartments(progress.locale);
  const rank = rankFromXp(progress.xp, progress.locale);
  const totalLessons = localizedDepartments.reduce((sum, department) => sum + department.lessons.length, 0);
  const completionPercent = totalLessons ? Math.round((progress.completedLessonSlugs.length / totalLessons) * 100) : 0;
  return <div className="px-4 py-7 sm:px-7 lg:px-10">
    <div className="mx-auto max-w-6xl">
      <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div><p className="mb-2 text-xs font-black uppercase tracking-[.2em] text-orange-500">{copy.journey}</p><h1 className="max-w-2xl font-serif text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">{copy.hero}</h1><p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-500">{copy.heroBody}</p></div>
        <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 pr-5 shadow-sm"><div className="grid h-12 w-12 place-items-center rounded-xl bg-orange-100 text-xl">🏨</div><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">{copy.currentRank}</p><p className="font-extrabold">{rank.name} · Level {rank.level}</p></div></div>
      </div>
      <HotelMap currentXp={progress.xp} departments={localizedDepartments} completedLessonSlugs={progress.completedLessonSlugs} completionPercent={completionPercent} locale={progress.locale} />
    </div>
  </div>;
}
