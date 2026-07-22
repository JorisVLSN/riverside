import Link from "next/link";
import { ArrowRight, BookOpen, Check, Clock3, Flame, Sparkles, Target, Trophy } from "lucide-react";
import { getDepartments } from "@/lib/content/course";
import { CharacterAvatar } from "@/components/avatar";
import { getLearnerProgress } from "@/lib/progress/repository";
import { ui } from "@/lib/i18n/ui";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const progress = await getLearnerProgress();
  const copy = ui(progress.locale);
  const departments = getDepartments(progress.locale);
  const nextLevel = (Math.floor(progress.xp / 500) + 1) * 500;
  const toNext = nextLevel - progress.xp;
  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
    <div className="mb-8"><p className="text-xs font-black uppercase tracking-[.2em] text-orange-500">{copy.dashboard}</p><h1 className="mt-2 font-serif text-4xl font-black">{copy.welcome}, {progress.displayName}.</h1><p className="mt-2 text-slate-500">{copy.nextShift}</p></div>
    <div className="grid gap-5 md:grid-cols-3">
      <Stat icon={Sparkles} label="Total XP" value={String(progress.xp)} note={`${progress.completedLessonIds.length} missions completed`} color="violet"/><Stat icon={Flame} label="Current streak" value={`${progress.streak} days`} note="Learn today to keep it going" color="orange"/><Stat icon={Trophy} label="Hotel rank" value={progress.xp >= 500 ? "Specialist" : "Rookie"} note={`${toNext} XP to next level`} color="amber"/>
    </div>
    <section className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
      <div className="overflow-hidden rounded-[1.7rem] bg-slate-900 text-white shadow-xl"><div className="grid gap-8 p-7 sm:grid-cols-[1fr_auto] sm:p-9"><div><p className="text-xs font-black uppercase tracking-[.2em] text-violet-300">Continue learning</p><h2 className="mt-3 font-serif text-3xl font-black">BAR & derived rates</h2><p className="mt-3 max-w-lg leading-relaxed text-slate-300">David has a pricing puzzle for you: two identical rooms, two different prices.</p><div className="mt-6 flex items-center gap-4 text-xs font-bold text-slate-400"><span className="flex items-center gap-1"><Clock3 size={15}/>9 min</span><span className="flex items-center gap-1"><Sparkles size={15}/>180 XP</span></div><Link href="/lesson/bar-and-derived-rates" className="mt-6 inline-flex h-12 items-center gap-2 rounded-2xl bg-orange-500 px-6 font-black shadow-[0_4px_0_#bd4d27] hover:bg-orange-400">Resume mission <ArrowRight size={18}/></Link></div><div className="self-center"><CharacterAvatar id="david" size="lg"/></div></div><div className="h-2 bg-slate-700"><div className="h-full w-1/3 bg-violet-500"/></div></div>
      <div className="rounded-[1.7rem] border border-slate-200 bg-white p-7 shadow-sm"><div className="flex items-center justify-between"><div><p className="text-xs font-black uppercase tracking-widest text-slate-400">Daily goal</p><h3 className="mt-1 text-xl font-black">One more mission</h3></div><Target className="text-orange-500"/></div><div className="mt-6 flex items-center gap-5"><div className="grid h-24 w-24 place-items-center rounded-full" style={{background:"conic-gradient(#f97316 75%,#e2e8f0 0)"}}><div className="grid h-18 w-18 place-items-center rounded-full bg-white text-xl font-black">3/4</div></div><p className="text-sm leading-relaxed text-slate-500">Complete today’s goal to protect your <b className="text-slate-800">7-day streak</b>.</p></div></div>
    </section>
    <section className="mt-8"><div className="mb-4 flex items-center justify-between"><h2 className="font-serif text-2xl font-black">Your learning path</h2><Link href="/" className="text-sm font-bold text-orange-600">Open hotel map →</Link></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{departments.slice(0,4).map((d,i)=><div key={d.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{background:d.color}}>{i<2?<Check size={19}/>:<BookOpen size={19}/>}</span><span className="text-xs font-black text-slate-400">{i<2?"100%":i===2?"35%":"LOCKED"}</span></div><h3 className="mt-4 font-extrabold">{d.name}</h3><p className="mt-1 text-xs leading-relaxed text-slate-500">{d.description}</p></div>)}</div></section>
  </div>;
}

function Stat({icon:Icon,label,value,note,color}:{icon:React.ElementType;label:string;value:string;note:string;color:"violet"|"orange"|"amber"}) { const colors={violet:"bg-violet-50 text-violet-600",orange:"bg-orange-50 text-orange-600",amber:"bg-amber-50 text-amber-600"}; return <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center gap-4"><span className={`grid h-12 w-12 place-items-center rounded-xl ${colors[color]}`}><Icon/></span><div><p className="text-xs font-black uppercase tracking-wider text-slate-400">{label}</p><p className="text-2xl font-black">{value}</p></div></div><p className="mt-4 border-t border-slate-100 pt-3 text-xs font-bold text-slate-500">{note}</p></div> }
