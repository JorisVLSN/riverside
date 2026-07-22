"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Heart, Lightbulb, X, Zap } from "lucide-react";
import Link from "next/link";
import type { Lesson } from "@/lib/content/types";
import { characters } from "@/lib/content/characters";
import { CharacterAvatar } from "./avatar";
import { Button } from "./ui/button";

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [step, setStep] = useState(0); const [selected, setSelected] = useState<number | null>(null); const [checked, setChecked] = useState(false); const [mistakes, setMistakes] = useState(0); const [saving, setSaving] = useState(false); const [error, setError] = useState("");
  const block = lesson.blocks[step]; const progress = ((step + 1) / lesson.blocks.length) * 100; const last = step === lesson.blocks.length - 1;
  const check = () => { if (block.type === "question" && selected !== block.correct) setMistakes(value => value + 1); setChecked(true); };
  const advance = async () => { if (last) { setSaving(true); setError(""); const response = await fetch("/api/progress/complete", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lessonSlug: lesson.slug, score: Math.max(0, 100 - mistakes * 20) }) }); if (!response.ok) { setSaving(false); setError("We couldn’t save your progress. Please try again."); return; } window.location.href = "/dashboard?completed=" + lesson.slug; } else { setStep(step + 1); setSelected(null); setChecked(false); } };
  const correct = block.type === "question" && selected === block.correct;
  return <div className="flex min-h-screen flex-col bg-[#fbfbf8]">
    <header className="flex h-20 items-center gap-5 px-5 sm:px-10"><Link href="/" className="grid h-10 w-10 place-items-center rounded-xl hover:bg-slate-100" aria-label="Leave lesson"><X/></Link><div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200"><motion.div className="h-full rounded-full bg-orange-500" animate={{ width: `${progress}%` }}/></div><div className="flex items-center gap-2 font-black text-rose-500"><Heart fill="currentColor"/> 5</div></header>
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-8">
      <AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
        {block.type === "dialogue" && <div><p className="mb-7 text-center text-xs font-black uppercase tracking-[.2em] text-slate-400">A word from the team</p><div className="flex items-end gap-4 sm:gap-6"><CharacterAvatar id={block.character} size="lg"/><div className="relative rounded-[1.6rem] rounded-bl-sm border border-slate-200 bg-white p-6 text-lg font-bold leading-relaxed shadow-sm sm:p-8 sm:text-2xl">“{block.text}”<p className="mt-4 text-sm font-bold text-slate-400">{characters[block.character].name} · {characters[block.character].role}</p></div></div></div>}
        {block.type === "concept" && <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm sm:p-11"><div className="mb-7 grid h-14 w-14 place-items-center rounded-2xl bg-amber-100 text-amber-600"><Lightbulb size={27}/></div><p className="text-xs font-black uppercase tracking-[.2em] text-orange-500">{block.eyebrow}</p><h1 className="mt-2 font-serif text-4xl font-black tracking-tight sm:text-5xl">{block.title}</h1><p className="mt-5 text-lg leading-8 text-slate-600">{block.body}</p></div>}
        {block.type === "question" && <div><p className="text-xs font-black uppercase tracking-[.2em] text-violet-500">Quick decision</p><h1 className="mt-3 font-serif text-3xl font-black leading-tight sm:text-4xl">{block.prompt}</h1><div className="mt-8 grid gap-3">{block.choices.map((choice, index) => <button disabled={checked} onClick={() => setSelected(index)} key={choice} className={`flex min-h-16 items-center gap-4 rounded-2xl border-2 bg-white px-5 text-left font-bold transition ${selected === index ? "border-violet-500 bg-violet-50" : "border-slate-200 hover:border-slate-300"}`}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-slate-200 text-sm text-slate-500">{index + 1}</span>{choice}</button>)}</div>{checked && <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className={`mt-5 rounded-2xl p-5 ${correct ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}><p className="flex items-center gap-2 font-black">{correct ? <Check/> : <X/>}{correct ? "That’s right" : "Not quite"}</p><p className="mt-1 text-sm leading-relaxed">{block.explanation}</p></motion.div>}</div>}
      </motion.div></AnimatePresence>
    </main>
    <footer className="border-t border-slate-200 bg-white px-5 py-5"><div className="mx-auto flex max-w-3xl items-center justify-between gap-4"><div className="hidden items-center gap-2 text-sm font-bold text-slate-400 sm:flex"><Zap size={18} className="text-violet-500"/>+{lesson.xp} XP on completion</div>{error&&<p className="text-xs font-bold text-rose-600">{error}</p>}{block.type === "question" && !checked ? <Button className="ml-auto min-w-36" disabled={selected === null} onClick={check}>Check answer</Button> : <Button className="ml-auto min-w-36" disabled={saving} onClick={advance}>{saving ? "Saving…" : last ? "Complete mission" : "Continue"}<ArrowLeft className="rotate-180" size={18}/></Button>}</div></footer>
  </div>;
}
