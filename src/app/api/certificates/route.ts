import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ eligible: false, reason: "Connect Supabase to issue certificates." }, { status: 503 });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const { data, error } = await supabase.rpc("issue_certificate");
  if (error) return NextResponse.json({ eligible: false, reason: error.message }, { status: 400 });
  return NextResponse.json({ eligible: true, verificationCode: data.verificationCode, issuedAt: data.issuedAt });
}
