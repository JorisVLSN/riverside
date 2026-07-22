"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowRight, Check, Lock, Play, Star } from "lucide-react";
import type { Department } from "@/lib/content/types";
import { CharacterAvatar } from "./avatar";

type Props = { currentXp: number; departments: Department[]; completedLessonSlugs: string[]; completionPercent: number; locale?: string };
type Mission = { lesson: Department["lessons"][number]; department: Department; departmentIndex: number };

export function HotelMap({ currentXp, departments, completedLessonSlugs, completionPercent, locale = "en" }: Props) {
  const hr = locale === "hr";
  const missions: Mission[] = departments.flatMap((department, departmentIndex) => department.lessons.map((lesson) => ({ lesson, department, departmentIndex })));
  const completed = new Set(completedLessonSlugs);
  const completedCount = missions.filter(({ lesson }) => completed.has(lesson.slug)).length;

  return <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-[#edf5ef] shadow-[0_24px_60px_rgba(30,41,59,.09)]">
    <div className="flex flex-col gap-4 border-b border-slate-200 bg-white/85 px-6 py-5 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div><p className="text-xs font-black uppercase tracking-[.2em] text-emerald-600">{hr ? "Karta hotela" : "Your hotel map"}</p><h2 className="mt-1 font-serif text-2xl font-black sm:text-3xl">{hr ? "16 postaja do hotelskog stručnjaka" : "16 stops from lobby to hotel expert"}</h2><p className="mt-1 text-sm text-slate-500">{hr ? "Prati rutu kroz svaki odjel. Svaka postaja je zasebna lekcija." : "Follow the route through every department. Every stop is an individual mission."}</p></div>
      <div className="min-w-52 rounded-2xl bg-slate-900 px-4 py-3 text-white"><div className="flex items-center justify-between gap-5"><div><p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{hr ? "Dovršenost hotela" : "Hotel completion"}</p><p className="mt-1 text-sm font-bold">{completedCount} / {missions.length} {hr ? "zadataka" : "missions"}</p></div><span className="text-2xl font-black text-orange-400">{completionPercent}%</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-700"><motion.div initial={{ width: 0 }} animate={{ width: `${completionPercent}%` }} className="h-full rounded-full bg-orange-500" /></div></div>
    </div>

    <div className="relative px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
      <div className="pointer-events-none absolute inset-0 hidden hotel-map-grid opacity-50 lg:block" aria-hidden="true" />
      <div className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-4 lg:gap-x-6 lg:gap-y-7">
        {missions.map((mission, index) => {
          const row = Math.floor(index / 4), positionInRow = index % 4, column = row % 2 === 0 ? positionInRow + 1 : 4 - positionInRow;
          const unlocked = currentXp >= mission.department.requiredXp, isComplete = completed.has(mission.lesson.slug), lastInRow = positionInRow === 3;
          const Icon = (Icons as unknown as Record<string, React.ComponentType<{ size?: number }>>)[mission.department.icon] ?? Star;
          return <motion.div key={mission.lesson.slug} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * .025 }} className="relative min-w-0" style={{ gridColumn: column, gridRow: row + 1 }}>
            {index < missions.length - 1 && <div aria-hidden="true" className={`absolute z-0 hidden bg-white shadow-[inset_0_0_0_2px_#94a3b8] lg:block ${lastInRow ? "left-1/2 top-1/2 h-[calc(100%+1.75rem)] w-3 -translate-x-1/2 rounded-full" : row % 2 === 0 ? "left-1/2 top-1/2 h-3 w-[calc(100%+1.5rem)] -translate-y-1/2 rounded-full" : "right-1/2 top-1/2 h-3 w-[calc(100%+1.5rem)] -translate-y-1/2 rounded-full"}`} />}
            <Link href={unlocked ? `/lesson/${mission.lesson.slug}` : "#"} aria-disabled={!unlocked} className={`group relative z-10 flex min-h-[118px] flex-col rounded-2xl border bg-white p-4 shadow-sm transition ${unlocked ? "hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200" : "cursor-not-allowed border-slate-200 opacity-65"}`}>
              <div className="flex items-start gap-3">
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white shadow-sm" style={{ backgroundColor: unlocked ? mission.department.color : "#94a3b8" }}>{unlocked ? <Icon size={21} /> : <Lock size={19} />}<span className="absolute -left-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-slate-900 px-1 text-[9px] font-black text-white ring-2 ring-white">{index + 1}</span></span>
                <div className="min-w-0 flex-1"><p className="truncate text-[9px] font-black uppercase tracking-[.13em]" style={{ color: unlocked ? mission.department.color : "#64748b" }}>{mission.department.name}</p><h3 className="mt-1 line-clamp-2 text-sm font-black leading-tight text-slate-900">{mission.lesson.title}</h3></div>
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${isComplete ? "bg-emerald-500 text-white" : unlocked ? "bg-orange-100 text-orange-600" : "bg-slate-100 text-slate-400"}`}>{isComplete ? <Check size={14} strokeWidth={3} /> : unlocked ? <Play size={11} fill="currentColor" /> : <Lock size={11} />}</span>
              </div>
              <div className="mt-auto flex items-end justify-between gap-2 pt-3 text-[10px] font-bold"><span className={isComplete ? "text-emerald-600" : "text-slate-400"}>{isComplete ? (hr ? "Dovršeno · ponovi" : "Complete · replay") : `${mission.lesson.duration} min · ${mission.lesson.xp} XP`}</span>{!unlocked && <span className="text-slate-400">{mission.department.requiredXp} XP</span>}</div>
            </Link>
          </motion.div>;
        })}
      </div>
    </div>

    <div className="flex flex-col gap-4 border-t border-slate-200 bg-white/75 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"><div className="flex items-center gap-3"><CharacterAvatar id="alex" size="sm" /><div><p className="text-xs font-black">{hr ? "Alexov savjet" : "Alex’s tip"}</p><p className="text-xs text-slate-500">{completionPercent === 100 ? (hr ? "Sve postaje su dovršene—možeš ponoviti bilo koju lekciju." : "Every stop is complete—you can replay any mission from the map.") : (hr ? "Nastavi prema sljedećoj otključanoj postaji." : "Continue to the next unlocked stop on the route.")}</p></div></div><Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-black text-orange-600">{hr ? "Prikaži moj napredak" : "View my progress"}<ArrowRight size={17} /></Link></div>
  </section>;
}
