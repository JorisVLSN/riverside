"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Award, Flame, GraduationCap, Hotel, LayoutDashboard, Settings, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import { cn, rankFromXp } from "@/lib/utils";
import { ui } from "@/lib/i18n/ui";
import type { Locale } from "@/lib/i18n/config";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [progress, setProgress] = useState<{xp:number;streak:number;initials:string;displayName:string;role:string;locale:Locale}>({ xp: 0, streak: 0, initials: "", displayName: "", role: "learner", locale: "en" });
  useEffect(() => { if (!pathname.startsWith("/auth")) fetch("/api/me").then(r => r.ok ? r.json() : null).then(data => data && setProgress({ xp: data.xp, streak: data.streak, initials: data.initials, displayName: data.displayName, role: data.role, locale: data.locale })).catch(() => undefined); }, [pathname]);
  const copy = ui(progress.locale);
  const rank = rankFromXp(progress.xp, progress.locale);
  const nav = [
    { href: "/", label: copy.map, icon: Hotel },
    { href: "/dashboard", label: copy.progress, icon: LayoutDashboard },
    { href: "/badges", label: copy.badges, icon: Award },
    { href: "/certificate", label: copy.certificate, icon: GraduationCap },
  ];
  if (pathname.startsWith("/lesson/")) return <>{children}</>;
  return <div className="min-h-screen bg-[#f7f8f4] text-slate-900">
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl print:hidden">
      <div className="mx-auto flex h-18 max-w-[1500px] items-center gap-5 px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900 text-white shadow-[0_3px_0_#f97316]"><Hotel size={21}/></span>
          <span className="hidden sm:block"><b className="block font-serif text-lg leading-none">Riverside</b><small className="font-bold uppercase tracking-[.18em] text-orange-500">Hotel Academy</small></span>
        </Link>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2 rounded-xl bg-orange-50 px-3 py-2 font-extrabold text-orange-600"><Flame size={18} fill="currentColor"/><span>{progress.streak}</span><span className="hidden text-xs text-orange-500 sm:inline">{copy.streak}</span></div>
          <div className="flex items-center gap-2 rounded-xl bg-violet-50 px-3 py-2 font-extrabold text-violet-600"><Sparkles size={18}/><span>{progress.xp} XP</span></div>
          {progress.role !== "learner" && <Link href="/admin" aria-label="Administration" className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-slate-900"><Settings size={18}/></Link>}
          <Link href="/profile" aria-label={`Profile${progress.displayName ? ` for ${progress.displayName}` : ""}`} className="grid h-10 w-10 place-items-center rounded-full bg-sky-500 text-xs font-black text-white ring-offset-2 hover:ring-2 hover:ring-sky-300">{progress.initials || "…"}</Link>
        </div>
      </div>
    </header>
    <div className="mx-auto flex max-w-[1500px]">
      <aside className="sticky top-18 hidden h-[calc(100vh-4.5rem)] w-60 shrink-0 border-r border-slate-200/80 bg-white/50 p-4 print:hidden lg:block">
        <nav className="space-y-1">{nav.map((item) => { const Icon = item.icon; const active = pathname === item.href; return <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold", active ? "bg-slate-900 text-white shadow-sm" : "text-slate-500 hover:bg-white hover:text-slate-900")}><Icon size={19}/>{item.label}</Link> })}</nav>
        <div className="mt-8 rounded-2xl bg-slate-900 p-4 text-white"><Trophy className="mb-3 text-amber-400"/><p className="text-sm font-extrabold">{rank.name} · L{rank.level}</p><p className="mt-1 text-xs leading-relaxed text-slate-400">{rank.xpToNext} {copy.rankNote}</p><div className="mt-3 h-2 rounded-full bg-slate-700"><div className="h-full rounded-full bg-orange-500" style={{width:`${rank.progressPercent}%`}}/></div></div>
        {progress.role !== "learner" && <Link href="/admin" className="mt-4 flex items-center gap-2 px-4 py-3 text-xs font-bold text-slate-400"><ShieldCheck size={17}/>Admin workspace</Link>}
      </aside>
      <main className="min-w-0 flex-1 pb-24 lg:pb-10">{children}</main>
    </div>
    <nav className="fixed inset-x-0 bottom-0 z-50 flex justify-around border-t border-slate-200 bg-white px-2 py-2 lg:hidden">{nav.slice(0,4).map((item) => { const Icon = item.icon; const active = pathname === item.href; return <Link key={item.href} href={item.href} className={cn("flex min-w-16 flex-col items-center gap-1 rounded-xl px-2 py-1 text-[10px] font-bold", active ? "text-orange-600" : "text-slate-400")}><Icon size={21}/>{item.label}</Link>})}</nav>
  </div>;
}
