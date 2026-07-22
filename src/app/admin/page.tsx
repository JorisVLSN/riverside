import Link from "next/link";
import { BarChart3, BookOpen, FilePlus2, Globe2, Plus, Users } from "lucide-react";
import { redirect } from "next/navigation";
import { getLearnerProgress } from "@/lib/progress/repository";

export const dynamic = "force-dynamic";
const rows = [
  { name: "Welcome to Riverside", module: "The Lobby", status: "Published" },
  { name: "What are we selling?", module: "Rooms Division", status: "Published" },
  { name: "BAR & derived rates", module: "Revenue Office", status: "Published" },
  { name: "Rate fences & restrictions", module: "Revenue Office", status: "Draft" },
];

export default async function AdminPage() {
  const profile = await getLearnerProgress();
  if (profile.role === "learner") redirect("/");
  return <div className="min-h-screen bg-slate-50">
    <div className="border-b border-slate-200 bg-white px-5 py-4 sm:px-9"><div className="mx-auto flex max-w-6xl items-center justify-between"><div><p className="text-xs font-black uppercase tracking-widest text-violet-500">Admin workspace</p><h1 className="text-2xl font-black">Course studio</h1></div><Link href="/" className="text-sm font-bold text-slate-500">← Learner experience</Link></div></div>
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
      <div className="grid gap-4 sm:grid-cols-3"><Stat icon={BookOpen} label="Lessons" value="12"/><Stat icon={Users} label="Active learners" value="248"/><Stat icon={BarChart3} label="Completion rate" value="68%"/></div>
      <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 p-5"><div><h2 className="text-lg font-black">Course content</h2><p className="text-sm text-slate-500">Modules, lessons and interactive blocks</p></div><button className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-black text-white"><Plus size={17}/>New lesson</button></div>
        <div className="divide-y divide-slate-100">{rows.map(row=><div key={row.name} className="grid items-center gap-3 p-5 sm:grid-cols-[1fr_180px_110px]"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-600"><FilePlus2 size={18}/></span><b>{row.name}</b></div><span className="text-sm text-slate-500">{row.module}</span><span className={`w-fit rounded-full px-2.5 py-1 text-[10px] font-black uppercase ${row.status === "Published" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{row.status}</span></div>)}</div>
      </div>
      <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-6"><Globe2 className="text-sky-500"/><h3 className="mt-4 text-lg font-black">Languages</h3><p className="mt-1 text-sm text-slate-500">English is live. Dutch, French and German are ready for translated content.</p></div>
    </main>
  </div>;
}

function Stat({icon:Icon,label,value}:{icon:React.ElementType;label:string;value:string}) { return <div className="rounded-2xl border border-slate-200 bg-white p-5"><Icon className="text-orange-500"/><p className="mt-4 text-3xl font-black">{value}</p><p className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p></div>; }
