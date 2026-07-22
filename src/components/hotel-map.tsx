"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Lock, Play, Star } from "lucide-react";
import type { Department } from "@/lib/content/types";
import { CharacterAvatar } from "./avatar";

export function HotelMap({ currentXp, departments, completedLessonSlugs, completionPercent, locale = "en" }: { currentXp: number; departments: Department[]; completedLessonSlugs: string[]; completionPercent: number; locale?: string }) {
  return <div className="relative min-h-[760px] overflow-hidden rounded-[2rem] border border-slate-200 bg-[#eaf2ea] shadow-[0_24px_60px_rgba(30,41,59,.09)] paper-grid">
    <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/80 to-transparent" />
    <div className="absolute left-[8%] top-[12%] h-28 w-28 rounded-full bg-emerald-200/50 blur-2xl"/><div className="absolute bottom-[6%] right-[9%] h-40 w-40 rounded-full bg-sky-200/60 blur-3xl"/>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true"><path d="M51 88 C35 82, 17 77, 26 67 S79 75,70 64 S13 54,22 42 S89 51,77 39 S18 29,30 19 S78 25,69 15" fill="none" stroke="#fff" strokeWidth="1.1"/><path className="map-path" d="M51 88 C35 82, 17 77, 26 67 S79 75,70 64 S13 54,22 42 S89 51,77 39 S18 29,30 19 S78 25,69 15" fill="none" stroke="#94a3b8" strokeWidth=".3"/></svg>
    {departments.map((department, index) => {
      const unlocked = currentXp >= department.requiredXp;
      const Icon = (Icons as unknown as Record<string, React.ComponentType<{size?: number}>>)[department.icon] ?? Star;
      const nextLesson = department.lessons.find(lesson => !completedLessonSlugs.includes(lesson.slug));
      const href = nextLesson ? `/lesson/${nextLesson.slug}` : department.lessons[0] ? `/lesson/${department.lessons[0].slug}` : "#";
      const complete = department.lessons.length > 0 && !nextLesson;
      return <motion.div key={department.id} initial={{ opacity: 0, scale: .85, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: index * .08 }} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${department.position.x}%`, top: `${department.position.y}%` }}>
        <Link href={unlocked ? href : "#"} aria-label={`${department.name}${unlocked ? "" : ", locked"}`} className="group flex flex-col items-center">
          <span className="relative grid h-18 w-18 place-items-center rounded-[1.4rem] border-[5px] border-white text-white shadow-[0_8px_0_rgba(15,23,42,.15),0_15px_30px_rgba(15,23,42,.14)] transition group-hover:-translate-y-1 sm:h-21 sm:w-21" style={{ backgroundColor: unlocked ? department.color : "#94a3b8" }}>
            {unlocked ? <Icon size={30}/> : <Lock size={25}/>} {department.id === "revenue" && !complete && <span className="absolute -right-3 -top-3 grid h-8 w-8 place-items-center rounded-full bg-orange-500 text-white ring-4 ring-white"><Play size={14} fill="currentColor"/></span>}
          </span>
          <span className="mt-3 max-w-32 rounded-xl bg-white/95 px-3 py-2 text-center shadow-sm ring-1 ring-slate-200"><b className="block text-xs sm:text-sm">{department.name}</b><small className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{complete ? (locale === "hr" ? "Dovršeno" : "Complete") : unlocked ? department.kicker : `${department.requiredXp} XP`}</small></span>
        </Link>
      </motion.div>;
    })}
    <div className="absolute bottom-5 left-5 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-lg sm:flex"><CharacterAvatar id="alex" size="sm"/><div><p className="text-xs font-extrabold">{locale === "hr" ? "Alexov savjet" : "Alex’s tip"}</p><p className="text-xs text-slate-500">{completionPercent === 100 ? (locale === "hr" ? "Dovršio si cijeli dostupni put učenja!" : "You completed the entire available learning path!") : (locale === "hr" ? "Dovrši sljedeći zadatak kako bi napredovao." : "Complete your next mission to keep progressing.")}</p></div></div>
    <div className="absolute bottom-5 right-5 rounded-2xl bg-slate-900 px-4 py-3 text-white shadow-lg"><p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{locale === "hr" ? "Dovršenost hotela" : "Hotel completion"}</p><div className="mt-2 flex items-center gap-3"><div className="h-2 w-28 rounded-full bg-slate-700"><div className="h-full rounded-full bg-orange-500" style={{width:`${completionPercent}%`}}/></div><b className="text-sm">{completionPercent}%</b></div></div>
  </div>;
}
