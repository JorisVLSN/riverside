import { NextResponse } from "next/server";
import { z } from "zod";
import { getLearnerProgress } from "@/lib/progress/repository";
import { createClient } from "@/lib/supabase/server";

export async function GET(){try{return NextResponse.json(await getLearnerProgress());}catch{return NextResponse.json({error:"Profile unavailable"},{status:401});}}

const updateInput = z.object({ displayName: z.string().trim().min(2).max(80), locale: z.enum(["en","nl","fr","de","hr"]) });
export async function PATCH(request: Request) {
  const parsed = updateInput.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Enter a name between 2 and 80 characters." }, { status: 400 });
  const supabase = await createClient(); if (!supabase) return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
  const { data: { user } } = await supabase.auth.getUser(); if (!user) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const { error } = await supabase.from("profiles").update({ display_name: parsed.data.displayName, locale: parsed.data.locale, updated_at: new Date().toISOString() }).eq("id", user.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(await getLearnerProgress());
}
