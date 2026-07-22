import { ProfileForm } from "@/components/profile-form";
import { getLearnerProgress } from "@/lib/progress/repository";
import { ui } from "@/lib/i18n/ui";
export const dynamic = "force-dynamic";
export default async function ProfilePage(){const profile=await getLearnerProgress();const copy=ui(profile.locale);return <div className="mx-auto max-w-3xl px-4 py-10 sm:px-8"><p className="text-xs font-black uppercase tracking-[.2em] text-orange-500">{copy.account}</p><h1 className="mt-2 font-serif text-4xl font-black">{copy.profileTitle}</h1><p className="mt-3 mb-8 text-slate-500">{copy.profileBody}</p><ProfileForm profile={profile}/></div>}
