"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowRight, Check, Lock, Play, Star } from "lucide-react";
import type { Department } from "@/lib/content/types";
import { CharacterAvatar } from "./avatar";

type Props = { currentXp: number; departments: Department[]; completedLessonSlugs: string[]; completionPercent: number; locale?: string };

export function HotelMap({ currentXp, departments, completedLessonSlugs, completionPercent, locale = "en" }: Props) {
  const hr = locale === "hr";
  const totalLessons = departments.reduce((sum, department) => sum + department.lessons.length, 0);
  const completedLessons = Math.min(completedLessonSlugs.length, totalLessons);
  return <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-[#eef5ef] shadow-[0_24px_60px_rgba(30,41,59,.09)]">
    <div className="flex flex-col gap-5 border-b border-slate-200 bg-white/80 p-6 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div><p className="text-xs font-black uppercase tracking-[.2em] text-emerald-600">{hr ? "Put kroz hotel" : "Your route through the hotel"}</p><h2 className="mt-2 font-serif text-3xl font-black">{hr ? "Od predvorja do potpunog stručnjaka" : "From the lobby to hotel expert"}</h2><p className="mt-2 text-sm text-slate-500">{hr ? "Svaki odjel otključava nove pojmove, sustave i odluke." : "Every department unlocks new language, systems and decisions."}</p></div>
      <div className="min-w-56 rounded-2xl bg-slate-900 p-4 text-white"><div className="flex items-center justify-between"><div><p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{hr ? "Dovršenost hotela" : "Hotel completion"}</p><p className="mt-1 text-sm font-bold">{completedLessons} / {totalLessons} {hr ? "zadataka" : "missions"}</p></div><span className="text-2xl font-black text-orange-400">{completionPercent}%</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-700"><motion.div initial={{width:0}} animate={{width:`${completionPercent}%`}} className="h-full rounded-full bg-orange-500"/></div></div>
    </div>

    <div className="relative p-5 sm:p-8">
      <div className="absolute bottom-8 left-[2.55rem] top-8 w-px bg-slate-300 sm:hidden" aria-hidden="true"/>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {departments.map((department,index) => {
          const unlocked = currentXp >= department.requiredXp;
          const done = department.lessons.filter(lesson => completedLessonSlugs.includes(lesson.slug)).length;
          const total = department.lessons.length;
          const complete = total > 0 && done === total;
          const nextLesson = department.lessons.find(lesson => !completedLessonSlugs.includes(lesson.slug));
          const href = nextLesson ? `/lesson/${nextLesson.slug}` : complete && department.lessons[0] ? `/lesson/${department.lessons[0].slug}` : "#";
          const Icon = (Icons as unknown as Record<string, React.ComponentType<{size?:number}>>)[department.icon] ?? Star;
          const active = unlocked && !complete && Boolean(nextLesson);
          return <motion.article key={department.id} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:index*.045}} className={`relative ml-12 overflow-hidden rounded-2xl border bg-white shadow-sm transition sm:ml-0 ${active ? "border-orange-300 ring-2 ring-orange-100" : "border-slate-200"} ${!unlocked ? "opacity-70" : "hover:-translate-y-0.5 hover:shadow-lg"}`}>
            <span className={`absolute -left-12 top-5 grid h-8 w-8 place-items-center rounded-full text-xs font-black text-white ring-4 ring-[#eef5ef] sm:left-auto sm:right-4 sm:top-4 sm:ring-white ${complete ? "bg-emerald-500" : active ? "bg-orange-500" : "bg-slate-400"}`}>{complete ? <Check size={16}/> : index + 1}</span>
            <Link href={unlocked && href !== "#" ? href : "#"} aria-disabled={!unlocked} className="block p-5 sm:p-6">
              <div className="flex items-start gap-4"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-sm" style={{backgroundColor:unlocked?department.color:"#94a3b8"}}>{unlocked?<Icon size={25}/>:<Lock size={23}/>}</span><div className="min-w-0 flex-1 pr-7 sm:pr-5"><p className="text-[10px] font-black uppercase tracking-[.15em] text-slate-400">{hr ? "Odjel" : "Department"} {index+1}</p><h3 className="mt-1 text-lg font-black leading-tight text-slate-900">{department.name}</h3><p className="mt-1 text-xs font-bold uppercase tracking-wider" style={{color:unlocked?department.color:"#94a3b8"}}>{department.kicker}</p></div></div>
              <p className="mt-4 min-h-10 text-sm leading-relaxed text-slate-500">{department.description}</p>
              <div className="mt-5 border-t border-slate-100 pt-4">
                {!unlocked ? <div className="flex items-center justify-between text-sm font-bold text-slate-400"><span>{hr ? "Otključava se na" : "Unlocks at"}</span><span>{department.requiredXp} XP</span></div> : complete ? <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-sm font-black text-emerald-600"><Check size={17}/>{hr ? "Odjel dovršen" : "Department complete"}</span><span className="text-xs font-bold text-slate-400">{done}/{total}</span></div> : <div><div className="flex items-center justify-between text-xs font-bold text-slate-400"><span>{done}/{total} {hr ? "dovršeno" : "complete"}</span><span>{total ? Math.round(done/total*100) : 0}%</span></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full" style={{width:`${total?done/total*100:0}%`,backgroundColor:department.color}}/></div>{nextLesson&&<div className="mt-4 flex items-center justify-between gap-3"><div><p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{hr ? "Sljedeći zadatak" : "Next mission"}</p><p className="mt-0.5 text-sm font-extrabold text-slate-800">{nextLesson.title}</p></div><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange-500 text-white"><Play size={15} fill="currentColor"/></span></div>}</div>}
              </div>
            </Link>
          </motion.article>;
        })}
      </div>
    </div>

    <div className="flex flex-col gap-4 border-t border-slate-200 bg-white/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"><div className="flex items-center gap-3"><CharacterAvatar id="alex" size="sm"/><div><p className="text-xs font-black">{hr ? "Alexov savjet" : "Alex’s tip"}</p><p className="text-xs text-slate-500">{completionPercent===100?(hr?"Dovršio si cijeli dostupni put učenja!":"You completed the entire available learning path!"):(hr?"Nastavi sa sljedećim istaknutim zadatkom.":"Continue with the next highlighted mission.")}</p></div></div><Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-black text-orange-600">{hr ? "Prikaži moj napredak" : "View my progress"}<ArrowRight size={17}/></Link></div>
  </section>;
}
